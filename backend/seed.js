/**
 * Seed Script — inserts demo users into MongoDB
 * Run once: node seed.js
 */

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

const seedUsers = [
  {
    name: "Admin User",
    email: "admin@nestfind.com",
    password: "admin123",
    role: "admin",
    phone: "+91 98765 00001",
    city: "Mumbai",
  },
  {
    name: "Rahul Sharma",
    email: "rahul@example.com",
    password: "rahul123",
    role: "user",
    phone: "+91 98765 43210",
    city: "Mumbai",
  },
  {
    name: "Priya Patel",
    email: "priya@example.com",
    password: "priya123",
    role: "user",
    phone: "+91 91234 56789",
    city: "Pune",
  },
  {
    name: "Amit Kumar",
    email: "amit@example.com",
    password: "amit1234",
    role: "user",
    phone: "+91 99887 76655",
    city: "Bangalore",
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Delete existing users
    await User.deleteMany({});
    console.log("🗑  Cleared existing users");

    // Insert fresh seed users (password hashed via pre-save hook in model)
    const created = await User.create(seedUsers);
    console.log(`🌱 Seeded ${created.length} users:\n`);
    created.forEach((u) =>
      console.log(`   ${u.role === "admin" ? "🔴" : "👤"} ${u.name} — ${u.email}`)
    );

    console.log("\n─── Login Credentials ─────────────────────────");
    console.log("  Admin  → admin@nestfind.com  / admin123");
    console.log("  User 1 → rahul@example.com   / rahul123");
    console.log("  User 2 → priya@example.com   / priya123");
    console.log("  User 3 → amit@example.com    / amit1234");
    console.log("────────────────────────────────────────────────\n");

    process.exit(0);
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
    process.exit(1);
  }
};

seed();