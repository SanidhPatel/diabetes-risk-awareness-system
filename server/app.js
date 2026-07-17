const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const assessmentRoutes = require("./routes/assessmentRoutes");
const wearableRoutes = require("./routes/wearableRoutes");
const userRoutes = require("./routes/userRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/assessments", assessmentRoutes);
app.use("/api/wearable", wearableRoutes);
app.use("/api/users", userRoutes);

// Error handler (must be last)
app.use(errorHandler);

module.exports = app;
