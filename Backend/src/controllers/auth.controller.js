import User from "../model/user.model.js";
import Session from "../model/session.model.js";
import Otp from "../model/otp.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import config from "../config/config.js";
import { googleClient } from "../config/googleClient.js";
import { sendEmail } from "../services/email.service.js";
import {generateOTP , generateOTPHtml} from "../utils/otpGeneration.js"
import { validateEmail, validateName, validatePassword, validatePhone, validateUsername } from "../utils/validations.js";

const createSession = async(user, role , req) => {

    const session = await Session.create({
        user,
        refreshToken: " ",
        userAgent: req.headers['user-agent'],
        ip: req.ip,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
    })

    const refreshToken = jwt.sign({
        id : user,
        sessionId : session._id,
        role: role
    }, config.JWT_REFRESH_SECRET, {expiresIn: "7d"});

    const hashedRefreshToken =  await bcrypt.hash(refreshToken,10);

    session.refreshToken = hashedRefreshToken;

    await session.save();

    return {
        refreshToken,
        sessionId : session._id
    }

}

const generateAccessToken = (user, role, sessionId) => {
    return jwt.sign({
        id: user,
        sessionId,
        role
    }, config.JWT_ACCESS_SECRET, { expiresIn: "1m"});
}

export const registerUser = async (req, res) => {

    try {
            const { name, username, email, password, phone, role } = req.body;

            console.log(req.body);
    
            if (!name || !email || !password || !username || !phone) {
               return res.status(400).json({ 
                 success: false, 
                 message: "All feilds are required" 
                });
            }

            console.log("Validating user input...");

            if(!validateName(name)){
                 return res.status(400).json({
                   success: false,
                   message: "Name should only contain letters and spaces"
                });
            }

            if(!validateUsername(username)){
                return res.status(400).json({
                    success: false,
                    message: "Username should be 3-30 characters long and can only contain letters, numbers, underscores and dots"
                });
            }

            if(!validateEmail(email)){
        return res.status(400).json({
            success: false,
            message: "Invalid email format"
        });
            }

            if(!validatePhone(phone)){
        return res.status(400).json({
            success: false,
            message: "Invalid phone number format"
        });
            }

            if(!validatePassword(password)){
        return res.status(400).json({
            success: false,
            message: "Password should be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number and one special character"
        });
            }

            const existingUser = await User.findOne({  
                 $or: [ { email },{ username }]
            });

            if (existingUser) {
                return res.status(400).json({
                    success: false, 
                    message: "User already exists" 
               });
            }

            const hashedPassword = await bcrypt.hash(password,10);

            const otp = generateOTP();

            const user = await User.create({ 
                name, 
                username,
                email, 
                password : hashedPassword,
                role: role || "user",
                phone,
                verified: false
            });

            const otpHash = await bcrypt.hash(otp.toString(), 10);

            await Otp.create({
                email,
                user: user._id,
                otpHash,
                purpose:"EMAIL_VERIFICATION",
                expiresAt: new Date(Date.now() + 60 * 1000)
            });

            await sendEmail(
                email,
                "Verify your email",
                "",
                generateOTPHtml(otp)
                
            );

            return res.status(201).json({ 
                success : true,
                message: "User registered successfully",
                data: {
                    username: user.username,
                    email: user.email,
                    verified: user.verified
                }

            });
        
        } catch (error) {
            console.error(error)
             return res.status(500).json({ 
                  message: "Internal Server Error"
            });
    }
}

