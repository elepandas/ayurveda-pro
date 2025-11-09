// API Configuration
const API_BASE_URL = 'http://localhost:8080/api';

// Utility Functions
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// API Service
class ApiService {
    static async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        try {
            const response = await fetch(url, config);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    static async get(endpoint) {
        return this.request(endpoint);
    }

    static async post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    static async put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    static async delete(endpoint) {
        return this.request(endpoint, {
            method: 'DELETE'
        });
    }
}

// Booking Service
class BookingService {
    static async createBooking(bookingData) {
        try {
            return await ApiService.post('/bookings', bookingData);
        } catch (error) {
            console.error('Error creating booking:', error);
            throw error;
        }
    }

    static async getBookings() {
        try {
            return await ApiService.get('/bookings');
        } catch (error) {
            console.error('Error fetching bookings:', error);
            throw error;
        }
    }

    static async getBooking(id) {
        try {
            return await ApiService.get(`/bookings/${id}`);
        } catch (error) {
            console.error('Error fetching booking:', error);
            throw error;
        }
    }

    static async updateBooking(id, data) {
        try {
            const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`HTTP ${response.status}: ${errorText}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('Error updating booking:', error);
            throw error;
        }
    }

    static async deleteBooking(id) {
        try {
            const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
                method: 'DELETE'
            });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: Failed to delete booking`);
            }
            
            return true;
        } catch (error) {
            console.error('Error deleting booking:', error);
            throw error;
        }
    }
}

// Product Service
class ProductService {
    static async getProducts() {
        return ApiService.get('/products');
    }

    static async getProduct(id) {
        return ApiService.get(`/products/${id}`);
    }

    static async createProduct(productData) {
        return ApiService.post('/products', productData);
    }

    static async updateProduct(id, data) {
        return ApiService.put(`/products/${id}`, data);
    }

    static async deleteProduct(id) {
        return ApiService.delete(`/products/${id}`);
    }
}

// Blog Service
class BlogService {
    static async getBlogPosts() {
        try {
            const response = await fetch('/api/blog-posts');
            if (!response.ok) throw new Error('Failed to fetch blog posts');
            return await response.json();
        } catch (error) {
            console.error('Error fetching blog posts:', error);
            return [];
        }
    }

    static async getBlogPost(id) {
        try {
            const response = await fetch(`/api/blog-posts/${id}`);
            if (!response.ok) throw new Error('Failed to fetch blog post');
            return await response.json();
        } catch (error) {
            console.error('Error fetching blog post:', error);
            throw error;
        }
    }

    static async createBlogPost(postData) {
        try {
            const response = await fetch('/api/blog-posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(postData)
            });
            if (!response.ok) throw new Error('Failed to create blog post');
            return await response.json();
        } catch (error) {
            console.error('Error creating blog post:', error);
            throw error;
        }
    }

    static async updateBlogPost(id, data) {
        try {
            const response = await fetch(`/api/blog-posts/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            if (!response.ok) throw new Error('Failed to update blog post');
            return await response.json();
        } catch (error) {
            console.error('Error updating blog post:', error);
            throw error;
        }
    }

    static async deleteBlogPost(id) {
        try {
            const response = await fetch(`/api/blog-posts/${id}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Failed to delete blog post');
            return true;
        } catch (error) {
            console.error('Error deleting blog post:', error);
            throw error;
        }
    }
}

// UI Utilities
class UI {
    static showLoading(element) {
        element.innerHTML = '<div class="loading">Loading...</div>';
    }

    static showError(element, message) {
        element.innerHTML = `<div class="error">${message}</div>`;
    }

    static showSuccess(element, message) {
        element.innerHTML = `<div class="success">${message}</div>`;
    }

    static formatDate(dateString) {
        return new Date(dateString).toLocaleDateString();
    }

    static formatDateTime(dateString) {
        return new Date(dateString).toLocaleString();
    }
}

// Navigation
class Navigation {
    static init() {
        const mobileMenu = $('#mobileMenu');
        const navLinks = $('#navLinks');

        if (mobileMenu && navLinks) {
            mobileMenu.addEventListener('click', () => {
                navLinks.classList.toggle('active');
            });
        }

        // Set active nav link based on current page
        this.setActiveNavLink();
    }

    static setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = $$('.nav-link');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentPage)) {
                link.classList.add('active');
            }
        });
    }
}

// Form Validation
class FormValidator {
    static validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    static validatePhone(phone) {
        const re = /^[\+]?[1-9][\d]{0,15}$/;
        return re.test(phone.replace(/\s/g, ''));
    }
    
