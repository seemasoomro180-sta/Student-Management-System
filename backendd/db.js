import "dotenv/config";


import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URI);

async function connectDB() {
  await client.connect();

  console.log("MongoDB Connected");

  return client.db("student_management");
}

export default connectDB;