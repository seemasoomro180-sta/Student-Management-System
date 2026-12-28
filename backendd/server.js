
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";
import { ObjectId } from "mongodb";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const db = await connectDB();

  const students = db.collection("students");

  app.get("/api/students", async (req, res) => {
    try {
      const data = await students.find().toArray();
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch students" });
    }
  });

  app.post("/api/students", async (req, res) => {
    try {
      const result = await students.insertOne(req.body);

      res.json({
        success: true,
        message: "Student added successfully!",
        id: result.insertedId
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Student not added!"
      });
    }
  });

  app.delete("/api/students/:id", async (req, res) => {
    try {
      await students.deleteOne({
        _id: new ObjectId(req.params.id)
      });

      res.json({ message: "Student deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Delete failed" });
    }
  });

  app.put("/api/students/:id", async (req, res) => {
    try {
      await students.updateOne(
        { _id: new ObjectId(req.params.id) },
        { $set: req.body }
      );

      res.json({
        success: true,
        message: "Student updated successfully!"
      });
    } catch (error) {
      res.status(500).json({ message: "Update failed" });
    }
  });

  const frontendPath = path.resolve(__dirname, "../frontend/dist");

  app.use(express.static(frontendPath));

  app.use((req, res, next) => {
    if (req.method === "GET" && !req.path.startsWith("/api/")) {
      return res.sendFile(path.join(frontendPath, "index.html"));
    }

    next();
  });

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch(console.error);