export const loginUser = async (req, res) => {
    try {
        
        const { email, password } = req.body;

        if(!email || !password){
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
           });
        }

        if(!validateEmail(email)){
            return res.status(400).json({
                success: false,
                message: "Invalid email format"
            });
        }

        const user = await User.findOne({ email });

        if(!user){
            return res.status(404).json({
                success: false,
                message: "Invalid user or password"
            });
        }

        if (user.lockUntil && user.lockUntil < Date.now()) {
            user.lockUntil = null;
            user.failedAttempts = 0;
            await user.save();
        }

        // Check if account is locked
        if (user.lockUntil && user.lockUntil > Date.now()) {

           const remainingTime = Math.ceil((user.lockUntil - Date.now()) / 1000);

           return res.status(429).json({
                success: false,
                message: `Account is locked. Try again in ${remainingTime} seconds`,
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

       // Wrong password
       if (!isMatch) {

            user.failedAttempts += 1;

            const remainingAttempts = 5 - user.failedAttempts;

           // Lock account after 5 attempts
           if (user.failedAttempts >= 5) {

                user.lockUntil = Date.now() + 1 * 60 * 1000; // 1 minute

                user.failedAttempts = 0;

                await user.save();

                return res.status(429).json({
                    success: false,
                    message: "Account locked for 1 minute due to too many failed attempts",
               });
            }

            await user.save();

            return res.status(401).json({
                 success: false,
                 message: `Invalid email or password. ${remainingAttempts} attempts remaining`,
            });
        }

        if (!user.verified) {
             return res.status(403).json({
                 success: false,
                 code: "EMAIL_NOT_VERIFIED",
                 message: "Please verify your email before logging in",
                 email: user.email,
                 redirect: "/verify-email"
            });
        }

        user.failedAttempts = 0;
        user.lockUntil = null;

        await user.save()

        const sessionData = await createSession(user._id, user.role, req);

        const accessToken = generateAccessToken(
             user._id,
             user.role,
             sessionData.sessionId,
        );

        res.cookie("refreshToken", sessionData.refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 10 * 60 * 1000,
        });


        return res.status(200).json({
             success: true,
             message: "Login successful",
             data: {
                 username: user.username,
                 email: user.email,
                 role: user.role
           }
        });

   } catch (error){

       console.error(error)
      return res.status(500).json({
        success: false,
        message: "Internal Server Error"
      });
   }
}

export const refreshToken  = async (req, res) => {
  try {

        const refreshToken = req.cookies.refreshToken;

        if(!refreshToken){
            return res.status(401).json({
                success : false,
                message : "Refresh token not found"
          })
        }

        const decode = jwt.verify(
            refreshToken, 
            config.JWT_REFRESH_SECRET
        );

         const session = await Session.findById(decode.sessionId);

        if(!session || session.revoked){
            return res.status(401).json({
                success : false,
                message : "Session Expried. Please login again"
            })
        }

        const isValidToken = await bcrypt.compare(
            refreshToken,
            session.refreshToken
        )

        if(!isValidToken){
            return res.status(401).json({
                success: false,
                message: "Refresh token is not valid"
            })
        }

        const user = await User.findById(decode.id);

        if(!user){
            return res.status(401).json({
                success : false,
                message : "Session Expired. Please login again"
            })
        }

        const accessToken = generateAccessToken(
            user._id, 
            user.role,
            session._id 
        );
    
        res.cookie("accessToken", accessToken, {
                httpOnly: true,
                secure: true,
                sameSite: "none",
                maxAge: 10 * 60 * 1000,
        });

        res.status(200).json({
            success : true,
            message : "Access token refreshed successfully"
        })


    } catch (error) {
        console.error(error);
        return res.status(401).json({
            success : false,
            message : "Invalid refresh token"
        })
    }
}

export const logoutUser = async (req,res) => {

    try{

        const refreshToken = req.cookies.refreshToken;
    
        if(!refreshToken){
            return res.status(401).json({
                 success: false,
                 message: "Refresh token not found"
             });
        }

        const decode = jwt.verify(refreshToken, config.JWT_REFRESH_SECRET);

        const session = await Session.findById(decode.sessionId);

        if(!session){
            return res.status(401).json({
                 success : false,
                 message : "Invalid refresh token"
            })
        }

        session.revoked = true;
        await session.save();

        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: true,
            sameSite: "none"
        });

        res.clearCookie("accessToken", {
             httpOnly: true,
             secure: true,
             sameSite: "none"
        });
        res.status(200).json({
             success: true,
             message: "Logged out successfully"
        });

    } catch(error){
        console.error(error)

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }

}

export const logoutAll = async (req, res) => {

    try{

        const refreshToken = req.cookies.refreshToken;

        if(!refreshToken){
            return res.status(401).json({
                success : false,
                message : "Refresh token not found"
            })
        }    

        const decode = jwt.verify(
            refreshToken, 
            config.JWT_REFRESH_SECRET
        );

        await Session.updateMany({
            user : decode.id, 
            revoked : false
         }, {revoked : true}
        );

        // await Session.deleteMany({
        //   user: user._id
        // });

        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: true,
            sameSite: "none"
        });

        res.clearCookie("accessToken", {
            httpOnly: true,
            secure: true,
            sameSite: "none"
        })

        return res.status(200).json({
             success : true,
             message : "Logged out from all devices successfully"
        })
    } catch(error){
        console.error(error)

        return res.status(500).json({
            success: true,
            message: "Internal Server Error"
        })
    }
}

