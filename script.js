// Search functionality
function toggleSearchOptions() {
    const dropdown = document.getElementById('searchDropdown');
    dropdown.classList.toggle('active');
}

// Handle search form submission
function handleSearch(event) {
    event.preventDefault();
    const searchTerm = document.getElementById('heroSearch').value.trim();
    const location = document.getElementById('locationFilter').value;
    const age = document.getElementById('ageFilter').value;
    const service = document.getElementById('serviceFilter').value;
    
    if (searchTerm || location || age || service) {
        // Scroll to gallery section with search results
        document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
        
        // Filter escorts based on search criteria
        filterEscorts(searchTerm, location, age, service);
        
        // Show search results message
        showSearchResults(searchTerm, location, age, service);
    } else {
        alert('Please enter search criteria');
    }
}

// Filter escorts based on search criteria
function filterEscorts(searchTerm, location, age, service) {
    const escortItems = document.querySelectorAll('.gallery-item');
    let visibleCount = 0;
    
    escortItems.forEach(item => {
        let shouldShow = true;
        
        // Simple filtering logic (in a real app, this would be more sophisticated)
        if (searchTerm) {
            const itemText = item.textContent.toLowerCase();
            if (!itemText.includes(searchTerm.toLowerCase())) {
                shouldShow = false;
            }
        }
        
        if (shouldShow) {
            item.style.display = 'block';
            item.style.animation = `fadeInUp 0.5s ease ${visibleCount * 0.1}s both`;
            visibleCount++;
        } else {
            item.style.display = 'none';
        }
    });
    
    // If no results, show all items
    if (visibleCount === 0) {
        galleryItems.forEach(item => {
            item.style.display = 'block';
        });
    }
}

// Show search results message
function showSearchResults(searchTerm, location, age, service) {
    const gallery = document.getElementById('gallery');
    const existingMessage = gallery.querySelector('.search-results-message');
    
    if (existingMessage) {
        existingMessage.remove();
    }
    
    if (searchTerm || location || age || service) {
        const message = document.createElement('div');
        message.className = 'search-results-message';
        message.style.cssText = `
            background: rgba(255, 23, 68, 0.1);
            border: 1px solid #ff1744;
            border-radius: 10px;
            padding: 15px;
            margin-bottom: 30px;
            text-align: center;
            color: #333;
        `;
        
        let searchText = 'Search results';
        if (searchTerm) searchText += ` for "${searchTerm}"`;
        if (location) searchText += ` in ${location.replace('-', ' ')}`;
        if (age) searchText += ` (${age})`;
        if (service) searchText += ` - ${service.replace('-', ' ')}`;
        
        message.innerHTML = `
            <p><strong>${searchText}</strong></p>
            <button onclick="clearSearch()" style="
                background: #ff1744;
                color: white;
                border: none;
                padding: 8px 16px;
                border-radius: 5px;
                cursor: pointer;
                margin-top: 10px;
                font-size: 0.9rem;
            ">Clear Search</button>
        `;
        
        const galleryContainer = gallery.querySelector('.container');
        const galleryHeader = galleryContainer.querySelector('.section-header');
        galleryHeader.insertAdjacentElement('afterend', message);
    }
}

// Clear search and show all results
function clearSearch() {
    document.getElementById('heroSearch').value = '';
    document.getElementById('locationFilter').value = '';
    document.getElementById('ageFilter').value = '';
    document.getElementById('serviceFilter').value = '';
    
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.style.display = 'block';
        item.style.animation = 'none';
    });
    
    const message = document.querySelector('.search-results-message');
    if (message) {
        message.remove();
    }
    
    // Hide search dropdown
    document.getElementById('searchDropdown').classList.remove('active');
}

