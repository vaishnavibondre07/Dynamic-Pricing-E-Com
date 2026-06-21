import config  from "../config/config.js";
import jwt from "jsonwebtoken";
import Session from "../models/session.model.js";

export async function authMiddleware(req,res,next){
    try{

        const token = req.cookies.accessToken;

        if(!token){

            return res.status(401).json({
                success: false,
                message: "Access token missing"
            });

        }

        const decoded = jwt.verify(token, config.JWT_ACCESS_SECRET);

        const session = await Session.findById(decoded.sessionId);
        
        if(!session || session.revoked){

           res.clearCookie("accessToken", {
                httpOnly: true,
                secure: true,
                sameSite: "none"
            });

            res.clearCookie("refreshToken", {
                  httpOnly: true,
                  secure: true,
                  sameSite: "none"
            });

            return res.status(401).json({
                success: false,
                message: "Invalid session"
            });
        }

        const user = await User.findById(decoded.id);

        if (!user) {

            res.clearCookie("accessToken", {
                httpOnly: true,
                secure: true,
                sameSite: "none"
            });

            res.clearCookie("refreshToken", {
                httpOnly: true,
                secure: true,
                sameSite: "none"
            });

            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }

        req.user = decoded;

        next();
    }  catch(error) {

        return res.status(401).json({
            success: false,
            message:"Invalid or expired token"
        });
    }
}