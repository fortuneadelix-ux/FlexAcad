import express from 'express';
import authMiddleware from '../authMiddleware/authMiddleware.js';
import User from '../model/userModel.js';

import {Login, SignUp} from '../controllers/userController.js';

const router = express.Router();
router.get('/profile', authMiddleware, async (req, res) => {
    //.select('-password') to exclude the password crypted field from the returned user data
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'Welcome to your profile!', user: user });
        
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching user profile', error: error.message });
    }
    
});
router.post('/signup', SignUp);
router.post('/login', Login);

export default router;