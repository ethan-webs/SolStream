// SolStream Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all components
    initSmoothScrolling();
    initNavbarEffects();
    initStreamerCards();
    initTournamentCards();
    initPlanCards();
    initVideoBackground();
    initLiveIndicator();
    initScrollAnimations();
    
    // Smooth scrolling for navigation links
    function initSmoothScrolling() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Navbar effects and animations
    function initNavbarEffects() {
        const header = document.querySelector('.header');
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add/remove background blur based on scroll position
            if (scrollTop > 100) {
                header.style.backgroundColor = 'rgba(0, 0, 0, 0.98)';
            } else {
                header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
            }
            
            // Hide/show navbar on scroll
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        });
        
        // Add transition for smooth navbar animations
        header.style.transition = 'all 0.3s ease';
    }
    
    // Streamer card interactions
    function initStreamerCards() {
        const streamerCards = document.querySelectorAll('.streamer-card');
        
        streamerCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
            
            // Add click functionality to streamer cards
            card.addEventListener('click', function() {
                const streamerName = this.querySelector('h5').textContent;
                showNotification(`Now watching ${streamerName}'s stream!`);
            });
        });
    }
    
    // Tournament card interactions
    function initTournamentCards() {
        const notifyButtons = document.querySelectorAll('.tournament-card .btn');
        
        notifyButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                
                const tournamentName = this.closest('.tournament-card').querySelector('h5').textContent;
                
                if (this.textContent === 'Notify Me') {
                    this.textContent = 'Notified!';
                    this.classList.remove('btn-outline-primary');
                    this.classList.add('btn-success');
                    showNotification(`You'll be notified about ${tournamentName}!`);
                } else {
                    this.textContent = 'Notify Me';
                    this.classList.remove('btn-success');
                    this.classList.add('btn-outline-primary');
                    showNotification(`Notifications disabled for ${tournamentName}`);
                }
            });
        });
    }
    
    // Plan card interactions
    function initPlanCards() {
        const planButtons = document.querySelectorAll('.plan-card .btn');
        
        planButtons.forEach(button => {
            button.addEventListener('click', function() {
                const planName = this.closest('.plan-card').querySelector('h3').textContent;
                const planPrice = this.closest('.plan-card').querySelector('.price').textContent;
                
                if (planName === 'Free') {
                    showNotification(`Starting your free ${planName} plan!`);
                } else {
                    showNotification(`Starting your ${planName} trial for ${planPrice}!`);
                }
            });
        });
    }
    
    // Video background functionality
    function initVideoBackground() {
        const heroVideo = document.getElementById('heroVideo');
        const videoBackground = document.querySelector('.video-background');
        
        if (heroVideo) {
            // Fallback for video loading issues
            heroVideo.addEventListener('error', function() {
                console.log('Video failed to load, using fallback background');
                this.style.display = 'none';
                videoBackground.classList.add('fallback');
                document.querySelector('.video-overlay').style.background = 
                    'linear-gradient(135deg, rgba(0, 0, 0, 0.8), rgba(255, 0, 255, 0.4), rgba(0, 255, 255, 0.4))';
            });
            
            // Pause video on mobile to save bandwidth
            if (window.innerWidth <= 768) {
                heroVideo.pause();
                heroVideo.style.display = 'none';
                videoBackground.classList.add('fallback');
            }
        }
    }
    
    // Live indicator animation
    function initLiveIndicator() {
        const liveDot = document.querySelector('.live-dot');
        
        if (liveDot) {
            // Add extra pulse effect
            setInterval(() => {
                liveDot.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    liveDot.style.transform = 'scale(1)';
                }, 200);
            }, 3000);
        }
    }
    
    // Scroll animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.streamer-card, .tournament-card, .feature-icon, .plan-card');
        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });
    }
    
    // Notification system
    function showNotification(message) {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        // Create new notification
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, var(--magenta), var(--electric-blue));
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(255, 0, 255, 0.4);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;
        
        notification.querySelector('.notification-content').style.cssText = `
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        `;
        
        notification.querySelector('.notification-close').style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            line-height: 1;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close button functionality
        notification.querySelector('.notification-close').addEventListener('click', function() {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
    
    // Hero section parallax effect
    function initHeroParallax() {
        const hero = document.querySelector('.hero');
        const videoOverlay = document.querySelector('.video-overlay');
        
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (videoOverlay) {
                videoOverlay.style.transform = `translateY(${rate}px)`;
            }
        });
    }
    
    // Initialize parallax effect
    initHeroParallax();
    
    // Add CSS variables to root for JavaScript access
    const root = document.documentElement;
    root.style.setProperty('--magenta', '#ff00ff');
    root.style.setProperty('--electric-blue', '#00ffff');
    
    // Performance optimization: Throttle scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
    
    // Apply throttling to scroll events
    const throttledScrollHandler = throttle(function() {
        // Scroll-based animations can go here
    }, 16); // ~60fps
    
    window.addEventListener('scroll', throttledScrollHandler);
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // Mobile menu toggle enhancement
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            // Add custom animation class
            navbarCollapse.classList.toggle('show');
            
            // Close mobile menu when clicking on a link
            const mobileNavLinks = navbarCollapse.querySelectorAll('.nav-link');
            mobileNavLinks.forEach(link => {
                link.addEventListener('click', function() {
                    navbarCollapse.classList.remove('show');
                });
            });
        });
    }
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Escape key closes mobile menu
        if (e.key === 'Escape') {
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        }
        
        // Enter key activates focused buttons
        if (e.key === 'Enter') {
            const focusedElement = document.activeElement;
            if (focusedElement && focusedElement.classList.contains('btn')) {
                focusedElement.click();
            }
        }
    });
    
    // Add focus management for accessibility
    const focusableElements = document.querySelectorAll('button, a, input, textarea, select');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid var(--electric-blue)';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
    
    console.log('SolStream landing page initialized successfully! 🎮');
});
