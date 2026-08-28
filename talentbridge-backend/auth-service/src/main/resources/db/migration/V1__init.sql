CREATE TABLE users (
    id            VARCHAR(36)  NOT NULL,
    email         VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NULL,
    full_name     VARCHAR(255) NULL,
    role          VARCHAR(20)  NOT NULL,
    provider      VARCHAR(20)  NOT NULL,
    provider_id   VARCHAR(255) NULL,
    avatar_url    VARCHAR(512) NULL,
    created_at    TIMESTAMP    NOT NULL,
    updated_at    TIMESTAMP    NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_users_email UNIQUE (email),
    CONSTRAINT uk_users_provider_id UNIQUE (provider, provider_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_users_role ON users (role);