    static validateIndianMobile(phone) {
        // Indian mobile number: 10 digits starting with 6-9
        const cleanPhone = phone.replace(/[\s\-\(\)\+]/g, '');
        const re = /^[6-9]\d{9}$/;
        return re.test(cleanPhone);
    }

    static validateRequired(value) {
        return value && value.trim().length > 0;
    }

    static showFieldError(field, message) {
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
        
        const error = document.createElement('div');
        error.className = 'field-error';
        error.style.color = '#dc3545';
        error.style.fontSize = '14px';
        error.style.marginTop = '5px';
        error.textContent = message;
        field.parentNode.appendChild(error);
    }

    static clearFieldError(field) {
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    Navigation.init();
    
    // Initialize page-specific functionality
    const currentPage = window.location.pathname.split('/').pop();
    
    switch (currentPage) {
        case 'contact.html':
            if (typeof ContactPage !== 'undefined') {
                ContactPage.init();
            }
            break;
        case 'products.html':
            if (typeof ProductsPage !== 'undefined') {
                ProductsPage.init();
            }
            break;
        case 'blog.html':
            if (typeof BlogPage !== 'undefined') {
                BlogPage.init();
            }
            break;
    }
});

// Global error handler
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
});

// Order Service
class OrderService {
    static async getOrders() {
        try {
            return await ApiService.get('/orders');
        } catch (error) {
            console.error('Error fetching orders:', error);
            throw error;
        }
    }

    static async getOrder(id) {
        try {
            return await ApiService.get(`/orders/${id}`);
        } catch (error) {
            console.error('Error fetching order:', error);
            throw error;
        }
    }

    static async createOrder(orderData) {
        try {
            return await ApiService.post('/orders', orderData);
        } catch (error) {
            console.error('Error creating order:', error);
            throw error;
        }
    }

