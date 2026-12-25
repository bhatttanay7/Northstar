const express = require("express");
const pool = require("../config/database");
const authenticate = require("../middleware/authenticate");

const router = express.Router();
const colorPattern = /^#[0-9a-fA-F]{6}$/;
const allowedCategories = ["Calm", "Warm", "Vibrant", "Minimal"];
const editableFields = {
  name: "name",
  description: "description",
  category: "category",
  primaryColor: "primary_color",
  secondaryColor: "secondary_color",
  accentColor: "accent_color",
  surfaceColor: "surface_color",
  textColor: "text_color",
};
const themeColumns = `id AS "_id", owner_id AS "owner", name, description, category,
  primary_color AS "primaryColor", secondary_color AS "secondaryColor", accent_color AS "accentColor",
  surface_color AS "surfaceColor", text_color AS "textColor",
  is_active AS "isActive", created_at AS "createdAt", updated_at AS "updatedAt"`;

function isValidId(id) {
  return /^\d+$/.test(id) && Number(id) > 0;
}

function validateTheme(body) {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (name.length < 1 || name.length > 48) return "Theme name must be between 1 and 48 characters.";
  if (body.description !== undefined && (typeof body.description !== "string" || body.description.length > 120)) return "Description must be 120 characters or fewer.";
  if (body.category !== undefined && !allowedCategories.includes(body.category)) return "Choose a valid theme mood.";
  for (const field of ["primaryColor", "secondaryColor", "accentColor", "surfaceColor", "textColor"]) {
    if (!colorPattern.test(body[field] || "")) return `Enter a valid ${field.replace("Color", "").toLowerCase()} color.`;
  }
  return null;
}

function formatTheme(row) {
  return {
    ...row,
    _id: row._id ?? row.id,
    owner: row.owner ?? row.owner_id,
    primaryColor: row.primaryColor ?? row.primarycolor,
    secondaryColor: row.secondaryColor ?? row.secondarycolor,
    accentColor: row.accentColor ?? row.accentcolor,
    surfaceColor: row.surfaceColor ?? row.surfacecolor,
    textColor: row.textColor ?? row.textcolor,
    isActive: Boolean(row.isActive ?? row.isactive),
    createdAt: row.createdAt ?? row.createdat,
    updatedAt: row.updatedAt ?? row.updatedat,
  };
}

router.use(authenticate);

router.get("/", async (request, response, next) => {
  try {
    const { rows: themes } = await pool.query(
      `SELECT ${themeColumns} FROM themes WHERE owner_id = $1 ORDER BY updated_at DESC`,
      [request.userId],
    );
    return response.json(themes.map(formatTheme));
  } catch (error) {
    return next(error);
  }
});

router.post("/", async (request, response, next) => {
  try {
    const message = validateTheme(request.body);
    if (message) return response.status(400).json({ message });
    const values = [
      request.userId,
      request.body.name.trim(),
      request.body.description || "",
      request.body.category || "Calm",
      request.body.primaryColor,
      request.body.secondaryColor,
      request.body.accentColor,
      request.body.surfaceColor,
      request.body.textColor,
    ];
    const { rows } = await pool.query(
      `INSERT INTO themes
        (owner_id, name, description, category, primary_color, secondary_color, accent_color, surface_color, text_color)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id`,
      values,
    );
    const result = await pool.query(
      `SELECT ${themeColumns} FROM themes WHERE id = $1 AND owner_id = $2`,
      [rows[0].id, request.userId],
    );
    return response.status(201).json(formatTheme(result.rows[0]));
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", async (request, response, next) => {
  try {
    if (!isValidId(request.params.id)) return response.status(400).json({ message: "Invalid theme id." });
    const message = validateTheme(request.body);
    if (message) return response.status(400).json({ message });
    const fields = Object.keys(editableFields).filter((field) => request.body[field] !== undefined);
    if (!fields.length) return response.status(400).json({ message: "Provide at least one theme field to update." });
    const values = fields.map((field) => field === "name" ? request.body[field].trim() : request.body[field]);
    const assignmentsPg = fields.map((field, index) => `${editableFields[field]} = $${index + 1}`).join(", ");
    const result = await pool.query(
      `UPDATE themes SET ${assignmentsPg}, updated_at = NOW() WHERE id = $${fields.length + 1} AND owner_id = $${fields.length + 2}`,
      [...values, request.params.id, request.userId],
    );
    if (result.rowCount === 0) {
      const existing = await pool.query(
        "SELECT id FROM themes WHERE id = $1 AND owner_id = $2",
        [request.params.id, request.userId],
      );
      if (!existing.rowCount) return response.status(404).json({ message: "Theme not found." });
    }
    const rows = await pool.query(
      `SELECT ${themeColumns} FROM themes WHERE id = $1 AND owner_id = $2`,
      [request.params.id, request.userId],
    );
    return response.json(formatTheme(rows.rows[0]));
  } catch (error) {
    return next(error);
  }
});

router.patch("/:id/activate", async (request, response, next) => {
  if (!isValidId(request.params.id)) return response.status(400).json({ message: "Invalid theme id." });
  let connection;
  try {
    connection = await pool.connect();
    await connection.query("BEGIN");
    await connection.query(
      "UPDATE themes SET is_active = FALSE, updated_at = NOW() WHERE owner_id = $1",
      [request.userId],
    );
    const selected = await connection.query(
      "UPDATE themes SET is_active = TRUE, updated_at = NOW() WHERE id = $1 AND owner_id = $2",
      [request.params.id, request.userId],
    );
    if (selected.rowCount === 0) {
      await connection.query("ROLLBACK");
      return response.status(404).json({ message: "Theme not found." });
    }
    await connection.query("COMMIT");
    const rows = await connection.query(
      `SELECT ${themeColumns} FROM themes WHERE id = $1 AND owner_id = $2`,
      [request.params.id, request.userId],
    );
    return response.json(formatTheme(rows.rows[0]));
  } catch (error) {
    if (connection) await connection.query("ROLLBACK");
    return next(error);
  } finally {
    connection?.release();
  }
});

router.delete("/:id", async (request, response, next) => {
  try {
    if (!isValidId(request.params.id)) return response.status(400).json({ message: "Invalid theme id." });
    const result = await pool.query(
      "DELETE FROM themes WHERE id = $1 AND owner_id = $2",
      [request.params.id, request.userId],
    );
    if (result.rowCount === 0) return response.status(404).json({ message: "Theme not found." });
    return response.status(204).end();
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
