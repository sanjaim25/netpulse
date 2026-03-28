<?php
/**
 * Quick Setup Script for Optimizations Table
 * Run this file once to create the optimizations table
 */

include 'backend/db.php';

echo "<!DOCTYPE html>
<html>
<head>
    <title>Setup Optimizations Table</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background: #f5f5f5;
        }
        .success {
            background: #d4edda;
            color: #155724;
            padding: 15px;
            border-radius: 5px;
            border: 1px solid #c3e6cb;
        }
        .error {
            background: #f8d7da;
            color: #721c24;
            padding: 15px;
            border-radius: 5px;
            border: 1px solid #f5c6cb;
        }
        .info {
            background: #d1ecf1;
            color: #0c5460;
            padding: 15px;
            border-radius: 5px;
            border: 1px solid #bee5eb;
        }
        h1 {
            color: #333;
        }
        .btn {
            display: inline-block;
            padding: 10px 20px;
            background: #007bff;
            color: white;
            text-decoration: none;
            border-radius: 5px;
            margin-top: 20px;
        }
        .btn:hover {
            background: #0056b3;
        }
    </style>
</head>
<body>
    <h1>Setup Optimizations Table</h1>";

// Check if table exists
$checkTable = "SHOW TABLES LIKE 'optimizations'";
$result = $conn->query($checkTable);

if ($result->num_rows > 0) {
    echo "<div class='info'>
        <strong>ℹ️ Table Already Exists</strong><br>
        The 'optimizations' table already exists in your database.
    </div>";
    
    // Show table structure
    $describe = $conn->query("DESCRIBE optimizations");
    echo "<h2>Table Structure:</h2>";
    echo "<table border='1' cellpadding='10' style='border-collapse: collapse; width: 100%;'>";
    echo "<tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th><th>Default</th></tr>";
    while ($row = $describe->fetch_assoc()) {
        echo "<tr>";
        echo "<td>{$row['Field']}</td>";
        echo "<td>{$row['Type']}</td>";
        echo "<td>{$row['Null']}</td>";
        echo "<td>{$row['Key']}</td>";
        echo "<td>{$row['Default']}</td>";
        echo "</tr>";
    }
    echo "</table>";
    
} else {
    // Create the table
    $createTable = "CREATE TABLE optimizations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        type VARCHAR(100) NOT NULL,
        message TEXT NOT NULL,
        priority ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        is_applied BOOLEAN DEFAULT FALSE,
        INDEX idx_timestamp (timestamp),
        INDEX idx_priority (priority)
    )";
    
    if ($conn->query($createTable)) {
        echo "<div class='success'>
            <strong>✅ Success!</strong><br>
            The 'optimizations' table has been created successfully.
        </div>";
        
        // Insert a test optimization
        $testInsert = "INSERT INTO optimizations (type, message, priority) 
                      VALUES ('Setup Complete', 'Optimizations table created successfully. You can now use the AI Optimization feature.', 'low')";
        
        if ($conn->query($testInsert)) {
            echo "<div class='success' style='margin-top: 10px;'>
                <strong>✅ Test Record Added</strong><br>
                A test optimization has been added to verify the table is working.
            </div>";
        }
        
    } else {
        echo "<div class='error'>
            <strong>❌ Error</strong><br>
            Failed to create table: " . $conn->error . "
        </div>";
    }
}

// Check if alerts table has type column
$checkAlerts = $conn->query("SHOW COLUMNS FROM alerts LIKE 'type'");
if ($checkAlerts->num_rows == 0) {
    echo "<div class='info' style='margin-top: 20px;'>
        <strong>ℹ️ Updating Alerts Table</strong><br>
        Adding 'type' column to alerts table...
    </div>";
    
    $addColumn = "ALTER TABLE alerts ADD COLUMN type VARCHAR(100) AFTER severity";
    if ($conn->query($addColumn)) {
        echo "<div class='success' style='margin-top: 10px;'>
            <strong>✅ Alerts Table Updated</strong><br>
            The 'type' column has been added to the alerts table.
        </div>";
    } else {
        echo "<div class='error' style='margin-top: 10px;'>
            <strong>⚠️ Warning</strong><br>
            Could not add 'type' column: " . $conn->error . "
        </div>";
    }
}

echo "
    <h2>Next Steps:</h2>
    <ol>
        <li>Go to your dashboard</li>
        <li>Navigate to 'AI Optimization' page</li>
        <li>Click 'Generate Suggestions' button</li>
        <li>View AI-powered recommendations</li>
    </ol>
    
    <a href='frontend/index.html' class='btn'>Open Dashboard</a>
    <a href='test_setup.php' class='btn' style='background: #28a745;'>Run Full Test</a>
    
</body>
</html>";

$conn->close();
?>
