// ========================================
//  CREATIVE PORTFOLIO - JAVASCRIPT
// ========================================

// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
});

// ========================================
// PRELOADER
// ========================================
const hidePortfolioPreloader = () => {
    const preloader = document.querySelector('.preloader');
    if (!preloader || preloader.classList.contains('hidden')) return;

    preloader.classList.add('hidden');
    preloader.setAttribute('aria-hidden', 'true');
    window.setTimeout(() => preloader.remove(), 550);
};

if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', () => {
        window.setTimeout(hidePortfolioPreloader, 1200);
    }, { once: true });
} else {
    window.setTimeout(hidePortfolioPreloader, 1200);
}

window.addEventListener('load', hidePortfolioPreloader, { once: true });
window.setTimeout(hidePortfolioPreloader, 4000);

// ========================================
// THEME TOGGLE
// ========================================
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    themeIcon.className = document.body.classList.contains('dark-theme') 
        ? 'fas fa-sun' 
        : 'fas fa-moon';
    
    // Save theme preference
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeIcon.className = 'fas fa-sun';
}

// Smooth scrolling — handle '#' and invalid selectors safely
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href') || '';

        // If it's just '#' or empty, scroll to top
        if (href === '#' || href.trim() === '') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        // Only handle ID targets like '#section'
        if (!href.startsWith('#')) return;

        const id = href.slice(1);
        if (!id) {
            e.preventDefault();
            return;
        }

        // Use getElementById to avoid passing an invalid selector to querySelector
        const target = document.getElementById(id);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            try { history.pushState({ section: id }, '', '#' + id); } catch (e) { /* noop */ }
        }
    });
});

// Ensure initial history state represents current section
window.addEventListener('DOMContentLoaded', () => {
    const initial = location.hash ? location.hash.slice(1) : 'home';
    try { history.replaceState({ section: initial }, '', location.hash || '#home'); } catch (e) { /* noop */ }
});

// ========================================
// HAMBURGER MENU TOGGLE
// ========================================
const hamburger = document.querySelector('.hamburger');
const navLinksEl = document.querySelector('.nav-links');

if (hamburger && navLinksEl) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinksEl.classList.toggle('active');
        // Prevent body scroll when menu is open
        document.body.style.overflow = navLinksEl.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile nav when a link is clicked
    navLinksEl.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinksEl.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ========================================
// SCROLL-TO-TOP BUTTON
// ========================================
const scrollTopBtn = document.querySelector('.scroll-top-btn');
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========================================
// UNIFIED SCROLL HANDLER (RAF-throttled)
// ========================================
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-link');
const _navbar = document.querySelector('.navbar');
const _scrollProgress = document.querySelector('.scroll-progress-bar');
const _aboutSection = document.querySelector('#about');
const _parallaxOrbs = document.querySelectorAll('.gradient-orb');
let _scrollTicking = false;

function _onScroll() {
    const sy = window.scrollY || window.pageYOffset;

    // 1. Scroll-to-top visibility
    if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', sy > 500);

    // 2. Active nav link
    let current = '';
    for (let i = 0; i < sections.length; i++) {
        if (sy >= sections[i].offsetTop - 200) current = sections[i].id;
    }
    navItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('href').substring(1) === current);
    });

    // 3. Navbar scrolled class
    _navbar.classList.toggle('scrolled', sy > 100);

    // 4. Scroll progress bar
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (total > 0 && _scrollProgress) _scrollProgress.style.width = ((sy / total) * 100) + '%';

    // 5. Counter trigger (one-shot)
    if (!counterStarted && _aboutSection) {
        const r = _aboutSection.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) { counterStarted = true; animateCounters(); }
    }

    // 6. Skills animation trigger (one-shot)
    if (skillSection && !skillsAnimated) {
        const r = skillSection.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
            skillsAnimated = true;
            document.querySelectorAll('.progress-bar').forEach(bar => {
                bar.style.setProperty('--progress-width', bar.getAttribute('data-progress') + '%');
            });
        }
    }

    // 7. Parallax gradient orbs
    _parallaxOrbs.forEach((el, i) => { el.style.transform = `translateY(${sy * (i + 1) * 0.1}px)`; });

    _scrollTicking = false;
}

window.addEventListener('scroll', () => {
    if (!_scrollTicking) { requestAnimationFrame(_onScroll); _scrollTicking = true; }
}, { passive: true });

// ========================================
// TYPING EFFECT
// ========================================
const typingText = document.querySelector('.typing-text');
const texts = [
    'CSE AIML Student',
    'AI/ML Enthusiast',
    'Full Stack Developer',
    'Problem Solver',
    'Python Developer'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        setTimeout(() => isDeleting = true, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
    }
    
    const typingSpeed = isDeleting ? 50 : 100;
    setTimeout(type, typingSpeed);
}

// Start typing effect after page load
setTimeout(type, 2000);

// ========================================
// COUNTER ANIMATION
// ========================================
const counters = document.querySelectorAll('.stat-number');
let counterStarted = false;

