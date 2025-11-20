# 🖥️ **Fitur Website (Project 1)**

## ✔ 1. Halaman Publik (profil.html)
- Tampilan modern (Glassmorphism + Dark Mode)
- Visi, Misi, Tentang Kami
- Lowongan terbaru (PREVIEW)
- User belum login hanya bisa lihat detail

## ✔ 2. Halaman Login
- Validasi menggunakan JavaScript (IF, sesuai instruksi UAS)
- Jika berhasil → masuk ke `menu.html`
- Jika gagal → menampilkan alert error

## ✔ 3. Halaman Register
- Validasi form lengkap
- Setelah berhasil → redirect ke login

## ✔ 4. Menu Utama (Setelah Login)
- Hanya bisa diakses setelah login (`sessionStorage`)
- Search lowongan
- Filter kategori
- Tombol logout
- Akses ke riwayat lamaran

## ✔ 5. Detail Lowongan
- Mengambil data dari database via API GET
- Bisa Apply (harus login)

## ✔ 6. Apply Lowongan
- Form lengkap: Nama, Email, HP, CV, Alasan
- Notifikasi sukses (Toast)
- Save ke localStorage
- Redirect ke **Lamaran Saya**

## ✔ 7. Riwayat Lamaran (lamaran-saya.html)
- Menampilkan semua lamaran yang pernah dikirim
- Bisa Hapus Satu
- Bisa Hapus Semua
- Disimpan di localStorage

## ✔ 8. Sistem Login (sessionStorage)
- Login disimpan menggunakan sessionStorage
- Logout menghapus session
- Menu hanya bisa dibuka jika user sudah login


Hasil Tampilan ada di paling bawah


---

# ⚙️ **Fitur API (Project 2)**
| Fungsi            | File               | Metode |            Deskripsi          |
|-------------------|--------------------|--------|-------------------------------|
| **READ**          | get_data.php       | GET    | Ambil data 1 lowongan / semua |
| **CREATE/UPDATE** | insup_data.php     | POST   | Tambah / Update data          |
| **DELETE**        | delete_data.php    | POST   | Hapus lowongan berdasarkan ID |

---
# 📜 **Contoh Hasil Uji API (Bruno)**

## 🔵 **GET — Ambil Semua Data**
GET http://localhost/jobportal/api/get_data.php
## 🖼️ Tampilan Get all Data
![GET All Data](public/images/alldata.png)

## 🔵 **GET — Ambil Detail by ID**
GET http://localhost/jobportal/api/get_data.php?id=1
## 🖼️ Tampilan Detail by ID
![DETAIL BY ID](public/images/detailapi.png)


## 🟢 **POST — Insert Data**
POST http://localhost/jobportal/api/insup_data.php
Body: form-urlencoded
judul: Example
ringkasan: contoh ringkasan
isi: detail data
penulis: Admin
tanggal: 2025-01-10
## 🖼️ Tampilan Insert Data
![Insert Data](public/images/insertdataapi.png)

## 🟠 **DELETE — Hapus Data**
POST http://localhost/jobportal/api/delete_data.php
Body: form-urlencoded
id: 1
## 🖼️ Tampilan Delete
![Insert Data](public/images/deletedatapi.png)

## 🟣 **UPDATE DATA**

POST http://localhost/jobportal/api/insup_data.php

Body (WAJIB ada id):

json :{
  "id": "1",
  "judul": "Judul Baru",
  "ringkasan": "Ringkasan Baru",
  "isi": "Isi konten yang diperbarui",
  "penulis": "PT Contoh",
  "tanggal": "2025-01-14"
}

Response:{
  "status": "success",
  "message": "Updated"
}
## 🖼️ Tampilan Update Data
![Insert Data](public/images/updatedataapi.png)


# 🗄️ **Database**
Gunakan file SQL berikut:

✔ **jobportal_db.sql**  
Berisi tabel:

id (PRIMARY KEY, AUTO_INCREMENT)
judul
ringkasan
isi
penulis
tanggal


---

# ▶️ **Cara Menjalankan Project**
1. Copy folder `jobportal` ke:
C:/xampp/htdocs/
2. Jalankan **XAMPP → Apache + MySQL**
3. Import database:
   - Buka phpMyAdmin
   - Buat database `jobportal_db`
   - Import `jobportal_db.sql`
4. Buka website: http://localhost/jobportal/profil.html

---

# 🔐 **Akun Login Ujian**
Gunakan akun UAS 
NPM : 20231001
Password: password123


## 🔵 Tampilan Web JobPortal
## 🖼️ Tampilan ProfilWeb
![PofilWeb](public/images/profil.png)

## 🖼️ Tampilan Login
![login](public/images/login.png)

## 🖼️ Tampilan Register
![Register](public/images/register.png)

## 🖼️ Tampilan Menu
![Menu](public/images/menu.png)
![Menu](public/images/menu2.png)

## 🖼️ Tampilan Detail
![Detail](public/images/detailweb.png)

## 🖼️ Tampilan Apply
![Apply](public/images/apply.png)

## 🖼️ Tampilan Lamaran Saya
![Lamaran saya](public/images/lamaran%20saya.png)