const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getMe,
  verifyOtp,
  updateProfile,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// Public routes
router.post("/register", register);
router.post("/login", login);
router.post("/verify-otp", verifyOtp);

// Private routes (need JWT)
router.get("/me", protect, getMe);
router.put("/profile", protect, updateProfile);

module.exports = router;