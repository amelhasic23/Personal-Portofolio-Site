// Parallax and Scroll Animation JavaScript

class ParallaxController {
    constructor() {
        this.init();
        this.bindEvents();
    }

    init() {
        // Initialize mobile menu
        this.initMobileMenu();
        // Safety: remove any duplicate language selectors that might have been inserted
        setTimeout(() => {
            const selectors = document.querySelectorAll('.language-selector');
            if (selectors.length > 1) {
                selectors.forEach((el, idx) => { if (idx > 0) el.remove(); });
            }
        }, 0);
        
        // Initialize contact form
        this.initContactForm();
        
        // Initialize technology animations
        this.initTechAnimations();
        
        // Initialize scroll animations
        this.observeScrollAnimations();
        
        // Initialize parallax effects
        this.initParallax();
        
        // Add smooth scrolling for navigation
        this.addSmoothScrolling();
    }

    // Mobile Menu Controller
    initMobileMenu() {
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const mobileMenu = document.getElementById('mobileMenu');
        const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const nav = document.querySelector('nav');
    let languageSelector = document.querySelector('.language-selector');
        let langPlaceholder = null; // placeholder to restore position
        let mobileLangLi = null; // wrapper li in mobile menu
        
        // Check if required elements exist
        if (!mobileMenuToggle || !mobileMenu || !mobileMenuOverlay) {
            console.warn('Mobile menu elements not found');
            return;
        }
        
        const menuLinks = mobileMenu.querySelectorAll('a');

        // Toggle mobile menu
        const toggleMobileMenu = () => {
            const isActive = mobileMenuToggle.classList.contains('active');
            
            if (isActive) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        };

        // Open mobile menu with animation
        const openMobileMenu = () => {
            mobileMenuToggle.classList.add('active');
            mobileMenu.classList.add('active');
            mobileMenuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Move language selector into the mobile menu as a list item (first item)
            // Refresh reference in case of dynamic changes
            languageSelector = document.querySelector('.language-selector');
            if (languageSelector && window.innerWidth <= 968) {
                if (!langPlaceholder) {
                    langPlaceholder = document.createElement('span');
                    langPlaceholder.style.display = 'none';
                    languageSelector.parentNode.insertBefore(langPlaceholder, languageSelector);
                }
                if (!mobileLangLi) {
                    mobileLangLi = document.createElement('li');
                    mobileLangLi.className = 'language-item';
                }
                // Prepend to the menu
                if (mobileMenu.firstChild !== mobileLangLi) {
                    mobileMenu.insertBefore(mobileLangLi, mobileMenu.firstChild);
                }
                mobileLangLi.appendChild(languageSelector);
            }
            
            // Animate menu items
            menuLinks.forEach((link, index) => {
                setTimeout(() => {
                    link.style.transform = 'translateX(0)';
                    link.style.opacity = '1';
                }, index * 100 + 100);
            });
        };

        // Close mobile menu with animation
        const closeMobileMenu = () => {
            mobileMenuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
            
            // Reset menu items
            menuLinks.forEach(link => {
                link.style.transform = 'translateX(50px)';
                link.style.opacity = '0';
            });

            // Restore language selector back to navbar
            if (langPlaceholder && languageSelector && langPlaceholder.parentNode) {
                langPlaceholder.parentNode.insertBefore(languageSelector, langPlaceholder);
            } else if (nav && languageSelector) {
                nav.appendChild(languageSelector);
            }
        };

        // Event listeners
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
        mobileMenuOverlay.addEventListener('click', closeMobileMenu);

        // Close menu when clicking on menu links
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                setTimeout(closeMobileMenu, 300);
            });
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 968) {
                closeMobileMenu();
                // Ensure language selector is in navbar on desktop
                if (nav && languageSelector && languageSelector.parentElement !== nav) {
                    nav.appendChild(languageSelector);
                }
            }
        });

        // Initialize menu items with hidden state
        menuLinks.forEach(link => {
            link.style.transform = 'translateX(50px)';
            link.style.opacity = '0';
            link.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    }

    // Form validation and handling
    initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                message: formData.get('message')
            };

            // Basic validation
            if (!data.name.trim()) {
                this.showMessage(this.getLocalizedMessage('contact.error.name'), 'error');
                return;
            }

            if (!this.isValidEmail(data.email)) {
                this.showMessage(this.getLocalizedMessage('contact.error.email'), 'error');
                return;
            }

            if (!data.message.trim()) {
                this.showMessage(this.getLocalizedMessage('contact.error.message'), 'error');
                return;
            }

            // Simulate form submission
            this.submitForm(data);
        });
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    submitForm(data) {
        const submitButton = document.querySelector('#contactForm button[type="submit"]');
        const originalText = submitButton ? submitButton.textContent : '';

        if (submitButton) {
            submitButton.textContent = this.getLocalizedMessage('contact.sending');
            submitButton.disabled = true;
        }

        // Build mailto link
        const to = 'amelhasic23@outlook.com';
        const subject = encodeURIComponent(`New message from ${data.name}`);
        const bodyLines = [
            `Name: ${data.name}`,
            `Email: ${data.email}`,
            data.phone ? `Phone: ${data.phone}` : null,
            '',
            data.message
        ].filter(Boolean);
        const body = encodeURIComponent(bodyLines.join('\n'));
        const mailtoUrl = `mailto:${to}?subject=${subject}&body=${body}`;

        // Open mail client
        window.location.href = mailtoUrl;

        // Provide inline feedback and reset state after short delay
        setTimeout(() => {
            this.showMessage(this.getLocalizedMessage('contact.success'), 'success');
            const form = document.getElementById('contactForm');
            form && form.reset();
            if (submitButton) {
                submitButton.textContent = originalText || this.getLocalizedMessage('contact.submit');
                submitButton.disabled = false;
            }
        }, 800);
    }

    showMessage(text, type) {
        // Remove existing message
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create message element
        const message = document.createElement('div');
        message.className = `form-message form-message-${type}`;
        message.textContent = text;
        message.style.cssText = `
            padding: 1rem;
            margin-top: 1rem;
            border-radius: var(--border-radius);
            text-align: center;
            font-weight: 500;
            animation: slideInUp 0.3s ease-out;
            ${type === 'success' 
                ? 'background: #dcfce7; color: #166534; border: 1px solid #bbf7d0;'
                : 'background: #fef2f2; color: #dc2626; border: 1px solid #fecaca;'
            }
        `;

        // Insert message after form
        const form = document.getElementById('contactForm');
        form.parentNode.insertBefore(message, form.nextSibling);

        // Remove message after 5 seconds
        setTimeout(() => {
            message.style.animation = 'slideOutUp 0.3s ease-in';
            setTimeout(() => message.remove(), 300);
        }, 5000);
    }

    getLocalizedMessage(key) {
        // Try to get from localization system, fallback to English
        const localization = window.localizationInstance;
        if (localization) {
            return localization.getTranslation(key);
        }
        
        // Fallback messages in English
        const fallbackMessages = {
            'contact.error.name': 'Please enter your name',
            'contact.error.email': 'Please enter a valid email address',
            'contact.error.message': 'Please enter a message',
            'contact.sending': 'Sending...',
            'contact.success': 'Message sent successfully! I\'ll get back to you soon.'
        };
        
        return fallbackMessages[key] || key;
    }

    // Technology section animations
    initTechAnimations() {
        const techItems = document.querySelectorAll('.tech-item');
        
        // Add hover sound effect simulation and enhanced animations
        techItems.forEach((item, index) => {
            // Add entry animation delay based on index
            item.style.animationDelay = `${index * 0.1}s`;
            
            // Enhanced hover effects
            item.addEventListener('mouseenter', () => {
                // Add ripple effect
                this.createTechRipple(item);
                
                // Add subtle rotation
                item.style.transform = 'translateY(-3px) scale(1.05) rotate(2deg)';
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateY(0) scale(1) rotate(0deg)';
            });
            
            // Add click animation
            item.addEventListener('click', () => {
                item.style.transform = 'translateY(-1px) scale(0.98)';
                setTimeout(() => {
                    item.style.transform = 'translateY(-3px) scale(1.05) rotate(2deg)';
                }, 100);
            });
        });
        
        // Add staggered entrance animation when section comes into view
        const techSection = document.getElementById('technologies');
        if (techSection) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const techItems = entry.target.querySelectorAll('.tech-item');
                        techItems.forEach((item, index) => {
                            setTimeout(() => {
                                item.style.opacity = '1';
                                item.style.transform = 'translateY(0) scale(1)';
                            }, index * 100);
                        });
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            
            observer.observe(techSection);
            
            // Initially hide tech items for entrance animation
            techItems.forEach(item => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px) scale(0.8)';
                item.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            });
        }
    }

    createTechRipple(element) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: techRipple 0.6s linear;
            pointer-events: none;
        `;
        
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (rect.width - size) / 2 + 'px';
        ripple.style.top = (rect.height - size) / 2 + 'px';
        
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    bindEvents() {
        // Throttled scroll event for performance
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Resize event
        window.addEventListener('resize', this.debounce(() => {
            this.handleResize();
        }, 250));
    }

    handleScroll() {
        this.updateParallaxElements();
    }

    handleResize() {
        // Recalculate parallax positions on resize
        this.updateParallaxElements();
    }

    // Intersection Observer for scroll animations
    observeScrollAnimations() {
        const animationElements = document.querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-scale');
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, observerOptions);

        animationElements.forEach(element => {
            observer.observe(element);
        });
    }

    // Initialize parallax effect
    initParallax() {
        this.parallaxElements = document.querySelectorAll('.parallax-element');
        this.updateParallaxElements();
    }

    // Update parallax elements position based on scroll
    updateParallaxElements() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;

        this.parallaxElements.forEach(element => {
            const elementTop = element.offsetTop;
            const elementHeight = element.offsetHeight;
            const elementParent = element.closest('section');
            
            if (!elementParent) return;

            const parentTop = elementParent.offsetTop;
            const parentHeight = elementParent.offsetHeight;

            // Check if element is in viewport
            if (scrollTop + windowHeight > parentTop && scrollTop < parentTop + parentHeight) {
                const rate = (scrollTop - parentTop) / (parentHeight + windowHeight);
                
                // Different parallax speeds for different elements
                let speed = 0.5;
                
                if (element.classList.contains('parallax-bg')) {
                    speed = 0.3;
                } else if (element.tagName === 'IMG') {
                    speed = 0.2;
                } else if (element.classList.contains('parallax-text')) {
                    speed = 0.1;
                }

                const yPos = -(rate * speed * 100);
                
                // Apply transform
                element.style.transform = `translate3d(0, ${yPos}px, 0)`;
            }
        });
    }

    // Add smooth scrolling to navigation links
    addSmoothScrolling() {
        const navLinks = document.querySelectorAll('nav a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Utility function for debouncing
    debounce(func, wait, immediate) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func(...args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func(...args);
        };
    }
}

// Advanced scroll effects
class AdvancedScrollEffects {
    constructor() {
        this.initMouseParallax();
        this.initScrollProgress();
        this.initTextRevealEffects();
    }

    // Mouse parallax effect for hero section
    initMouseParallax() {
        const hero = document.querySelector('#hero');
        const heroElements = hero.querySelectorAll('.parallax-element');

        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { offsetWidth, offsetHeight } = hero;
            
            const xPercent = (clientX / offsetWidth - 0.5) * 2;
            const yPercent = (clientY / offsetHeight - 0.5) * 2;

            heroElements.forEach((element, index) => {
                const speed = (index + 1) * 0.5;
                const x = xPercent * speed;
                const y = yPercent * speed;
                
                element.style.transform += ` translate3d(${x}px, ${y}px, 0)`;
            });
        });

        hero.addEventListener('mouseleave', () => {
            heroElements.forEach(element => {
                element.style.transform = 'translate3d(0, 0, 0)';
            });
        });
    }

    // Scroll progress indicator
    initScrollProgress() {
        // Create progress bar
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
            z-index: 9999;
            transition: width 0.1s ease-out;
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            
            progressBar.style.width = scrolled + '%';
        });
    }

    // Text reveal animation on scroll
    initTextRevealEffects() {
        const textElements = document.querySelectorAll('h1, h2, h3');
        
        textElements.forEach(element => {
            const text = element.textContent;
            element.innerHTML = '';
            
            // Wrap each character in a span
            text.split('').forEach((char, index) => {
                const span = document.createElement('span');
                span.textContent = char === ' ' ? '\u00A0' : char;
                span.style.cssText = `
                    display: inline-block;
                    opacity: 0;
                    transform: translateY(20px);
                    transition: all 0.3s ease-out;
                    transition-delay: ${index * 0.02}s;
                `;
                element.appendChild(span);
            });
        });

        // Observe text elements
        const textObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const spans = entry.target.querySelectorAll('span');
                    spans.forEach(span => {
                        span.style.opacity = '1';
                        span.style.transform = 'translateY(0)';
                    });
                }
            });
        }, { threshold: 0.5 });

        textElements.forEach(element => {
            textObserver.observe(element);
        });
    }
}

// Mobile Menu Animation Controller
class MobileMenuAnimations {
    constructor() {
        this.initMenuAnimations();
        this.initTouchGestures();
    }

    initMenuAnimations() {
        const menu = document.getElementById('mobileMenu');
        const menuItems = menu.querySelectorAll('li a');

        // Add hover effect for mobile menu items
        menuItems.forEach((item, index) => {
            item.addEventListener('touchstart', () => {
                item.style.transform = 'translateX(5px) scale(0.98)';
            });

            item.addEventListener('touchend', () => {
                setTimeout(() => {
                    item.style.transform = 'translateX(0) scale(1)';
                }, 100);
            });

            // Add ripple effect
            item.addEventListener('click', (e) => {
                this.createRipple(e, item);
            });
        });
    }

    createRipple(event, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(37, 99, 235, 0.3);
            border-radius: 50%;
            pointer-events: none;
            transform: scale(0);
            animation: ripple 0.6s linear;
        `;

        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    initTouchGestures() {
        const menu = document.getElementById('mobileMenu');
        let startX = 0;
        let currentX = 0;
        let isDragging = false;

        menu.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        });

        menu.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            currentX = e.touches[0].clientX;
            const diffX = currentX - startX;
            
            if (diffX > 0) {
                menu.style.transform = `translateX(${diffX}px)`;
            }
        });

        menu.addEventListener('touchend', () => {
            if (!isDragging) return;
            isDragging = false;
            
            const diffX = currentX - startX;
            if (diffX > 100) {
                // Close menu if swiped right more than 100px
                document.querySelector('.mobile-menu-toggle').click();
            } else {
                // Snap back to position
                menu.style.transform = 'translateX(0)';
            }
        });
    }
}