// Search suggestions functionality
function setupSearchSuggestions() {
    const searchInput = document.getElementById('heroSearch');
    const suggestionsContainer = document.getElementById('searchSuggestions');
    
    const suggestions = [
        'Neha - Independent Escort',
        'Sana - Pune City',
        'Kavya - Koregaon Park',
        'Amrita - Travel Companion',
        'Shivani - Dinner Date',
        'Supriya - Party Escort',
        'Tanushree - Companionship',
        'Alia Khan - Baner',
        'Jaskaur - Wakad',
        'Jayshree - Kothrud',
        'Sonia - Hinjewadi',
        'Companionship Services',
        'Dinner Date Escort',
        'Travel Companion',
        'Party Escort Pune',
        'Independent Escorts',
        'Pune City Escorts',
        'Koregaon Park',
        'Baner Escorts',
        'Wakad Services'
    ];
    
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        
        if (query.length > 1) {
            const filtered = suggestions.filter(item => 
                item.toLowerCase().includes(query)
            ).slice(0, 6);
            
            if (filtered.length > 0) {
                suggestionsContainer.innerHTML = filtered.map(item => 
                    `<div class="search-suggestion" onclick="selectSuggestion('${item}')">${item}</div>`
                ).join('');
                suggestionsContainer.style.display = 'block';
            } else {
                suggestionsContainer.style.display = 'none';
            }
        } else {
            suggestionsContainer.style.display = 'none';
        }
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-form')) {
            suggestionsContainer.style.display = 'none';
        }
    });
}

// Select suggestion
function selectSuggestion(suggestion) {
    document.getElementById('heroSearch').value = suggestion;
    document.getElementById('searchSuggestions').style.display = 'none';
}

// Search dropdown functionality removed - using simple search now

// Mobile menu toggle function
function toggleMenu() {
    const nav = document.getElementById('nav');
    const menuToggle = document.querySelector('.menu-toggle');
    
    if (nav && menuToggle) {
        nav.classList.toggle('active');
        menuToggle.classList.toggle('active');
    }
}



// Close mobile menu when clicking on links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');
    const nav = document.getElementById('nav');
    
    if (nav && navLinks.length > 0) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                const menuToggle = document.querySelector('.menu-toggle');
                if (menuToggle) {
                    menuToggle.classList.remove('active');
                }
            });
        });
    }
});

// Escorts loading removed - using static HTML cards instead

// Intersection Observer removed - not needed for static HTML cards

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Enhanced Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    setupEnhancedContactForm();
    setupContactCardAnimations();
});

// Enhanced Contact Form Setup
function setupEnhancedContactForm() {
    const modernForm = document.querySelector('.modern-form');
    if (!modernForm) return;
    
    // Setup floating labels
    setupFloatingLabels();
    
    // Setup form submission
    modernForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleEnhancedFormSubmission(this);
    });
    
    // Setup ripple effect on submit button
    setupRippleEffect();
}

// Floating Labels Functionality
function setupFloatingLabels() {
    const inputWrappers = document.querySelectorAll('.input-wrapper');
    
    inputWrappers.forEach(wrapper => {
        const input = wrapper.querySelector('input, textarea, select');
        const label = wrapper.querySelector('label');
        
        if (!input || !label) return;
        
        // Handle input events
        input.addEventListener('input', function() {
            updateFloatingLabel(wrapper, this.value.trim());
        });
        
        input.addEventListener('focus', function() {
            wrapper.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value.trim()) {
                wrapper.classList.remove('focused');
            }
        });
        
        // For select elements
        if (input.tagName === 'SELECT') {
            input.addEventListener('change', function() {
                updateFloatingLabel(wrapper, this.value);
            });
        }
        
        // Initialize state
        if (input.value.trim()) {
            updateFloatingLabel(wrapper, input.value.trim());
        }
    });
}

function updateFloatingLabel(wrapper, value) {
    const label = wrapper.querySelector('label');
    if (value) {
        label.style.transform = 'translateY(-10px) scale(0.8)';
        label.style.color = '#FCA311';
        label.style.fontWeight = '500';
    } else {
        label.style.transform = '';
        label.style.color = '';
        label.style.fontWeight = '';
    }
}

