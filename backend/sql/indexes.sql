-- User table indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);

-- User sessions table indexes
CREATE INDEX idx_sessions_user_id    ON user_sessions(user_id);
CREATE INDEX idx_sessions_token_hash ON user_sessions(token_hash);
CREATE INDEX idx_sessions_expires_at ON user_sessions(expires_at);

-- User Status table indexes
CREATE INDEX idx_agent_current_status_available ON agent_current_status(is_available) WHERE is_available = true;
CREATE INDEX idx_agent_current_status_queue ON agent_current_status(queue_type) WHERE queue_type IS NOT NULL;

-- User Availability table indexes
CREATE INDEX idx_agent_availability_user_id ON agent_availability(user_id);
CREATE INDEX idx_agent_availability_created_at ON agent_availability(created_at);
CREATE INDEX idx_agent_availability_user_created ON agent_availability(user_id, created_at DESC);

-- Clients table indexes
CREATE INDEX idx_clients_email ON clients(email);
CREATE INDEX idx_clients_status ON clients(status);

-- Client sessions table indexes
CREATE INDEX idx_client_sessions_client_id  ON client_sessions(client_id);
CREATE INDEX idx_client_sessions_token_hash ON client_sessions(token_hash);
CREATE INDEX idx_client_sessions_expires_at ON client_sessions(expires_at);