-- One physical MySQL container, one logical database per service (database-per-service pattern).
CREATE DATABASE IF NOT EXISTS talentbridge_auth CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS talentbridge_user CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS talentbridge_job CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS talentbridge_automation CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS talentbridge_notification CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'talentbridge'@'%' IDENTIFIED BY 'talentbridge';
GRANT ALL PRIVILEGES ON talentbridge_auth.* TO 'talentbridge'@'%';
GRANT ALL PRIVILEGES ON talentbridge_user.* TO 'talentbridge'@'%';
GRANT ALL PRIVILEGES ON talentbridge_job.* TO 'talentbridge'@'%';
GRANT ALL PRIVILEGES ON talentbridge_automation.* TO 'talentbridge'@'%';
GRANT ALL PRIVILEGES ON talentbridge_notification.* TO 'talentbridge'@'%';
FLUSH PRIVILEGES;
