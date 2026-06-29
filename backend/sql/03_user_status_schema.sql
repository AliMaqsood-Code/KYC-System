CREATE TYPE agent_status_enum AS ENUM (
    'online',
    'idle', 
    'busy',
    'lunch',
    'break',
    'offline',
    'training'
);

CREATE TABLE agent_current_status (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    status agent_status_enum NOT NULL DEFAULT 'offline',
    is_available BOOLEAN NOT NULL DEFAULT false,
    last_heartbeat_at TIMESTAMPTZ DEFAULT NULL,
    queue_type VARCHAR(20) DEFAULT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE agent_availability (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status agent_status_enum NOT NULL,
    queue_type VARCHAR(20) DEFAULT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
