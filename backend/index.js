require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const TestRecord = require("./models/TestRecord");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home API
app.get("/", (req, res) => {
  res.send("Backend is running successfully!");
});

// POST API - Save data to MongoDB
app.post("/api/test", async (req, res) => {
  try {
    const { name, message } = req.body;

    const record = await TestRecord.create({
      name,
      message
    });

    res.status(201).json({
      success: true,
      message: "Data saved successfully!",
      data: record
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET API - Retrieve data from MongoDB
app.get("/api/test", async (req, res) => {
  try {
    const records = await TestRecord.find();

    res.status(200).json({
      success: true,
      count: records.length,
      data: records
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Start server after MongoDB connects
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();