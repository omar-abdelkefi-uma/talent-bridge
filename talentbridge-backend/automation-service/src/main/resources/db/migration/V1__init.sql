CREATE TABLE automation_runs (
    id           VARCHAR(36) NOT NULL,
    user_id      VARCHAR(36) NOT NULL,
    status       VARCHAR(20) NOT NULL,
    started_at   TIMESTAMP   NOT NULL,
    completed_at TIMESTAMP   NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_automation_runs_user_id ON automation_runs (user_id);

CREATE TABLE automation_steps (
    id          VARCHAR(36) NOT NULL,
    run_id      VARCHAR(36) NOT NULL,
    name        VARCHAR(100) NOT NULL,
    detail      TEXT NULL,
    status      VARCHAR(20) NOT NULL,
    occurred_at TIMESTAMP NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_automation_steps_run FOREIGN KEY (run_id) REFERENCES automation_runs (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_automation_steps_run_id ON automation_steps (run_id);
