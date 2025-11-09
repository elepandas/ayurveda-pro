// Contact Page Functionality
class ContactPage {
    static init() {
        this.initContactForm();
        this.initAppointmentForm();
        this.handleHashNavigation();
    }

    static initContactForm() {
        const contactForm = document.getElementById('contactForm');
        const resultDiv = document.getElementById('contactFormResult');

        if (contactForm) {
            contactForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const formData = new FormData(contactForm);
                const data = Object.fromEntries(formData);

                // Validate form
                if (!this.validateContactForm(data)) {
                    return;
                }

                try {
                    UI.showLoading(resultDiv);
                    
                    // Simulate sending contact message (you can integrate with email service)
                    await new Promise(resolve => setTimeout(resolve, 1000));
                    
                    UI.showSuccess(resultDiv, 'Thank you for your message! We will get back to you soon.');
                    contactForm.reset();
                } catch (error) {
                    UI.showError(resultDiv, 'Failed to send message. Please try again.');
                }
            });
        }
    }

    static initAppointmentForm() {
        const appointmentForm = document.getElementById('appointmentForm');
        const resultDiv = document.getElementById('appointmentFormResult');

        if (appointmentForm) {
            // Set minimum date to today
            const dateInput = document.getElementById('date');
            if (dateInput) {
                const today = new Date().toISOString().split('T')[0];
                dateInput.min = today;
            }

            appointmentForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const formData = new FormData(appointmentForm);
                const data = Object.fromEntries(formData);

                // Validate form
                if (!this.validateAppointmentForm(data)) {
                    return;
                }

                try {
                    UI.showLoading(resultDiv);
                    
                    // Prepare booking data for API
                    const bookingData = {
                        name: data.name,
                        email: data.email,
                        phone: data.phone,
                        age: data.age || null,
                        service: data.service,
                        date: data.date,
                        time: data.time,
                        allergies: data.allergies || null,
                        hasAttachment: false,
                        attachmentUrl: null
                    };

                    // Send to backend
                    const result = await BookingService.createBooking(bookingData);
                    
                    if (result) {
                        UI.showSuccess(resultDiv, 'Appointment booked successfully! We will contact you shortly to confirm.');
                        appointmentForm.reset();
                    }
                } catch (error) {
                    console.error('Booking error:', error);
                    UI.showError(resultDiv, 'Failed to book appointment. Please try again or call us directly.');
                }
            });
        }
    }

    static validateContactForm(data) {
        let isValid = true;
        const fields = ['name', 'email', 'message'];

        fields.forEach(field => {
            const input = document.getElementById(`contact${field.charAt(0).toUpperCase() + field.slice(1)}`);
            if (!FormValidator.validateRequired(data[field])) {
                FormValidator.showFieldError(input, `${field.charAt(0).toUpperCase() + field.slice(1)} is required`);
                isValid = false;
            } else {
                FormValidator.clearFieldError(input);
            }
        });

        // Validate email format
        const emailInput = document.getElementById('contactEmail');
        if (data.email && !FormValidator.validateEmail(data.email)) {
            FormValidator.showFieldError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }

        return isValid;
    }

    static validateAppointmentForm(data) {
        let isValid = true;
        const requiredFields = ['name', 'email', 'phone', 'service', 'date', 'time'];

        requiredFields.forEach(field => {
            const input = document.getElementById(field);
            if (!FormValidator.validateRequired(data[field])) {
                FormValidator.showFieldError(input, `${field.charAt(0).toUpperCase() + field.slice(1)} is required`);
                isValid = false;
            } else {
                FormValidator.clearFieldError(input);
            }
        });

        // Validate email format
        const emailInput = document.getElementById('email');
        if (data.email && !FormValidator.validateEmail(data.email)) {
            FormValidator.showFieldError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }

        // Validate phone format
        const phoneInput = document.getElementById('phone');
        if (data.phone && !FormValidator.validatePhone(data.phone)) {
            FormValidator.showFieldError(phoneInput, 'Please enter a valid phone number');
            isValid = false;
        }

        // Validate date is not in the past
        const dateInput = document.getElementById('date');
        if (data.date) {
            const selectedDate = new Date(data.date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                FormValidator.showFieldError(dateInput, 'Please select a future date');
                isValid = false;
            }
        }

        return isValid;
    }

    static handleHashNavigation() {
        // Scroll to appointment section if hash is present
        if (window.location.hash === '#appointment') {
            setTimeout(() => {
                const appointmentSection = document.getElementById('appointment');
                if (appointmentSection) {
                    appointmentSection.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }
    }
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => ContactPage.init());
} else {
    ContactPage.init();
}

// Export for global access
window.ContactPage = ContactPage;