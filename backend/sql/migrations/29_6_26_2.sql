-- Removed suspended status from the users table as it is no longer a valid status.

ALTER TABLE users 
DROP CONSTRAINT users_status_check;

ALTER TABLE users 
ADD CONSTRAINT users_status_check 
CHECK (status IN ('active', 'inactive'));