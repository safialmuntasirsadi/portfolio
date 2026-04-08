// ==================== DATA LOADING ====================
// No backend - using static portfolio-data.json
let portfolioData = null;

// Load all data from backend
async function loadPortfolioData() {
    try {
        const response = await fetch('portfolio-data.json');
        portfolioData = await response.json();
        
        // Render all dynamic content
        renderProfile();
        renderPublications();
        renderAchievements();
        renderLeadership();
        renderExpertise();
        renderGallery();
    } catch (error) {
        console.error('Error loading portfolio data:', error);
        console.log('Using static content - backend not available');
    }
}

// Render functions
function renderProfile() {
    if (!portfolioData || !portfolioData.profile) return;
    
    const profile = portfolioData.profile;
    
    // Update meta tags
    if (profile.name) {
        document.title = `${profile.name} | ${profile.title || 'Agricultural Researcher'}`;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.content = `${profile.name} - ${profile.subtitle || 'Agricultural Researcher, Data Analyst'}`;
        }
    }
    
    // Update logo/navbar name
    const logoText = document.querySelector('.logo-text');
    if (logoText && profile.name) {
        logoText.textContent = profile.name;
    }
    
    // Update hero section title (first line)
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const lines = heroTitle.querySelectorAll('.title-line');
        if (lines.length > 0 && profile.title) {
            lines[0].textContent = profile.title;
        }
    }
    
    // Update hero subtitle
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle && profile.subtitle) {
        heroSubtitle.textContent = profile.subtitle;
    }
    
    // Update hero badge (target the second span, not the badge-dot)
    const heroBadgeSpans = document.querySelectorAll('.hero-badge span');
    if (heroBadgeSpans.length > 1 && profile.badge) {
        heroBadgeSpans[1].textContent = profile.badge;
    }
    
    // Update footer name
    const footerName = document.querySelector('.footer-bottom h3');
    if (footerName && profile.name) {
        footerName.textContent = profile.name;
    }
    
    const copyrightText = document.querySelector('.footer-bottom p');
    if (copyrightText && profile.name) {
        const year = new Date().getFullYear();
        copyrightText.textContent = `© ${year} ${profile.name}. All rights reserved.`;
    }
    
    // Update about section image alt text
    const aboutImage = document.querySelector('.about-image img');
    if (aboutImage && profile.name) {
        aboutImage.alt = profile.name;
    }
    
    // Update hero image alt text
    const heroImage = document.querySelector('.image-wrapper img');
    if (heroImage && profile.name) {
        heroImage.alt = profile.name;
    }
    
    // Update CV download button if profile has CV
    if (profile.cvFile) {
        const cvButton = document.querySelector('.btn-secondary[href*="Cv"]');
        if (cvButton) {
            cvButton.href = profile.cvFile;
        }
    }
}

function renderPublications() {
    if (!portfolioData || !portfolioData.publications || portfolioData.publications.length === 0) return;
    
    const container = document.querySelector('#publications .publications-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    portfolioData.publications.forEach(pub => {
        const card = document.createElement('div');
        card.className = 'publication-card';
        card.innerHTML = `
            ${pub.badge ? `<span class="card-badge">${pub.badge}</span>` : ''}
            <div class="card-icon">
                <i class="fas fa-book"></i>
            </div>
            <h3 class="card-title">${pub.title}</h3>
            ${pub.journal ? `<p class="publication-journal">${pub.journal}</p>` : ''}
            ${pub.year ? `<p class="publication-year">${pub.year}</p>` : ''}
            ${pub.description ? `<p class="card-description">${pub.description}</p>` : ''}
            ${pub.link ? `<a href="${pub.link}" class="card-link" target="_blank">Read More <i class="fas fa-arrow-right"></i></a>` : ''}
        `;
        container.appendChild(card);
    });
}

function renderAchievements() {
    if (!portfolioData || !portfolioData.achievements || portfolioData.achievements.length === 0) return;
    
    const container = document.querySelector('#achievements .achievements-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    portfolioData.achievements.forEach(ach => {
        const card = document.createElement('div');
        card.className = 'achievement-card';
        card.innerHTML = `
            <div class="achievement-icon">
                <i class="fas ${ach.icon || 'fa-trophy'}"></i>
            </div>
            <h3>${ach.title}</h3>
            ${ach.organization ? `<p class="achievement-org">${ach.organization}</p>` : ''}
            ${ach.description ? `<p>${ach.description}</p>` : ''}
            ${ach.date ? `<p class="achievement-date">${ach.date}</p>` : ''}
        `;
        container.appendChild(card);
    });
}

