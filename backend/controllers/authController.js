import asyncHandler from "../middleware/asyncHandler.js";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user || user.role !== "admin") {
    res.status(401);
    throw new Error("Invalid admin credentials");
  }

  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    res.status(401);
    throw new Error("Invalid admin credentials");
  }

  res.status(200).json({
    message: "Login successful",
    token: generateToken(user._id),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

const bootstrapAdmin = asyncHandler(async (_req, res) => {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
    res.status(500);
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be configured");
  }

  const existingAdmin = await User.findOne({ role: "admin" });
  if (existingAdmin) {
    res.status(400);
    throw new Error("Admin already exists");
  }

  const admin = await User.create({
    name: process.env.ADMIN_NAME || "Portfolio Admin",
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
    role: "admin"
  });

  res.status(201).json({
    message: "Admin created",
    admin: {
      id: admin._id,
      email: admin.email,
      role: admin.role
    }
  });
});

export { loginAdmin, bootstrapAdmin };
