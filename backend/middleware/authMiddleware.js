const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ── protect: verify JWT token ─────────────────────────────────────────────────
const protect = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;

    if (!auth || !auth.startsWith("Bearer "))
      return res.status(401).json({ error: "Not authorized, no token" });

    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request (without password)
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user)
      return res.status(401).json({ error: "User not found" });

    next();
  } catch (err) {
    return res.status(401).json({ error: "Token invalid or expired" });
  }
};

// ── adminOnly: must be role=admin ─────────────────────────────────────────────
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") return next();
  res.status(403).json({ error: "Admin access required" });
};

module.exports = { protect, adminOnly };