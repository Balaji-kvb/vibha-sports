import  User  from "../models/Users.js";
import sendOtp from "../utils/sendOtp.js";
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

dotenv.config({ path: '../.env' });

const otpStore = new Map();

const checkUser = async (req, res) => {
    const email = req.query.email;



    if (!email) {
        return res.status(400).json({ error: "Email is required" });
    }

    otpStore.delete(email);
    

    try {
        const user = await User.findOne({ email });
        const otp = Math.floor(100000 + Math.random() * 900000);

        await sendOtp(email, otp);
        console.log(email,otp);
        otpStore.set(email, otp);
        return res.status(200).json({
            isNew: !user,
            message: "OTP sent successfully",
        });
    } catch (error) {
        return res.status(500).json({ error: "Failed to process request" });
    }
};

const login = async (req, res) => {
    const { email, otp } = req.body;
    
    if (!email || !otp) {
        return res.status(400).json({ error: "Email and OTP are required" });
    }

    try {
        // Verify OTP
        const storedOtp = otpStore.get(email);
        if (!storedOtp || storedOtp !== parseInt(otp)) {
            return res.status(401).json({ error: "Invalid OTP" });
        }

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: "User not found. Please sign up" });
        }

        // Generate JWT
        const token = jwt.sign(
            { id: user._id, email: user.email,name:user.name, phone: user.phone ,role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '10d' }
        );

        // Clear OTP after successful verification
        otpStore.delete(email);

        return res.status(200).json({
            message: "Login successful",
            token
        });
    } catch (error) {
        return res.status(500).json({ error: "Failed to process login" });
    }
};

const register = async (req, res) => {
    const { email, otp, phone, name, Admin } = req.body;
  
    if (!email || !otp || !phone || !name) {
      return res.status(400).json({ error: "All fields are required" });
    }
  
    try {
      const storedOtp = otpStore.get(email);
      if (!storedOtp || storedOtp !== parseInt(otp)) {
        return res.status(401).json({ error: "Invalid OTP" });
      }
  
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ error: "User already exists" });
      }
  
      const role = Admin ? "admin" : "user";
  
      const newUser = new User({
        email,
        phone,
        name,
        role
      });
  
      await newUser.save();
  
      const token = jwt.sign(
        { id: newUser._id, email: newUser.email, name: newUser.name, phone: newUser.phone, role: newUser.role },
        process.env.JWT_SECRET,
        { expiresIn: '10d' }
      );
  
      otpStore.delete(email);
  
      return res.status(201).json({
        message: "Account created!",
        token,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Failed to process signup" });
    }
  };
  

export { checkUser, login, register };