-- Create database
CREATE DATABASE IF NOT EXISTS network_monitor;
USE network_monitor;

-- Traffic data table
CREATE TABLE IF NOT EXISTS traffic_data (
    id INT AUTO_INCREMENT PRIMARY KEY,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    bandwidth DECIMAL(10, 2) NOT NULL,
    latency DECIMAL(10, 2) NOT NULL,
    packet_loss DECIMAL(5, 2) NOT NULL,
    node VARCHAR(50) NOT NULL,
    INDEX idx_timestamp (timestamp),
    INDEX idx_node (node)
);

-- Alerts table
CREATE TABLE IF NOT EXISTS alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    message TEXT NOT NULL,
    severity ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
    type VARCHAR(100),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_read BOOLEAN DEFAULT FALSE,
    INDEX idx_timestamp (timestamp),
    INDEX idx_severity (severity)
);

-- Optimizations table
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

-- Insert sample data
INSERT INTO traffic_data (bandwidth, latency, packet_loss, node) VALUES
(75.5, 45.2, 1.2, 'Node-1'),
(82.3, 52.8, 2.1, 'Node-2'),
(68.9, 38.5, 0.8, 'Node-3'),
(91.2, 78.3, 3.5, 'Node-4'),
(55.7, 32.1, 0.5, 'Node-5'),
(88.4, 65.9, 2.8, 'Node-1'),
(72.1, 48.6, 1.5, 'Node-2'),
(95.8, 85.2, 4.2, 'Node-3'),
(63.5, 41.7, 1.1, 'Node-4'),
(79.6, 56.4, 2.3, 'Node-5');

-- Insert sample alerts
INSERT INTO alerts (message, severity) VALUES
('High bandwidth usage detected on Node-4', 'critical'),
('Latency spike on Node-3', 'high'),
('Packet loss increasing on Node-1', 'medium');
