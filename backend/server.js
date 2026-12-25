const path = require("path");
const fs = require("fs");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const pool = require("./config/database");
const authRoutes = require("./routes/authRoutes");
const themeRoutes = require("./routes/themeRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const port = process.env.PORT || 5000;

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL must be configured.");
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must be configured with at least 32 characters.");
}

const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const renderOrigin = process.env.RENDER_EXTERNAL_URL?.trim();
if (renderOrigin && !allowedOrigins.includes(renderOrigin)) allowedOrigins.push(renderOrigin);
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin not allowed by CORS."));
  },
}));
app.use(express.json({ limit: "20kb" }));
app.get("/api/health", (_request, response) => response.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/themes", themeRoutes);
const frontendDist = path.join(__dirname, "..", "frontend", "dist");
if (process.env.NODE_ENV === "production" && fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get("*", (request, response, next) => {
    if (request.path.startsWith("/api/")) return next();
    return response.sendFile(path.join(frontendDist, "index.html"));
  });
}
app.use((request, response) => {
  if (request.path.startsWith("/api/")) {
    return response.status(404).json({ message: "Route not found." });
  }
  return response.status(404).send("Not found.");
});
app.use(errorHandler);

async function initializeDatabase() {
  await pool.query("SELECT 1");
  const schema = fs.readFileSync(path.join(__dirname, "migrations", "schema.sql"), "utf8");
  await pool.query(schema);
}

initializeDatabase()
  .then(() => app.listen(port, () => console.log(`Northstar API listening on PostgreSQL port ${port}`)))
  .catch((error) => {
    console.error("Unable to connect to PostgreSQL:", error.message);
    process.exitCode = 1;
  });
