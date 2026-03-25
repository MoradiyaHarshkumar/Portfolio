import express from "express";
import { body, param } from "express-validator";

import { getSkills, createSkill, updateSkill, deleteSkill } from "../controllers/skillController.js";
import validateRequest from "../middleware/validateMiddleware.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getSkills);

router.post(
  "/",
  protect,
  adminOnly,
  [
    body("name").trim().escape().isLength({ min: 2 }).withMessage("Skill name is required"),
    body("level").isInt({ min: 1, max: 100 }).withMessage("Level must be between 1 and 100")
  ],
  validateRequest,
  createSkill
);

router.put(
  "/:id",
  protect,
  adminOnly,
  [
    param("id").isMongoId().withMessage("Invalid skill id"),
    body("name").optional().trim().escape().isLength({ min: 2 }).withMessage("Skill name is too short"),
    body("level").optional().isInt({ min: 1, max: 100 }).withMessage("Level must be between 1 and 100")
  ],
  validateRequest,
  updateSkill
);

router.delete(
  "/:id",
  protect,
  adminOnly,
  [param("id").isMongoId().withMessage("Invalid skill id")],
  validateRequest,
  deleteSkill
);

export default router;