// Responsive Utilities
class ResponsiveUtils {
    constructor() {
        this.breakpoints = {
            mobile: 480,
            tablet: 768,
            desktop: 968,
            large: 1200
        };
        
        this.initResponsiveHelpers();
        this.handleOrientationChange();
    }

    initResponsiveHelpers() {
        // Add viewport meta tag if not present
        if (!document.querySelector('meta[name="viewport"]')) {
            const viewport = document.createElement('meta');
            viewport.name = 'viewport';
            viewport.content = 'width=device-width, initial-scale=1.0, user-scalable=no';
            document.head.appendChild(viewport);
        }

        // Add CSS helper classes based on screen size
        this.updateScreenSizeClasses();
        window.addEventListener('resize', this.debounce(() => {
            this.updateScreenSizeClasses();
        }, 250));
    }

    updateScreenSizeClasses() {
        const width = window.innerWidth;
        const body = document.body;
        
        // Remove existing classes
        body.classList.remove('mobile', 'tablet', 'desktop', 'large');
        
        // Add appropriate class
        if (width <= this.breakpoints.mobile) {
            body.classList.add('mobile');
        } else if (width <= this.breakpoints.tablet) {
            body.classList.add('tablet');
        } else if (width <= this.breakpoints.desktop) {
            body.classList.add('desktop');
        } else {
            body.classList.add('large');
        }
    }