// Enhanced Form Submission
function handleEnhancedFormSubmission(form) {
    const submitBtn = form.querySelector('.enhanced-submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnIcon = submitBtn.querySelector('.btn-icon');
    
    // Validate form
    if (!validateEnhancedForm(form)) {
        showFormError('Please fill in all required fields correctly.');
        return;
    }
    
    // Start loading state
    setLoadingState(submitBtn, btnText, btnIcon, true);
    
    // Simulate form submission
    setTimeout(() => {
        showFormSuccess();
        form.reset();
        resetFormLabels();
        setLoadingState(submitBtn, btnText, btnIcon, false);
    }, 2000);
}

// Form Validation
function validateEnhancedForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        const wrapper = input.closest('.input-wrapper');
        
        if (!input.value.trim()) {
            isValid = false;
            wrapper.style.borderColor = '#DC2626';
            wrapper.style.boxShadow = '0 0 0 3px rgba(220, 38, 38, 0.3)';
        } else {
            wrapper.style.borderColor = '';
            wrapper.style.boxShadow = '';
        }
        
        // Email validation
        if (input.type === 'email' && input.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                isValid = false;
                wrapper.style.borderColor = '#DC2626';
                wrapper.style.boxShadow = '0 0 0 3px rgba(220, 38, 38, 0.3)';
            }
        }
        
        // Phone validation
        if (input.type === 'tel' && input.value.trim()) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(input.value.replace(/\s/g, ''))) {
                isValid = false;
                wrapper.style.borderColor = '#DC2626';
                wrapper.style.boxShadow = '0 0 0 3px rgba(220, 38, 38, 0.3)';
            }
        }
    });
    
    return isValid;
}

// Loading State Management
function setLoadingState(btn, btnText, btnIcon, isLoading) {
    if (isLoading) {
        btn.disabled = true;
        btnText.textContent = 'Sending...';
        btnIcon.innerHTML = `
            <svg class="animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" stroke-width="2" stroke-dasharray="31.416" stroke-dashoffset="31.416">
                    <animate attributeName="stroke-dashoffset" dur="2s" values="31.416;0" repeatCount="indefinite"/>
                </circle>
            </svg>
        `;
    } else {
        btn.disabled = false;
        btnText.textContent = 'Send Message';
        btnIcon.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22,2 15,22 11,13 2,9 22,2"></polygon>
            </svg>
        `;
    }
}

// Success/Error Messages
function showFormSuccess() {
    const notification = createNotification('success', 'Message sent successfully! We\'ll get back to you within 24 hours.');
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

function showFormError(message) {
    const notification = createNotification('error', message);
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

function createNotification(type, message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 20px 25px;
        border-radius: 15px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(10px);
    `;
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #10B981, #059669)';
    } else {
        notification.style.background = 'linear-gradient(135deg, #DC2626, #B91C1C)';
    }
    
    notification.textContent = message;
    return notification;
}

// Reset Form Labels
function resetFormLabels() {
    const inputWrappers = document.querySelectorAll('.input-wrapper');
    inputWrappers.forEach(wrapper => {
        const label = wrapper.querySelector('label');
        if (label) {
            label.style.transform = '';
            label.style.color = '';
            label.style.fontWeight = '';
        }
        wrapper.classList.remove('focused');
    });
}

