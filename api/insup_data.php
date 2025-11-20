<?php
include "connection.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? "";
$judul = $data["judul"];
$ringkasan = $data["ringkasan"];
$isi = $data["isi"];
$penulis = $data["penulis"];
$tanggal = $data["tanggal"];

if($id == ""){
    // INSERT
    $conn->query("INSERT INTO informasi(judul, ringkasan, isi, penulis, tanggal)
    VALUES ('$judul', '$ringkasan', '$isi', '$penulis', '$tanggal')");
    echo json_encode(["status"=>"success", "message"=>"Inserted"]);
} else {
    // UPDATE
    $conn->query("UPDATE informasi SET 
        judul='$judul',
        ringkasan='$ringkasan',
        isi='$isi',
        penulis='$penulis',
        tanggal='$tanggal'
    WHERE id=$id");
    echo json_encode(["status"=>"success", "message"=>"Updated"]);
}
?>
