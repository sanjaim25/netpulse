<?php
$host = "localhost";
$user = "root";
$password = "";  // Default XAMPP password (empty)
$dbname = "network_monitor";  // Database name

$conn = new mysqli($host, $user, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>