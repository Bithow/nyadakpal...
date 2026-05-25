// Nyadak Pal Peace Foundation - Main JavaScript
// Enhanced functionality for modern website features

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initCounterAnimation();
    initNewsletterForm();
    initSmoothScrolling();
    initCurrentYear();
    initAccessibilityFeatures();
    initProgramCards();
    initImagePlaceholders();
    initScrollEffects();
    initPhotoUploadDetection();
    initFounderPhotos();
    initHeroImage();
});

// Mobile Menu Toggle - Modern Enhanced Version
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const isActive = mainNav.classList.contains('active');
            
            // Toggle menu with animation
            if (!isActive) {
                // Open menu
                mainNav.style.display = 'block';
                setTimeout(() => {
                    mainNav.classList.add('active');
                    mobileMenuBtn.classList.add('active');
                }, 10);
                
                const icon = this.querySelector('i');
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                this.setAttribute('aria-expanded', 'true');
                
                // Add overlay
                addMenuOverlay();
            } else {
                // Close menu
                closeMobileMenu();
            }
        });
        
        // Close menu when clicking on nav links
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    closeMobileMenu();
                }
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (mainNav.classList.contains('active') && 
                !mobileMenuBtn.contains(event.target) && 
                !mainNav.contains(event.target)) {
                closeMobileMenu();
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && mainNav.classList.contains('active')) {
                closeMobileMenu();
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768 && mainNav.classList.contains('active')) {
                closeMobileMenu();
            }
        });
    }
}

function closeMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    const overlay = document.querySelector('.menu-overlay');
    
    if (mainNav && mainNav.classList.contains('active')) {
        mainNav.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        
        // Remove overlay after animation
        setTimeout(() => {
            mainNav.style.display = 'none';
            if (overlay) {
                overlay.remove();
            }
        }, 300);
    }
}

function addMenuOverlay() {
    // Remove existing overlay if any
    const existingOverlay = document.querySelector('.menu-overlay');
    if (existingOverlay) {
        existingOverlay.remove();
    }
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(3px);
        z-index: 999;
        opacity: 0;
        animation: fadeIn 0.3s ease forwards;
    `;
    
    // Close menu when clicking overlay
    overlay.addEventListener('click', closeMobileMenu);
    
    document.body.appendChild(overlay);
    
    // Add CSS for overlay animation
    if (!document.querySelector('#overlay-styles')) {
        const style = document.createElement('style');
        style.id = 'overlay-styles';
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
            
            .menu-overlay.fade-out {
                animation: fadeOut 0.3s ease forwards;
            }
        `;
        document.head.appendChild(style);
    }
}

// Animated Counter for Statistics
function initCounterAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statNumbers.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statNumber = entry.target;
                    const target = parseInt(statNumber.getAttribute('data-count'));
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps
                    let current = 0;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            statNumber.textContent = target.toLocaleString();
                            clearInterval(timer);
                        } else {
                            statNumber.textContent = Math.floor(current).toLocaleString();
                        }
                    }, 16);
                    
                    observer.unobserve(statNumber);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(stat => observer.observe(stat));
    }
}

// Newsletter Form Submission
function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = document.getElementById('newsletter-email');
            const formMessage = document.getElementById('form-message');
            const email = emailInput.value.trim();
            
            // Simple email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!emailRegex.test(email)) {
                showFormMessage(formMessage, 'Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate API call
            showFormMessage(formMessage, 'Subscribing...', 'info');
            
            // In a real implementation, this would be an API call
            setTimeout(() => {
                showFormMessage(formMessage, 'Thank you for subscribing to our newsletter!', 'success');
                emailInput.value = '';
                
                // Clear success message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }, 1500);
        });
    }
}

function showFormMessage(element, message, type) {
    if (!element) return;
    
    element.textContent = message;
    element.className = 'form-message ' + type;
    element.style.display = 'block';
}

