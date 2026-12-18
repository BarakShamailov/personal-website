// ==========================================================================
// Barak Shamailov — Portfolio
// ==========================================================================
(function () {
    'use strict';

    document.documentElement.classList.add('js');

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // ------------------------------------------------------------------
    // Navigation: active section + sliding indicator
    // ------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const navList = document.getElementById('navLinks');
    const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
    const indicator = navList.querySelector('.nav-indicator');
    let activeId = null;

    function moveIndicator() {
        const link = navLinks.find((l) => l.getAttribute('href') === `#${activeId}`);
        if (!link || navList.offsetParent === null) {
            indicator.classList.remove('on');
            return;
        }
        indicator.style.setProperty('--x', `${link.offsetLeft}px`);
        indicator.style.setProperty('--w', `${link.offsetWidth}px`);
        indicator.classList.add('on');
    }

    function setActive(id) {
        if (id === activeId) return;
        activeId = id;
        navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', isActive);
            if (isActive) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
        moveIndicator();
    }

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target.id === 'top' ? null : entry.target.id);
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    document.querySelectorAll('main section[id]').forEach((s) => sectionObserver.observe(s));

    // The last section is short; mark it active once the page bottom is reached
    window.addEventListener('scroll', () => {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive('contact');
    }, { passive: true });

    window.addEventListener('resize', moveIndicator);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);

    // ------------------------------------------------------------------
    // Theme: system setting by default, the toggle's choice once made
    // ------------------------------------------------------------------
    const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const systemLight = window.matchMedia('(prefers-color-scheme: light)');

    function savedTheme() {
        try { return localStorage.getItem('theme'); } catch (e) { return null; }
    }

    function applyTheme(theme) {
        root.dataset.theme = theme;
        themeToggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    }

    applyTheme(root.dataset.theme || (systemLight.matches ? 'light' : 'dark'));

    themeToggle.addEventListener('click', () => {
        const next = root.dataset.theme === 'light' ? 'dark' : 'light';
        try { localStorage.setItem('theme', next); } catch (e) { /* private mode: still switch for this visit */ }
        if (document.startViewTransition && !reduceMotion.matches) {
            document.startViewTransition(() => applyTheme(next));
        } else {
            applyTheme(next);
        }
    });

    systemLight.addEventListener('change', (e) => {
        if (!savedTheme()) applyTheme(e.matches ? 'light' : 'dark');
    });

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
        document.body.style.overflow = open ? 'hidden' : '';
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

    window.matchMedia('(min-width: 1121px)').addEventListener('change', (e) => {
        if (e.matches) setMenu(false);
        moveIndicator();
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
    // Pipeline: pause the pulse while the hero is off screen
    // ------------------------------------------------------------------
    const pipeline = document.getElementById('pipeline');
    if (pipeline && 'IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            pipeline.classList.toggle('is-paused', !entry.isIntersecting);
        }).observe(pipeline);
    }

    // ------------------------------------------------------------------
    // Card border light follows the cursor (mouse devices only)
    // ------------------------------------------------------------------
    if (window.matchMedia('(hover: hover)').matches && !reduceMotion.matches) {
        document.querySelectorAll('.card').forEach((card) => {
            card.addEventListener('pointermove', (e) => {
                const r = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - r.left}px`);
                card.style.setProperty('--my', `${e.clientY - r.top}px`);
            });
        });
    }

    // ------------------------------------------------------------------
    // Copy email
    // ------------------------------------------------------------------
    const copyBtn = document.getElementById('copyEmail');
    if (copyBtn) {
        const copyLabel = copyBtn.querySelector('span');
        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.dataset.email;
            try {
                await navigator.clipboard.writeText(email);
                copyLabel.textContent = 'Copied';
                copyBtn.classList.add('copied');
            } catch {
                const range = document.createRange();
                range.selectNodeContents(document.querySelector('.email-big'));
                const sel = window.getSelection();
                sel.removeAllRanges();
                sel.addRange(range);
                copyLabel.textContent = 'Press Ctrl+C';
            }
            setTimeout(() => {
                copyLabel.textContent = 'Copy';
                copyBtn.classList.remove('copied');
            }, 2000);
        });
    }

    // ------------------------------------------------------------------
    // Background star field: twinkling stars in three depths, slow scroll
    // parallax and a rare shooting star. Off under reduced motion.
    // ------------------------------------------------------------------
    (function starField() {
        const canvas = document.getElementById('particles');
        const ctx = canvas && canvas.getContext('2d');
        if (!ctx || reduceMotion.matches) return;

        // Star colours per theme: pale on dark, deeper blue/violet on light
        const PALETTES = {
            dark: [[226, 232, 255], [150, 178, 255], [178, 160, 255]],
            light: [[53, 99, 245], [91, 63, 214], [70, 90, 200]],
        };
        // Depth layers: share of stars, radius range, brightness, parallax, glow
        const LAYERS = [
            { share: 0.68, r: [0.35, 0.75], a: [0.25, 0.55], depth: 0.02, glow: false },
            { share: 0.26, r: [0.75, 1.2], a: [0.45, 0.8], depth: 0.05, glow: false },
            { share: 0.06, r: [1.2, 1.8], a: [0.7, 1], depth: 0.09, glow: true },
        ];
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rand = (min, max) => min + Math.random() * (max - min);

        let w = 0, h = 0, stars = [], sprites = [], palette = PALETTES.dark;
        let alpha = 1, raf = null, last = 0, meteor = null, nextMeteor = 0;

        // Pre-render one soft glow per colour; drawing images is cheaper than gradients per frame
        function makeSprites() {
            sprites = palette.map(([r, g, b]) => {
                const s = document.createElement('canvas');
                s.width = s.height = 64;
                const c = s.getContext('2d');
                const grad = c.createRadialGradient(32, 32, 0, 32, 32, 32);
                grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.55)`);
                grad.addColorStop(0.25, `rgba(${r}, ${g}, ${b}, 0.18)`);
                grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
                c.fillStyle = grad;
                c.fillRect(0, 0, 64, 64);
                return s;
            });
        }

        function readTheme() {
            alpha = parseFloat(getComputedStyle(root).getPropertyValue('--particle-alpha')) || 1;
            palette = root.dataset.theme === 'light' ? PALETTES.light : PALETTES.dark;
            makeSprites();
        }

        function resize() {
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.min(Math.round((w * h) / 8500), 170);
            stars = [];
            LAYERS.forEach((layer, li) => {
                const n = Math.max(1, Math.round(count * layer.share));
                for (let i = 0; i < n; i++) {
                    stars.push({
                        x: Math.random() * w,
                        y: Math.random() * h,
                        r: rand(layer.r[0], layer.r[1]),
                        a: rand(layer.a[0], layer.a[1]),
                        c: Math.random() < 0.55 ? 0 : (Math.random() < 0.6 ? 1 : 2),
                        tw: rand(0.4, 1.6),          // twinkle speed
                        ph: Math.random() * Math.PI * 2,
                        layer: li,
                    });
                }
            });
        }

        function spawnMeteor(now) {
            const fromLeft = Math.random() < 0.5;
            meteor = {
                x: fromLeft ? rand(0.05, 0.45) * w : rand(0.55, 0.95) * w,
                y: rand(0.04, 0.35) * h,
                vx: (fromLeft ? 1 : -1) * rand(0.55, 0.8),
                vy: rand(0.22, 0.32),
                born: now,
                life: 1100,
            };
        }

        function frame(now) {
            const dt = last ? Math.min(now - last, 50) : 16;
            last = now;
            const t = now / 1000;
            const sy = window.scrollY;
            ctx.clearRect(0, 0, w, h);

            for (const p of stars) {
                const layer = LAYERS[p.layer];
                // Slow sideways drift, faster for nearer layers, plus scroll parallax
                p.x -= layer.depth * 0.12 * dt / 16;
                if (p.x < -4) p.x += w + 8;
                let y = (p.y - sy * layer.depth) % h;
                if (y < 0) y += h;

                const a = p.a * (0.62 + 0.38 * Math.sin(t * p.tw + p.ph)) * alpha;
                if (layer.glow) {
                    const size = p.r * 14;
                    ctx.globalAlpha = a;
                    ctx.drawImage(sprites[p.c], p.x - size / 2, y - size / 2, size, size);
                    ctx.globalAlpha = 1;
                }
                const [r, g, b] = palette[p.c];
                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a})`;
                ctx.beginPath();
                ctx.arc(p.x, y, p.r, 0, Math.PI * 2);
                ctx.fill();
            }

            // A rare shooting star, every 10-18 seconds
            if (!meteor && now > nextMeteor) {
                if (nextMeteor) spawnMeteor(now);
                nextMeteor = now + rand(10000, 18000);
            }
            if (meteor) {
                const age = (now - meteor.born) / meteor.life;
                if (age >= 1) {
                    meteor = null;
                } else {
                    meteor.x += meteor.vx * dt;
                    meteor.y += meteor.vy * dt;
                    const fade = Math.sin(Math.PI * age) * alpha;
                    const len = 110;
                    const norm = Math.hypot(meteor.vx, meteor.vy);
                    const tx = meteor.x - (meteor.vx / norm) * len;
                    const ty = meteor.y - (meteor.vy / norm) * len;
                    const [r, g, b] = palette[0];
                    const grad = ctx.createLinearGradient(meteor.x, meteor.y, tx, ty);
                    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.85 * fade})`);
                    grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
                    ctx.strokeStyle = grad;
                    ctx.lineWidth = 1.2;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    ctx.moveTo(meteor.x, meteor.y);
                    ctx.lineTo(tx, ty);
                    ctx.stroke();
                }
            }
            raf = requestAnimationFrame(frame);
        }

        const start = () => { if (raf === null) { last = 0; raf = requestAnimationFrame(frame); } };
        const stop = () => { if (raf !== null) { cancelAnimationFrame(raf); raf = null; } };

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(resize, 150);
        });
        document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
        reduceMotion.addEventListener('change', (e) => {
            if (e.matches) { stop(); ctx.clearRect(0, 0, w, h); } else start();
        });
        new MutationObserver(readTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

        readTheme();
        resize();
        start();
    })();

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
})();