function animateCounters() {
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + (target === 100 ? '+' : '');
            }
        };
        
        updateCounter();
    });
}

// Counter trigger is handled by the unified scroll handler above

// ========================================
// SKILL PROGRESS ANIMATION
// ========================================
const skillSection = document.querySelector('#skills');
let skillsAnimated = false;
// Skills trigger is handled by the unified scroll handler above

// ========================================
// FORM SUBMISSION - Formspree integration
// ========================================
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (e) => {
    const submitBtn = contactForm.querySelector('.btn-primary');
    const originalText = submitBtn.innerHTML;
    
    // Show submission state
    submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;
    
    // Formspree will handle the POST request and redirect to success page
    // Form submission continues normally (no preventDefault)
});

// ========================================
// PARALLAX EFFECT — handled by unified scroll handler
// ========================================

// ========================================
// PROJECT CARD TILT EFFECT
// ========================================
// Disable tilt on touch devices to prevent awkward interactions
if (!('ontouchstart' in window)) {
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
} else {
    // For touch devices keep a small elevation on tap for affordance
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('touchstart', () => card.style.transform = 'translateY(-6px)');
        card.addEventListener('touchend', () => card.style.transform = 'translateY(0)');
    });
}

// ========================================
// FLOATING TECH ICONS — CSS-only animation (no JS interval needed)
// ========================================

// ========================================
// SCROLL TO TOP
// ========================================
const footerLink = document.querySelector('.footer-links a');
if (footerLink) {
    footerLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// KEYBOARD NAVIGATION (only when no input focused)
// ========================================
document.addEventListener('keydown', (e) => {
    // Don't intercept typing in inputs/textareas
    const tag = (document.activeElement || {}).tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    
    // Press 'h' to go to home
    if (e.key === 'h' && !e.ctrlKey) {
        document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Press 'p' to go to projects
    if (e.key === 'p' && !e.ctrlKey) {
        document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Press 'c' to go to contact
    if (e.key === 'c' && !e.ctrlKey) {
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    }
});

// ========================================
// RESPONSIVE IMAGE LOADING
// ========================================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ========================================
// CONSOLE MESSAGE
// ========================================
console.log('%c🚀 Harshal Barhate Portfolio', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with ❤️ using HTML, CSS & JavaScript', 'color: #764ba2; font-size: 14px;');
console.log('%cLooking for opportunities? Let\'s connect!', 'color: #f093fb; font-size: 14px;');

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================
// Debounce function for scroll events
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

// Add link for AOS CSS
if (!document.querySelector('link[href*="aos"]')) {
    const aosCSS = document.createElement('link');
    aosCSS.rel = 'stylesheet';
    aosCSS.href = 'https://unpkg.com/aos@2.3.1/dist/aos.css';
    document.head.appendChild(aosCSS);
}

// Profile editor removed — no-op placeholder to keep script continuity

// ========================================
// ABOUT: Read-more toggle and small animations
// ========================================
const readMoreBtn = document.querySelector('.about-readmore');
if (readMoreBtn) {
    const aboutExtra = document.querySelector('.about-extra');
    readMoreBtn.addEventListener('click', () => {
        const open = aboutExtra.classList.toggle('open');
        aboutExtra.setAttribute('aria-hidden', (!open).toString());
        readMoreBtn.textContent = open ? 'Show less' : 'Read more';
    });
}

// Skill chip hover subtle animation
document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('mouseenter', () => chip.style.transform = 'translateY(-4px)');
    chip.addEventListener('mouseleave', () => chip.style.transform = 'translateY(0)');
});

// ========================================
// VIDEO MODAL FOR DEMO BUTTONS
// ========================================
const videoModal = document.getElementById('video-modal');
const videoWrapper = document.querySelector('.video-wrapper');
const modalCloseBtn = document.querySelector('.modal-close');

function openVideoModal(src) {
    videoWrapper.innerHTML = '';
    if (src && src !== '#') {
        const iframe = document.createElement('iframe');
        iframe.src = src + (src.includes('?') ? '&' : '?') + 'autoplay=1&rel=0&modestbranding=1';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.allowFullscreen = true;
        iframe.setAttribute('loading', 'lazy');
        videoWrapper.appendChild(iframe);
    } else {
        const placeholder = document.createElement('div');
        placeholder.className = 'demo-placeholder';
        placeholder.innerHTML = '<i class="fas fa-info-circle"></i><span>Demo not available yet.</span>';
        videoWrapper.appendChild(placeholder);
    }
    videoModal.classList.add('open');
    videoModal.setAttribute('aria-hidden', 'false');
}

function closeVideoModal() {
    videoModal.classList.remove('open');
    videoModal.setAttribute('aria-hidden', 'true');
    videoWrapper.innerHTML = '';
}

// Delegate clicks on demo buttons
document.addEventListener('click', (e) => {
    const btn = e.target.closest('.demo-btn');
    if (!btn) return;
    e.preventDefault();
    const live = btn.getAttribute('data-live');
    const video = btn.getAttribute('data-video') || btn.getAttribute('href');

    // If a live demo URL is provided, open it in a new tab.
    if (live && live !== '#') {
        window.open(live, '_blank');
        return;
    }

    // Otherwise, try to open a video in the modal (if provided), or show placeholder.
    openVideoModal(video);
});

// Close handlers
modalCloseBtn.addEventListener('click', closeVideoModal);
videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) closeVideoModal();
});

