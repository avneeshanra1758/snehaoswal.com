/**
 * Sneha Oswal — Main JavaScript (SEO overhaul)
 */
(function () {
    'use strict';

    function toggleMenu() {
        const nav = document.getElementById('nav');
        const menuToggle = document.querySelector('.menu-toggle');
        if (nav) nav.classList.toggle('active');
        if (menuToggle) menuToggle.classList.toggle('active');
    }

    function closeMobileMenu() {
        const nav = document.getElementById('nav');
        const menuToggle = document.querySelector('.menu-toggle');
        if (nav) nav.classList.remove('active');
        if (menuToggle) menuToggle.classList.remove('active');
    }

    function debounce(fn, wait) {
        let t;
        return function (...args) {
            clearTimeout(t);
            t = setTimeout(() => fn.apply(this, args), wait);
        };
    }

    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId.length < 2) return;
                const target = document.querySelector(targetId);
                if (!target) return;
                e.preventDefault();
                const header = document.querySelector('header');
                const offset = header ? header.offsetHeight : 0;
                window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
                closeMobileMenu();
            });
        });
    }

    function initHeaderScroll() {
        const header = document.querySelector('header');
        if (!header) return;
        const onScroll = debounce(() => {
            header.classList.toggle('scrolled', window.scrollY > 80);
        }, 16);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    function initFAQ() {
        document.querySelectorAll('.faq-item').forEach(item => {
            const heading = item.querySelector('h3');
            if (!heading) return;
            heading.addEventListener('click', () => {
                const wasOpen = item.classList.contains('open');
                document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
                if (!wasOpen) item.classList.add('open');
            });
        });
        const first = document.querySelector('.faq-item');
        if (first) first.classList.add('open');
    }

    function initLazyImages() {
        if ('loading' in HTMLImageElement.prototype) return;
        const images = document.querySelectorAll('img[loading="lazy"]');
        if (!images.length) return;
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) img.src = img.dataset.src;
                    io.unobserve(img);
                }
            });
        });
        images.forEach(img => io.observe(img));
    }

    function showToast(message, type) {
        const el = document.createElement('div');
        el.className = `toast-notification toast-${type}`;
        el.textContent = message;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 5000);
    }

    function initContactForm() {
        const form = document.querySelector('.modern-form');
        if (!form) return;

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const required = form.querySelectorAll('[required]');
            let valid = true;
            required.forEach(input => {
                const wrap = input.closest('.input-wrapper');
                if (!input.value.trim()) {
                    valid = false;
                    if (wrap) wrap.style.borderColor = '#DC2626';
                } else if (wrap) {
                    wrap.style.borderColor = '';
                }
            });
            if (!valid) {
                showToast('Please fill in all required fields.', 'error');
                return;
            }
            const btn = form.querySelector('.enhanced-submit-btn');
            if (btn) btn.disabled = true;
            setTimeout(() => {
                showToast('Message sent! We will respond within 24 hours.', 'success');
                form.reset();
                if (btn) btn.disabled = false;
            }, 1200);
        });
    }

    function handleSimpleSearch(event) {
        event.preventDefault();
        const input = document.getElementById('heroSearch');
        const term = input ? input.value.trim() : '';
        const gallery = document.getElementById('gallery');
        if (!term) {
            if (input) {
                input.style.outline = '2px solid #DC2626';
                setTimeout(() => { input.style.outline = ''; }, 2000);
            }
            return;
        }
        if (gallery) gallery.scrollIntoView({ behavior: 'smooth' });
        const cards = document.querySelectorAll('.escort-card');
        let count = 0;
        cards.forEach(card => {
            const match = card.textContent.toLowerCase().includes(term.toLowerCase());
            card.style.display = match ? '' : 'none';
            if (match) count++;
        });
        if (count === 0) cards.forEach(card => { card.style.display = ''; });
    }

    function initFloatingLinks() {
        if (typeof SITE_CONFIG === 'undefined') return;
        document.querySelectorAll('[data-contact="phone"]').forEach(el => {
            el.href = getTelUrl();
            if (el.dataset.showText === 'true') {
                el.textContent = SITE_CONFIG.phoneDisplay;
            }
        });
        document.querySelectorAll('[data-contact="whatsapp"]').forEach(el => {
            el.href = getWhatsAppUrl();
        });
        document.querySelectorAll('[data-contact="email"]').forEach(el => {
            el.href = `mailto:${SITE_CONFIG.email}`;
            if (el.dataset.showText === 'true') {
                el.textContent = SITE_CONFIG.email;
            }
        });
    }

    function initNavClose() {
        document.querySelectorAll('#nav a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') closeMobileMenu();
        });
    }

    function initAnimateOnScroll() {
        const els = document.querySelectorAll('.service-card, .escort-card, .trust-badge, .testimonial-card, .safety-card, .booking-step, .area-card');
        if (!els.length || !('IntersectionObserver' in window)) return;
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
        els.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(24px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            io.observe(el);
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        initSmoothScroll();
        initHeaderScroll();
        initFAQ();
        initLazyImages();
        initContactForm();
        initFloatingLinks();
        initNavClose();
        initAnimateOnScroll();
        document.body.classList.add('loaded');
    });

    window.toggleMenu = toggleMenu;
    window.handleSimpleSearch = handleSimpleSearch;
    window.closeMobileMenu = closeMobileMenu;

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js').catch(() => {});
        });
    }
})();
