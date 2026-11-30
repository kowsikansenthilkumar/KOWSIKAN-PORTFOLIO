// Portfolio Main JavaScript - Enhanced with modern techniques

document.addEventListener('DOMContentLoaded', function () {

    // ============ PRELOADER ============
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', function () {
        setTimeout(function () {
            preloader.classList.add('hidden');
        }, 1500);
    });
    // Fallback: hide after 3s regardless
    setTimeout(function () {
        if (preloader) preloader.classList.add('hidden');
    }, 3000);

    // ============ TYPED.JS ANIMATION ============
    const typedText = document.getElementById('typed-text');
    if (typedText && typeof Typed !== 'undefined') {
        new Typed(typedText, {
            strings: ['Generative AI Developer', 'Agentic AI Enthusiast', 'Python & LLM Application Developer'],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }

    // ============ SCROLL PROGRESS BAR ============
    const scrollProgress = document.getElementById('scroll-progress');
    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (scrollProgress) scrollProgress.style.width = progress + '%';
    }
    window.addEventListener('scroll', updateScrollProgress, { passive: true });

    // ============ BACK TO TOP BUTTON ============
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }, { passive: true });

    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============ TOAST NOTIFICATION ============
    const toastEl = document.getElementById('toast');
    function showToast(message, duration = 3500) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add('show');
        setTimeout(function () {
            toastEl.classList.remove('show');
        }, duration);
    }

    // ============ HAMBURGER MENU ============
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu when a link is clicked
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function () {
                hamburger.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });

        // Close on outside click
        document.addEventListener('click', function (e) {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('open');
                navMenu.classList.remove('open');
            }
        });
    }

    // ============ NAVIGATION SMOOTH SCROLL & ACTIVE STATE ============
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const top = targetSection.offsetTop - navHeight;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // Active nav link on scroll
    window.addEventListener('scroll', function () {
        const sections = document.querySelectorAll('section');
        let current = '';
        const navHeight = document.querySelector('.navbar').offsetHeight;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 60;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }, { passive: true });

    // ============ HERO PARTICLE CANVAS ============
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let animFrame;

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', function () {
            resizeCanvas();
            initParticles();
        }, { passive: true });

        function Particle() {
            this.reset = function () {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.r = Math.random() * 1.5 + 0.3;
                this.speedX = (Math.random() - 0.5) * 0.4;
                this.speedY = (Math.random() - 0.5) * 0.4;
                this.alpha = Math.random() * 0.5 + 0.1;
                this.pulse = Math.random() * Math.PI * 2;
                this.pulseSpeed = Math.random() * 0.02 + 0.005;
            };
            this.reset();
        }

        function initParticles() {
            const count = Math.floor((canvas.width * canvas.height) / 9000);
            particles = [];
            for (let i = 0; i < Math.min(count, 120); i++) {
                particles.push(new Particle());
            }
        }
        initParticles();

        function drawParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(function (p) {
                p.pulse += p.pulseSpeed;
                const currentAlpha = p.alpha * (0.7 + 0.3 * Math.sin(p.pulse));

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 212, 255, ${currentAlpha})`;
                ctx.fill();

                p.x += p.speedX;
                p.y += p.speedY;

                // Wrap around edges
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;
            });

            // Draw connecting lines between close particles
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 100) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(0, 212, 255, ${0.06 * (1 - dist / 100)})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            animFrame = requestAnimationFrame(drawParticles);
        }
        drawParticles();

        // Pause particles when section not visible to save resources
        const heroObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    if (!animFrame) drawParticles();
                } else {
                    cancelAnimationFrame(animFrame);
                    animFrame = null;
                }
            });
        });
        heroObserver.observe(document.getElementById('home'));
    }

    // ============ STAGGERED REVEAL ANIMATIONS ============
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                // Find all reveal-item children and stagger them
                const items = entry.target.querySelectorAll('.reveal-item');
                if (items.length > 0) {
                    items.forEach(function (item, i) {
                        setTimeout(function () {
                            item.classList.add('revealed');
                        }, i * 100);
                    });
                } else if (entry.target.classList.contains('reveal-item')) {
                    entry.target.classList.add('revealed');
                }
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    // Observe sections that contain reveal-items, and standalone reveal-items
    document.querySelectorAll('section').forEach(s => revealObserver.observe(s));
    document.querySelectorAll('.reveal-item').forEach(el => {
        if (!el.closest('section')) revealObserver.observe(el);
    });

    // ============ COUNTER ANIMATION ============
    function animateCounter(el) {
        const target = parseFloat(el.getAttribute('data-target'));
        const decimals = parseInt(el.getAttribute('data-decimal') || '0');
        const duration = 1800;
        const start = performance.now();

        function step(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = target * eased;
            el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.floor(value);
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    const counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

    // ============ 3D TILT EFFECT ON CARDS ============
    document.querySelectorAll('.tilt-card').forEach(function (card) {
        card.addEventListener('mousemove', function (e) {
            const rect = card.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = (e.clientX - cx) / (rect.width / 2);
            const dy = (e.clientY - cy) / (rect.height / 2);
            const rotateX = -dy * 6;
            const rotateY = dx * 6;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', function () {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            card.style.transition = 'transform 0.5s ease';
        });

        card.addEventListener('mouseenter', function () {
            card.style.transition = 'transform 0.1s ease';
        });
    });

    // ============ CURSOR LIGHT EFFECT ============
    const cursorLight = document.createElement('div');
    cursorLight.className = 'cursor-light';
    document.body.appendChild(cursorLight);

    document.addEventListener('mousemove', function (e) {
        cursorLight.style.left = e.clientX + 'px';
        cursorLight.style.top = e.clientY + 'px';
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
        cursorLight.style.opacity = '0';
    });
    document.addEventListener('mouseenter', function () {
        cursorLight.style.opacity = '1';
    });

    // ============ EXAM DEMO VIDEO MODAL ============
    const openDemoBtn = document.getElementById('open-demo-btn');
    const videoModal = document.getElementById('video-modal');
    const demoVideo = document.getElementById('demo-video');

    if (openDemoBtn && videoModal && demoVideo) {
        openDemoBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            videoModal.style.display = 'flex';
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && videoModal && videoModal.style.display === 'flex') {
            videoModal.style.display = 'none';
            demoVideo.pause();
            demoVideo.currentTime = 0;
        }
    });

    // ============ CONTACT FORM HANDLING ============
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name && email && message) {
                showToast('Thank you, ' + name + '! I\'ll get back to you soon. 🎉');
                contactForm.reset();
            } else {
                showToast('Please fill in all fields before submitting.');
            }
        });
    }

});
