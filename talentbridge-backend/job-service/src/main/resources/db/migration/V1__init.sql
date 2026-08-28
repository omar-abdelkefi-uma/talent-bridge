CREATE TABLE jobs (
    id           VARCHAR(36)  NOT NULL,
    title        VARCHAR(255) NOT NULL,
    company      VARCHAR(255) NOT NULL,
    location     VARCHAR(150) NULL,
    remote       BOOLEAN      NOT NULL DEFAULT FALSE,
    description  LONGTEXT     NULL,
    salary_min   INT          NULL,
    salary_max   INT          NULL,
    recruiter_id VARCHAR(36)  NOT NULL,
    posted_at    TIMESTAMP    NOT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_jobs_recruiter_id ON jobs (recruiter_id);

CREATE TABLE job_applications (
    id         VARCHAR(36) NOT NULL,
    job_id     VARCHAR(36) NOT NULL,
    seeker_id  VARCHAR(36) NOT NULL,
    status     VARCHAR(20) NOT NULL,
    source     VARCHAR(20) NOT NULL,
    applied_at TIMESTAMP   NOT NULL,
    updated_at TIMESTAMP   NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_application_job_seeker UNIQUE (job_id, seeker_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_applications_seeker_id ON job_applications (seeker_id);
CREATE INDEX idx_applications_job_id ON job_applications (job_id);
