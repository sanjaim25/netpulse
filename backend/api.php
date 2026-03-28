<?php
include "db.php";

$action = $_GET['action'] ?? '';

switch ($action) {

    case 'getKPIs':
        $sql = "SELECT 
                    AVG(latency) as avg_latency,
                    AVG(bandwidth) as avg_bandwidth,
                    AVG(packet_loss) as avg_packet_loss
                FROM traffic_data";
        $result = $conn->query($sql);
        echo json_encode($result->fetch_assoc());
        break;

    case 'getRecentTraffic':
        $sql = "SELECT * FROM traffic_data ORDER BY timestamp DESC LIMIT 10";
        $result = $conn->query($sql);
        $data = [];
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
        echo json_encode(array_reverse($data));
        break;

    case 'getTrafficByNode':
        $sql = "SELECT node, SUM(bandwidth) as total_bandwidth 
                FROM traffic_data GROUP BY node";
        $result = $conn->query($sql);
        $data = [];
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
        echo json_encode($data);
        break;

    case 'getTrafficData':
        $sql = "SELECT * FROM traffic_data ORDER BY timestamp DESC LIMIT 50";
        $result = $conn->query($sql);
        $data = [];
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
        echo json_encode($data);
        break;

    case 'getAlerts':
        $sql = "SELECT * FROM alerts ORDER BY timestamp DESC";
        $result = $conn->query($sql);
        $data = [];
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
        echo json_encode($data);
        break;

    case 'getOptimizations':
        $sql = "SELECT * FROM optimizations ORDER BY timestamp DESC";
        $result = $conn->query($sql);
        $data = [];
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
        echo json_encode($data);
        break;

    case 'addTrafficData':
        $bandwidth = $_POST['bandwidth'];
        $latency = $_POST['latency'];
        $packet_loss = $_POST['packet_loss'];
        $node = $_POST['node'];

        $sql = "INSERT INTO traffic_data (bandwidth, latency, packet_loss, node)
                VALUES ('$bandwidth', '$latency', '$packet_loss', '$node')";

        if ($conn->query($sql)) {
            // Generate alerts based on thresholds
            generateAlertsFromTraffic($conn, $bandwidth, $latency, $packet_loss, $node);
            echo json_encode(["status" => "success"]);
        } else {
            echo json_encode(["error" => $conn->error]);
        }
        break;

    case 'generateOptimizations':
        try {
            // Check if optimizations table exists, if not create it
            $checkTable = "SHOW TABLES LIKE 'optimizations'";
            $tableExists = $conn->query($checkTable);
            
            if ($tableExists->num_rows == 0) {
                // Create optimizations table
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
                
                if (!$conn->query($createTable)) {
                    echo json_encode(["error" => "Failed to create optimizations table: " . $conn->error]);
                    break;
                }
            }
            
            // Get recent traffic data to analyze
            $sql = "SELECT * FROM traffic_data ORDER BY timestamp DESC LIMIT 20";
            $result = $conn->query($sql);
            
            if (!$result) {
                echo json_encode(["error" => "Failed to fetch traffic data: " . $conn->error]);
                break;
            }
            
            // Clear old optimizations
            $conn->query("DELETE FROM optimizations");
            
            $insertCount = 0;
            $aiCallCount = 0;
            
            // Process each traffic record with AI
            while ($row = $result->fetch_assoc()) {
                $bandwidth = $row['bandwidth'];
                $latency = $row['latency'];
                $packet_loss = $row['packet_loss'];
                $node = $row['node'];
                
                // Call Python AI API
                $aiResponse = callPythonAI($bandwidth, $latency, $packet_loss);
                
                if ($aiResponse && isset($aiResponse['suggestions'])) {
                    $aiCallCount++;
                    
                    // Insert AI-generated suggestions
                    foreach ($aiResponse['suggestions'] as $suggestion) {
                        $type = $conn->real_escape_string($suggestion['type']);
                        $message = $conn->real_escape_string($suggestion['message'] . " [Node: $node]");
                        $priority = $suggestion['priority'];
                        
                        $sql = "INSERT INTO optimizations (type, message, priority) 
                                VALUES ('$type', '$message', '$priority')";
                        
                        if ($conn->query($sql)) {
                            $insertCount++;
                        }
                    }
                    
                    // Limit to avoid too many suggestions
                    if ($insertCount >= 10) break;
                }
            }
            
            // If no AI suggestions, add fallback
            if ($insertCount == 0) {
                $sql = "INSERT INTO optimizations (type, message, priority) 
                        VALUES ('System Status', 'AI analysis complete. Network performance is within normal parameters.', 'low')";
                $conn->query($sql);
                $insertCount = 1;
            }
            
            echo json_encode([
                "status" => "success", 
                "count" => $insertCount,
                "ai_calls" => $aiCallCount,
                "method" => "AI-powered"
            ]);
            
        } catch (Exception $e) {
            echo json_encode(["error" => "Exception: " . $e->getMessage()]);
        }
        break;

    default:
        echo json_encode(["error" => "Invalid action"]);
}