// ========================================
// Dedicated Project Details Page
// ========================================
const projectModal = document.getElementById('project-modal');
const projectModalClose = document.querySelector('.project-close');
const projectModalBack = document.querySelector('.project-page-back');
const projectModalNext = document.querySelector('.project-page-next');
const projectModalScrollBuffer = { y: 0, previousState: null, previousHash: '#projects' };

function createProjectAction(href, label, className = 'btn-outline') {
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = className;
    link.innerHTML = `<i class="fas fa-external-link-alt"></i> ${label}`;
    return link;
}

function renderProjectPage(data) {
    const page = projectModal.querySelector('.project-page');
    const title = page.querySelector('.project-page-title');
    const description = page.querySelector('.project-page-description');
    const tech = page.querySelector('.project-page-tech');
    const problem = page.querySelector('.project-page-problem');
    const approach = page.querySelector('.project-page-approach');
    const impact = page.querySelector('.project-page-impact');
    const gallery = page.querySelector('.project-page-gallery');
    const links = page.querySelector('.project-page-links');

    title.textContent = data.title;
    description.textContent = data.desc;
    problem.textContent = data.problem || 'This project combines practical engineering, thoughtful product design, and measurable outcomes to solve a real challenge.';
    tech.innerHTML = '';
    (data.tech || []).forEach(item => {
        const tag = document.createElement('span');
        tag.className = 'project-page-tech-tag';
        tag.textContent = item;
        tech.appendChild(tag);
    });

    approach.innerHTML = '';
    (data.approach || data.outcomes || []).forEach((item, index) => {
        const step = document.createElement('li');
        step.innerHTML = `<span>${String(index + 1).padStart(2, '0')}</span><p>${item}</p>`;
        approach.appendChild(step);
    });

    impact.innerHTML = '';
    (data.impact || data.outcomes || []).forEach(item => {
        const card = document.createElement('article');
        card.className = 'impact-card';
        card.innerHTML = `<i class="fas fa-check-circle"></i><p>${item}</p>`;
        impact.appendChild(card);
    });

    gallery.innerHTML = '';
    (data.screenshots || []).forEach((src, index) => {
        const figure = document.createElement('figure');
        figure.className = 'project-gallery-card';
        figure.innerHTML = `<img class="is-zoomable" src="${src}" alt="${data.title} project preview ${index + 1}" loading="lazy" role="button" tabindex="0" data-zoom-src="${src}" data-zoom-alt="${data.title} project preview ${index + 1}"><figcaption><span>0${index + 1}</span><strong>Project preview</strong></figcaption>`;
        gallery.appendChild(figure);
    });

    links.innerHTML = '';
    if (data.repo && data.repo !== '#') links.appendChild(createProjectAction(data.repo, 'Repository'));
    if (data.live && data.live !== '#') links.appendChild(createProjectAction(data.live, 'Live demo', 'demo-btn'));
    document.title = `${data.title} — Harshal Barhate Portfolio`;
    projectModal.dataset.project = data.title;
}

function openProjectModal(data, skipPush = false) {
    projectModalScrollBuffer.y = window.scrollY;
    projectModalScrollBuffer.previousState = history.state;
    projectModalScrollBuffer.previousHash = location.hash || '#projects';
    document.body.classList.add('modal-open');
    renderProjectPage(data);
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');

    if (!skipPush) {
        try {
            const slug = 'project-' + encodeURIComponent((data.title || '').replace(/\s+/g, '-'));
            history.pushState({ modal: 'project', project: data.title }, '', '#' + slug);
            window.scrollTo({ top: projectModalScrollBuffer.y, left: 0, behavior: 'auto' });
        } catch (e) {}
    }
}

function closeProjectModal() {
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    document.title = 'Harshal Barhate | CSE AIML Portfolio';

    try {
        const previousState = projectModalScrollBuffer.previousState || { section: projectModalScrollBuffer.previousHash.slice(1) };
        const previousHash = projectModalScrollBuffer.previousHash || '#projects';
        history.replaceState(previousState, '', previousHash);
    } catch (e) {}

    window.scrollTo({ top: projectModalScrollBuffer.y, left: 0, behavior: 'auto' });
}

projectModalClose.addEventListener('click', closeProjectModal);
projectModalBack.addEventListener('click', closeProjectModal);
projectModalNext.addEventListener('click', closeProjectModal);
projectModal.addEventListener('click', (e) => { if (e.target === projectModal) closeProjectModal(); });
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('open')) closeProjectModal();
});

