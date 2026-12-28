import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";
import { ObjectId } from "mongodb";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

async function startServer() {

  const db = await connectDB();

  const students = db.collection("students");

 

  app.get("/api/students", async (req, res) => {
    const data = await students.find().toArray();

    res.json(data);
  });



app.post("/api/students", async (req, res) => {

  try {

    console.log("POST API Called!");
    console.log("Received Data:", req.body);

    const student = req.body;

    const result = await students.insertOne(student);

    console.log("Student Inserted:", result.insertedId);

    res.json({
      success: true,
      message: "Student added successfully!",
      id: result.insertedId
    });

  } catch (error) {

    console.log("POST API Error:", error);

    res.status(500).json({
      success: false,
      message: "Student not added!"
    });

  }

});



app.delete("/api/students/:id", async (req, res) => {
  const id = req.params.id;

  const result = await students.deleteOne({
    _id: new ObjectId(id)
  });

  res.json({
    message: "Student deleted successfully"
  });
});

app.put("/api/students/:id", async (req, res) => {

  const id = req.params.id;

  const updatedData = req.body;

  await students.updateOne(
    { _id: new ObjectId(id) },
    { $set: updatedData }
  );

  res.json({
    success: true,
    message: "Student updated successfully!"
  });

});

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();