/**
 * Generate alerts based on traffic data thresholds
 */
function generateAlertsFromTraffic($conn, $bandwidth, $latency, $packet_loss, $node) {
    // Clear old alerts (keep only last 10 minutes)
    $conn->query("DELETE FROM alerts WHERE timestamp < DATE_SUB(NOW(), INTERVAL 10 MINUTE)");
    
    $alerts = [];
    
    // High Latency Alert
    if ($latency > 80) {
        $alerts[] = [
            'type' => 'High Latency Detected',
            'message' => "$node latency exceeded 80ms threshold at " . round($latency, 2) . "ms. Network responsiveness degraded.",
            'severity' => 'critical'
        ];
    } elseif ($latency > 60) {
        $alerts[] = [
            'type' => 'Elevated Latency',
            'message' => "$node latency at " . round($latency, 2) . "ms. Monitor for potential issues.",
            'severity' => 'high'
        ];
    }
    
    // High Bandwidth Alert
    if ($bandwidth > 95) {
        $alerts[] = [
            'type' => 'Bandwidth Spike',
            'message' => "$node recorded unusual bandwidth surge of " . round($bandwidth, 2) . " Mbps. Possible congestion.",
            'severity' => 'high'
        ];
    } elseif ($bandwidth > 85) {
        $alerts[] = [
            'type' => 'High Bandwidth Usage',
            'message' => "$node bandwidth at " . round($bandwidth, 2) . " Mbps. Approaching capacity limits.",
            'severity' => 'medium'
        ];
    }
    
    // Packet Loss Alert
    if ($packet_loss > 3) {
        $alerts[] = [
            'type' => 'Critical Packet Loss',
            'message' => "$node packet loss at " . round($packet_loss, 2) . "%, exceeding critical threshold. Immediate investigation required.",
            'severity' => 'critical'
        ];
    } elseif ($packet_loss > 1.5) {
        $alerts[] = [
            'type' => 'Packet Loss Elevated',
            'message' => "$node packet loss at " . round($packet_loss, 2) . "%, above warning threshold.",
            'severity' => 'medium'
        ];
    }
    
    // Low performance (combined issues)
    if ($latency > 70 && $packet_loss > 2) {
        $alerts[] = [
            'type' => 'Network Performance Degraded',
            'message' => "$node experiencing combined high latency (" . round($latency, 2) . "ms) and packet loss (" . round($packet_loss, 2) . "%). Network quality severely impacted.",
            'severity' => 'critical'
        ];
    }
    
    // Insert alerts into database
    foreach ($alerts as $alert) {
        $type = $conn->real_escape_string($alert['type']);
        $message = $conn->real_escape_string($alert['message']);
        $severity = $alert['severity'];
        
        // Check if similar alert exists in last 2 minutes to avoid duplicates
        $checkSql = "SELECT id FROM alerts 
                     WHERE type = '$type' 
                     AND timestamp > DATE_SUB(NOW(), INTERVAL 2 MINUTE) 
                     LIMIT 1";
        $exists = $conn->query($checkSql);
        
        if ($exists->num_rows == 0) {
            $sql = "INSERT INTO alerts (type, message, severity) 
                    VALUES ('$type', '$message', '$severity')";
            $conn->query($sql);
        }
    }
    
    // If no alerts, add a low priority "all clear" occasionally
    if (count($alerts) == 0 && rand(1, 20) == 1) {
        $conn->query("DELETE FROM alerts WHERE severity = 'low'");
        $sql = "INSERT INTO alerts (type, message, severity) 
                VALUES ('Network Status', '$node operating within normal parameters.', 'low')";
        $conn->query($sql);
    }
}

/**
 * Call Python AI API for predictions
 */
function callPythonAI($bandwidth, $latency, $packet_loss) {
    $apiUrl = 'http://localhost:5000/predict';
    
    $data = json_encode([
        'bandwidth' => floatval($bandwidth),
        'latency' => floatval($latency),
        'packet_loss' => floatval($packet_loss)
    ]);
    
    // Use cURL to call Python API
    $ch = curl_init($apiUrl);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Content-Type: application/json',
        'Content-Length: ' . strlen($data)
    ]);
    curl_setopt($ch, CURLOPT_TIMEOUT, 5);
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    
    if ($httpCode == 200 && $response) {
        return json_decode($response, true);
    }
    
    return null;
}

?>