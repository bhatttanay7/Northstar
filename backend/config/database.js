const { Pool } = require("pg");

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be configured.");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.PGSSL === "true" || process.env.DATABASE_SSL === "true"
    ? { rejectUnauthorized: false }
    : false,
});

module.exports = pool;
