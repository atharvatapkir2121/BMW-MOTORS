<?php
$host = "localhost"; // XAMPP sathi
$user = "root"; // Default user
$password = ""; // Default password
$database = "bmw_db"; // Tuza database nav

$conn = new mysqli($host, $user, $password, $database);

// Connection Check
if ($conn->connect_error) {
    die("Connection Failed: " . $conn->connect_error);
}
?>
