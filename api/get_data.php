<?php
include "connection.php";

// Jika mengambil detail (pakai ID)
if(isset($_GET['id'])){
    $id = $_GET['id'];
    $q = $conn->query("SELECT * FROM informasi WHERE id=$id");
    echo json_encode(["status"=>"success", "data"=>$q->fetch_assoc()]);
    exit;
}

// Jika mengambil semua data
$q = $conn->query("SELECT * FROM informasi");
$data = [];

while($row = $q->fetch_assoc()){
    $data[] = $row;
}

echo json_encode(["status"=>"success", "data"=>$data]);
?>