// Smooth Scrolling for Anchor Links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or external link
            if (href === '#' || href.startsWith('#!')) return;
            
            // Handle internal page anchors
            if (href.includes('#')) {
                const [page, anchorId] = href.split('#');
                if (page && page !== window.location.pathname) {
                    // This would navigate to another page with anchor
                    return; // Let default behavior handle page navigation
                }
            }
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                const mobileMenu = document.querySelector('.main-nav');
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    const menuBtn = document.querySelector('.mobile-menu-btn');
                    const icon = menuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                    menuBtn.setAttribute('aria-expanded', 'false');
                }
                
                // Smooth scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Account for fixed header
                    behavior: 'smooth'
                });
                
                // Update URL without page reload
                history.pushState(null, null, href);
            }
        });
    });
}

// Update Current Year in Footer
function initCurrentYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Accessibility Features
function initAccessibilityFeatures() {
    // Add focus styles for keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Add aria-labels to social icons
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        if (!link.getAttribute('aria-label')) {
            const icon = link.querySelector('i');
            if (icon) {
                const platform = icon.className.match(/fa-([a-z]+)/);
                if (platform) {
                    link.setAttribute('aria-label', `Follow us on ${platform[1]}`);
                }
            }
        }
    });
    
    // Lazy loading for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img.lazy').forEach(img => imageObserver.observe(img));
    }
}

// Program Cards Interactive Effects
function initProgramCards() {
    const programCards = document.querySelectorAll('.program-card');
    
    programCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
        });
        
        // Add click effect
        card.addEventListener('click', function(e) {
            if (!e.target.closest('a')) {
                const link = this.querySelector('.program-link');
                if (link) {
                    link.click();
                }
            }
        });
        
        // Add keyboard support
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const link = this.querySelector('.program-link');
                if (link) {
                    link.click();
                }
            }
        });
        
        // Make cards focusable
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Learn more about ${card.querySelector('h3').textContent}`);
    });
}

// Image Placeholder Enhancement
function initImagePlaceholders() {
    const placeholders = document.querySelectorAll('.image-placeholder');
    
    placeholders.forEach(placeholder => {
        // Add loading animation
        placeholder.innerHTML = `
            <div class="placeholder-loading">
                <i class="${placeholder.querySelector('i')?.className || 'fas fa-image'}"></i>
                <div class="loading-spinner"></div>
                <p>${placeholder.querySelector('p')?.textContent || 'Loading image...'}</p>
            </div>
        `;
        
        // Simulate image loading
        setTimeout(() => {
            placeholder.innerHTML = `
                <i class="${placeholder.querySelector('i')?.className || 'fas fa-image'}"></i>
                <p>${placeholder.querySelector('p')?.textContent || 'Image placeholder'}</p>
            `;
            placeholder.classList.add('loaded');
        }, 1000);
    });
}

// Add CSS for loading spinner
const style = document.createElement('style');
style.textContent = `
    .keyboard-navigation *:focus {
        outline: 3px solid var(--accent-gold) !important;
        outline-offset: 2px;
    }
    
    .placeholder-loading {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100%;
    }
    
    .loading-spinner {
        width: 40px;
        height: 40px;
        border: 3px solid rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        border-top-color: var(--accent-gold);
        animation: spin 1s linear infinite;
        margin: 10px 0;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    .image-placeholder.loaded {
        animation: fadeInScale 0.5s ease;
    }
    
    @keyframes fadeInScale {
        from {
            opacity: 0;
            transform: scale(0.95);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    /* Print styles enhancement */
    @media print {
        .program-card {
            break-inside: avoid;
            page-break-inside: avoid;
        }
        
        .footer {
            position: fixed;
            bottom: 0;
            width: 100%;
        }
    }
`;
document.head.appendChild(style);

// Error handling for images
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        const img = e.target;
        img.style.display = 'none';
        
        const placeholder = document.createElement('div');
        placeholder.className = 'image-error';
        placeholder.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i>
            <p>Image failed to load</p>
        `;
        placeholder.style.cssText = `
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: #f8f9fa;
            color: #6c757d;
            border-radius: 8px;
            font-size: 2rem;
        `;
        
        img.parentNode.insertBefore(placeholder, img.nextSibling);
    }
}, true);

// Performance optimization: Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', function() {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        // Handle scroll-based animations here
    }, 100);
});

// Initialize on window load for better performance
window.addEventListener('load', function() {
    // Remove loading states
    document.body.classList.remove('loading');
    
    // Add fade-in animations to sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.classList.add('fade-in');
        section.style.animationDelay = `${index * 0.1}s`;
    });
});
// Scroll detection for header effects
function initScrollEffects() {
    const header = document.querySelector('.header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
        
        // Trigger on load
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        }
    }
}

