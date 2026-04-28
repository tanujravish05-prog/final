const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
const register = async (req, res) => {
  const { name, email, password, phone } = req.body;

  const user = await User.create({
    name,
    email,
    password,
    phone,
    otp: "123456"
  });

  res.json({ message: "Registered. Verify OTP", user });
};

// LOGIN
const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email ? email.trim() : email });
  if (!user) return res.status(400).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Wrong password" });

  res.json({ user });
};

// VERIFY OTP
const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "User not found" });

  // UI says "Demo: any 6 digits work", so we just check length
  if (!otp || otp.length !== 6)
    return res.status(400).json({ message: "Invalid OTP" });

  user.isVerified = true;
  await user.save();

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ message: "Verified", token });
};

// ✅ REQUIRED (you were missing these earlier)
const getMe = async (req, res) => {
  res.json(req.user);
};

const updateProfile = async (req, res) => {
  const user = await User.findById(req.user._id);

  user.name = req.body.name || user.name;
  user.phone = req.body.phone || user.phone;

  await user.save();

  res.json({ message: "Profile updated", user });
};

module.exports = {
  register,
  login,
  verifyOtp,
  getMe,
  updateProfile,
};