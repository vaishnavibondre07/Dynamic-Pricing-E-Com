import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },

    refreshToken: {
        type: String,
        required: true
    },

    ip: {
        type: String,
        required: true
    },

    userAgent: {
        type: String,
        required: true
    },

    revoked: {
        type: Boolean,
        default: false
    },

    expiresAt: {
        type: Date,
        expires: 0
    }
}, {
    timestamps: true
});

const Session = mongoose.model("session", sessionSchema);

export default Session;