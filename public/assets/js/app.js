// Authentication Management System untuk JobPortal

class AuthManager {
    constructor() {
        this.STORAGE_KEY = 'jobportal_user';
        this.LOGIN_URL = 'login.html';
        this.INDEX_URL = 'index.html';
        this.DASHBOARD_URL = 'dashboard.html';
        
        // Public pages (bisa diakses tanpa login)
        this.PUBLIC_PAGES = [
            'index.html',
            'login.html',
            'register.html',
            'tentang.html',
            ''
        ];
        
        // Session timeout (24 jam dalam milidetik)
        this.SESSION_TIMEOUT = 24 * 60 * 60 * 1000;
    }
    
    // Cek apakah user sudah login
    isLoggedIn() {
        const userData = this.getUserData();
        if (!userData) return false;
        
        // Cek session timeout
        if (userData.loginTime) {
            const loginTime = new Date(userData.loginTime).getTime();
            const currentTime = new Date().getTime();
            
            if (currentTime - loginTime > this.SESSION_TIMEOUT) {
                // Session expired
                this.logout();
                return false;
            }
            
            // Auto-refresh session jika sudah 12 jam
            if (currentTime - loginTime > (this.SESSION_TIMEOUT / 2)) {
                this.refreshSession();
            }
        }
        
        return userData !== null && userData.token !== undefined;
    }
    
    // Ambil data user dari localStorage
    getUserData() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            if (!data) return null;
            
            return JSON.parse(data);
        } catch (error) {
            console.error('Error parsing user data:', error);
            return null;
        }
    }
    
    // Simpan data login
    login(userData) {
        const userDataWithTime = {
            ...userData,
            loginTime: new Date().toISOString(),
            lastActive: new Date().toISOString()
        };
        
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(userDataWithTime));
        
        // Dispatch custom event untuk update UI
        window.dispatchEvent(new CustomEvent('authStateChanged', { 
            detail: { loggedIn: true, userData: userDataWithTime }
        }));
        
        return userDataWithTime;
    }
    
    // Refresh session timestamp
    refreshSession() {
        const userData = this.getUserData();
        if (userData) {
            userData.lastActive = new Date().toISOString();
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(userData));
        }
    }
    
    // Logout user
    logout() {
        // Simpan redirect URL sebelum logout
        const currentPage = window.location.pathname.split('/').pop();
        if (!this.PUBLIC_PAGES.includes(currentPage)) {
            sessionStorage.setItem('redirectAfterLogout', currentPage);
        }
        
        // Clear storage
        localStorage.removeItem(this.STORAGE_KEY);
        sessionStorage.removeItem('redirectAfterLogin');
        
        // Dispatch custom event
        window.dispatchEvent(new CustomEvent('authStateChanged', { 
            detail: { loggedIn: false }
        }));
        
        // Redirect ke index
        window.location.href = this.INDEX_URL;
    }
    
    // Cek akses halaman
    checkPageAccess(currentPage = null) {
        if (!currentPage) {
            currentPage = window.location.pathname.split('/').pop();
        }
        
        const isPublicPage = this.PUBLIC_PAGES.includes(currentPage);
        
        // Jika halaman tidak public DAN user belum login
        if (!isPublicPage && !this.isLoggedIn()) {
            // Simpan halaman yang dituju untuk redirect setelah login
            sessionStorage.setItem('redirectAfterLogin', currentPage);
            
            // Redirect ke login dengan parameter
            const redirectUrl = `${this.LOGIN_URL}?redirect=${encodeURIComponent(currentPage)}`;
            window.location.href = redirectUrl;
            return false;
        }
        
        // Jika sudah login dan mengakses login/register page
        if (this.isLoggedIn() && (currentPage === 'login.html' || currentPage === 'register.html')) {
            // Redirect ke dashboard atau halaman sebelumnya
            const redirectUrl = sessionStorage.getItem('redirectAfterLogin') || this.DASHBOARD_URL;
            sessionStorage.removeItem('redirectAfterLogin');
            window.location.href = redirectUrl;
            return false;
        }
        
        return true;
    }
    
    // Update navbar berdasarkan login status
    updateNavbar() {
        const isLoggedIn = this.isLoggedIn();
        const userData = this.getUserData();
        
        // Update auth button
        const authButton = document.getElementById('authButton');
        if (authButton) {
            if (isLoggedIn) {
                authButton.innerHTML = '<i class="fas fa-sign-out-alt me-1"></i> Logout';
                authButton.href = '#';
                authButton.onclick = (e) => {
                    e.preventDefault();
                    this.logout();
                };
            } else {
                authButton.innerHTML = '<i class="fas fa-sign-in-alt me-1"></i> Login';
                authButton.href = 'login.html';
                authButton.onclick = null;
            }
        }
        
        // Update register button
        const registerButton = document.getElementById('registerButton');
        if (registerButton) {
            registerButton.style.display = isLoggedIn ? 'none' : 'block';
        }
        
        // Update user menu
        const userMenu = document.getElementById('userMenu');
        if (userMenu) {
            userMenu.style.display = isLoggedIn ? 'flex' : 'none';
            
            // Update user info jika ada
            if (isLoggedIn && userData) {
                const userNameElements = document.querySelectorAll('#userName');
                userNameElements.forEach(el => {
                    if (el && (userData.name || userData.email)) {
                        el.textContent = userData.name || userData.email;
                    }
                });
            }
        }
        
        // Update welcome message jika ada
        const welcomeElements = document.querySelectorAll('.welcome-user');
        if (isLoggedIn && userData && welcomeElements.length > 0) {
            welcomeElements.forEach(el => {
                el.textContent = `Selamat datang, ${userData.name || userData.email}!`;
            });
        }
    }
    
    // Cek jika ada redirect URL setelah login
    getRedirectUrl() {
        return sessionStorage.getItem('redirectAfterLogin') || this.DASHBOARD_URL;
    }
    
    // Clear redirect URL
    clearRedirectUrl() {
        sessionStorage.removeItem('redirectAfterLogin');
    }
    
    // Simpan job yang ingin dilihat untuk redirect setelah login
    setJobToViewAfterLogin(jobId) {
        sessionStorage.setItem('viewJobAfterLogin', jobId);
    }
    
    // Ambil job yang ingin dilihat setelah login
    getJobToViewAfterLogin() {
        const jobId = sessionStorage.getItem('viewJobAfterLogin');
        sessionStorage.removeItem('viewJobAfterLogin');
        return jobId;
    }
}

// Buat instance global
window.authManager = new AuthManager();

// Listen untuk auth changes (untuk sync antar tab)
window.addEventListener('storage', function(e) {
    if (e.key === 'jobportal_user') {
        window.dispatchEvent(new CustomEvent('authStateChanged'));
    }
});

// Listen untuk auth state changes
window.addEventListener('authStateChanged', function() {
    // Update navbar jika ada di halaman
    if (window.authManager) {
        window.authManager.updateNavbar();
    }
});

// Auto refresh session setiap 5 menit jika user aktif
setInterval(() => {
    if (window.authManager && window.authManager.isLoggedIn()) {
        window.authManager.refreshSession();
    }
}, 5 * 60 * 1000); // 5 menit

// Track user activity untuk refresh session
document.addEventListener('mousemove', () => {
    if (window.authManager && window.authManager.isLoggedIn()) {
        window.authManager.refreshSession();
    }
});

document.addEventListener('keypress', () => {
    if (window.authManager && window.authManager.isLoggedIn()) {
        window.authManager.refreshSession();
    }
});