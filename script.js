/* =============================================
   SRI LAKSHMI ENGINEERING WORKS - Main JavaScript
   Premium Interactions & Animations
   ============================================= */

(function () {
    'use strict';

    // ==================== UTILITY FUNCTIONS ====================
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
    const debounce = (fn, ms = 100) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
    const lerp = (a, b, t) => a + (b - a) * t;

    // ==================== SCROLL PROGRESS BAR ====================
    const scrollProgress = $('#scrollProgress');
    function updateScrollProgress() {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const p = (window.scrollY / h) * 100;
        if (scrollProgress) scrollProgress.style.width = p + '%';
    }

    // ==================== NAVBAR ====================
    const navbar = $('#navbar');
    const hamburger = $('#hamburger');
    const navLinks = $('#navLinks');
    const navItems = $$('.nav-link');
    let lastScroll = 0;

    function handleNavScroll() {
        const scrollY = window.scrollY;
        if (scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        // Hide on scroll down, show on scroll up
        if (scrollY > lastScroll && scrollY > 400) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        lastScroll = scrollY;
    }

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });
    }

    navItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Active nav link on scroll
    function updateActiveNav() {
        const sections = $$('section[id]');
        const scrollY = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = $(`.nav-link[href="#${id}"]`);
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    navItems.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }

    // ==================== SMOOTH SCROLL ====================
    $$('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = $(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        });
    });

    // ==================== DARK MODE ====================
    const darkToggle = $('#darkToggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    let isDark = localStorage.getItem('darkMode') === 'true' || (localStorage.getItem('darkMode') === null && prefersDark);

    function setDarkMode(dark) {
        isDark = dark;
        document.body.classList.toggle('dark-mode', dark);
        localStorage.setItem('darkMode', dark);
    }

    if (darkToggle) {
        setDarkMode(isDark);
        darkToggle.addEventListener('click', () => setDarkMode(!isDark));
    }

    // ==================== PARTICLES CANVAS ====================
    const particlesCanvas = $('#particlesCanvas');
    if (particlesCanvas) {
        const ctx = particlesCanvas.getContext('2d');
        let particles = [];
        const PARTICLE_COUNT = 60;

        function resizeCanvas() {
            const hero = particlesCanvas.parentElement;
            particlesCanvas.width = hero.offsetWidth;
            particlesCanvas.height = hero.offsetHeight;
        }

        function createParticles() {
            particles = [];
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                particles.push({
                    x: Math.random() * particlesCanvas.width,
                    y: Math.random() * particlesCanvas.height,
                    size: Math.random() * 2 + 0.5,
                    speedX: (Math.random() - 0.5) * 0.5,
                    speedY: (Math.random() - 0.5) * 0.5,
                    opacity: Math.random() * 0.5 + 0.2,
                });
            }
        }

        function drawParticles() {
            ctx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
            particles.forEach((p, i) => {
                p.x += p.speedX;
                p.y += p.speedY;
                if (p.x < 0) p.x = particlesCanvas.width;
                if (p.x > particlesCanvas.width) p.x = 0;
                if (p.y < 0) p.y = particlesCanvas.height;
                if (p.y > particlesCanvas.height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`;
                ctx.fill();

                // Connect nearby particles
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = p.x - particles[j].x;
                    const dy = p.y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(212, 175, 55, ${0.1 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            });
            requestAnimationFrame(drawParticles);
        }

        resizeCanvas();
        createParticles();
        drawParticles();
        window.addEventListener('resize', () => { resizeCanvas(); createParticles(); });
    }

    // ==================== HERO MOUSE MOVEMENT ====================
    const heroContent = $('#heroContent');
    if (heroContent) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            heroContent.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
    }

    // ==================== CURSOR GLOW ====================
    const cursorGlow = $('#cursorGlow');
    if (cursorGlow && window.innerWidth > 768) {
        let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        function animateGlow() {
            glowX = lerp(glowX, mouseX, 0.1);
            glowY = lerp(glowY, mouseY, 0.1);
            cursorGlow.style.left = glowX + 'px';
            cursorGlow.style.top = glowY + 'px';
            requestAnimationFrame(animateGlow);
        }
        animateGlow();
    }

    // ==================== COUNTER ANIMATION ====================
    function animateCounters(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('[data-target]');
                counters.forEach(counter => {
                    const target = parseInt(counter.dataset.target);
                    const duration = 2000;
                    const startTime = performance.now();

                    function updateCounter(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        // Ease out cubic
                        const ease = 1 - Math.pow(1 - progress, 3);
                        counter.textContent = Math.floor(target * ease).toLocaleString();
                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target.toLocaleString();
                        }
                    }
                    requestAnimationFrame(updateCounter);
                });
                observer.unobserve(entry.target);
            }
        });
    }

    const counterObserver = new IntersectionObserver(animateCounters, { threshold: 0.3 });
    $$('.hero-stats, .why-grid').forEach(el => counterObserver.observe(el));

    // ==================== SCROLL REVEAL ANIMATION ====================
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, parseInt(delay));
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    $$('.reveal').forEach(el => revealObserver.observe(el));

    // ==================== GALLERY FILTER ====================
    const filterBtns = $$('.filter-btn');
    const galleryItems = $$('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;

            galleryItems.forEach((item, index) => {
                const category = item.dataset.category;
                if (filter === 'all' || category === filter) {
                    item.style.display = '';
                    item.style.animation = `fadeInUp 0.5s ease ${index * 0.05}s both`;
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // ==================== LIGHTBOX ====================
const galleryViews = document.querySelectorAll(".gallery-view");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDesc = document.getElementById("lightboxDesc");
const lightboxClose = document.getElementById("lightboxClose");

galleryViews.forEach(btn => {
    btn.addEventListener("click", () => {

        lightboxImg.src = btn.dataset.img;
        lightboxTitle.textContent = btn.dataset.title;
        lightboxDesc.textContent = btn.dataset.desc;

        lightbox.classList.add("active");
    });
});

lightboxClose.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove("active");
    }
});
    // ==================== BEFORE/AFTER SLIDER ====================
    const beforeAfter = $('#beforeAfter');
    const afterImage = $('#afterImage');
    const sliderHandle = $('#sliderHandle');

    if (beforeAfter && afterImage && sliderHandle) {
        let isSliding = false;

        function updateSlider(x) {
            const rect = beforeAfter.getBoundingClientRect();
            let pos = ((x - rect.left) / rect.width) * 100;
            pos = Math.max(0, Math.min(100, pos));
            afterImage.style.clipPath = `inset(0 0 0 ${pos}%)`;
            sliderHandle.style.left = pos + '%';
        }

        beforeAfter.addEventListener('mousedown', (e) => {
            isSliding = true;
            updateSlider(e.clientX);
        });
        document.addEventListener('mousemove', (e) => {
            if (isSliding) updateSlider(e.clientX);
        });
        document.addEventListener('mouseup', () => { isSliding = false; });

        // Touch support
        beforeAfter.addEventListener('touchstart', (e) => {
            isSliding = true;
            updateSlider(e.touches[0].clientX);
        });
        document.addEventListener('touchmove', (e) => {
            if (isSliding) updateSlider(e.touches[0].clientX);
        });
        document.addEventListener('touchend', () => { isSliding = false; });

        // Initial position
        updateSlider(beforeAfter.getBoundingClientRect().left + beforeAfter.offsetWidth / 2);
    }

    // ==================== TESTIMONIALS SLIDER ====================
    const testimonialsTrack = $('#testimonialsTrack');
    const testPrev = $('#testPrev');
    const testNext = $('#testNext');
    const testDots = $('#testDots');
    let currentTestimonial = 0;
    let testimonialCount = 0;
    let autoSlideInterval;

    if (testimonialsTrack) {
        const cards = $$('.testimonial-card', testimonialsTrack);
        testimonialCount = cards.length;

        // Create dots
        cards.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.classList.add('test-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToTestimonial(i));
            dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
            testDots.appendChild(dot);
        });

        function getVisibleCards() {
            if (window.innerWidth >= 1024) return 3;
            if (window.innerWidth >= 768) return 2;
            return 1;
        }

        function goToTestimonial(index) {
            const visible = getVisibleCards();
            const maxIndex = Math.max(0, testimonialCount - visible);
            currentTestimonial = Math.max(0, Math.min(index, maxIndex));
            const cardWidth = 100 / visible;
            testimonialsTrack.style.transform = `translateX(-${currentTestimonial * cardWidth}%)`;
            $$('.test-dot', testDots).forEach((dot, i) => {
                dot.classList.toggle('active', i === currentTestimonial);
            });
        }

        testPrev.addEventListener('click', () => goToTestimonial(currentTestimonial - 1));
        testNext.addEventListener('click', () => goToTestimonial(currentTestimonial + 1));

        // Auto slide
        function startAutoSlide() {
            autoSlideInterval = setInterval(() => {
                const visible = getVisibleCards();
                const maxIndex = Math.max(0, testimonialCount - visible);
                currentTestimonial = currentTestimonial >= maxIndex ? 0 : currentTestimonial + 1;
                goToTestimonial(currentTestimonial);
            }, 5000);
        }

        startAutoSlide();
        testimonialsTrack.parentElement.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
        testimonialsTrack.parentElement.addEventListener('mouseleave', startAutoSlide);

        window.addEventListener('resize', debounce(() => goToTestimonial(currentTestimonial)));
    }

    // ==================== FAQ ACCORDION ====================
    $$('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const isActive = item.classList.contains('active');

            // Close all
            $$('.faq-item').forEach(faq => {
                faq.classList.remove('active');
                faq.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Open clicked (if wasn't active)
            if (!isActive) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // ==================== ESTIMATE CALCULATOR ====================
    const calcServiceBtns = $$('#calcService .calc-option');
    const calcWidth = $('#calcWidth');
    const calcHeight = $('#calcHeight');
    const calcWidthVal = $('#calcWidthVal');
    const calcHeightVal = $('#calcHeightVal');
    const calcTierBtns = $$('#calcTier .calc-tier');
    const calcTotal = $('#calcTotal');

    let calcState = { base: 150, width: 5, height: 3, multiplier: 1.5 };

    function updateCalc() {
        const total = calcState.base * calcState.width * calcState.height * calcState.multiplier;
        if (calcTotal) {
            animateValue(calcTotal, parseInt(calcTotal.textContent.replace(/,/g, '')), Math.round(total), 400);
        }
    }

    function animateValue(el, start, end, duration) {
        const startTime = performance.now();
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(start + (end - start) * ease).toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    calcServiceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            calcServiceBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            calcState.base = parseInt(btn.dataset.base);
            updateCalc();
        });
    });

    if (calcWidth) {
        calcWidth.addEventListener('input', () => {
            calcState.width = parseInt(calcWidth.value);
            calcWidthVal.textContent = calcWidth.value + 'm';
            updateCalc();
        });
    }

    if (calcHeight) {
        calcHeight.addEventListener('input', () => {
            calcState.height = parseInt(calcHeight.value);
            calcHeightVal.textContent = calcHeight.value + 'm';
            updateCalc();
        });
    }

    calcTierBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            calcTierBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            calcState.multiplier = parseFloat(btn.dataset.multiplier);
            updateCalc();
        });
    });

    // ==================== CONTACT FORM VALIDATION ====================
    const contactForm = $('#contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const name = $('#contactName');
            const phone = $('#contactPhone');
            const email = $('#contactEmail');
            const service = $('#contactService');
            const message = $('#contactMessage');

            // Clear previous errors
            $$('.form-error', contactForm).forEach(el => el.remove());
            $$('.form-control.error', contactForm).forEach(el => el.classList.remove('error'));

            function showError(input, msg) {
                input.classList.add('error');
                const errorEl = document.createElement('span');
                errorEl.className = 'form-error';
                errorEl.textContent = msg;
                input.parentElement.appendChild(errorEl);
                isValid = false;
            }

            if (!name.value.trim()) showError(name, 'Please enter your name');
            if (!phone.value.trim()) showError(phone, 'Please enter your phone number');
            if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) showError(email, 'Please enter a valid email');
            if (!service.value) showError(service, 'Please select a service');
            if (!message.value.trim()) showError(message, 'Please describe your project');

            if (isValid) {
                showToast('Thank you! Your quote request has been submitted. We\'ll contact you within 24 hours.', 'success');
                contactForm.reset();
            }
        });
    }

    // ==================== TOAST NOTIFICATIONS ====================
    const toastContainer = $('#toastContainer');

    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        const icons = {
            success: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
            error: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
            info: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
        };
        toast.innerHTML = `
            <span class="toast-icon">${icons[type] || icons.info}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
        `;
        toastContainer.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 5000);
    }

    // ==================== BACK TO TOP ====================
    const backToTop = $('#backToTop');
    function toggleBackToTop() {
        if (backToTop) {
            backToTop.classList.toggle('visible', window.scrollY > 500);
        }
    }

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==================== SEARCH MODAL ====================
    const searchToggle = $('#searchToggle');
    const searchModal = $('#searchModal');
    const searchClose = $('#searchClose');
    const searchInput = $('#searchInput');
    const searchResults = $('#searchResults');

    const searchData = [
        { title: 'Aluminium Windows', section: '#services', desc: 'Sliding, casement, French windows' },
        { title: 'Designer Doors', section: '#services', desc: 'Main, sliding, glass, pivot doors' },
        { title: 'Glass Solutions', section: '#services', desc: 'Partitions, shower enclosures, smart glass' },
        { title: 'Glass Railings', section: '#services', desc: 'Balcony, staircase, frameless railings' },
        { title: 'Artificial Turf', section: '#services', desc: 'Garden, terrace, playground turf' },
        { title: 'About Us', section: '#about', desc: 'Our company and values' },
        { title: 'Projects Gallery', section: '#projects', desc: 'Our completed work' },
        { title: 'Get Quote', section: '#quote', desc: 'Free project estimate' },
        { title: 'Contact', section: '#contact', desc: 'Get in touch with us' },
        { title: 'FAQ', section: '#faq', desc: 'Frequently asked questions' },
        { title: 'Process', section: '#process', desc: 'How we work' },
        { title: 'Testimonials', section: '#testimonials', desc: 'Client reviews' },
    ];

    if (searchToggle) {
        searchToggle.addEventListener('click', () => {
            searchModal.classList.add('active');
            setTimeout(() => searchInput.focus(), 300);
        });
    }

    if (searchClose) {
        searchClose.addEventListener('click', () => {
            searchModal.classList.remove('active');
        });
    }

    if (searchModal) {
        searchModal.addEventListener('click', (e) => {
            if (e.target === searchModal) searchModal.classList.remove('active');
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase().trim();
            searchResults.innerHTML = '';
            if (query.length < 2) return;

            const results = searchData.filter(item =>
                item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query)
            );

            results.forEach(item => {
                const div = document.createElement('a');
                div.href = item.section;
                div.className = 'search-result-item';
                div.innerHTML = `<strong>${item.title}</strong><span>${item.desc}</span>`;
                div.addEventListener('click', (e) => {
                    e.preventDefault();
                    searchModal.classList.remove('active');
                    const target = $(item.section);
                    if (target) {
                        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
                    }
                });
                searchResults.appendChild(div);
            });

            if (results.length === 0) {
                searchResults.innerHTML = '<p class="search-no-result">No results found</p>';
            }
        });
    }

    // Keyboard shortcut
    document.addEventListener('keydown', (e) => {
        if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
            e.preventDefault();
            searchModal.classList.add('active');
            setTimeout(() => searchInput.focus(), 300);
        }
        if (e.key === 'Escape') {
            searchModal.classList.remove('active');
            closeLightbox();
        }
    });

    // ==================== 3D CARD HOVER ====================
    $$('.service-card, .about-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ==================== TYPING EFFECT ====================
    function typeEffect(element, text, speed = 50) {
        let i = 0;
        element.textContent = '';
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Type effect on hero badge
    const heroBadge = $('.hero-badge');
    if (heroBadge) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                // Badge is visible - text already set in HTML
                observer.unobserve(heroBadge);
            }
        });
        observer.observe(heroBadge);
    }

    // ==================== PARALLAX EFFECT ====================
    function handleParallax() {
        const scrollY = window.scrollY;
        const heroBg = $('.hero-bg img');
        if (heroBg && scrollY < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrollY * 0.3}px) scale(1.1)`;
        }
    }

    // ==================== LAZY LOADING (native + fallback) ====================
    if ('loading' in HTMLImageElement.prototype) {
        // Native lazy loading supported
    } else {
        const lazyImages = $$('img[loading="lazy"]');
        const lazyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    lazyObserver.unobserve(img);
                }
            });
        });
        lazyImages.forEach(img => lazyObserver.observe(img));
    }

    // ==================== SCROLL EVENT HANDLER ====================
    window.addEventListener('scroll', () => {
        updateScrollProgress();
        handleNavScroll();
        updateActiveNav();
        toggleBackToTop();
        handleParallax();
    }, { passive: true });

    // ==================== PWA SERVICE WORKER ====================
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js').catch(() => {});
        });
    }

    // ==================== INITIAL STATE ====================
    updateScrollProgress();
    handleNavScroll();
    toggleBackToTop();

})();
