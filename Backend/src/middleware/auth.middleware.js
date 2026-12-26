import config from "../config/config.js";
import Session from "../model/session.model.js";

export async function authMiddleware(req, res, next) {
    try {
        const token = req.cookies.accessToken;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Access token missing"
            });
        }

        let decoded;
        try {
            decoded = jwt.verify(token, config.JWT_ACCESS_SECRET);
        } catch (err) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token"
            });
        }

        const session = await Session.findOne({
            _id: decoded.sessionId,
            user: decoded.id
        });

        if (!session || session.revoked) {
            res.clearCookie("accessToken");
            res.clearCookie("refreshToken");

            return res.status(403).json({
                success: false,
                message: "Session revoked"
            });
        }

        req.user = {
            userId: decoded.id,
            role: decoded.role,
            sessionId: decoded.sessionId
        };

        next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Authentication failed"
        });
    }
}

