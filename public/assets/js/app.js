// =============================
//  PROFIL = AREA PUBLIK
//  Tidak boleh auto-login
// =============================
if (window.location.pathname.includes("profil.html")) {
    sessionStorage.removeItem("logged");
}


// =============================
//  LOGIN
// =============================
document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const npm = document.getElementById("npm").value.trim();
            const pwd = document.getElementById("password").value.trim();

            if (!npm || !pwd) {
                alert("NPM dan Password harus diisi!");
                return;
            }

            if (npm === "20231001" && pwd === "password123") {
                sessionStorage.setItem("logged", "1");
                window.location.href = "menu.html";
            } else {
                alert("Login salah! Periksa kembali.");
            }
        });
    }
});


// =============================
//  REGISTER
// =============================
document.addEventListener("DOMContentLoaded", function () {
    const regForm = document.getElementById("registerForm");

    if (regForm) {
        regForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const nama = document.getElementById("nama").value.trim();
            const npmReg = document.getElementById("npmReg").value.trim();
            const email = document.getElementById("email").value.trim();
            const passReg = document.getElementById("passReg").value.trim();

            if (!nama || !npmReg || !email || !passReg) {
                alert("Semua data wajib diisi!");
                return;
            }

            alert("Registrasi berhasil!");
            window.location.href = "login.html";
        });
    }
});


// =============================
//  Proteksi menu.html (Wajib login)
// =============================
if (window.location.pathname.includes("menu.html")) {
    const logged = sessionStorage.getItem("logged");

    if (logged !== "1") {
        alert("Anda harus login terlebih dahulu!");
        window.location.href = "login.html";
    }
}


// =============================
//  DETAIL dan APPLY = Publik
// =============================
// Tidak perlu proteksi login
