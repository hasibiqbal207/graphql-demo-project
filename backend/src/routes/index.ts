import express from "express";

const router = express.Router();

// Health check endpoint
router.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// API info endpoint
router.get("/", (req, res) => {
  res.status(200).json({
    message: "API v1 is running",
    version: "1.0.0",
    endpoints: {
      health: "/api/v1/health",
    },
  });
});

export default router;
