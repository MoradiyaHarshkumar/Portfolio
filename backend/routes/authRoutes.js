import express from "express";
import { body } from "express-validator";

import { loginAdmin, bootstrapAdmin } from "../controllers/authController.js";
import validateRequest from "../middleware/validateMiddleware.js";

const router = express.Router();

router.post(
  "/login",
  [
    body("email").trim().isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("password").trim().isLength({ min: 6 }).withMessage("Password must be at least 6 characters")
  ],
  validateRequest,
  loginAdmin
);

router.post("/bootstrap-admin", bootstrapAdmin);

export default router;
