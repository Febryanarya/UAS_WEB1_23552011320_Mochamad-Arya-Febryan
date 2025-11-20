<?php
include "connection.php";

parse_str(file_get_contents("php://input"), $_DELETE);

$id = $_DELETE['id'];

$conn->query("DELETE FROM informasi WHERE id=$id");

echo json_encode(["status"=>"success", "message"=>"Deleted"]);
?>
