const express = require("express");
const noteRoutes = require("./routes/note.routes");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/notes", noteRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ success: true, message: "Notes API is running" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found", data: null });
});

module.exports = app;