// Ripple Effect
function setupRippleEffect() {
    const submitBtn = document.querySelector('.enhanced-submit-btn');
    if (!submitBtn) return;
    
    submitBtn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
        `;
        ripple.classList.add('btn-ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
}

// Contact Card Animations
function setupContactCardAnimations() {
    const contactCards = document.querySelectorAll('.contact-card');
    
    contactCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeInUp 0.6s ease forwards';
        
        // Add click animation
        card.addEventListener('click', function() {
            const link = this.querySelector('.contact-link[href]');
            if (link) {
                // Add click effect
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                    // Open link
                    if (link.href.startsWith('tel:') || link.href.startsWith('mailto:')) {
                        window.location.href = link.href;
                    }
                }, 150);
            }
        });
    });
}

// Add CSS animation for notification
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .animate-spin {
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(notificationStyle);

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .gallery-item, .about-text, .contact-info');
    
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
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Performance optimization: Preload critical resources
function preloadCriticalResources() {
    // Preload hero background image
    const heroImg = new Image();
    heroImg.src = 'images/banner-1.avif';
    
    // Preload first few gallery images
    const criticalImages = ['img7.webp', 'img8.webp', 'img11.webp'];
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = `images/${src}`;
    });
}

// SEO and performance optimizations
function optimizeForSEO() {
    // Add structured data for better SEO
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "Pune Escorts",
        "url": window.location.origin,
        "potentialAction": {
            "@type": "SearchAction",
            "target": window.location.origin + "/?s={search_term_string}",
            "query-input": "required name=search_term_string"
        }
    };
    
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // loadEscorts() removed - using static HTML cards instead
    animateOnScroll();
    preloadCriticalResources();
    optimizeForSEO();
    setupSearchSuggestions();
    
    // Add loading class to body
    document.body.classList.add('loaded');
});

// Service Worker registration for better performance (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(error) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Handle form input focus effects
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });
});

// Performance monitoring
function trackPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', function() {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log('Page load time:', loadTime + 'ms');
            
            // Track Core Web Vitals
            if ('web-vital' in window) {
                // This would integrate with web-vitals library if included
            }
        });
    }
}

trackPerformance();

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        const nav = document.getElementById('nav');
        if (nav.classList.contains('active')) {
            toggleMenu();
        }
    }
});

// Optimize images based on device pixel ratio
function optimizeImages() {
    if (window.devicePixelRatio > 1) {
        // Load higher resolution images for high-DPI displays
        const images = document.querySelectorAll('img[data-src-2x]');
        images.forEach(img => {
            if (img.dataset.src2x) {
                img.dataset.src = img.dataset.src2x;
            }
        });
    }
}

// Initialize image optimization
document.addEventListener('DOMContentLoaded', optimizeImages);

// Add error handling for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Fallback image or hide broken images
            this.style.display = 'none';
            console.log('Failed to load image:', this.src);
        });
    });
});

// Add touch event handling for mobile
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// Mobile menu toggle function
function toggleMenu() {
    const nav = document.getElementById('nav');
    const menuToggle = document.querySelector('.menu-toggle');
    
    nav.classList.toggle('active');
    menuToggle.classList.toggle('active');
}

// Close mobile menu when clicking on nav links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('#nav a');
    const nav = document.getElementById('nav');
    const menuToggle = document.querySelector('.menu-toggle');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Close mobile menu
            nav.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
});

// Simplified search function for new search bar
function handleSimpleSearch(event) {
    event.preventDefault();
    const searchTerm = document.getElementById('heroSearch').value.trim();
    
    if (searchTerm) {
        // Scroll to gallery section
        document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
        
        // Simple visual feedback
        const searchBtn = event.target.querySelector('.search-btn');
        const originalText = searchBtn.textContent;
        searchBtn.textContent = 'Searching...';
        searchBtn.style.background = 'linear-gradient(135deg, #059669, #10B981)';
        
        setTimeout(() => {
            searchBtn.textContent = originalText;
            searchBtn.style.background = 'linear-gradient(135deg, #DC2626, #FCA311)';
            
            // Show simple result message
            const resultMessage = document.createElement('div');
            resultMessage.innerHTML = `<div style="background: linear-gradient(135deg, rgba(26, 11, 11, 0.95) 0%, rgba(45, 20, 21, 0.95) 100%); color: #FCA311; padding: 15px 25px; border-radius: 25px; margin-top: 20px; border: 2px solid rgba(220, 38, 38, 0.3); backdrop-filter: blur(10px); text-align: center; box-shadow: 0 8px 25px rgba(220, 38, 38, 0.3);">
                Showing results for: "<strong>${searchTerm}</strong>" - Browse our gallery below
            </div>`;
            
            const searchContainer = document.querySelector('.search-container');
            const existingMessage = searchContainer.querySelector('.search-result-message');
            if (existingMessage) {
                existingMessage.remove();
            }
            
            resultMessage.className = 'search-result-message';
            searchContainer.appendChild(resultMessage);
            
            // Remove message after 5 seconds
            setTimeout(() => {
                if (resultMessage.parentNode) {
                    resultMessage.remove();
                }
            }, 5000);
        }, 1000);
    } else {
        // Show error message
        const input = document.getElementById('heroSearch');
        input.style.border = '2px solid #DC2626';
        input.placeholder = 'Please enter a search term...';
        
        setTimeout(() => {
            input.style.border = 'none';
            input.placeholder = 'Search by name, location, or service...';
        }, 2000);
    }
}

// Debounce function for performance
function debounce(func, wait) {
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

// Optimized scroll handler
const optimizedScrollHandler = debounce(function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);
