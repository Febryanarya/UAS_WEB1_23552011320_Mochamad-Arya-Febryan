// Authentication Management System - FIXED VERSION
// Untuk UAS Pemrograman Web 1 - JobPortal

class AuthManager {
    constructor() {
        this.STORAGE_KEY = 'jobportal_user';
        this.LOGIN_URL = 'login.html';
        this.DASHBOARD_URL = 'dashboard.html';
        this.INDEX_URL = 'index.html';
        
        // Halaman yang bisa diakses tanpa login
        this.PUBLIC_PAGES = [
            'index.html',
            'login.html',
            'register.html',
            '',
            'forgot-password.html',
            'jobs.html',
            'about.html',
            'contact.html'
        ];
    }
    
    // ========== CORE FUNCTIONS ==========
    
    // Cek apakah user sudah login
    isLoggedIn() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            if (!data) return false;
            
            const userData = JSON.parse(data);
            return userData && userData.token && userData.token.startsWith('token_');
        } catch (e) {
            console.error('Error checking login status:', e);
            return false;
        }
    }
    
    // Ambil data user
    getUserData() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            if (!data) return null;
            
            const userData = JSON.parse(data);
            return userData || null;
        } catch (e) {
            console.error('Error parsing user data:', e);
            return null;
        }
    }
    
    // Login user dengan auto-redirect
    login(userData) {
        try {
            // Validasi data user
            if (!userData || !userData.token || !userData.name) {
                console.error('Invalid user data for login');
                return false;
            }
            
            // Tambah timestamp
            const completeUserData = {
                ...userData,
                loginTime: new Date().toISOString(),
                lastActivity: Date.now()
            };
            
            // Simpan ke localStorage
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(completeUserData));
            localStorage.setItem('isLoggedIn', 'true');
            
            console.log('✅ Login successful for:', userData.name);
            console.log('🔗 Redirecting to:', this.DASHBOARD_URL);
            
            // Redirect otomatis ke dashboard setelah 500ms
            setTimeout(() => {
                window.location.href = this.DASHBOARD_URL;
            }, 500);
            
            return true;
        } catch (error) {
            console.error('❌ Login error:', error);
            return false;
        }
    }
    
    // Logout
    logout(showConfirm = true) {
        if (showConfirm) {
            if (!confirm('Apakah Anda yakin ingin logout?')) {
                return false;
            }
        }
        
        const userName = this.getUserData()?.name || 'User';
        
        // Clear semua storage
        localStorage.removeItem(this.STORAGE_KEY);
        localStorage.removeItem('isLoggedIn');
        sessionStorage.clear();
        
        console.log('👋 Logout:', userName);
        
        // Redirect ke login dengan pesan
        setTimeout(() => {
            window.location.href = this.LOGIN_URL + '?message=Logout berhasil. Sampai jumpa, ' + encodeURIComponent(userName);
        }, 100);
        
        return true;
    }
    
    // ========== PAGE PROTECTION ==========
    
    // Proteksi halaman (jalankan di setiap page)
    protectPage() {
        const currentPage = this.getCurrentPage();
        
        // Jika halaman public, tidak perlu proteksi
        if (this.PUBLIC_PAGES.includes(currentPage)) {
            return true;
        }
        
        // Jika belum login dan mencoba akses halaman protected
        if (!this.isLoggedIn()) {
            const redirectUrl = this.LOGIN_URL + '?redirect=' + encodeURIComponent(window.location.pathname);
            console.log('🔒 Access denied, redirecting to:', redirectUrl);
            
            // Optional: Show alert
            setTimeout(() => {
                alert('⚠️ Anda harus login terlebih dahulu!');
                window.location.href = redirectUrl;
            }, 100);
            
            return false;
        }
        
        return true;
    }
    
    // Redirect jika sudah login (untuk login/register page)
    redirectIfLoggedIn() {
        const currentPage = this.getCurrentPage();
        
        if (this.isLoggedIn() && (currentPage === 'login.html' || currentPage === 'register.html')) {
            console.log('🔄 Already logged in, redirecting to dashboard');
            window.location.href = this.DASHBOARD_URL;
            return false;
        }
        
        return true;
    }
    
    // ========== NAVBAR UPDATER ==========
    
    updateNavbar() {
        try {
            // Cari elemen navbar
            const loginBtn = document.querySelector('a[href="login.html"]');
            const registerBtn = document.querySelector('a[href="register.html"]');
            const userMenu = document.getElementById('userMenu');
            const userNameEl = document.getElementById('userName');
            const userGreeting = document.getElementById('userGreeting');
            
            if (this.isLoggedIn()) {
                const userData = this.getUserData();
                
                // Update Login button menjadi Logout
                if (loginBtn) {
                    loginBtn.innerHTML = '<i class="fas fa-sign-out-alt me-1"></i> Logout';
                    loginBtn.href = '#';
                    loginBtn.onclick = (e) => {
                        e.preventDefault();
                        this.logout();
                    };
                }
                
                // Hide Register button
                if (registerBtn) {
                    registerBtn.style.display = 'none';
                }
                
                // Update user menu
                if (userMenu) {
                    userMenu.style.display = 'block';
                }
                
                if (userNameEl && userData) {
                    userNameEl.textContent = userData.name || userData.npm || userData.email;
                }
                
                if (userGreeting && userData) {
                    const hour = new Date().getHours();
                    let greeting = 'Selamat ';
                    if (hour < 12) greeting += 'Pagi';
                    else if (hour < 15) greeting += 'Siang';
                    else if (hour < 19) greeting += 'Sore';
                    else greeting += 'Malam';
                    
                    userGreeting.textContent = `${greeting}, ${userData.name || userData.npm}`;
                }
                
            } else {
                // User belum login
                if (loginBtn) {
                    loginBtn.innerHTML = '<i class="fas fa-sign-in-alt me-1"></i> Login';
                    loginBtn.href = 'login.html';
                    loginBtn.onclick = null;
                }
                
                if (registerBtn) {
                    registerBtn.style.display = 'inline-block';
                    registerBtn.innerHTML = '<i class="fas fa-user-plus me-1"></i> Register';
                }
                
                if (userMenu) {
                    userMenu.style.display = 'none';
                }
            }
        } catch (error) {
            console.error('Error updating navbar:', error);
        }
    }
    
    // ========== HELPER FUNCTIONS ==========
    
    // Dapatkan nama halaman saat ini
    getCurrentPage() {
        const pathname = window.location.pathname;
        const page = pathname.split('/').pop();
        return page || 'index.html';
    }
    
    // Update activity timestamp
    updateActivity() {
        if (this.isLoggedIn()) {
            const userData = this.getUserData();
            if (userData) {
                userData.lastActivity = Date.now();
                try {
                    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(userData));
                } catch (e) {
                    console.error('Error updating activity:', e);
                }
            }
        }
    }
    
    // Cek session timeout (60 menit)
    checkTimeout() {
        if (!this.isLoggedIn()) return;
        
        const userData = this.getUserData();
        if (!userData || !userData.lastActivity) return;
        
        const idleTime = Date.now() - userData.lastActivity;
        const TIMEOUT = 60 * 60 * 1000; // 60 menit
        
        if (idleTime > TIMEOUT) {
            alert('Sesi Anda telah berakhir karena tidak ada aktivitas. Silakan login kembali.');
            this.logout(false);
        }
    }
    
    // Get auth headers untuk API calls
    getHeaders() {
        const userData = this.getUserData();
        return {
            'Authorization': `Bearer ${userData?.token || ''}`,
            'Content-Type': 'application/json'
        };
    }
    
    // Check if page requires login
    requiresLogin(page) {
        return !this.PUBLIC_PAGES.includes(page);
    }
}