function renderLeadership() {
    if (!portfolioData || !portfolioData.leadership || portfolioData.leadership.length === 0) return;
    
    const container = document.querySelector('#leadership .leadership-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    portfolioData.leadership.forEach(lead => {
        const card = document.createElement('div');
        card.className = 'leadership-card';
        card.innerHTML = `
            <div class="leadership-header">
                <i class="fas ${lead.icon || 'fa-users'}"></i>
                <div>
                    <h3>${lead.title}</h3>
                    ${lead.organization ? `<p class="leadership-org">${lead.organization}</p>` : ''}
                </div>
            </div>
            ${lead.period ? `<p class="leadership-period">${lead.period}</p>` : ''}
            ${lead.description ? `<p>${lead.description}</p>` : ''}
        `;
        container.appendChild(card);
    });
}

function renderExpertise() {
    if (!portfolioData || !portfolioData.expertise || portfolioData.expertise.length === 0) return;
    
    const container = document.querySelector('#expertise .expertise-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    portfolioData.expertise.forEach(exp => {
        const item = document.createElement('div');
        item.className = 'expertise-item';
        item.innerHTML = `
            <i class="fas ${exp.icon || 'fa-lightbulb'}"></i>
            <h3>${exp.title}</h3>
            ${exp.description ? `<p>${exp.description}</p>` : ''}
        `;
        container.appendChild(item);
    });
}

function renderGallery() {
    if (!portfolioData || !portfolioData.gallery || portfolioData.gallery.length === 0) return;
    
    const slidesContainer = document.querySelector('.slides-container');
    const thumbnailsContainer = document.querySelector('.thumbnails-container');
    const indicatorsContainer = document.querySelector('.indicators');
    
    if (!slidesContainer || !thumbnailsContainer || !indicatorsContainer) return;
    
    slidesContainer.innerHTML = '';
    thumbnailsContainer.innerHTML = '';
    indicatorsContainer.innerHTML = '';
    
    portfolioData.gallery.forEach((img, index) => {
        // Add slide
        const slide = document.createElement('div');
        slide.className = 'slide';
        slide.innerHTML = `<img src="${img.url}" alt="${img.title || 'Gallery image'}">`;
        slidesContainer.appendChild(slide);
        
        // Add thumbnail
        const thumbnail = document.createElement('div');
        thumbnail.className = 'thumbnail';
        thumbnail.onclick = () => window.SlideshowManager.goToSlide(index);
        thumbnail.innerHTML = `<img src="${img.url}" alt="${img.title || 'Gallery image'}">`;
        thumbnailsContainer.appendChild(thumbnail);
        
        // Add indicator
        const indicator = document.createElement('span');
        indicator.className = 'indicator';
        indicator.onclick = () => window.SlideshowManager.goToSlide(index);
        indicatorsContainer.appendChild(indicator);
    });
    
    // Reinitialize slideshow
    if (window.SlideshowManager && window.SlideshowManager.init) {
        window.SlideshowManager.init();
    }
}

// Load data when page loads
document.addEventListener('DOMContentLoaded', async () => {
    await loadPortfolioData();
    // Reinitialize animations after content loads
    setTimeout(() => {
        initRevealAnimations();
    }, 100);
});

// ==================== NAVIGATION ====================
// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Enhanced navbar background on scroll with smooth transitions
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 10px 40px rgba(45, 80, 22, 0.12)';
        navbar.style.padding = '0.5rem 0';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 8px 32px rgba(45, 80, 22, 0.08)';
        navbar.style.padding = '0.6rem 0';
    }
});

// Gallery Lightbox Functionality - DISABLED (Now using slideshow)
// The old lightbox code has been replaced by the slideshow component
// This prevents conflicts and scroll issues

// Note: Gallery lightbox is still available on pages/gallery.html
// The home page now uses a slideshow carousel instead

// Scroll animations (removed to prevent conflicts with slideshow)

// Active navigation link on scroll
const sections = document.querySelectorAll('section[id]');