    handleOrientationChange() {
        window.addEventListener('orientationchange', () => {
            setTimeout(() => {
                this.updateScreenSizeClasses();
                // Close mobile menu on orientation change
                const mobileMenu = document.getElementById('mobileMenu');
                if (mobileMenu.classList.contains('active')) {
                    document.getElementById('mobileMenuToggle').click();
                }
            }, 100);
        });
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Performance optimization for mobile devices
class MobileOptimization {
    constructor() {
        this.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.isSlowConnection = navigator.connection && navigator.connection.effectiveType === 'slow-2g';
        
        this.optimizeForMobile();
    }

    optimizeForMobile() {
        // Create performance optimization styles
        const style = document.createElement('style');
        let optimizations = '';

        // Disable complex animations on mobile or slow connections
        if (this.isMobile || this.isReducedMotion || this.isSlowConnection) {
            optimizations += `
                @media (max-width: 768px) {
                    .parallax-element {
                        transform: none !important;
                    }
                    .float-animation {
                        animation: none !important;
                    }
                    .bg-pattern {
                        animation: none !important;
                    }
                }
            `;
        }

        // Reduce motion for accessibility
        if (this.isReducedMotion) {
            optimizations += `
                @media (prefers-reduced-motion: reduce) {
                    * {
                        animation-duration: 0.01ms !important;
                        animation-iteration-count: 1 !important;
                        transition-duration: 0.01ms !important;
                    }
                    .parallax-element {
                        transform: none !important;
                    }
                }
            `;
        }

        /* Add ripple animation keyframes */
        optimizations += `
            @keyframes ripple {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
            
            @keyframes slideInUp {
                from {
                    transform: translateY(20px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOutUp {
                from {
                    transform: translateY(0);
                    opacity: 1;
                }
                to {
                    transform: translateY(-20px);
                    opacity: 0;
                }
            }
            
            @keyframes techRipple {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
        `;

        style.textContent = optimizations;
        document.head.appendChild(style);

        // Add touch-action CSS for better mobile performance
        document.documentElement.style.touchAction = 'pan-x pan-y';
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize main parallax controller
    new ParallaxController();
    
    // Initialize advanced effects (disabled on mobile for performance)
    if (window.innerWidth > 768) {
        new AdvancedScrollEffects();
    }
    
    // Initialize mobile menu animations
    new MobileMenuAnimations();
    
    // Initialize responsive utilities
    new ResponsiveUtils();
    
    // Initialize mobile optimization
    new MobileOptimization();
    
    console.log('🚀 Responsive parallax portfolio initialized!');
});

// Handle page visibility for performance
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is not visible
        document.documentElement.style.setProperty('--animation-play-state', 'paused');
    } else {
        // Resume animations when page becomes visible
        document.documentElement.style.setProperty('--animation-play-state', 'running');
    }
});

// Add CSS variables for better performance
document.documentElement.style.setProperty('--scroll-position', '0px');

window.addEventListener('scroll', () => {
    document.documentElement.style.setProperty('--scroll-position', `${window.scrollY}px`);
});