export const googleLogin = async (req, res) => {
  try {
    const { token } = req.body;

    console.log(req.body);
console.log(typeof req.body.token);

    if(!token){
      return res.status(400).json({
        success : false,
        message : "Google token is required"
       })
    }

  // Verify the token with Google
    const ticket = await googleClient.verifyIdToken({
         idToken : token,
         audience : config.GOOGLE_CLIENT_ID,
    });

  // after verification google sends obj ticket which contains user info in payload

    const payload = ticket.getPayload();

    if(!payload){
         return res.status(400).json({
             success:false,
             message:"Invalid Google token"
        });
    }

    const email = payload.email;
    const name = payload.name;
    const googleId = payload.sub;   // Google's unique permanent ID for user.
    const username = `user_${googleId.slice(-6)}`;

    let user = await User.findOne({email});

    if(!user){
        user = await User.create({
          name: name,
          username,
          email,
          googleId,
          password: null,
          phone: null,
          verified: true
        });
    }

    const sessionData = await createSession(
        user._id, 
        user.role, 
        req
    );

    const accessToken = generateAccessToken(
        user._id, 
        user.role,
        sessionData.sessionId
    );

    res.cookie("refreshToken", sessionData.refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 10 * 60 * 1000,
    });

    return res.status(200).json({
        success : true,
        message : "Login with Google successful",
        data : {
            username : user.username,
            email : user.email
        }
    });

    } catch (error) {
       console.error(error);
        return res.status(500).json({
           success : false,
           message : "Internal server error"
        })
   }

}

export const verifyEmail = async (req, res) => {
 try {

        const { email, otp } = req.body;

        if(!email || !otp){
            return res.status(400).json({
                success:false,
                message: "Email and Otp are required"
            })
        }

        const otpDoc = await Otp.findOne({ 
            email,
            purpose: "EMAIL_VERIFICATION" 
        });


        if (!otpDoc) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }
       
        if(otpDoc.blockedUntil && otpDoc.blockedUntil.getTime() > Date.now()) {
            const remainingTime = Math.ceil(
                (otpDoc.blockedUntil - Date.now()) / 1000
            );

            return res.status(429).json({
                success: false,
                message: `Too many attempts. Try again in ${remainingTime} seconds`
            });
        }
        
        // OTP EXPIRY CHECK
        if (otpDoc.expiresAt < new Date()) {

              await Otp.deleteMany({
                email,
                purpose: "EMAIL_VERIFICATION"
            });

            return res.status(400).json({
                success: false,
                message: "OTP expired"
            });
        }

        // COMPARE OTP
        const isMatch = await bcrypt.compare(
            otp,
            otpDoc.otpHash
        );

        // WRONG OTP
        if (!isMatch) {

            otpDoc.verifyAttempts += 1;

            // BLOCK AFTER 5 ATTEMPTS
            if (otpDoc.verifyAttempts >= 5) {

                otpDoc.blockedUntil =
                    new Date(Date.now() + 2 * 60 * 1000);

                await otpDoc.save();

                return res.status(429).json({
                    success: false,
                    message: "Too many wrong OTP attempts. Blocked for 2 mins"
                });
            }

            await otpDoc.save();

            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }

        // VERIFY USER
        const user = await User.findByIdAndUpdate(
            otpDoc.user,
            { verified: true },
            { returnDocument: "after" }
        );

        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        
        if (user.verified === true) {
          await Otp.deleteMany({
            user: otpDoc.user,
            purpose: "EMAIL_VERIFICATION"
        });

        // TOKENS
        const sessionData = await createSession(
            user._id, 
            user.role, 
            req
        );

        const refreshToken = sessionData.refreshToken;

        const accessToken = generateAccessToken(
            user._id, 
            user.role,
            sessionData.sessionId
        );


        // COOKIES
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 10 * 60 * 1000,
        });

        return res.status(200).json({
            success: true,
            message: "Email verified successfully",
            user: {
                username: user.username,
                email: user.email,
                verified: user.verified
            }
        });
    }
   } catch (error) {

        return res.status(500).json({
            success: true,
            message: "Internal Server Error"
        });

    }

}

