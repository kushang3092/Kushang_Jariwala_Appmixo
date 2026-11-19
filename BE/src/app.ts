import express from "express";
import cors from "cors";

import reviewRoutes from "../src/routes/review.routes.js";

import errorMiddleware from "../src/middlewares/error.middleware.js";
import notFoundMiddleware from "../src/middlewares/not-found.middleware.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

const app = express();

// Global middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Review Moderation API is running",
  });
});

// API routes
app.use("/api/reviews", reviewRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// 404 handler
app.use(notFoundMiddleware);

// Centralized error handler (must be last)
app.use(errorMiddleware);

export default app;