// ========================================
// FULL-SCREEN PROJECT IMAGE ZOOM VIEWER
// ========================================
const zoomModal = document.getElementById('image-zoom-modal');
const zoomStage = zoomModal.querySelector('.image-zoom-stage');
const zoomImage = zoomModal.querySelector('.image-zoom-image');
const zoomResetBtn = zoomModal.querySelector('[data-zoom-reset]');
const zoomTitle = zoomModal.querySelector('.image-zoom-title div span');
const zoomButtons = zoomModal.querySelectorAll('[data-zoom-in], [data-zoom-out], [data-zoom-reset], [data-zoom-fullscreen], [data-close-zoom]');
const zoomState = { scale: 1, x: 0, y: 0, pointerMap: new Map(), pinchDistance: 0, pinchScale: 1 };

function clampZoom(value) {
    return Math.min(8, Math.max(1, Number(value.toFixed(2))));
}

function setZoomTransform() {
    zoomImage.style.transform = `translate3d(${zoomState.x}px, ${zoomState.y}px, 0) scale(${zoomState.scale})`;
    zoomResetBtn.textContent = `${Math.round(zoomState.scale * 100)}%`;
}

function resetZoom() {
    zoomState.scale = 1;
    zoomState.x = 0;
    zoomState.y = 0;
    setZoomTransform();
}

function updateZoom(nextScale, anchorX = 0, anchorY = 0) {
    const previousScale = zoomState.scale;
    const clampedScale = clampZoom(nextScale);
    if (previousScale !== clampedScale) {
        zoomState.x = anchorX - (anchorX - zoomState.x) * (clampedScale / previousScale);
        zoomState.y = anchorY - (anchorY - zoomState.y) * (clampedScale / previousScale);
    }
    zoomState.scale = clampedScale;
    setZoomTransform();
}

function openImageZoom(image) {
    const src = image.dataset.zoomSrc;
    const alt = image.dataset.zoomAlt || image.alt;
    zoomImage.src = src;
    zoomImage.alt = alt;
    zoomTitle.textContent = alt;
    resetZoom();
    zoomModal.classList.add('open');
    zoomModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
}

function closeImageZoom() {
    zoomModal.classList.remove('open');
    zoomModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    zoomImage.src = '';
    resetZoom();
}

function getPointerDistance() {
    const points = Array.from(zoomState.pointerMap.values());
    if (points.length < 2) return 0;
    return Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
}

projectModal.addEventListener('click', (e) => {
    const zoomImageTrigger = e.target.closest('[data-zoom-src]');
    if (!zoomImageTrigger) return;
    e.preventDefault();
    e.stopPropagation();
    openImageZoom(zoomImageTrigger);
});

projectModal.addEventListener('keydown', (e) => {
    if (!e.target.closest('[data-zoom-src]')) return;
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openImageZoom(e.target);
    }
});

zoomModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-zoom]')) closeImageZoom();
    if (e.target.closest('[data-zoom-in]')) updateZoom(zoomState.scale + .5);
    if (e.target.closest('[data-zoom-out]')) updateZoom(zoomState.scale - .5);
    if (e.target.closest('[data-zoom-reset]')) resetZoom();
    if (e.target.closest('[data-zoom-fullscreen]')) {
        if (!document.fullscreenElement) zoomModal.requestFullscreen?.();
        else document.exitFullscreen?.();
    }
});

zoomStage.addEventListener('wheel', (e) => {
    e.preventDefault();
    const direction = e.deltaY < 0 ? 1 : -1;
    const rect = zoomStage.getBoundingClientRect();
    const anchorX = e.clientX - rect.left - rect.width / 2;
    const anchorY = e.clientY - rect.top - rect.height / 2;
    updateZoom(zoomState.scale + direction * .25, anchorX, anchorY);
}, { passive: false });

zoomStage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType !== 'touch') return;
    zoomState.pointerMap.set(e.pointerId, { x: e.clientX, y: e.clientY });
    zoomStage.setPointerCapture(e.pointerId);
    zoomStage.classList.add('dragging');
    if (zoomState.pointerMap.size === 2) {
        zoomState.pinchDistance = getPointerDistance();
        zoomState.pinchScale = zoomState.scale;
    }
});

zoomStage.addEventListener('pointermove', (e) => {
    if (!zoomState.pointerMap.has(e.pointerId)) return;
    const previous = zoomState.pointerMap.get(e.pointerId);
    zoomState.pointerMap.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (zoomState.pointerMap.size === 2) {
        const distance = getPointerDistance();
        if (zoomState.pinchDistance > 0) {
            const ratio = distance / zoomState.pinchDistance;
            updateZoom(zoomState.pinchScale * ratio);
        }
        zoomState.pinchDistance = distance;
        zoomState.pinchScale = zoomState.scale;
        return;
    }

    if (zoomState.scale > 1) {
        zoomState.x += e.clientX - previous.x;
        zoomState.y += e.clientY - previous.y;
        setZoomTransform();
    }
});

