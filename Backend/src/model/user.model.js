import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    username: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: function() {
            return !this.googleId; 
        }
    },

    role:{
        type:String,
        enum:["user", "admin"],
        default:"user"
    },

    phone: {
       type: String,
       default: null
    },
    
    verified: {
        type: Boolean,
        default: false
    },

    googleId: {
        type: String,
        default: null
    },

    failedAttempts: {
        type: Number,
        default: 0
    },

    lockUntil: {
        type: Date,
        default: null
    }

}, { timestamps: true });

const User = mongoose.model("user", userSchema);

export default User;