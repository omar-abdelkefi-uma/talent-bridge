CREATE TABLE notifications (
    id         VARCHAR(36)  NOT NULL,
    user_id    VARCHAR(36)  NOT NULL,
    type       VARCHAR(50)  NOT NULL,
    message    VARCHAR(1000) NOT NULL,
    is_read    BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP    NOT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_notifications_user_id ON notifications (user_id);

CREATE TABLE messages (
    id           VARCHAR(36) NOT NULL,
    sender_id    VARCHAR(36) NOT NULL,
    recipient_id VARCHAR(36) NOT NULL,
    content      VARCHAR(4000) NOT NULL,
    sent_at      TIMESTAMP   NOT NULL,
    read_at      TIMESTAMP   NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_messages_sender_id ON messages (sender_id);
CREATE INDEX idx_messages_recipient_id ON messages (recipient_id);

CREATE TABLE feed_posts (
    id           VARCHAR(36) NOT NULL,
    author_id    VARCHAR(36) NOT NULL,
    content      VARCHAR(3000) NOT NULL,
    likes_count  INT NOT NULL DEFAULT 0,
    created_at   TIMESTAMP   NOT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_feed_posts_created_at ON feed_posts (created_at);