zoomStage.addEventListener('pointerup', (e) => {
    zoomState.pointerMap.delete(e.pointerId);
    if (zoomState.pointerMap.size < 2) {
        zoomState.pinchDistance = 0;
        zoomState.pinchScale = zoomState.scale;
    }
    if (zoomState.pointerMap.size === 0) zoomStage.classList.remove('dragging');
});

zoomStage.addEventListener('pointercancel', () => {
    zoomState.pointerMap.clear();
    zoomState.pinchDistance = 0;
    zoomStage.classList.remove('dragging');
});

zoomStage.addEventListener('dblclick', () => {
    updateZoom(zoomState.scale > 1 ? 1 : 2);
});

zoomStage.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeImageZoom();
    if (e.key === '+' || e.key === '=') updateZoom(zoomState.scale + .5);
    if (e.key === '-') updateZoom(zoomState.scale - .5);
    if (e.key === '0') resetZoom();
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && zoomModal.classList.contains('open')) closeImageZoom();
});

// ========================================
// CAROUSEL FUNCTIONALITY
// ========================================
function initializeCarousel(carousel, totalSlides) {
    const slidesContainer = carousel.querySelector('.carousel-slides');
    const slides = Array.from(slidesContainer.children);
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    const playBtn = carousel.querySelector('.carousel-play');
    const fsBtn = carousel.querySelector('.carousel-fullscreen');
    const indicators = Array.from(carousel.querySelectorAll('.carousel-indicator'));
    const thumbs = Array.from(carousel.querySelectorAll('.carousel-thumbs img'));

    let currentSlide = 0;
    let autoPlayInterval = null;

    function update(index) {
        currentSlide = (index + totalSlides) % totalSlides;
        const offset = -currentSlide * 100;
        slidesContainer.style.transform = `translateX(${offset}%)`;

        indicators.forEach((ind, i) => ind.classList.toggle('active', i === currentSlide));
        thumbs.forEach((t, i) => t.classList.toggle('active', i === currentSlide));
    }

    function nextSlide() { update(currentSlide + 1); }
    function prevSlide() { update(currentSlide - 1); }

    let isPlaying = true;
    function startAutoPlay() { stopAutoPlay(); autoPlayInterval = setInterval(nextSlide, 4500); isPlaying = true; if (playBtn) { playBtn.innerHTML = '⏸'; playBtn.setAttribute('aria-label','Pause slideshow'); } }
    function stopAutoPlay() { if (autoPlayInterval) { clearInterval(autoPlayInterval); autoPlayInterval = null; } isPlaying = false; if (playBtn) { playBtn.innerHTML = '▶'; playBtn.setAttribute('aria-label','Play slideshow'); } }

    // Buttons
    if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoPlay(); prevSlide(); startAutoPlay(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoPlay(); nextSlide(); startAutoPlay(); });

    // Indicators
    indicators.forEach((indicator, idx) => { indicator.addEventListener('click', () => { stopAutoPlay(); update(idx); startAutoPlay(); }); });

    // Thumbnails
    thumbs.forEach((thumb, idx) => { thumb.addEventListener('click', () => { stopAutoPlay(); update(idx); startAutoPlay(); }); });

    // Play / Pause button
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            if (isPlaying) { stopAutoPlay(); }
            else { startAutoPlay(); }
        });
    }

    // Fullscreen button
    if (fsBtn) {
        fsBtn.addEventListener('click', async () => {
            try {
                if (!document.fullscreenElement) {
                    await carousel.requestFullscreen();
                } else {
                    await document.exitFullscreen();
                }
            } catch (err) {
                console.warn('Fullscreen failed', err);
            }
        });

        document.addEventListener('fullscreenchange', () => {
            if (document.fullscreenElement) {
                fsBtn.innerHTML = '⤡';
            } else {
                fsBtn.innerHTML = '⤢';
            }
        });
    }

    // Touch / swipe support
    let startX = 0; let isTouching = false;
    slidesContainer.addEventListener('touchstart', (e) => { isTouching = true; startX = e.touches[0].clientX; stopAutoPlay(); });
    slidesContainer.addEventListener('touchmove', (e) => { if (!isTouching) return; const delta = e.touches[0].clientX - startX; slidesContainer.style.transition = 'none'; slidesContainer.style.transform = `translateX(${ -currentSlide * 100 + (delta / slidesContainer.clientWidth) * 100 }%)`; });
    slidesContainer.addEventListener('touchend', (e) => { isTouching = false; slidesContainer.style.transition = ''; const endX = e.changedTouches[0].clientX; const diff = startX - endX; if (Math.abs(diff) > 50) { if (diff > 0) nextSlide(); else prevSlide(); } else update(currentSlide); startAutoPlay(); });

    // Double click on slides to toggle fullscreen
    slidesContainer.addEventListener('dblclick', async () => {
        try {
            if (!document.fullscreenElement) await carousel.requestFullscreen(); else await document.exitFullscreen();
        } catch (e) { /* noop */ }
    });

    // Pause on hover (desktop)
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);

    // Keyboard support
    carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { stopAutoPlay(); prevSlide(); startAutoPlay(); }
        if (e.key === 'ArrowRight') { stopAutoPlay(); nextSlide(); startAutoPlay(); }
    });

    // Initialize position
    update(0);
    startAutoPlay();

    // expose stop/start so modal close can stop autoplay
    carousel._stop = stopAutoPlay;
    carousel._start = startAutoPlay;
    carousel._isPlaying = () => isPlaying;
}