    static async updateOrder(id, data) {
        try {
            const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`HTTP ${response.status}: ${errorText}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('Error updating order:', error);
            throw error;
        }
    }
}

// Admin Authentication
class AdminAuth {
    static showLogin() {
        // Create modal if it doesn't exist
        let modal = document.getElementById('adminLoginModal');
        if (!modal) {
            modal = this.createLoginModal();
            document.body.appendChild(modal);
        }
        modal.style.display = 'block';
    }
    
    static createLoginModal() {
        const modal = document.createElement('div');
        modal.id = 'adminLoginModal';
        modal.className = 'modal';
        modal.style.cssText = 'display: none; position: fixed; z-index: 1000; left: 0; top: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.5);';
        
        modal.innerHTML = `
            <div class="modal-content" style="background: white; margin: 10% auto; padding: 30px; border-radius: 10px; width: 90%; max-width: 400px; position: relative;">
                <span class="close" onclick="AdminAuth.closeLogin()" style="position: absolute; right: 15px; top: 15px; font-size: 28px; font-weight: bold; cursor: pointer; color: #aaa;">&times;</span>
                <div style="text-align: center; margin-bottom: 30px;">
                    <h2 style="color: #8B4513; margin-bottom: 10px;">Admin Login</h2>
                    <p style="color: #666; font-size: 14px;">Enter your credentials to access admin panel</p>
                </div>
                <form id="adminLoginForm">
                    <div class="form-group" style="margin-bottom: 20px;">
                        <label for="adminUsername" style="display: block; margin-bottom: 8px; color: #8B4513; font-weight: 500;">Username</label>
                        <input type="text" id="adminUsername" name="username" required style="width: 100%; padding: 12px; border: 2px solid #ddd; border-radius: 8px; font-size: 16px;" placeholder="admin">
                    </div>
                    <div class="form-group" style="margin-bottom: 20px;">
                        <label for="adminPassword" style="display: block; margin-bottom: 8px; color: #8B4513; font-weight: 500;">Password</label>
                        <input type="password" id="adminPassword" name="password" required style="width: 100%; padding: 12px; border: 2px solid #ddd; border-radius: 8px; font-size: 16px;" placeholder="••••••••">
                    </div>
                    <button type="submit" class="btn-primary" style="width: 100%; background: #8B4513; color: white; border: none; padding: 15px; border-radius: 8px; font-size: 16px; font-weight: 500; cursor: pointer;">Sign In</button>
                </form>
                <div id="adminLoginResult" style="margin-top: 15px; text-align: center;"></div>
                <div style="text-align: center; margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;">
                    <p style="color: #666; font-size: 12px;">Admin access only. Unauthorized access is prohibited.</p>
                </div>
            </div>
        `;
        
        // Add event listeners
        modal.addEventListener('click', (e) => {
            if (e.target === modal) this.closeLogin();
        });
        
        const form = modal.querySelector('#adminLoginForm');
        form.addEventListener('submit', (e) => this.handleLogin(e));
        
        return modal;
    }
    
    static closeLogin() {
        const modal = document.getElementById('adminLoginModal');
        if (modal) {
            modal.style.display = 'none';
            // Clear form
            const form = modal.querySelector('#adminLoginForm');
            if (form) form.reset();
            // Clear result message
            const result = modal.querySelector('#adminLoginResult');
            if (result) result.innerHTML = '';
        }
    }
    
    static async handleLogin(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const credentials = Object.fromEntries(formData);
        const resultDiv = document.getElementById('adminLoginResult');
        const submitBtn = e.target.querySelector('button[type="submit"]');
        
        // Validate credentials
        if (!credentials.username || !credentials.password) {
            UI.showError(resultDiv, 'Please enter both username and password');
            return;
        }
        
        submitBtn.disabled = true;
        submitBtn.textContent = 'Signing in...';
        
        try {
            // Simulate authentication delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            if (credentials.username === 'admin' && credentials.password === 'ayurveda123') {
                // Set admin session
                localStorage.setItem('adminLoggedIn', 'true');
                localStorage.setItem('adminLoginTime', Date.now().toString());
                
                UI.showSuccess(resultDiv, 'Login successful! Redirecting...');
                
                setTimeout(() => {
                    this.closeLogin();
                    window.open('/admin/dashboard.html', '_blank');
                }, 1500);
            } else {
                UI.showError(resultDiv, 'Invalid username or password');
            }
        } catch (error) {
            UI.showError(resultDiv, 'Login failed. Please try again.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Sign In';
        }
    }
    
    static checkAuth() {
        const isLoggedIn = localStorage.getItem('adminLoggedIn');
        const loginTime = localStorage.getItem('adminLoginTime');
        
        if (isLoggedIn === 'true' && loginTime) {
            const now = Date.now();
            const sessionAge = now - parseInt(loginTime);
            const maxAge = 24 * 60 * 60 * 1000; // 24 hours
            
            if (sessionAge < maxAge) {
                return true;
            } else {
                // Session expired
                localStorage.removeItem('adminLoggedIn');
                localStorage.removeItem('adminLoginTime');
            }
        }
        return false;
    }
    
    static logout() {
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('adminLoginTime');
        window.location.href = '../index.html';
    }
}

// Comment Service
class CommentService {
    static async getCommentsByBlogPost(blogPostId) {
        try {
            const response = await fetch(`/api/comments/blog/${blogPostId}`);
            if (!response.ok) throw new Error('Failed to fetch comments');
            return await response.json();
        } catch (error) {
            console.error('Error fetching comments:', error);
            return [];
        }
    }

    static async getAllCommentsByBlogPost(blogPostId) {
        try {
            const response = await fetch(`/api/comments/admin/blog/${blogPostId}`);
            if (!response.ok) throw new Error('Failed to fetch comments');
            return await response.json();
        } catch (error) {
            console.error('Error fetching comments:', error);
            return [];
        }
    }

    static async createComment(commentData) {
        try {
            const response = await fetch('/api/comments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(commentData)
            });
            if (!response.ok) throw new Error('Failed to create comment');
            return await response.json();
        } catch (error) {
            console.error('Error creating comment:', error);
            throw error;
        }
    }

    static async updateComment(id, data) {
        try {
            const response = await fetch(`/api/comments/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            if (!response.ok) throw new Error('Failed to update comment');
            return await response.json();
        } catch (error) {
            console.error('Error updating comment:', error);
            throw error;
        }
    }

    static async deleteComment(id) {
        try {
            const response = await fetch(`/api/comments/${id}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Failed to delete comment');
            return true;
        } catch (error) {
            console.error('Error deleting comment:', error);
            throw error;
        }
    }
}

// Export for use in other files
window.ApiService = ApiService;
window.BookingService = BookingService;
window.ProductService = ProductService;
window.BlogService = BlogService;
window.CommentService = CommentService;
window.OrderService = OrderService;
window.UI = UI;
window.FormValidator = FormValidator;
window.AdminAuth = AdminAuth;