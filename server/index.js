const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const Admin = require("./models/Admin");
const Skill = require("./models/Skill");
const Tool = require("./models/Tool");
const Experience = require("./models/Experience");
const Project = require("./models/Project");
const Certificate = require("./models/Certificate");
const Resume = require("./models/Resume");

const JWT_SECRET = process.env.JWT_SECRET || "super_secret_key_change_this";
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/portfolio_admin";
const PORT = process.env.PORT || 5000;

// create app
const app = express();

// CORS configuration
const corsOptions = {
  origin: ["http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000", "http://127.0.0.1:5173"],
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

// middlewares
app.use(cors(corsOptions));
app.use(express.json());

// simple test route
app.get("/", (req, res) => {
  res.send("API is running");
});

// static folder to serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Multer storage for certificates
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "uploads/certificates"));
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, unique + ext);
  },
});

const upload = multer({ storage });

// Multer storage for resumes
const resumeStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "uploads/resumes"));
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, unique + ext);
  },
});

const uploadResume = multer({
  storage: resumeStorage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"));
    }
  },
});

/* ===================== AUTH ===================== */

// simple JWT auth middleware
const requireAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : null;

  if (!token) {
    console.warn("❌ Auth attempt without token");
    return res.status(401).json({ message: "No token, unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== "admin") {
      console.warn("❌ Non-admin token used:", decoded.id);
      return res.status(403).json({ message: "Forbidden" });
    }
    req.adminId = decoded.id;
    console.log("✓ Admin authenticated:", decoded.id);
    next();
  } catch (err) {
    console.error("❌ Token verification failed:", err.message);
    return res.status(401).json({ message: "Invalid token" });
  }
};

// LOGIN route
app.post("/api/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: admin._id, role: "admin" },
      JWT_SECRET,
      { expiresIn: "36500d" }
    );

    res.json({ token });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ===================== SKILLS ===================== */

// get all skills (public)
app.get("/api/skills", async (req, res) => {
  try {
    const skills = await Skill.find().sort({ createdAt: 1 });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: "Error fetching skills" });
  }
});

// create new skill (admin)
app.post("/api/skills", requireAdmin, async (req, res) => {
  try {
    const { name, percent } = req.body;
    
    if (!name || !percent) {
      return res.status(400).json({ message: "Name and percent are required" });
    }

    const skill = await Skill.create({ name, percent });
    console.log("✓ Skill created:", skill._id, name, percent);
    res.status(201).json(skill);
  } catch (err) {
    console.error("❌ Error creating skill:", err.message);
    res.status(500).json({ message: err.message || "Error creating skill" });
  }
});

// update skill (admin)
app.put("/api/skills/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, percent } = req.body;
    const updated = await Skill.findByIdAndUpdate(
      id,
      { name, percent },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error updating skill" });
  }
});

// delete skill (admin)
app.delete("/api/skills/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await Skill.findByIdAndDelete(id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ message: "Error deleting skill" });
  }
});

/* ===================== TOOLS ===================== */

// get all tools (public)
app.get("/api/tools", async (req, res) => {
  try {
    const tools = await Tool.find().sort({ createdAt: 1 });
    res.json(tools);
  } catch (err) {
    res.status(500).json({ message: "Error fetching tools" });
  }
});

// create new tool (admin)
app.post("/api/tools", requireAdmin, async (req, res) => {
  try {
    const { category, name } = req.body;
    
    if (!category || !name) {
      return res.status(400).json({ message: "Category and name are required" });
    }

    const tool = await Tool.create({ category, name });
    console.log("✓ Tool created:", tool._id, category, name);
    res.status(201).json(tool);
  } catch (err) {
    console.error("❌ Error creating tool:", err.message);
    res.status(500).json({ message: err.message || "Error creating tool" });
  }
});

// update tool (admin)
app.put("/api/tools/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { category, name } = req.body;
    const updated = await Tool.findByIdAndUpdate(
      id,
      { category, name },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error updating tool" });
  }
});

// delete tool (admin)
app.delete("/api/tools/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await Tool.findByIdAndDelete(id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ message: "Error deleting tool" });
  }
});

/* ===================== EXPERIENCES ===================== */

// get all experiences (public)
app.get("/api/experiences", async (req, res) => {
  try {
    const exps = await Experience.find().sort({ createdAt: 1 });
    res.json(exps);
  } catch (err) {
    res.status(500).json({ message: "Error fetching experiences" });
  }
});

// create new experience (admin)
app.post("/api/experiences", requireAdmin, async (req, res) => {
  try {
    const { title, company, duration, responsibilities } = req.body;
    const exp = await Experience.create({
      title,
      company,
      duration,
      responsibilities,
    });
    res.status(201).json(exp);
  } catch (err) {
    console.error("Error creating experience:", err);
    res
      .status(400)
      .json({ message: err.message || "Error creating experience" });
  }
});

// update experience (admin)
app.put("/api/experiences/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, company, duration, responsibilities } = req.body;
    const updated = await Experience.findByIdAndUpdate(
      id,
      { title, company, duration, responsibilities },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error updating experience" });
  }
});

// delete experience (admin)
app.delete("/api/experiences/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await Experience.findByIdAndDelete(id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ message: "Error deleting experience" });
  }
});

/* ===================== PROJECTS ===================== */

// get all projects (public)
app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: 1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: "Error fetching projects" });
  }
});