// Wire details buttons to open with simple data map
const projectData = {
    'CoastVision': {
        title: 'CoastVision',
        desc: 'AI-based beach surveillance system for real-time swimmer and drowning detection with alerts for lifeguards.',
        tech: ['YOLO','OpenCV','Python'],
        problem: 'Preventing drownings at crowded beaches is hard due to limited lifeguard visibility and delayed alerts.',
        approach: [
            'Built a real-time detection pipeline using YOLO for swimmer and hazardous-object detection.',
            'Implemented zone-based monitoring to focus alerts on high-risk areas and reduce false positives.',
            'Integrated an edge-optimized model variant and a lightweight Flask dashboard for alerts.'
        ],
        impact: [
            'Reduced manual monitoring overhead by enabling automated alerts to lifeguards.',
            'Model optimized to run on Raspberry Pi-class devices for on-premise deployment.'
        ],
        screenshots: [
            'screenshots/Coastvision_detections.png',
            'screenshots/Coastvision_zoomzone.png',
            'screenshots/Coastvision_mockdash.png'
        ],
        repo: 'https://github.com/Harshal-Bsys27/CoastVision',
        live: '#'
    },
    'Complaint Intelligence': {
        title: 'Complaint Intelligence',
        desc: 'An explainable NLP workspace for customer complaint triage. It predicts complaint category, surfaces sentiment and priority signals, recommends a department and next action, and provides analytics for human review.',
        tech: ['React + Vite', 'FastAPI', 'Python', 'TF-IDF', 'Linear SVM', 'scikit-learn', 'NLTK'],
        problem: 'Customer complaint narratives can take time to review and route consistently. Analysts need a structured first-pass summary without treating automated predictions as final decisions.',
        approach: [
            'Preprocesses complaint text consistently and classifies categories with TF-IDF features and a Linear Support Vector Classifier.',
            'Combines sentiment model signals with transparent keyword rules for priority, department routing, risk, and recommended next action.',
            'Connects a React and Vite dashboard to a FastAPI service, with model evaluation, analytics, and a human feedback workflow.'
        ],
        impact: [
            'Turns complaint narratives into category predictions, confidence, evidence terms, sentiment, and routing suggestions for analyst review.',
            'Makes model performance inspectable through comparison metrics and a confusion matrix.',
            'Designed as an academic demonstration and decision-support tool; outputs require human review.'
        ],
        screenshots: [
            'https://raw.githubusercontent.com/Harshal-Bsys27/NLP-Complaint-Analyzer-Complaint-Intelligence-/main/docs/screenshots/Homepage.png',
            'https://raw.githubusercontent.com/Harshal-Bsys27/NLP-Complaint-Analyzer-Complaint-Intelligence-/main/docs/screenshots/Analyze_Result.png',
            'https://raw.githubusercontent.com/Harshal-Bsys27/NLP-Complaint-Analyzer-Complaint-Intelligence-/main/docs/screenshots/anayltics_section.png',
            'https://raw.githubusercontent.com/Harshal-Bsys27/NLP-Complaint-Analyzer-Complaint-Intelligence-/main/docs/screenshots/model_evaluation.png'
        ],
        repo: 'https://github.com/Harshal-Bsys27/NLP-Complaint-Analyzer-Complaint-Intelligence-'
    },
    'ProofMark': {
        title: 'ProofMark',
        desc: 'A blockchain-based product authenticity system that records SHA-256 product fingerprints in a smart contract and lets customers verify registered products using QR codes or product details.',
        tech: ['React', 'Solidity', 'Hardhat', 'ethers.js', 'MetaMask', 'SHA-256', 'QR Codes', 'Sepolia'],
        problem: 'Counterfeit products undermine consumer trust, while paper labels and centralized records can be copied or altered. Customers need a transparent way to check whether product details match a manufacturer-registered record.',
        approach: [
            'Generates a SHA-256 fingerprint from product identity details and registers it through an access-controlled Solidity contract.',
            'Uses React, ethers.js, and MetaMask for wallet-connected manufacturer transactions, with Hardhat local development and Sepolia support.',
            'Creates QR proofs and supports customer checks by QR scan, image upload, or manual entry using a read-only blockchain lookup.'
        ],
        impact: [
            'Provides a transparent on-chain record and a clear authentic or not-verified result without requiring customers to connect a wallet or pay gas for verification.',
            'Includes product registration, QR proof generation, ledger views, and public-testnet support in a demo-ready application.',
            'A matching blockchain record verifies registered product data, not the physical item itself; authenticity still depends on trustworthy manufacturer input.'
        ],
        screenshots: [
            'https://raw.githubusercontent.com/Harshal-Bsys27/ProofMark-Product-Authenticity-Blockchain/main/docs/screenshots/Home_Page.jpeg',
            'https://raw.githubusercontent.com/Harshal-Bsys27/ProofMark-Product-Authenticity-Blockchain/main/docs/screenshots/Registration_form.jpeg',
            'https://raw.githubusercontent.com/Harshal-Bsys27/ProofMark-Product-Authenticity-Blockchain/main/docs/screenshots/Generated_SHA-256_hash.jpeg',
            'https://raw.githubusercontent.com/Harshal-Bsys27/ProofMark-Product-Authenticity-Blockchain/main/docs/screenshots/QR_proof.jpeg',
            'https://raw.githubusercontent.com/Harshal-Bsys27/ProofMark-Product-Authenticity-Blockchain/main/docs/screenshots/Authentic_verification_result.jpeg',
            'https://raw.githubusercontent.com/Harshal-Bsys27/ProofMark-Product-Authenticity-Blockchain/main/docs/screenshots/Blockchain_Ledger_page.jpeg'
        ],
        repo: 'https://github.com/Harshal-Bsys27/ProofMark-Product-Authenticity-Blockchain',
        live: 'https://proof-mark-product-authenticity-blo.vercel.app'
    },
    'LetsTravel': {
        title: 'LetsTravel',
        desc: 'Full-stack travel booking platform with personalized itinerary generation and PDF ticketing.',
        outcomes: [
            'End-to-end booking flow with secure checkout and PDF ticketing.',
            'Itinerary generation using user preferences and basic recommendation rules.',
            'Admin dashboard for bookings and property management.'
        ],
        tech: ['Flask','MongoDB','ReportLab'],
        screenshots: [
            'screenshots/letstravel_packages.png',
            'screenshots/letstravel_tourpkg.png',
            'screenshots/letstravel_personalizeditinerary.png',
            'screenshots/letstravel_checkout.png',
            'screenshots/letstravel_ticket.png',
            'screenshots/letstravel_dashboard.png'
        ],
        repo:'https://github.com/Harshal-Bsys27/LetsTravel-',
        live:'https://letstravel-w00j.onrender.com'
    },
    'HireLens': {
        title:'HireLens',
        desc:'Resume analyzer with NLP-based skill extraction and PDF recommendations.',
        outcomes: [
            'Automated skill extraction and candidate scoring for quick shortlisting.',
            'Transforms resumes to ATS-friendly layouts.',
            'Generates actionable PDF reports with improvement suggestions.'
        ],
        tech:['React','Flask','NLP','Tailwind'],
        screenshots:[
            'screenshots/hirelens-home.png',
            'screenshots/hirelens-upload.png',
            'screenshots/hirelens-role.png',
            'screenshots/hirelens-result.png',
            'screenshots/hirelens-chart.png'
        ],
        repo:'https://github.com/Harshal-Bsys27/AI-Resume-Analyzer-Hirelens',
        live:'#'
    },
    'AI Study Planner': {
        title:'AI Study Planner',
        desc:'Personalized study scheduler with progress tracking and calendar integration.',
        outcomes: [
            'Generates tailored study plans based on user goals and time availability.',
            'Visual progress tracking and interactive charts to measure completion.',
            'Calendar integration for reminders and study sessions.'
        ],
        tech:['React','Flask','MUI'],
        screenshots:[
            'screenshots/studyplanner-loginpage.png',
            'screenshots/studyplanner-cutomized_plan.png',
            'screenshots/studyplanner-subjectdashboard_gen.png',
            'screenshots/studyplan_chart.png',
            'screenshots/studyplanner-history.png'
        ],
        repo:'https://github.com/Harshal-Bsys27/ai-study-planner',
        live:'https://ai-study-planner-frontend.onrender.com'
    },
    'Student Management System': {
        title:'Student Management',
        desc:'Full-stack student records app with role-based access and CSV import/export.',
        outcomes: [
            'CRUD operations for student records with role-based permissions.',
            'CSV import/export for bulk data management.',
            'Clean dashboard UI for admins and teachers.'
        ],
        tech:['Flask','SQLite','Bootstrap'],
        screenshots:[
            'screenshots/student_login.png',
            'screenshots/Studentlist.png',
            'screenshots/Studentprofile.png',
            'screenshots/student_Userdashboard.png',
            'screenshots/student_admindashboard.png'
        ],
        repo:'https://github.com/Harshal-Bsys27/student-management-system',
        live:'https://student-management-system-4ptl.onrender.com/'
    }
}

