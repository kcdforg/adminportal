ALTER TABLE `batch_sessions`
    ADD COLUMN `duration_hours` DECIMAL(4,2) NULL AFTER `end_time`;
