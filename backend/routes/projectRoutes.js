import express from "express";
import { body, param } from "express-validator";

import {
  getProjects,
  createProject,
  updateProject,
  deleteProject
} from "../controllers/projectController.js";
import validateRequest from "../middleware/validateMiddleware.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import upload from "../config/multer.js";

const router = express.Router();

const projectValidation = [
  body("title").trim().escape().isLength({ min: 2 }).withMessage("Title is required"),
  body("description").trim().escape().isLength({ min: 10 }).withMessage("Description must be at least 10 characters"),
  body("link").trim().isURL().withMessage("A valid project link is required")
];

router.get("/", getProjects);

router.post(
  "/",
  protect,
  adminOnly,
  upload.single("image"),
  projectValidation,
  validateRequest,
  createProject
);

router.put(
  "/:id",
  protect,
  adminOnly,
  upload.single("image"),
  [param("id").isMongoId().withMessage("Invalid project id")],
  validateRequest,
  updateProject
);

router.delete(
  "/:id",
  protect,
  adminOnly,
  [param("id").isMongoId().withMessage("Invalid project id")],
  validateRequest,
  deleteProject
);

export default router;