document.querySelectorAll('.project-card').forEach(card => {
    const repositoryLink = card.querySelector('.project-link[href^="https://github.com/"]');
    if (!repositoryLink) return;

    const repositoryUrl = new URL(repositoryLink.href);
    const [owner, repository] = repositoryUrl.pathname.split('/').filter(Boolean);
    if (!owner || !repository) return;

    let stats = card.querySelector('.project-stats');
    if (!stats) {
        stats = document.createElement('div');
        stats.className = 'project-stats';
        card.querySelector('.project-content').append(stats);
    }

    const starLink = document.createElement('a');
    const starIcon = document.createElement('i');
    const starLabel = document.createElement('span');
    const starCount = document.createElement('span');
    const repositoryName = `${owner}/${repository}`;
    const cacheKey = `github-stars:${repositoryName}`;
    starLink.className = 'project-star-link';
    starLink.href = repositoryUrl.href;
    starLink.target = '_blank';
    starLink.rel = 'noopener noreferrer';
    starLink.title = `Open ${repositoryName} on GitHub to star it`;
    starIcon.className = 'fas fa-star';
    starIcon.setAttribute('aria-hidden', 'true');
    starLabel.textContent = 'Star';
    starCount.className = 'project-star-count';
    starCount.textContent = '...';
    starLink.append(starIcon, starLabel, starCount);
    stats.append(starLink);

    const showCount = count => {
        const formattedCount = new Intl.NumberFormat().format(count);
        const starWord = count === 1 ? 'star' : 'stars';
        starCount.textContent = formattedCount;
        starLink.setAttribute('aria-label', `${repositoryName} has ${formattedCount} ${starWord}. Open on GitHub to star it.`);
        starLink.title = `Open ${repositoryName} on GitHub to star it (${formattedCount} ${starWord})`;
    };

    try {
        const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
        if (cached && Date.now() - cached.updatedAt < 900000) {
            showCount(cached.count);
            return;
        }
    } catch {}

    fetch(`https://api.github.com/repos/${owner}/${repository}`, {
        headers: { Accept: 'application/vnd.github+json' }
    })
        .then(response => {
            if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
            return response.json();
        })
        .then(data => {
            if (!Number.isInteger(data.stargazers_count)) throw new Error('GitHub star count unavailable');
            showCount(data.stargazers_count);
            try {
                localStorage.setItem(cacheKey, JSON.stringify({ count: data.stargazers_count, updatedAt: Date.now() }));
            } catch {}
        })
        .catch(() => {
            starCount.textContent = '';
            starLink.setAttribute('aria-label', `Open ${repositoryName} on GitHub to star it`);
        });
});

