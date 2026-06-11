import User from "../model/userModel.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

export const SignUp = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        const newUser = new User({ name, email, password});
        const savedUser = await newUser.save();
        return res.status(201).json(savedUser);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: "Cet email est déjà enregistré." });
        }

        res.status(500).json({ message: 'Error creating user', error: error.message });
    }
}

export const Login = async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email})
        if (!user) {
            return res.status(404).json({message: 'User not found'});
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({message: 'Invalid password'});
        }

        const token = jwt.sign(
            { id: user._id }, 
            process.env.JWT_SECRET, 
            { expiresIn: "1h" }
        );

        return res.status(200).json({
            message: 'Login successful',
            token: token,
            user: {id: user._id, name: user.name, email: user.email}
        });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error: error.message });
    }
}