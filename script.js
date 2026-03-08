// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - initializing scripts');
    
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });
    
    // Schedule filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    const scheduleDays = document.querySelectorAll('.schedule-day');
    
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                // Get the day to show
                const day = this.getAttribute('data-day');
                
                // Hide all schedule days
                scheduleDays.forEach(day => day.classList.remove('active'));
                
                // Show the selected day
                const selectedDay = document.getElementById(day);
                if (selectedDay) {
                    selectedDay.classList.add('active');
                }
            });
        });
    }
    
    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const firstName = document.getElementById('firstName')?.value.trim() || '';
            const lastName = document.getElementById('lastName')?.value.trim() || '';
            const email = document.getElementById('email')?.value.trim() || '';
            const phone = document.getElementById('phone')?.value.trim() || '';
            const subject = document.getElementById('subject')?.value || '';
            const message = document.getElementById('message')?.value.trim() || '';
            const newsletter = document.getElementById('newsletter')?.checked || false;
            
            // Validation
            let isValid = true;
            
            if (!firstName) {
                showFieldError('firstName', 'First name is required');
                isValid = false;
            } else {
                clearFieldError('firstName');
            }
            
            if (!lastName) {
                showFieldError('lastName', 'Last name is required');
                isValid = false;
            } else {
                clearFieldError('lastName');
            }
            
            if (!email) {
                showFieldError('email', 'Email is required');
                isValid = false;
            } else if (!isValidEmail(email)) {
                showFieldError('email', 'Please enter a valid email address');
                isValid = false;
            } else {
                clearFieldError('email');
            }
            
            if (!subject) {
                showFieldError('subject', 'Please select a subject');
                isValid = false;
            } else {
                clearFieldError('subject');
            }
            
            if (!message) {
                showFieldError('message', 'Message is required');
                isValid = false;
            } else if (message.length < 20) {
                showFieldError('message', 'Message must be at least 20 characters');
                isValid = false;
            } else {
                clearFieldError('message');
            }
            
            if (phone && !isValidPhone(phone)) {
                showFieldError('phone', 'Please enter a valid phone number');
                isValid = false;
            } else {
                clearFieldError('phone');
            }
            
            if (isValid) {
                // Prepare form data
                const formData = {
                    firstName,
                    lastName,
                    email,
                    phone,
                    subject,
                    message,
                    newsletter,
                    timestamp: new Date().toISOString()
                };
                
                // Simulate sending to server
                console.log('Form submitted:', formData);
                
                // Show success message
                showNotification('Thank you for contacting us! We\'ll get back to you soon.', 'success');
                
                // Reset form
                contactForm.reset();
            }
        });
    }
    
    // Email validation helper
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Phone validation helper (simple Kenyan phone number format)
    function isValidPhone(phone) {
        const re = /^(\+254|0)[7][0-9]{8}$/;
        return re.test(phone);
    }
    
    // Show field error
    function showFieldError(fieldId, message) {
        const field = document.getElementById(fieldId);
        if (!field) return;
        
        const formGroup = field.closest('.form-group');
        if (!formGroup) return;
        
        let error = formGroup.querySelector('.error-message');
        
        if (!error) {
            error = document.createElement('div');
            error.className = 'error-message';
            formGroup.appendChild(error);
        }
        
        error.textContent = message;
        field.style.borderColor = '#ff3366';
    }
    
    // Clear field error
    function clearFieldError(fieldId) {
        const field = document.getElementById(fieldId);
        if (!field) return;
        
        const formGroup = field.closest('.form-group');
        if (!formGroup) return;
        
        const error = formGroup.querySelector('.error-message');
        
        if (error) {
            error.remove();
        }
        
        field.style.borderColor = '';
    }
    
    // Show notification
    function showNotification(message, type) {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 3000);
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && href !== '#') {
                e.preventDefault();
                
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Video hover effect
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        video.addEventListener('mouseenter', function() {
            this.play();
        });
        
        video.addEventListener('mouseleave', function() {
            this.pause();
        });
    });
    
    // Gallery image click
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img) {
                createLightbox(img.src);
            }
        });
    });
    
    // Lightbox function
    function createLightbox(src) {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        
        const img = document.createElement('img');
        img.src = src;
        
        const closeBtn = document.createElement('div');
        closeBtn.className = 'lightbox-close';
        closeBtn.innerHTML = '&times;';
        
        lightbox.appendChild(img);
        lightbox.appendChild(closeBtn);
        
        closeBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            lightbox.remove();
        });
        
        lightbox.addEventListener('click', function() {
            this.remove();
        });
        
        document.body.appendChild(lightbox);
    }
    
    // Gallery Filtering
    const galleryFilterBtns = document.querySelectorAll('.gallery-filters .filter-btn');
    const galleryFilterItems = document.querySelectorAll('.gallery-item');
    
    if (galleryFilterBtns.length > 0) {
        galleryFilterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all filter buttons
                galleryFilterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                galleryFilterItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
    
    // Load More Functionality
    let currentItems = 6;
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    if (loadMoreBtn && galleryFilterItems.length > 0) {
        // Initially hide items beyond first 6
        galleryFilterItems.forEach((item, index) => {
            if (index >= currentItems) {
                item.style.display = 'none';
            }
        });
        
        loadMoreBtn.addEventListener('click', function() {
            const hiddenItems = Array.from(galleryFilterItems).filter(item => item.style.display === 'none');
            const nextItems = hiddenItems.slice(0, 3);
            
            nextItems.forEach(item => {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            });
            
            if (hiddenItems.length <= 3) {
                this.style.display = 'none';
            }
        });
    }
    
    // Video Play on Click
    const videoCards = document.querySelectorAll('.video-card');
    
    videoCards.forEach(card => {
        const playButton = card.querySelector('.play-button');
        const video = card.querySelector('video');
        
        if (playButton && video) {
            playButton.addEventListener('click', function() {
                if (video.paused) {
                    // Create modal for video playback
                    createVideoModal(video.currentSrc || video.querySelector('source')?.src || '');
                }
            });
        }
    });
    
    // Create Video Modal
    function createVideoModal(videoSrc) {
        if (!videoSrc) return;
        
        const modal = document.createElement('div');
        modal.className = 'lightbox';
        
        const video = document.createElement('video');
        video.controls = true;
        video.autoplay = true;
        video.style.maxWidth = '90%';
        video.style.maxHeight = '90%';
        
        const source = document.createElement('source');
        source.src = videoSrc;
        source.type = 'video/mp4';
        
        video.appendChild(source);
        
        const closeBtn = document.createElement('div');
        closeBtn.className = 'lightbox-close';
        closeBtn.innerHTML = '&times;';
        
        modal.appendChild(video);
        modal.appendChild(closeBtn);
        
        closeBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            modal.remove();
        });
        
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        document.body.appendChild(modal);
    }
    
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', function() {
                item.classList.toggle('active');
                
                // Close other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
            });
        }
    });
    
    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-card h3, .stat-card.mini h3');
    
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString() + (element.textContent.includes('+') ? '+' : '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString() + (element.textContent.includes('+') ? '+' : '');
            }
        }, 20);
    }
    
    // Check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Trigger counter when stats are in viewport
    let counterTriggered = false;
    
    window.addEventListener('scroll', function() {
        if (!counterTriggered) {
            const statsSection = document.querySelector('.stats-grid');
            if (statsSection && isInViewport(statsSection)) {
                statNumbers.forEach(stat => {
                    const text = stat.textContent;
                    const target = parseInt(text.replace(/[^0-9]/g, ''));
                    if (!isNaN(target)) {
                        animateCounter(stat, target);
                    }
                });
                counterTriggered = true;
            }
        }
    });
    
    // Add parallax effect to hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
        });
    }
    
    // Add tooltips to social icons
    const socialIcons = document.querySelectorAll('.social-icons a, .social-link');
    socialIcons.forEach(icon => {
        const href = icon.getAttribute('href');
        if (href && href !== '#') {
            const platform = href.replace('#', '');
            icon.setAttribute('title', `Follow us on ${platform.charAt(0).toUpperCase() + platform.slice(1)}`);
        }
    });
    
    // Dynamic year in footer
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = yearElement.textContent.replace(/2024/g, currentYear);
    }
    
    // Audio player enhancements - pause others when one plays
    const audioElements = document.querySelectorAll('audio');
    audioElements.forEach(audio => {
        audio.addEventListener('play', function() {
            // Pause all other audio when this one plays
            audioElements.forEach(otherAudio => {
                if (otherAudio !== audio && !otherAudio.paused) {
                    otherAudio.pause();
                }
            });
        });
    });
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
    
    // Back to top button
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.className = 'back-to-top';
    
    document.body.appendChild(backToTop);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Add hover effect to cards
    const cards = document.querySelectorAll('.stat-card, .speaker-card, .team-member, .gallery-item, .contact-info-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Newsletter form handling
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const privacyCheck = this.querySelector('#privacy');
            
            if (emailInput && emailInput.value.trim()) {
                if (isValidEmail(emailInput.value.trim())) {
                    if (privacyCheck && privacyCheck.checked) {
                        showNotification('Successfully subscribed to newsletter!', 'success');
                        emailInput.value = '';
                    } else {
                        showNotification('Please agree to the privacy policy', 'error');
                    }
                } else {
                    showNotification('Please enter a valid email address', 'error');
                }
            } else {
                showNotification('Please enter your email address', 'error');
            }
        });
    }
    
    console.log('All scripts initialized');
});

// Preload videos for better performance
function preloadVideos() {
    const videos = document.querySelectorAll('video[preload="auto"]');
    videos.forEach(video => {
        video.load();
    });
}

// Handle browser back/forward buttons
window.addEventListener('popstate', function() {
    location.reload();
});