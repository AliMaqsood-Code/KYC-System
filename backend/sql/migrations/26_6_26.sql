-- Password Reset Required Column added in users table
ALTER TABLE users ADD COLUMN password_reset_required BOOLEAN NOT NULL DEFAULT false;