import User from "../model/user.model.js";

export const registerUser = async (req, res) => {
    const { name, email, password } = req.body; 

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false, 
                message: "User already exists" 
            });
        }

        



        const newUser = new User({ name, email, password });

        await newUser.save();
        
        return res.status(201).json({ 
            message: "User registered successfully",
            user: newUser
        });
        
    } catch (error) {
        return res.status(500).json({ 
            message: error.message
        });
    }
}