// create new project (admin)
app.post("/api/projects", requireAdmin, async (req, res) => {
  try {
    const { title, subtitle, description, link } = req.body;
    
    if (!title || !subtitle || !description || !link) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const project = await Project.create({
      title,
      subtitle,
      description,
      link,
    });
    console.log("✓ Project created:", project._id, title);
    res.status(201).json(project);
  } catch (err) {
    console.error("❌ Error creating project:", err.message);
    res.status(500).json({ message: err.message || "Error creating project" });
  }
});

// update project (admin)
app.put("/api/projects/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, subtitle, description, link } = req.body;
    const updated = await Project.findByIdAndUpdate(
      id,
      { title, subtitle, description, link },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error updating project" });
  }
});

// delete project (admin)
app.delete("/api/projects/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await Project.findByIdAndDelete(id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ message: "Error deleting project" });
  }
});

/* ===================== CERTIFICATES ===================== */

// upload certificate image (admin)
app.post(
  "/api/certificates/upload",
  requireAdmin,
  upload.single("image"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }
    const imageUrl = `/uploads/certificates/${req.file.filename}`;
    res.status(201).json({ imageUrl });
  }
);

// get all certificates (public, newest first)
app.get("/api/certificates", async (req, res) => {
  try {
    const certs = await Certificate.find().sort({ createdAt: -1 });
    res.json(certs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching certificates" });
  }
});

// create new certificate (admin)
app.post("/api/certificates", requireAdmin, async (req, res) => {
  try {
    const { title, issuer, image, date } = req.body;
    
    if (!title || !issuer || !image || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const cert = await Certificate.create({ title, issuer, image, date });
    console.log("✓ Certificate created:", cert._id, title);
    res.status(201).json(cert);
  } catch (err) {
    console.error("❌ Error creating certificate:", err.message);
    res.status(500).json({ message: err.message || "Error creating certificate" });
  }
});

// update certificate (admin)
app.put("/api/certificates/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, issuer, image, date } = req.body;
    const updated = await Certificate.findByIdAndUpdate(
      id,
      { title, issuer, image, date },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error updating certificate" });
  }
});

// delete certificate (admin)
app.delete("/api/certificates/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await Certificate.findByIdAndDelete(id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ message: "Error deleting certificate" });
  }
});

/* ===================== RESUME ===================== */

const fs = require("fs");

// get current resume (public)
app.get("/api/resume", async (req, res) => {
  try {
    const resume = await Resume.findOne().sort({ createdAt: -1 });
    if (!resume) {
      return res.status(404).json({ message: "No resume found" });
    }
    res.json(resume);
  } catch (err) {
    res.status(500).json({ message: "Error fetching resume" });
  }
});

// download resume file (actual file download with cache busting)
app.get("/api/resume/download", async (req, res) => {
  try {
    const resume = await Resume.findOne().sort({ createdAt: -1 });
    if (!resume) {
      return res.status(404).json({ message: "No resume found" });
    }

    const filePath = path.join(__dirname, "uploads", "resumes", resume.filename);
    
    if (!fs.existsSync(filePath)) {
      console.error("Resume file not found:", filePath);
      return res.status(404).json({ message: "Resume file not found" });
    }

    // Cache busting headers
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${resume.originalName}"`);

    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);

    fileStream.on("error", (err) => {
      console.error("Error streaming resume:", err);
      res.status(500).json({ message: "Error downloading resume" });
    });
  } catch (err) {
    console.error("Resume download error:", err.message);
    res.status(500).json({ message: "Error downloading resume" });
  }
});

// upload new resume (admin)
app.post(
  "/api/resume/upload",
  requireAdmin,
  uploadResume.single("resume"),
  async (req, res) => {
    try {
      console.log("Resume upload request received");
      if (!req.file) {
        console.log("No file provided in request");
        return res.status(400).json({ message: "No file uploaded" });
      }

      console.log("Processing file:", req.file.originalname);

      // Delete old resume from database and filesystem
      const oldResume = await Resume.findOne();
      if (oldResume) {
        console.log("Found old resume, deleting:", oldResume.filename);
        // Correctly join path for deletion
        const oldFilePath = path.join(__dirname, "uploads", "resumes", oldResume.filename);
        try {
          if (fs.existsSync(oldFilePath)) {
            fs.unlinkSync(oldFilePath);
            console.log("Old file deleted from disk");
          }
        } catch (unlinkErr) {
          console.error("Error unlinking old resume:", unlinkErr);
        }
        // Delete old database entry
        await Resume.deleteOne({ _id: oldResume._id });
      }

      // Create new resume entry
      const resumePath = `/uploads/resumes/${req.file.filename}`;
      const newResume = await Resume.create({
        filename: req.file.filename,
        originalName: req.file.originalname,
        path: resumePath,
      });

      console.log("New resume entry created in DB");
      res.status(201).json(newResume);
    } catch (err) {
      console.error("Critical error in resume upload:", err);
      res.status(500).json({ message: err.message || "Error uploading resume" });
    }
  }
);

/* ===================== DB CONNECTION ===================== */

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✓ MongoDB connected to:", MONGO_URI);
    app.listen(PORT, () => {
      console.log("✓ Server running on http://localhost:" + PORT);
      console.log("✓ CORS enabled for:", corsOptions.origin);
      console.log("✓ Environment:", process.env.NODE_ENV || "development");
    });
  })
  .catch((err) => {
    console.error("✗ MongoDB connection error:", err.message);
    process.exit(1);
  });
