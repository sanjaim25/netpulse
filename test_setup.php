<?php
/**
 * Test Setup Script
 * Verifies installation and configuration of the Network Monitor application
 */

header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Network Monitor - Setup Test</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            color: #fff;
            padding: 20px;
            min-height: 100vh;
        }
        .container {
            max-width: 900px;
            margin: 0 auto;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            border-radius: 15px;
            padding: 30px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }
        h1 {
            text-align: center;
            margin-bottom: 30px;
            font-size: 2.5em;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        }
        .test-section {
            background: rgba(255, 255, 255, 0.05);
            border-radius: 10px;
            padding: 20px;
            margin-bottom: 20px;
            border-left: 4px solid #4CAF50;
        }
        .test-section.error {
            border-left-color: #f44336;
        }
        .test-section.warning {
            border-left-color: #ff9800;
        }
        h2 {
            margin-bottom: 15px;
            font-size: 1.5em;
        }
        .status {
            display: inline-block;
            padding: 5px 15px;
            border-radius: 20px;
            font-weight: bold;
            margin-left: 10px;
            font-size: 0.9em;
        }
        .status.pass {
            background: #4CAF50;
        }
        .status.fail {
            background: #f44336;
        }
        .status.warning {
            background: #ff9800;
        }
        .info {
            margin: 10px 0;
            padding: 10px;
            background: rgba(0, 0, 0, 0.2);
            border-radius: 5px;
        }
        .info strong {
            color: #4fc3f7;
        }
        ul {
            margin: 10px 0 10px 20px;
        }
        li {
            margin: 5px 0;
        }
        .summary {
            text-align: center;
            font-size: 1.2em;
            margin-top: 30px;
            padding: 20px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 10px;
        }
        .btn {
            display: inline-block;
            padding: 12px 30px;
            background: #4CAF50;
            color: white;
            text-decoration: none;
            border-radius: 25px;
            margin: 10px;
            transition: all 0.3s;
        }
        .btn:hover {
            background: #45a049;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🔧 Network Monitor Setup Test</h1>

<?php
$allPassed = true;
$warnings = 0;

// Test 1: PHP Version
echo '<div class="test-section">';
echo '<h2>1. PHP Version Check</h2>';
$phpVersion = phpversion();
$phpOk = version_compare($phpVersion, '7.4.0', '>=');
echo '<div class="info"><strong>Current Version:</strong> ' . $phpVersion . ' ';
echo '<span class="status ' . ($phpOk ? 'pass' : 'fail') . '">' . ($phpOk ? 'PASS' : 'FAIL') . '</span></div>';
if (!$phpOk) {
    echo '<p>⚠️ PHP 7.4 or higher is recommended.</p>';
    $allPassed = false;
}
echo '</div>';

// Test 2: Required PHP Extensions
echo '<div class="test-section">';
echo '<h2>2. PHP Extensions</h2>';
$requiredExtensions = ['mysqli', 'json', 'mbstring'];
$extensionStatus = true;
echo '<ul>';
foreach ($requiredExtensions as $ext) {
    $loaded = extension_loaded($ext);
    echo '<li>' . $ext . ' <span class="status ' . ($loaded ? 'pass' : 'fail') . '">' . ($loaded ? 'LOADED' : 'MISSING') . '</span></li>';
    if (!$loaded) {
        $extensionStatus = false;
        $allPassed = false;
    }
}
echo '</ul>';
echo '</div>';

// Test 3: Database Connection
echo '<div class="test-section';
$dbFile = __DIR__ . '/backend/db.php';
$dbConnected = false;
$dbMessage = '';

if (file_exists($dbFile)) {
    include_once $dbFile;
    if (isset($conn) && $conn) {
        if ($conn->connect_error) {
            echo ' error">';
            echo '<h2>3. Database Connection <span class="status fail">FAIL</span></h2>';
            $dbMessage = 'Connection failed: ' . $conn->connect_error;
            $allPassed = false;
        } else {
            echo '">';
            echo '<h2>3. Database Connection <span class="status pass">PASS</span></h2>';
            $dbConnected = true;
            $dbMessage = 'Successfully connected to database: ' . $conn->server_info;
            
            // Check if tables exist
            $tables = ['traffic_data', 'alerts', 'optimizations'];
            $tablesExist = true;
            echo '<div class="info"><strong>Tables Check:</strong></div><ul>';
            foreach ($tables as $table) {
                $result = $conn->query("SHOW TABLES LIKE '$table'");
                $exists = $result && $result->num_rows > 0;
                echo '<li>' . $table . ' <span class="status ' . ($exists ? 'pass' : 'fail') . '">' . ($exists ? 'EXISTS' : 'MISSING') . '</span></li>';
                if (!$exists) {
                    $tablesExist = false;
                }
            }
            echo '</ul>';
            
            if (!$tablesExist) {
                echo '<p>⚠️ Some tables are missing. Please import database/schema.sql</p>';
                $warnings++;
            }
        }
    } else {
        echo ' error">';
        echo '<h2>3. Database Connection <span class="status fail">FAIL</span></h2>';
        $dbMessage = 'Database connection object not created';
        $allPassed = false;
    }
} else {
    echo ' error">';
    echo '<h2>3. Database Connection <span class="status fail">FAIL</span></h2>';
    $dbMessage = 'db.php file not found at: ' . $dbFile;
    $allPassed = false;
}
echo '<div class="info">' . $dbMessage . '</div>';
echo '</div>';

// Test 4: File Structure
echo '<div class="test-section">';
echo '<h2>4. File Structure</h2>';
$requiredFiles = [
    'backend/db.php',
    'backend/api.php',
    'backend/index.php',
    'frontend/index.html',
    'frontend/script.js',
    'frontend/style.css',
    'database/schema.sql',
    'ml-model/predict.py',
    'ml-model/train.py',
    'ml-model/requirements.txt'
];
$filesOk = true;
echo '<ul>';
foreach ($requiredFiles as $file) {
    $exists = file_exists(__DIR__ . '/' . $file);
    echo '<li>' . $file . ' <span class="status ' . ($exists ? 'pass' : 'fail') . '">' . ($exists ? 'EXISTS' : 'MISSING') . '</span></li>';
    if (!$exists) {
        $filesOk = false;
        $allPassed = false;
    }
}
echo '</ul>';
echo '</div>';

// Test 5: Python & ML Model
echo '<div class="test-section';
$pythonOk = false;
$modelExists = file_exists(__DIR__ . '/ml-model/model.pkl');

// Try to check Python
$pythonVersion = shell_exec('python --version 2>&1');
if ($pythonVersion) {
    $pythonOk = true;
    echo '">';
    echo '<h2>5. Python & ML Model <span class="status ' . ($modelExists ? 'pass' : 'warning') . '">' . ($modelExists ? 'PASS' : 'WARNING') . '</span></h2>';
    echo '<div class="info"><strong>Python:</strong> ' . trim($pythonVersion) . '</div>';
} else {
    echo ' warning">';
    echo '<h2>5. Python & ML Model <span class="status warning">WARNING</span></h2>';
    echo '<div class="info">Python not detected or not in PATH</div>';
    $warnings++;
}

echo '<div class="info"><strong>Model File (model.pkl):</strong> ';
if ($modelExists) {
    echo '<span class="status pass">EXISTS</span>';
} else {
    echo '<span class="status warning">MISSING</span> - Run "python train.py" in ml-model directory';
    $warnings++;
}
echo '</div>';
echo '</div>';

// Test 6: Write Permissions
echo '<div class="test-section">';
echo '<h2>6. Directory Permissions</h2>';
$mlModelDir = __DIR__ . '/ml-model';
$writable = is_writable($mlModelDir);
echo '<div class="info"><strong>ml-model directory:</strong> ';
echo '<span class="status ' . ($writable ? 'pass' : 'warning') . '">' . ($writable ? 'WRITABLE' : 'READ-ONLY') . '</span></div>';
if (!$writable) {
    echo '<p>⚠️ Directory should be writable to save trained models</p>';
    $warnings++;
}
echo '</div>';

// Summary
echo '<div class="summary">';
if ($allPassed && $warnings == 0) {
    echo '<h2 style="color: #4CAF50;">✅ All Tests Passed!</h2>';
    echo '<p>Your Network Monitor is ready to use.</p>';
    echo '<a href="frontend/index.html" class="btn">Launch Dashboard</a>';
} elseif ($allPassed && $warnings > 0) {
    echo '<h2 style="color: #ff9800;">⚠️ Setup Complete with Warnings</h2>';
    echo '<p>' . $warnings . ' warning(s) detected. The application should work but some features may be limited.</p>';
    echo '<a href="frontend/index.html" class="btn">Launch Dashboard</a>';
} else {
    echo '<h2 style="color: #f44336;">❌ Setup Incomplete</h2>';
    echo '<p>Please fix the errors above before using the application.</p>';
    echo '<a href="README.md" class="btn" style="background: #2196F3;">View Setup Guide</a>';
}
echo '<br><a href="test_setup.php" class="btn" style="background: #607D8B;">Rerun Tests</a>';
echo '</div>';
?>

    </div>
</body>
</html>
