import express from "express";
import { body } from "express-validator";

import { submitContactMessage, getContactMessages } from "../controllers/contactController.js";
import validateRequest from "../middleware/validateMiddleware.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/",
  [
    body("name").trim().escape().isLength({ min: 2 }).withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("message")
      .trim()
      .escape()
      .isLength({ min: 10, max: 2000 })
      .withMessage("Message must be between 10 and 2000 characters")
  ],
  validateRequest,
  submitContactMessage
);

router.get("/", protect, adminOnly, getContactMessages);

export default router;
