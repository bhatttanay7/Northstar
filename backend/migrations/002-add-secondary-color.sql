ALTER TABLE themes
  ADD COLUMN secondary_color CHAR(7) NOT NULL DEFAULT '#344137' AFTER primary_color;