function setActiveNav() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', setActiveNav);

// Prevent default download behavior for CV view
document.querySelectorAll('a[target="_blank"][href*=".pdf"]').forEach(link => {
    link.addEventListener('click', (e) => {
        if (!link.hasAttribute('download')) {
            // This will open in a new tab to view
            return true;
        }
    });
});

// Add smooth fade-in on page load
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Form submission handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        
        // Show success message (in a real app, this would send the data to a server)
        alert(`Thank you ${name}! Your message has been received. I'll get back to you soon!`);
        
        // Reset form
        contactForm.reset();
    });
}

// Improved scroll animations with intersection observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            fadeInObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add fade-in animation to all cards and sections (excluding slides to prevent conflicts)
const animatedElements = document.querySelectorAll('.publication-card, .achievement-card, .leadership-card, .gallery-item, .expertise-item, .timeline-item');

animatedElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(50px)';
    element.style.transition = `opacity 0.3s ease ${index * 0.05}s, transform 0.3s ease ${index * 0.05}s`;
    fadeInObserver.observe(element);
});

// Smooth parallax effect for hero section (subtle)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        // Very subtle parallax - only on background
        hero.style.transform = `translateY(${scrolled * 0.15}px)`;
    }
});

// Navbar hide/show on scroll
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');
let scrollThreshold = 100;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > scrollThreshold) {
        if (scrollTop > lastScrollTop) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
        }
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
});

// Stats counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statItems = entry.target.querySelectorAll('.stat-item h3');
            statItems.forEach(stat => {
                const target = stat.textContent;
                const number = parseInt(target);
                
                if (!isNaN(number)) {
                    let current = 0;
                    const increment = number / 50;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= number) {
                            stat.textContent = target;
                            clearInterval(timer);
                        } else {
                            stat.textContent = Math.floor(current) + target.replace(/[0-9]/g, '');
                        }
                    }, 30);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
});

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// Gallery lightbox functionality
const galleryItems = document.querySelectorAll('.gallery-item');
let currentImageIndex = 0;

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentImageIndex = index;
        openLightbox();
    });
});

