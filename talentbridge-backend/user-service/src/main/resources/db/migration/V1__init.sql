CREATE TABLE user_profiles (
    user_id     VARCHAR(36)  NOT NULL,
    email       VARCHAR(255) NULL,
    full_name   VARCHAR(255) NULL,
    role        VARCHAR(20)  NOT NULL,
    headline    VARCHAR(150) NULL,
    bio         VARCHAR(2000) NULL,
    location    VARCHAR(150) NULL,
    phone       VARCHAR(30)  NULL,
    avatar_url  VARCHAR(512) NULL,
    created_at  TIMESTAMP    NOT NULL,
    updated_at  TIMESTAMP    NOT NULL,
    PRIMARY KEY (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE resumes (
    user_id      VARCHAR(36) NOT NULL,
    content_json LONGTEXT    NULL,
    file_name    VARCHAR(255) NULL,
    updated_at   TIMESTAMP   NOT NULL,
    PRIMARY KEY (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE cover_letters (
    id           VARCHAR(36)  NOT NULL,
    user_id      VARCHAR(36)  NOT NULL,
    job_title    VARCHAR(255) NULL,
    company_name VARCHAR(255) NULL,
    content      LONGTEXT     NULL,
    created_at   TIMESTAMP    NOT NULL,
    updated_at   TIMESTAMP    NOT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_cover_letters_user_id ON cover_letters (user_id);
