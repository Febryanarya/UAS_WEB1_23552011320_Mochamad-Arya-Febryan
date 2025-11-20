<?php
$conn = new mysqli("localhost", "root", "", "jobportal_db");

// Cek koneksi
if($conn->connect_error){
    die("Connection failed: " . $conn->connect_error);
}
?>
