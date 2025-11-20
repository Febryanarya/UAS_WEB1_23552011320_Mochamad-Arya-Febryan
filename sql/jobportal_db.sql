-- Database untuk Job Portal
CREATE DATABASE IF NOT EXISTS jobportal_db;
USE jobportal_db;

-- Tabel informasi lowongan
CREATE TABLE IF NOT EXISTS informasi (
    id INT(11) NOT NULL AUTO_INCREMENT,
    judul VARCHAR(255),
    ringkasan TEXT,
    isi LONGTEXT,
    penulis VARCHAR(255),
    tanggal DATE,
    PRIMARY KEY (id)
);

-- Data dummy
INSERT INTO informasi (judul, ringkasan, isi, penulis, tanggal) VALUES
('Frontend Developer', 'Membangun UI web modern', 'Jobdesk lengkap frontend developer di perusahaan PT Web Maju.', 'PT Web Maju', '2025-01-01'),
('Magang Data Analyst', 'Magang untuk mahasiswa', 'Mengolah data perusahaan dan membuat laporan mingguan.', 'PT Data Indo', '2025-01-10'),
('UI/UX Designer', 'Membuat desain aplikasi', 'Deskripsi lengkap UI/UX Designer termasuk research dan prototype.', 'Admin', '2025-01-20');
