import asyncHandler from "../middleware/asyncHandler.js";
import Skill from "../models/Skill.js";

const getSkills = asyncHandler(async (_req, res) => {
  const skills = await Skill.find({}).sort({ level: -1, name: 1 });
  res.status(200).json(skills);
});

const createSkill = asyncHandler(async (req, res) => {
  const { name, level } = req.body;

  const skill = await Skill.create({
    name,
    level
  });

  res.status(201).json(skill);
});

const updateSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findById(req.params.id);

  if (!skill) {
    res.status(404);
    throw new Error("Skill not found");
  }

  const { name, level } = req.body;
  if (name !== undefined) skill.name = name;
  if (level !== undefined) skill.level = level;

  const updatedSkill = await skill.save();
  res.status(200).json(updatedSkill);
});

const deleteSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findById(req.params.id);

  if (!skill) {
    res.status(404);
    throw new Error("Skill not found");
  }

  await skill.deleteOne();
  res.status(200).json({ message: "Skill deleted" });
});

export { getSkills, createSkill, updateSkill, deleteSkill };