document.querySelectorAll('.details-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const card = btn.closest('.project-card');
        const title = (card.querySelector('.project-title')||{}).innerText || '';
        const name = title.trim();
        const data = projectData[name] || { title: name, desc: '', tech: [], screenshots: [], repo: '#', live: '#' };
        // If the card contains a hidden outcomes list (user-pasted points), capture its HTML and pass to modal so exact points appear.
        const cardOutcomes = card.querySelector('.project-outcomes');
        if (cardOutcomes) data.outcomesHTML = cardOutcomes.innerHTML;
        openProjectModal(data);
    });
});

// (project card preview slideshow removed — keep splash images static)

// ========================================
// HERO INTERACTIVE EFFECTS
// ========================================

// Magnetic cursor effect for buttons and interactive elements
document.addEventListener('DOMContentLoaded', () => {
    const magneticElements = document.querySelectorAll('.btn, .icon-btn, .highlight-inline');
    
    magneticElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const deltaX = (e.clientX - centerX) / 8;
            const deltaY = (e.clientY - centerY) / 8;
            
            element.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translate(0, 0)';
        });
    });
});

// Particle interaction is handled by the throttled handler below

// Name animation enhancement - removed for cleaner look



// Typing effect enhancement with sound-like visual feedback
const originalType = window.type;
window.type = function() {
    originalType();
    
    // Add subtle visual feedback during typing
    const cursor = document.querySelector('.cursor-blink');
    if (cursor) {
        cursor.style.opacity = Math.random() > 0.5 ? '1' : '0.7';
    }
};

// Floating back/forward arrows (global navigation)
(function createNavArrows(){
    const nav = document.createElement('div');
    nav.className = 'nav-arrows';
    nav.innerHTML = `<button class="nav-back" aria-label="Back">&#x2039;</button><button class="nav-forward" aria-label="Forward">&#x203A;</button>`;
    document.body.appendChild(nav);

    const back = nav.querySelector('.nav-back');
    const fwd = nav.querySelector('.nav-forward');

    back.addEventListener('click', (e) => { e.preventDefault(); try { history.back(); } catch (e) {} });
    fwd.addEventListener('click', (e) => { e.preventDefault(); try { history.forward(); } catch (e) {} });

    // Simple visibility toggle on small screens or when not needed can be added later
})();

// Handle browser back/forward navigation
window.addEventListener('popstate', (e) => {
    const state = e.state;
    if (!state) {
        // No state -> default to home
        closeProjectModal();
        const home = document.getElementById('home');
        if (home) home.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
    }

    if (state.modal === 'project') {
        const pdata = projectData[state.project] || { title: state.project, desc: '' };
        openProjectModal(pdata, true);
        return;
    }

    if (state.section) {
        closeProjectModal();
        const el = document.getElementById(state.section);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});