export const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            success: false,
            message: "Email is required"
        });
    }

    const user = await User.findOne({ email });

    if (!user) {
        return res.status(404).json({ success: false, message: "User not found" });
    }

    if(user.verified){
        return res.status(400).json({
            success: false,
            message: "Email Already verified"
        });
    }

    let otpData = await Otp.findOne({ 
        email,
        purpose: "EMAIL_VERIFICATION"
    });

    // CREATE IF NOT EXISTS ← only change
    if (!otpData) {
    
      const otp = generateOTP();
      const hashedOtp = await bcrypt.hash(otp, 10);

      await Otp.create({
        email,
        user: user._id,
        otpHash: hashedOtp,
        purpose: "EMAIL_VERIFICATION",
        expiresAt: new Date(Date.now() + 60 * 1000),
      });

       await sendEmail(
            email, 
            "Verify your email", 
            "", 
            generateOTPHtml(otp)
        );


      return res.status(200).json({ 
        success: true, 
        message: "OTP sent successfully" 
      });

    }

    // CHECK IF BLOCKED
    if (otpData.blockedUntil && otpData.blockedUntil > new Date()) {

      const remainingTime = Math.ceil((otpData.blockedUntil.getTime() - new Date()) / 1000);

      return res.status(429).json({
        success: false,
        message: `Too many attempts. Try again after ${remainingTime} sec`,
      });
    }

    // RESET BLOCK AFTER TIME PASSES
    if (otpData.blockedUntil && otpData.blockedUntil < new Date()) {
      otpData.blockedUntil = null;
      otpData.resendCount = 0;
      await otpData.save();
    }

    // CHECK RESEND LIMIT
    if (otpData.resendCount >= 5) {
      otpData.blockedUntil = new Date(Date.now() + 2 * 60 * 1000);
      await otpData.save();
      return res.status(429).json({
        success: false,
        message: "Too many resend attempts. Account blocked for 2 minutes",
      });
    }

    // GENERATE NEW OTP
    const otp = generateOTP();
    const hashedOtp = await bcrypt.hash(otp, 10);

    otpData.otpHash = hashedOtp;
    otpData.expiresAt = new Date(Date.now() + 60 * 1000);
    otpData.resendCount += 1;

    await otpData.save();

    await sendEmail(email, "Resend OTP", "", generateOTPHtml(otp));


    return res.status(200).json({ 
        success: true, 
        message: "OTP resent successfully" 
    });

  } catch (error) {
         console.error(error);
         return res.status(500).json({ 
             success: false, 
              message: "Internal Server Error" 
         });
    }
}

export const forgotPassword = async (req, res) => {
   try {

      const { email } = req.body;

      // 1. Validate email
      if (!email) {
         return res.status(400).json({
            success: false,
            message: "Email is required"
         });
      }

      if (!validateEmail(email)) {
           return res.status(400).json({
                success: false,
                message: "Invalid email format"
           });
       }

      // 2. Find user
      const user = await User.findOne({ email });

      if (!user) {
           console.log("Forgot password requested for non-existent email:", email);
           return res.status(200).json({
               success: true,
               message: "If an account exists, an OTP has been sent"
           });
        }

      // 3. Generate OTP
      const otp = generateOTP();

      // 4. Hash OTP
      const hashedOTP = await bcrypt.hash(otp, 10);

      // 5. Delete old OTPs
      await Otp.deleteMany({
         email,
         purpose: "FORGOT_PASSWORD"
      });


      // 6. Save OTP
      await Otp.create({
         email,
         user: user._id,
         otpHash: hashedOTP,
         purpose: "FORGOT_PASSWORD",
         expiresAt: new Date(Date.now() + 60 * 1000)
      });

       // 7. Send email
      await sendEmail(
         email,
         "Password Reset OTP",
         "",
         generateOTPHtml(otp)
      );

      return res.status(200).json({
         success: true,
         message: "If an account exists, an OTP has been sent"
      });

   } catch (error) {

     console.error(error)

      return res.status(500).json({
         success: false,
         message: "Internal Server Error"
      });

   }
};

