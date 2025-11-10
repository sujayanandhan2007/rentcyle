// script.js for RentCycle Website

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initSmoothScroll();
    initTestimonialSlider();
    initFAQAccordion();
    initContactForm();
    initProductFilter();
    initScrollAnimations();
});

// Navigation functionality
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navClose = document.getElementById('nav-close');
    
    // Toggle mobile menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    }
    
    // Close mobile menu
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
            document.body.style.overflow = ''; // Restore scrolling
        });
    }
    
    // Close menu when clicking on nav links
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
            document.body.style.overflow = ''; // Restore scrolling
        });
    });
    
    // Sticky header on scroll
    window.addEventListener('scroll', function() {
        const header = document.getElementById('header');
        if (window.scrollY >= 50) {
            header.classList.add('sticky-header');
        } else {
            header.classList.remove('sticky-header');
        }
    });
}

// Smooth scrolling for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Testimonial slider functionality
function initTestimonialSlider() {
    const testimonialControls = document.querySelectorAll('.testimonial__control');
    const testimonialCards = document.querySelectorAll('.testimonial__card');
    
    testimonialControls.forEach(control => {
        control.addEventListener('click', function() {
            const slideIndex = parseInt(this.getAttribute('data-slide'));
            
            // Update active control
            testimonialControls.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            // Update active card
            testimonialCards.forEach(card => card.classList.remove('active'));
            testimonialCards[slideIndex].classList.add('active');
        });
    });
    
    // Auto-advance testimonials
    let currentSlide = 0;
    setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonialControls.length;
        
        testimonialControls.forEach(c => c.classList.remove('active'));
        testimonialCards.forEach(card => card.classList.remove('active'));
        
        testimonialControls[currentSlide].classList.add('active');
        testimonialCards[currentSlide].classList.add('active');
    }, 5000); // Change slide every 5 seconds
}

// FAQ accordion functionality
function initFAQAccordion() {
    const faqQuestions = document.querySelectorAll('.faq__question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const item = this.parentNode;
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.faq__item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Open current if it was closed
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Contact form validation and submission
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Simulate form submission
                showFormSuccess();
                contactForm.reset();
            }
        });
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    }
}

// Validate individual form field
function validateField(field) {
    const value = field.value.trim();
    const errorElement = document.getElementById(field.id + 'Error');
    
    switch(field.type) {
        case 'text':
            if (value === '') {
                showFieldError(field, 'This field is required');
                return false;
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value === '') {
                showFieldError(field, 'Email is required');
                return false;
            } else if (!emailRegex.test(value)) {
                showFieldError(field, 'Please enter a valid email address');
                return false;
            }
            break;
            
        case 'tel':
            const phoneRegex = /^[0-9]{10}$/;
            const cleanPhone = value.replace(/\D/g, '');
            if (value === '') {
                showFieldError(field, 'Phone number is required');
                return false;
            } else if (!phoneRegex.test(cleanPhone)) {
                showFieldError(field, 'Please enter a valid 10-digit phone number');
                return false;
            }
            break;
            
        case 'textarea':
            if (value === '') {
                showFieldError(field, 'Message is required');
                return false;
            } else if (value.length < 10) {
                showFieldError(field, 'Message should be at least 10 characters long');
                return false;
            }
            break;
    }
    
    clearFieldError(field);
    return true;
}

// Validate entire form
function validateForm() {
    const contactForm = document.getElementById('contactForm');
    const fields = contactForm.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    fields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    // Check privacy policy
    const privacyCheckbox = document.getElementById('privacy');
    if (!privacyCheckbox.checked) {
        alert('Please agree to the privacy policy');
        isValid = false;
    }
    
    return isValid;
}

// Show field error
function showFieldError(field, message) {
    const errorElement = document.getElementById(field.id + 'Error');
    field.classList.add('error');
    errorElement.textContent = message;
}

// Clear field error
function clearFieldError(field) {
    const errorElement = document.getElementById(field.id + 'Error');
    field.classList.remove('error');
    errorElement.textContent = '';
}

// Show form success message
function showFormSuccess() {
    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'form-success';
    successMessage.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            text-align: center;
            z-index: 10000;
            max-width: 400px;
            width: 90%;
        ">
            <div style="font-size: 3rem; color: #00bcd4; margin-bottom: 1rem;">✓</div>
            <h3 style="margin-bottom: 1rem; color: #263238;">Thank You!</h3>
            <p style="color: #78909c; margin-bottom: 1.5rem;">Your message has been sent successfully. We'll get back to you soon!</p>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: #00bcd4;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 8px;
                cursor: pointer;
                font-family: 'Poppins', sans-serif;
            ">Close</button>
        </div>
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 9999;
        "></div>
    `;
    
    document.body.appendChild(successMessage);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(successMessage)) {
            document.body.removeChild(successMessage);
        }
    }, 5000);
}

// Product filtering functionality
function initProductFilter() {
    const categoryButtons = document.querySelectorAll('.category__button');
    const productCards = document.querySelectorAll('.product__card');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter products with animation
            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Scroll animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.value, .product__card, .step, .team__card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Set initial state for animated elements
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Add loading animation for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Add loading class for fade-in effect
        img.classList.add('loading');
        
        img.addEventListener('load', function() {
            this.classList.remove('loading');
            this.classList.add('loaded');
        });
        
        // Fallback for already loaded images
        if (img.complete) {
            img.classList.remove('loading');
            img.classList.add('loaded');
        }
    });
});

// Add CSS for image loading states
const style = document.createElement('style');
style.textContent = `
    img.loading {
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    img.loaded {
        opacity: 1;
    }
    
    .error {
        border-color: #e53935 !important;
    }
    
    .form-success {
        animation: fadeIn 0.3s ease;
    }
`;
document.head.appendChild(style);