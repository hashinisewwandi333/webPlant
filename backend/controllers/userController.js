import userModel from "../models/userModel.js";
import validator from "validator";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

// Token generation

const createToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET)
}

// ===============================
// User Registration
// ===============================
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.json({ success: false, message: "All fields are required" });
    }

    // Email format check
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Invalid email" });
    }

    // Password strength check
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    // Check if user already exists
    const exist = await userModel.findOne({ email });
    if (exist) {
      return res.json({ success: false, message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await userModel.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = createToken(newUser._id);

    res.json({
      success: true,
      token,
      user: { name: newUser.name, email: newUser.email },
    });
  } catch (error) {
    res.json({ success: false, message: "Server error", error: error.message });
  }
};

// ===============================
// User Login
// ===============================
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate fields
    if (!email || !password) {
      return res.json({ success: false, message: "All fields are required" });
    }

    // Find user
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User doesn't exist" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = createToken(user._id);

    res.json({ 
      success: true,
      token,
      user: { name: user.name, email: user.email },
    });
  } catch (error) {
    res.json({ success: false, message: "Server error", error: error.message });
  }
};

// ===============================
// Admin Login
// ===============================
const adminLogin = async (req, res) => {
  try { 
    const { email, password } = req.body;

    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
      const token = jwt.sign(email+password,process.env.JWT_SECRET);
      res.json({success:true,token})
    }else{
      res.json({success:false,message:"Invalid credentails"})
    }

  
}catch(error){
  console.log(error)
  res.json({success:false,message:error.message})
}
}

export { registerUser, loginUser, adminLogin };
