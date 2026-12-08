ALTER TABLE `student_batches`
    ADD COLUMN `schedule_type` ENUM('flexible', 'fixed') NOT NULL DEFAULT 'flexible' AFTER `batch_name`;
