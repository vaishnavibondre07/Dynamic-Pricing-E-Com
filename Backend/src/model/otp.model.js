import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({

    email: {
        type: String,
        required: true
    },

    user: {
        type: monggoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },

    otpHash: {
        type: String,
        required: true
    },

    purpose: {
        type: String,
        enum:["EMAIL_VERIFICATION", "FORGET_PASSWORD"],
        required: true
    },

    resendCount: {
        type: Number,
        default: 0
    },

    expriresAt: {
        type: Date,
        expires: 0
    },

    blockedUntil: Date,

    lastOtpSentAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

const OTP = mongoose.model("otp", otpSchema);

export default OTP;