// Initialize scroll effects
initScrollEffects();
// Photo Upload Detection
function initPhotoUploadDetection() {
    const photoPlaceholder = document.getElementById('founder-photo-placeholder');
    const founderPhotoImg = document.querySelector('.founder-photo-img');
    const founderPhotoLarge = document.querySelector('.founder-photo-large');
    
    if (photoPlaceholder && founderPhotoImg && founderPhotoLarge) {
        // Check if photo exists on page load
        checkPhotoExists();
        
        // Check periodically (every 5 seconds) for photo upload
        setInterval(checkPhotoExists, 5000);
        
        // Also check when page gains focus
        document.addEventListener('visibilitychange', function() {
            if (!document.hidden) {
                checkPhotoExists();
            }
        });
    }
}

function checkPhotoExists() {
    const founderPhotoImg = document.querySelector('.founder-photo-img');
    const founderPhotoLarge = document.querySelector('.founder-photo-large');
    
    if (founderPhotoImg && founderPhotoLarge) {
        // Create a test image to check if the file exists
        const testImg = new Image();
        testImg.src = founderPhotoImg.src;
        
        testImg.onload = function() {
            // Photo exists - show it and hide placeholder
            founderPhotoLarge.classList.add('has-photo');
            founderPhotoImg.style.display = 'block';
            
            // Show success message (only once)
            if (!sessionStorage.getItem('photoUploadShown')) {
                showPhotoUploadSuccess();
                sessionStorage.setItem('photoUploadShown', 'true');
            }
        };
        
        testImg.onerror = function() {
            // Photo doesn't exist - show placeholder
            founderPhotoLarge.classList.remove('has-photo');
            founderPhotoImg.style.display = 'none';
        };
    }
}

function showPhotoUploadSuccess() {
    // Create success message element
    const successMsg = document.createElement('div');
    successMsg.className = 'photo-upload-success';
    successMsg.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>Founder's photo successfully loaded!</span>
    `;
    
    document.body.appendChild(successMsg);
    
    // Show the message
    setTimeout(() => {
        successMsg.style.display = 'block';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        successMsg.style.opacity = '0';
        successMsg.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (successMsg.parentNode) {
                successMsg.parentNode.removeChild(successMsg);
            }
        }, 300);
    }, 5000);
}

// Initialize photo upload detection
initPhotoUploadDetection();
// Handle founder photo loading for index.html
function initFounderPhotos() {
    const founderPhotos = document.querySelectorAll('.founder-photo .founder-photo-img');
    
    founderPhotos.forEach(img => {
        // Check if image is already loaded
        if (img.complete && img.naturalWidth > 0) {
            img.classList.add('loaded');
        } else {
            // Add load event listener
            img.addEventListener('load', function() {
                this.classList.add('loaded');
            });
            
            // Add error event listener
            img.addEventListener('error', function() {
                console.warn('Founder photo failed to load:', this.src);
                // Show placeholder if image fails to load
                const placeholder = this.parentElement.querySelector('.photo-placeholder');
                if (placeholder) {
                    placeholder.style.display = 'flex';
                }
            });
        }
    });
}

// Initialize founder photos
initFounderPhotos();
// Handle hero image loading
function initHeroImage() {
    const heroImg = document.querySelector('.hero-img');
    const heroPlaceholder = document.querySelector('.hero-image .image-placeholder');
    
    if (heroImg && heroPlaceholder) {
        // Check if image is already loaded
        if (heroImg.complete && heroImg.naturalWidth > 0) {
            heroImg.classList.add('loaded');
            heroPlaceholder.style.display = 'none';
        } else {
            // Add load event listener
            heroImg.addEventListener('load', function() {
                this.classList.add('loaded');
                heroPlaceholder.style.display = 'none';
            });
            
            // Add error event listener
            heroImg.addEventListener('error', function() {
                console.warn('Hero image failed to load:', this.src);
                // Show placeholder if image fails to load
                heroPlaceholder.style.display = 'flex';
            });
        }
    }
}

// Initialize hero image
initHeroImage();