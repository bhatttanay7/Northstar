CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(60) NOT NULL,
  email VARCHAR(254) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS themes (
  id SERIAL PRIMARY KEY,
  owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(48) NOT NULL,
  description VARCHAR(120) NOT NULL DEFAULT '',
  category VARCHAR(16) NOT NULL DEFAULT 'Calm' CHECK (category IN ('Calm', 'Warm', 'Vibrant', 'Minimal')),
  primary_color CHAR(7) NOT NULL,
  secondary_color CHAR(7) NOT NULL DEFAULT '#344137',
  accent_color CHAR(7) NOT NULL,
  surface_color CHAR(7) NOT NULL,
  text_color CHAR(7) NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE themes
  ADD COLUMN IF NOT EXISTS secondary_color CHAR(7) NOT NULL DEFAULT '#344137';

CREATE INDEX IF NOT EXISTS idx_themes_owner_updated ON themes (owner_id, updated_at DESC);