function openLightbox() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <img src="${galleryItems[currentImageIndex].querySelector('img').src}" alt="Gallery Image">
            <div class="lightbox-nav">
                <button class="lightbox-prev">&#10094;</button>
                <button class="lightbox-next">&#10095;</button>
            </div>
        </div>
    `;
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => lightbox.classList.add('active'), 10);
    
    // Close lightbox
    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    
    // Navigation
    lightbox.querySelector('.lightbox-prev').addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox(-1);
    });
    
    lightbox.querySelector('.lightbox-next').addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox(1);
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyPress);
}

function closeLightbox() {
    const lightbox = document.querySelector('.lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        setTimeout(() => {
            lightbox.remove();
            document.body.style.overflow = '';
        }, 300);
        document.removeEventListener('keydown', handleKeyPress);
    }
}

function navigateLightbox(direction) {
    currentImageIndex += direction;
    if (currentImageIndex < 0) currentImageIndex = galleryItems.length - 1;
    if (currentImageIndex >= galleryItems.length) currentImageIndex = 0;
    
    const lightboxImg = document.querySelector('.lightbox img');
    if (lightboxImg) {
        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            lightboxImg.src = galleryItems[currentImageIndex].querySelector('img').src;
            lightboxImg.style.opacity = '1';
        }, 200);
    }
}

function handleKeyPress(e) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
}

// Add lightbox styles dynamically
const lightboxStyles = document.createElement('style');
lightboxStyles.textContent = `
    .lightbox {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    .lightbox.active {
        opacity: 1;
    }
    
    .lightbox-content {
        position: relative;
        max-width: 90%;
        max-height: 90%;
    }
    
    .lightbox img {
        max-width: 100%;
        max-height: 90vh;
        object-fit: contain;
        transition: opacity 0.3s ease;
    }
    
    .lightbox-close {
        position: absolute;
        top: -50px;
        right: 0;
        font-size: 40px;
        color: white;
        cursor: pointer;
        transition: color 0.3s;
    }
    
    .lightbox-close:hover {
        color: #2ecc71;
    }
    
    .lightbox-nav button {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(46, 204, 113, 0.8);
        color: white;
        border: none;
        font-size: 30px;
        padding: 20px;
        cursor: pointer;
        transition: background 0.3s;
        border-radius: 5px;
    }
    
    .lightbox-nav button:hover {
        background: rgba(46, 204, 113, 1);
    }
    
    .lightbox-prev {
        left: -80px;
    }
    
    .lightbox-next {
        right: -80px;
    }
    
    @media (max-width: 768px) {
        .lightbox-prev {
            left: 10px;
        }
        .lightbox-next {
            right: 10px;
        }
        .lightbox-close {
            top: 10px;
            right: 10px;
        }
    }
`;
document.head.appendChild(lightboxStyles);

// Typing effect for hero title
const heroTitle = document.querySelector('.hero-title .gradient-text');
if (heroTitle) {
    const originalText = heroTitle.textContent;
    // Set minimum width to prevent layout shift
    const tempSpan = document.createElement('span');
    tempSpan.style.visibility = 'hidden';
    tempSpan.style.position = 'absolute';
    tempSpan.textContent = originalText;
    tempSpan.className = heroTitle.className;
    document.body.appendChild(tempSpan);
    const fullWidth = tempSpan.offsetWidth;
    document.body.removeChild(tempSpan);
    
    heroTitle.style.display = 'inline-block';
    heroTitle.style.minWidth = fullWidth + 'px';
    heroTitle.textContent = '';
    let charIndex = 0;
    
    function typeWriter() {
        if (charIndex < originalText.length) {
            heroTitle.textContent += originalText.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 100);
        }
    }
    
    setTimeout(typeWriter, 500);
}

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 50; // Reduced from 150 to reveal earlier
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

// Initialize scroll reveal
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Add reveal class to elements that should animate
function initRevealAnimations() {
    // Add reveal class to section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.classList.add('reveal');
    });
    
    // Add reveal class to cards
    const cards = document.querySelectorAll('.publication-card, .achievement-card, .leadership-card, .expertise-item');
    cards.forEach((card, index) => {
        card.classList.add('reveal');
        card.style.transitionDelay = `${index * 0.05}s`;
    });
    
    // Add reveal to about section
    const aboutText = document.querySelector('.about-text');
    if (aboutText) aboutText.classList.add('reveal');
    
    const aboutImage = document.querySelector('.about-image');
    if (aboutImage) {
        aboutImage.classList.add('reveal');
        aboutImage.style.transitionDelay = '0.2s';
    }
    
    // Trigger initial reveal check
    revealOnScroll();
}

document.addEventListener('DOMContentLoaded', () => {
    initRevealAnimations();
});

// ========================================
// SLIDESHOW FUNCTIONALITY
// ========================================
window.SlideshowManager = (function() {
    'use strict';
    
    var currentSlide = 0;
    var autoplayInterval;
    var isAutoplayRunning = true;

    function showSlide(index, preventPageScroll) {
        const slides = document.querySelectorAll('.slide');
        const indicators = document.querySelectorAll('.indicator');
        const thumbnails = document.querySelectorAll('.thumbnail');
        
        if (!slides.length) return;
        
        // Wrap around
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;
        
        // Remove active class from all
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(ind => ind.classList.remove('active'));
        thumbnails.forEach(thumb => thumb.classList.remove('active'));
        
        // Add active class to current
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
        thumbnails[currentSlide].classList.add('active');
        
        // Scroll thumbnail into view (only horizontally, don't scroll the page)
        if (thumbnails[currentSlide] && !preventPageScroll) {
            // Scroll only within the thumbnail container, not the whole page
            const thumbnailContainer = thumbnails[currentSlide].parentElement;
            const thumbnailLeft = thumbnails[currentSlide].offsetLeft;
            const containerWidth = thumbnailContainer.clientWidth;
            const thumbnailWidth = thumbnails[currentSlide].clientWidth;
            
            thumbnailContainer.scrollLeft = thumbnailLeft - (containerWidth / 2) + (thumbnailWidth / 2);
        }
    }

    function changeSlide(direction) {
        console.log('changeSlide called with direction:', direction);
        showSlide(currentSlide + direction);
        resetAutoplay();
    }

    function goToSlide(index) {
        console.log('goToSlide called with index:', index);
        showSlide(index);
        resetAutoplay();
    }

    function startAutoplay() {
        isAutoplayRunning = true;
        autoplayInterval = setInterval(function() {
            showSlide(currentSlide + 1);
        }, 5000);
        
        const toggleBtn = document.querySelector('.autoplay-toggle i');
        if (toggleBtn) {
            toggleBtn.className = 'fas fa-pause';
        }
    }

    function stopAutoplay() {
        isAutoplayRunning = false;
        clearInterval(autoplayInterval);
        
        const toggleBtn = document.querySelector('.autoplay-toggle i');
        if (toggleBtn) {
            toggleBtn.className = 'fas fa-play';
        }
    }

    function toggleAutoplay() {
        console.log('toggleAutoplay called, current state:', isAutoplayRunning);
        if (isAutoplayRunning) {
            stopAutoplay();
        } else {
            startAutoplay();
        }
    }

    function resetAutoplay() {
        if (isAutoplayRunning) {
            clearInterval(autoplayInterval);
            startAutoplay();
        }
    }
    
    // Expose public API
    return {
        showSlide: showSlide,
        changeSlide: changeSlide,
        goToSlide: goToSlide,
        startAutoplay: startAutoplay,
        stopAutoplay: stopAutoplay,
        toggleAutoplay: toggleAutoplay,
        resetAutoplay: resetAutoplay
    };
})();

// Attach to window for inline handlers
window.changeSlide = function(direction) {
    window.SlideshowManager.changeSlide(direction);
};

window.goToSlide = function(index) {
    window.SlideshowManager.goToSlide(index);
};

window.toggleAutoplay = function() {
    window.SlideshowManager.toggleAutoplay();
};

// Keyboard navigation for slideshow
document.addEventListener('keydown', function(e) {
    const slideshowContainer = document.querySelector('.slideshow-container');
    if (!slideshowContainer) return;
    
    if (e.key === 'ArrowLeft') {
        window.SlideshowManager.changeSlide(-1);
    } else if (e.key === 'ArrowRight') {
        window.SlideshowManager.changeSlide(1);
    }
});

// Touch/swipe support for mobile
var touchStartX = 0;
var touchEndX = 0;

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next slide
            window.SlideshowManager.changeSlide(1);
        } else {
            // Swipe right - prev slide
            window.SlideshowManager.changeSlide(-1);
        }
    }
}

// Initialize slideshow when DOM is ready (consolidated initialization)
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing slideshow...');
    
    // Ensure page starts at the top
    window.scrollTo(0, 0);
    
    const slideshowContainer = document.querySelector('.slideshow-container');
    if (slideshowContainer) {
        console.log('Slideshow container found');
        
        // Setup touch/swipe support for mobile
        const slideshowWrapper = document.querySelector('.slideshow-wrapper');
        if (slideshowWrapper) {
            slideshowWrapper.addEventListener('touchstart', function(e) {
                touchStartX = e.changedTouches[0].screenX;
            });
            
            slideshowWrapper.addEventListener('touchend', function(e) {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            });
            console.log('Touch/swipe support enabled');
        }
        
        // Initialize slideshow (prevent page scroll on initial load)
        window.SlideshowManager.showSlide(0, true);
        window.SlideshowManager.startAutoplay();
        console.log('%c✓ Slideshow initialized and autoplay started', 'color: #2ecc71; font-size: 12px;');
    } else {
        console.log('⚠ Slideshow container not found');
    }
});

// Also try on window load as backup
window.addEventListener('load', function() {
    // Ensure page stays at the top after full load
    if (window.location.hash === '' || window.location.hash === '#' || window.location.hash === '#home') {
        window.scrollTo(0, 0);
    }
    
    if (document.querySelector('.slideshow-container') && !document.querySelector('.slide.active')) {
        console.log('Backup initialization triggered');
        window.SlideshowManager.showSlide(0, true);
        window.SlideshowManager.startAutoplay();
    }
});

// Pause autoplay when user leaves the tab
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        window.SlideshowManager.stopAutoplay();
    } else {
        window.SlideshowManager.startAutoplay();
    }
});

// Console message
console.log('%c👨‍🔬 Welcome to Safial Muntasir Sadi\'s Portfolio', 'color: #2ecc71; font-size: 16px; font-weight: bold;');
console.log('%cAgricultural Researcher | Data Analyst | Environmental Advocate', 'color: #666; font-size: 12px;');