// ========== GLOBAL INITIALIZATION ==========

// Buat instance global
if (typeof window.authManager === 'undefined') {
    window.authManager = new AuthManager();
    console.log('🚀 AuthManager initialized');
}

// Auto-check session timeout setiap 5 menit
if (typeof window.authTimeoutInterval === 'undefined') {
    window.authTimeoutInterval = setInterval(() => {
        if (window.authManager && typeof window.authManager.checkTimeout === 'function') {
            window.authManager.checkTimeout();
        }
    }, 300000); // 5 menit
}

// Update activity pada user interaction
document.addEventListener('DOMContentLoaded', function() {
    // Initialize auth manager
    if (window.authManager) {
        console.log('📄 Page loaded:', window.authManager.getCurrentPage());
        console.log('👤 Logged in:', window.authManager.isLoggedIn());
        
        // 1. Cek akses halaman
        window.authManager.protectPage();
        
        // 2. Redirect jika sudah login (untuk login/register page)
        window.authManager.redirectIfLoggedIn();
        
        // 3. Update navbar jika elemen ada
        setTimeout(() => {
            window.authManager.updateNavbar();
        }, 100);
        
        // 4. Tampilkan pesan welcome jika ada
        const urlParams = new URLSearchParams(window.location.search);
        const message = urlParams.get('message');
        if (message) {
            setTimeout(() => {
                const decodedMessage = decodeURIComponent(message);
                console.log('📨 Message from URL:', decodedMessage);
                alert(decodedMessage);
                
                // Hapus param dari URL tanpa reload
                window.history.replaceState({}, document.title, window.location.pathname);
            }, 500);
        }
        
        // 5. Update activity on user interaction
        document.addEventListener('click', () => {
            window.authManager.updateActivity();
        });
        
        document.addEventListener('keypress', () => {
            window.authManager.updateActivity();
        });
        
        // 6. Add logout event listeners
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('logout-btn') || 
                e.target.closest('.logout-btn')) {
                e.preventDefault();
                window.authManager.logout();
            }
        });
    }
});

// Auto logout on page unload (optional)
window.addEventListener('beforeunload', function() {
    if (window.authManager && window.authManager.isLoggedIn()) {
        window.authManager.updateActivity();
    }
});

// Export for modules (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuthManager;
}