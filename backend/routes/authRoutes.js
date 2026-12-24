const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/database");

const router = express.Router();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const starterThemes = [
  { name: "Sunday morning", description: "Soft sage and warm sunlight.", category: "Calm", primaryColor: "#758779", secondaryColor: "#344137", accentColor: "#D4A373", surfaceColor: "#F5F2EB", textColor: "#252923", isActive: true },
  { name: "After hours", description: "A quieter, more considered kind of bold.", category: "Vibrant", primaryColor: "#7168A7", secondaryColor: "#332F4B", accentColor: "#DE927D", surfaceColor: "#F0EEF6", textColor: "#29263C" },
  { name: "First light", description: "A fresh start with a little warmth.", category: "Warm", primaryColor: "#CA7863", secondaryColor: "#49332E", accentColor: "#E6BB72", surfaceColor: "#FAF3E9", textColor: "#3B3029" },
];

function createSession(user) {
  const token = jwt.sign({ sub: String(user.id) }, process.env.JWT_SECRET, { expiresIn: "7d" });
  return {
    token,
    user: { id: String(user.id), name: user.name, email: user.email },
  };
}

router.post("/register", async (request, response, next) => {
  const name = typeof request.body.name === "string" ? request.body.name.trim() : "";
  const email = typeof request.body.email === "string" ? request.body.email.trim().toLowerCase() : "";
  const password = typeof request.body.password === "string" ? request.body.password : "";
  if (name.length < 2 || name.length > 60) return response.status(400).json({ message: "Name must be between 2 and 60 characters." });
  if (!emailPattern.test(email) || email.length > 254) return response.status(400).json({ message: "Enter a valid email address." });
  if (password.length < 8 || password.length > 72) return response.status(400).json({ message: "Password must be between 8 and 72 characters." });

  let connection;
  try {
    connection = await pool.connect();
    await connection.query("BEGIN");
    const passwordHash = await bcrypt.hash(password, 12);
    const { rows } = await connection.query(
      "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id",
      [name, email, passwordHash],
    );
    const user = { id: rows[0].id, name, email };
    for (const theme of starterThemes) {
      await connection.query(
        `INSERT INTO themes
          (owner_id, name, description, category, primary_color, secondary_color, accent_color, surface_color, text_color, is_active)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [user.id, theme.name, theme.description, theme.category, theme.primaryColor, theme.secondaryColor, theme.accentColor, theme.surfaceColor, theme.textColor, Boolean(theme.isActive)],
      );
    }
    await connection.query("COMMIT");
    return response.status(201).json(createSession(user));
  } catch (error) {
    if (connection) await connection.query("ROLLBACK");
    if (error.code === "23505") return response.status(409).json({ message: "An account with that email already exists." });
    return next(error);
  } finally {
    connection?.release();
  }
});

router.post("/login", async (request, response, next) => {
  try {
    const email = typeof request.body.email === "string" ? request.body.email.trim().toLowerCase() : "";
    const password = typeof request.body.password === "string" ? request.body.password : "";
    if (!emailPattern.test(email) || !password) return response.status(400).json({ message: "Enter your email and password." });
    const { rows: users } = await pool.query(
      "SELECT id, name, email, password_hash AS \"passwordHash\" FROM users WHERE email = $1 LIMIT 1",
      [email],
    );
    const user = users[0];
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return response.status(401).json({ message: "That email and password don't match." });
    }
    return response.json(createSession(user));
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
