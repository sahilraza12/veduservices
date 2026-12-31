import express from "express";
import cors from "cors";
import enquiryRoutes from "./routes/enquiry.routes.js";
import adminRoutes from "./routes/admin.routes.js";

const app = express();

const configuredOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        configuredOrigins.includes(origin) ||
        /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
      ) {
        callback(null, true);
        return;
      }

      callback(new Error("Origin not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "V-Edu API is running" });
});

// Routes
app.use("/api/v1/enquiries", enquiryRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/enquiries", enquiryRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    errors: err.errors || [],
  });
});

export { app };
