import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Project from "./models/Project.js";
import Skill from "./models/Skill.js";
import User from "./models/User.js";

dotenv.config();

const seed = async () => {
  await connectDB();

  await Promise.all([Project.deleteMany(), Skill.deleteMany()]);

  await Skill.insertMany([
    { name: "JavaScript", level: 90 },
    { name: "Next.js", level: 86 },
    { name: "React.js", level: 84 },
    { name: "Node.js", level: 82 },
    { name: "Express.js", level: 82 },
    { name: ".NET", level: 78 },
    { name: "PHP", level: 80 },
    { name: "MySQL", level: 85 },
    { name: "MongoDB", level: 80 },
    { name: "REST APIs", level: 88 }
  ]);

  await Project.insertMany([
    {
      title: "CARS24 Marketplace",
      description: "Production-style full-stack marketplace with vehicle listings, user interactions, secure authentication, and booking workflow.",
      techStack: ["Next.js", ".NET", "MongoDB", "REST APIs"],
      image: "",
      link: "https://github.com/HarshMoradiya111",
      featured: true
    },
    {
      title: "EcomSphere",
      description: "E-commerce system with admin product management, cart and checkout flow, and order tracking.",
      techStack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      image: "",
      link: "https://github.com/HarshMoradiya111",
      featured: false
    }
  ]);

  const existingAdmin = await User.findOne({ email: process.env.ADMIN_EMAIL });
  if (!existingAdmin) {
    await User.create({
      name: process.env.ADMIN_NAME || "Portfolio Admin",
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: "admin"
    });
  }

  console.log("Seed completed successfully");
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
