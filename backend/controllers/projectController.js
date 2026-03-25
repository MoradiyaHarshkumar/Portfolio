import asyncHandler from "../middleware/asyncHandler.js";
import Project from "../models/Project.js";

const getProjects = asyncHandler(async (_req, res) => {
  const projects = await Project.find({}).sort({ createdAt: -1 });
  res.status(200).json(projects);
});

const createProject = asyncHandler(async (req, res) => {
  const { title, description, techStack, link, featured } = req.body;
  const image = req.file ? `/uploads/${req.file.filename}` : req.body.image || "";

  const normalizedTechStack = Array.isArray(techStack)
    ? techStack
    : String(techStack || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

  const project = await Project.create({
    title,
    description,
    techStack: normalizedTechStack,
    image,
    link,
    featured: String(featured) === "true" || featured === true
  });

  res.status(201).json(project);
});

const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  const { title, description, techStack, link, featured } = req.body;

  if (title !== undefined) project.title = title;
  if (description !== undefined) project.description = description;
  if (link !== undefined) project.link = link;
  if (featured !== undefined) project.featured = String(featured) === "true" || featured === true;

  if (techStack !== undefined) {
    project.techStack = Array.isArray(techStack)
      ? techStack
      : String(techStack || "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
  }

  if (req.file) {
    project.image = `/uploads/${req.file.filename}`;
  } else if (req.body.image !== undefined) {
    project.image = req.body.image;
  }

  const updatedProject = await project.save();
  res.status(200).json(updatedProject);
});

const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  await project.deleteOne();
  res.status(200).json({ message: "Project deleted" });
});

export { getProjects, createProject, updateProject, deleteProject };
