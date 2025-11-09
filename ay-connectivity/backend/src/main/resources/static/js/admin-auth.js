// Admin Authentication Protection
class AdminAuthProtection {
    static init() {
        // Check if user is authenticated
        if (!this.isAuthenticated()) {
            this.redirectToLogin();
            return false;
        }
        return true;
    }
    
    static isAuthenticated() {
        const isLoggedIn = localStorage.getItem('adminLoggedIn');
        const loginTime = localStorage.getItem('adminLoginTime');
        
        if (isLoggedIn !== 'true' || !loginTime) {
            return false;
        }
        
        const now = Date.now();
        const sessionAge = now - parseInt(loginTime);
        const maxAge = 24 * 60 * 60 * 1000; // 24 hours
        
        if (sessionAge >= maxAge) {
            this.logout();
            return false;
        }
        
        return true;
    }
    
    static redirectToLogin() {
        alert('Access denied. Please login to access the admin panel.');
        window.location.href = 'login.html';
    }
    
    static logout() {
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('adminLoginTime');
        window.location.href = '../index.html';
    }
}

// Auto-protect admin pages
document.addEventListener('DOMContentLoaded', () => {
    // Only protect if we're in an admin page (not login page)
    if (!window.location.pathname.includes('login.html')) {
        AdminAuthProtection.init();
    }
});

// Export for global use
window.AdminAuthProtection = AdminAuthProtection;