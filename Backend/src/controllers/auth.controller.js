import User from "../model/user.model.js";
import Session from "../model/session.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import config from "../config/config.js";
import { validateEmail, validateName, validatePassword, validatePhone, validateUsername } from "../utils/validation.js";


const createSession = async(userId, role , req) => {

    const session = await Session.create({
        userId,
        refreshToken: " ",
        userAgent: req.headers['user-agent'],
        ip: req.ip,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
    })

    const refreshToken = jwt.sign({
        id : userId,
        sessionId : session._id,
        role: role
    }, config.JWT_SECRET, {expriesIn: "7d"});

    const hashedRefreshToken =  await bcrypt.hash(refreshToken,10);

    session.refreshToken = hashedRefreshToken;

    await session.save();

    return {
        refreshToken,
        sessionId : session._id
    }

}

const generateAccessToken = (userId, role, sessionId) => {
    return jwt.sign({
        id: userId,
        sessionId: sessionId,
        role: role
    }, config.JWT_SECRET, { expiresIn: "1m"});
}

export const registerUser = async (req, res) => {

    try {
            const { name, email, password, role } = req.body;

    
            if (!name || !email || !password) {
        return res.status(400).json({ 
            success: false, 
            message: "Name, email and password are required" 
        });
            }

            if(!validateName(name)){
        return res.status(400).json({
            success: false,
            message: "Name should only contain letters and spaces"
        });
            }

            if(!validateUsername(name)){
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

            const existingUser = await User.findOne({ email });

            if (existingUser) {
                return res.status(400).json({
                    success: false, 
                    message: "User already exists" 
               });
            }

            const hashedPassword = await bcrpt.hash(password,10);

            const otp = generateOTP();

            const user = await User.create({ 
                name, 
                username,
                email, 
                password : hashedPassword,
                role: role || "user",
                verified: false
            });

            await sendEamil(
                email,
                "Verify your email",
                "",
                generateOTPHtml(otp)
                
            );

            const otpHash = await bcrypt.hash(otp.toString(), 10);

            await otpModel.create({
                email,
                user: user._id,
                otpHash,
                purpose:"EMAIL_VERIFICATION",
                expriresAt: new Date(Date.now() + 60 * 1000)
            });

            return res.status(201).json({ 
                message: "User registered successfully",
                data: {
                    username: user.username,
                    email: user.email,
                    verified: user.verified
                }

            });
        
        } catch (error) {
             return res.status(500).json({ 
                  message: error.message
            });
    }
}