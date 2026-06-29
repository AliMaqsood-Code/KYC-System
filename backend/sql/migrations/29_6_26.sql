-- added the heartbeat column to the user_status table to track the last time a user sent a heartbeat signal

ALTER TABLE agent_current_status
ADD COLUMN last_heartbeat_at TIMESTAMPTZ DEFAULT NULL;