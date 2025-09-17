const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const passwordOtpSchema = require('../models/password-otp');
const { User } = require('../models/user');

router.post('/reset', async (req, res) => {
    const { otp, newPassword, confirmPassword } = req.body;

    if (!otp || !newPassword || !confirmPassword) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    if (newPassword !== confirmPassword) {
        return res.status(400).json({ error: 'Passwords do not match' });
    }

    try {
        const passwordOtp = await passwordOtpSchema.findOne({ otp });

        if (!passwordOtp) {
            return res.status(404).json({ error: 'Invalid OTP' });
        }

        if (passwordOtp.expiresAt < new Date()) {
            return res.status(400).json({ error: 'OTP has expired' });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await User.findOneAndUpdate(
            { email: passwordOtp.email },
            { password: hashedPassword }
        );

        await passwordOtpSchema.deleteOne({ otp });

        return res.status(200).json({ message: 'Password has been reset successfully' });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;
