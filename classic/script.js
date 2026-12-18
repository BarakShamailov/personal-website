// ==========================================================================
// Barak Shamailov — Portfolio, Version 1
// ==========================================================================
(function () {
    'use strict';

    document.documentElement.classList.add('js');

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // ------------------------------------------------------------------
    // Navbar: background on scroll + active section highlight
    // ------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const navLinks = Array.from(document.querySelectorAll('.nav-links a'));

    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
                const isActive = link.getAttribute('href') === `#${id}`;
                link.classList.toggle('active', isActive);
                if (isActive) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    document.querySelectorAll('main section[id]').forEach((s) => sectionObserver.observe(s));

    // The last section is short; mark it active once the page bottom is reached
    window.addEventListener('scroll', () => {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
            navLinks.forEach((link) => {
                const isLast = link.getAttribute('href') === '#contact';
                link.classList.toggle('active', isLast);
                if (isLast) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
        }
    }, { passive: true });

    // ------------------------------------------------------------------
    // Mobile menu
    // ------------------------------------------------------------------
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    function setMenu(open) {
        hamburger.setAttribute('aria-expanded', String(open));
        hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        mobileMenu.hidden = !open;
        navbar.classList.toggle('menu-open', open);
    }

    hamburger.addEventListener('click', () => {
        setMenu(hamburger.getAttribute('aria-expanded') !== 'true');
    });

    mobileMenu.addEventListener('click', (e) => {
        if (e.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileMenu.hidden) {
            setMenu(false);
            hamburger.focus();
        }
    });

    window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => {
        if (e.matches) setMenu(false);
    });

    // ------------------------------------------------------------------
    // Reveal on scroll (content stays visible without JS or with reduced motion)
    // ------------------------------------------------------------------
    const revealEls = document.querySelectorAll('.reveal');
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
        revealEls.forEach((el) => el.classList.add('visible'));
    } else {
        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach((el) => revealObserver.observe(el));
    }

    // ------------------------------------------------------------------
    // Contact form (EmailJS)
    // ------------------------------------------------------------------
    const EMAIL = 'baraks91@gmail.com';
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const submitLabel = submitBtn.querySelector('span');
    const formStatus = document.getElementById('formStatus');

    function setStatus(type, html) {
        formStatus.className = `form-status ${type}`;
        formStatus.innerHTML = html;
    }

    function validate() {
        let firstInvalid = null;
        contactForm.querySelectorAll('[required]').forEach((field) => {
            const ok = field.value.trim() !== '' && field.checkValidity();
            field.setAttribute('aria-invalid', String(!ok));
            if (!ok && !firstInvalid) firstInvalid = field;
        });
        return firstInvalid;
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const invalid = validate();
        if (invalid) {
            setStatus('error', 'Please fill in your name, a valid email address and a message.');
            invalid.focus();
            return;
        }

        if (!window.emailjs) {
            setStatus('error', `The form could not load. Email me directly at <a href="mailto:${EMAIL}">${EMAIL}</a>.`);
            return;
        }

        submitBtn.disabled = true;
        submitLabel.textContent = 'Sending…';
        setStatus('', '');

        window.emailjs.init('PYbt2SaeGx_xkY4oy');
        window.emailjs.sendForm('service_69sk8yv', 'template_3hxco6t', contactForm)
            .then(() => {
                setStatus('success', 'Message sent. I will reply by email.');
                contactForm.reset();
                contactForm.querySelectorAll('[aria-invalid]').forEach((f) => f.removeAttribute('aria-invalid'));
            }, () => {
                setStatus('error', `Message not sent. Please email me at <a href="mailto:${EMAIL}">${EMAIL}</a>.`);
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitLabel.textContent = 'Send message';
            });
    });

    // ------------------------------------------------------------------
    // Background particles: sparse, slow, paused when hidden or reduced motion
    // ------------------------------------------------------------------
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas && canvas.getContext('2d');
    if (!ctx || reduceMotion.matches) return;

    let particles = [];
    let rafId = null;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const LINK_DIST = 130;

    function resize() {
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(Math.floor(w / 28), 46);
        particles = Array.from({ length: count }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.18,
            vy: (Math.random() - 0.5) * 0.18,
            r: Math.random() * 1.2 + 0.4,
            a: Math.random() * 0.3 + 0.1,
        }));
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(61, 217, 240, ${p.a})`;
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const q = particles[j];
                const dx = p.x - q.x;
                const dy = p.y - q.y;
                const d2 = dx * dx + dy * dy;
                if (d2 < LINK_DIST * LINK_DIST) {
                    const d = Math.sqrt(d2);
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.strokeStyle = `rgba(61, 217, 240, ${0.05 * (1 - d / LINK_DIST)})`;
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        }
        rafId = requestAnimationFrame(draw);
    }

    function start() { if (rafId === null) rafId = requestAnimationFrame(draw); }
    function stop() { if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; } }

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 150);
    });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    reduceMotion.addEventListener('change', (e) => {
        if (e.matches) { stop(); ctx.clearRect(0, 0, w, h); } else start();
    });

    resize();
    start();
})();