export const verifyForgotPasswordOTP = async(req, res) => {

    try {

        const { email, otp } = req.body;

        // VALIDATION
        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: "Email and OTP are required"
            });
        }

        // FIND OTP
        const otpDoc = await Otp.findOne({
            email,
            purpose: "FORGOT_PASSWORD"
        });

        // OTP NOT FOUND
        if (!otpDoc) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }

        // BLOCK CHECK
        if (
            otpDoc.blockedUntil &&
            otpDoc.blockedUntil.getTime() > Date.now()
        ) {

            const remainingTime = Math.ceil(
                (otpDoc.blockedUntil.getTime() - Date.now()) / 1000
            );

            return res.status(429).json({
                success: false,
                message:
                    `Too many wrong attempts. Try again after ${remainingTime} sec`
            });
        }

        // OTP EXPIRY CHECK
        if (otpDoc.expiresAt < new Date()) {

            await Otp.deleteMany({
                email,
                purpose: "FORGOT_PASSWORD"
            });

            return res.status(400).json({
                success: false,
                message: "OTP expired"
            });
        }

        // COMPARE OTP
        const isMatch = await bcrypt.compare(
            otp,
            otpDoc.otpHash
        );

        // WRONG OTP
        if (!isMatch) {

            otpDoc.verifyAttempts += 1;

            // BLOCK AFTER 5 ATTEMPTS
            if (otpDoc.verifyAttempts >= 5) {

                otpDoc.blockedUntil =
                    new Date(Date.now() + 2 * 60 * 1000);

                await otpDoc.save();

                return res.status(429).json({
                    success: false,
                    message:
                        "Too many wrong OTP attempts. Blocked for 2 mins"
                });
            }

            await otpDoc.save();

            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }

        // FIND USER
        const user = await User.findById(otpDoc.user)

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // GENERATE RESET TOKEN
        const resetToken = jwt.sign(
            {
                userId: user._id,
                purpose: "PASSWORD_RESET"
            },
            process.env.JWT_RESET_SECRET,
            {
                expiresIn: "10m"
            }
        );

        // STORE TOKEN IN COOKIE (OPTIONAL)
        res.cookie("resetToken", resetToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 10 * 60 * 1000
        });

        await Otp.deleteOne({
            _id: otpDoc._id
        });

        return res.status(200).json({
            success: true,
            message: "OTP verified successfully",
        });

    } catch (error) {

        console.error(error)
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

}

export const resetPassword = async(req, res) => {

    try {

        const { newPassword } = req.body;

        console.log("Cookies:", req.cookies);

        if (!newPassword) {
            return res.status(400).json({
                success: false,
                message: "New password is required"
            });
        }

        if (!validatePassword(newPassword)) {
            return res.status(400).json({
                success: false,
                message: "Invalid password format. Must be at least 8 characters long and contain at least one number and one special character."
            });
        }

        // GET TOKEN FROM COOKIE
        const resetToken = req.cookies.resetToken;

        console.log("Reset token from cookie:", resetToken);

        // VALIDATION
        if (!resetToken) {
            return res.status(401).json({
                success: false,
                message: "Reset token missing"
            });
        }

        let decoded;

        // VERIFY TOKEN
        try {

            decoded = jwt.verify(
                resetToken,
                process.env.JWT_RESET_SECRET
            );

        } catch (error) {

            return res.status(401).json({
                success: false,
                message: "Invalid or expired reset token"
            });

        }

        // CHECK PURPOSE
        if (decoded.purpose !== "PASSWORD_RESET") {
            return res.status(403).json({
                success: false,
                message: "Invalid token purpose"
            });
        }

        // FIND USER
        const user = await User.findById(
            decoded.userId
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // HASH PASSWORD
        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        // UPDATE PASSWORD
        user.password = hashedPassword;

        await user.save();

        await Session.updateMany(
            {user: user._id},
            {revoked: true}
        );

        // DELETE FORGOT PASSWORD OTPS
        await Otp.deleteMany({
            email: user.email,
            purpose: "FORGOT_PASSWORD"
        });

        // CLEAR RESET TOKEN COOKIE
        res.clearCookie("resetToken", {
            httpOnly: true,
            secure: true,
            sameSite: "none"
        });

        return res.status(200).json({
            success: true,
            message: "Password reset successful"
        });

    } catch (error) {

        console.error(error)

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

}


export const deleteAccount = async (req, res) => {

  try {
       const userId = req.user.id;
       console.log("Deleting account for user ID:", userId);

       const user = await User.findById(userId);
       
       if (!user) {
           return res.status(404).json({
               success: false,
               message: "User not found"
            });
        }

        await User.deleteOne({ _id: userId });

        await Session.deleteMany({user : userId});

        await Otp.deleteMany({
            user: userId
        });

       res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: true,
            sameSite: "none"
       });

        res.clearCookie("accessToken", {
            httpOnly: true,
            secure: true,
            sameSite: "none"
        });

        return res.status(200).json({
          success : true,
          message : "Account deleted successfully"
        })
    } catch (error) {
         console.error(error)
         return res.status(500).json({
             success : false,
             message : "Internal Server Error"
        })
    }

}

export const checkSession = async (req, res) => {

    return res.status(200).json({
      success: true,
      message: "Session is valid",
    });
  
};





