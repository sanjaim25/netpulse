-- Update schema for existing installations
-- Run this if you already have the database set up

USE network_monitor;

-- Add type column to alerts if it doesn't exist
ALTER TABLE alerts 
ADD COLUMN IF NOT EXISTS type VARCHAR(100) AFTER severity;

-- Create optimizations table if it doesn't exist
CREATE TABLE IF NOT EXISTS optimizations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    priority ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_applied BOOLEAN DEFAULT FALSE,
    INDEX idx_timestamp (timestamp),
    INDEX idx_priority (priority)
);

-- Success message
SELECT 'Schema updated successfully!' AS status;
