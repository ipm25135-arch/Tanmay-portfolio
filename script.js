document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================================================
       THEME TOGGLE
       ========================================================================== */
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.className = savedTheme;
    } else {
        body.className = 'dark-theme';
    }

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light-theme');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark-theme');
        }
    });

    /* ==========================================================================
       CUSTOM CURSOR SYSTEM
       ========================================================================== */
    const cursor = document.querySelector('.custom-cursor');
    const cursorGlow = document.querySelector('.custom-cursor-glow');
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    function animateCursor() {
        const dx = mouseX - glowX;
        const dy = mouseY - glowY;
        glowX += dx * 0.12;
        glowY += dy * 0.12;
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverables = document.querySelectorAll('a, button, .tag, .orbit-item, .extra-card, .project-card, .achievement-card, .section-ind');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => body.classList.add('custom-cursor-active'));
        el.addEventListener('mouseleave', () => body.classList.remove('custom-cursor-active'));
    });

    /* ==========================================================================
       RIPPLE BUTTON EFFECT
       ========================================================================== */
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            const rect = btn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
            btn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 700);
        });
    });

    /* ==========================================================================
       MOBILE MENU DRAWER
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        if (navMenu.classList.contains('open')) {
            mobileMenuBtn.innerHTML = '<i data-lucide="x"></i>';
        } else {
            mobileMenuBtn.innerHTML = '<i data-lucide="menu"></i>';
        }
        if (typeof lucide !== 'undefined') lucide.createIcons();
    });

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            mobileMenuBtn.innerHTML = '<i data-lucide="menu"></i>';
            if (typeof lucide !== 'undefined') lucide.createIcons();
        });
    });

    /* ==========================================================================
       MULTI-PHRASE TYPEWRITER EFFECT
       ========================================================================== */
    const typewriterEl = document.getElementById('typewriterText');
    const phrases = [
        'Integrated Programme in Management (IPM) Student',
        'Business Strategy & Marketing Enthusiast',
        'Future Consulting & Operations Leader',
        'Data Analytics & AI Explorer',
        'IIM Jammu — Class of 2030'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typewriterTimeout;

    function typeWriter() {
        const currentPhrase = phrases[phraseIndex];
        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typewriterEl.textContent = currentPhrase.substring(0, charIndex);

        let speed = isDeleting ? 40 : 70;

        if (!isDeleting && charIndex === currentPhrase.length) {
            speed = 2200; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = 400; // Pause before next phrase
        }

        typewriterTimeout = setTimeout(typeWriter, speed);
    }

    if (typewriterEl) {
        setTimeout(typeWriter, 800);
    }

    /* ==========================================================================
       SCROLL PROGRESS & STICKY NAVBAR
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scrollProgress');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = pct + '%';

        if (scrollTop > 50) {
            navbar.classList.add('shrunk');
        } else {
            navbar.classList.remove('shrunk');
        }

        drawTimelineProgress();
        animateSkillBars();
    });

    /* ==========================================================================
       EDUCATION TIMELINE SCROLL PATH
       ========================================================================== */
    const timelineContainer = document.querySelector('.timeline-container');
    const timelineProgressEl = document.querySelector('.timeline-progress');

    function drawTimelineProgress() {
        if (!timelineContainer || !timelineProgressEl) return;
        const containerRect = timelineContainer.getBoundingClientRect();
        const triggerPoint = window.innerHeight * 0.7;
        if (containerRect.top < triggerPoint) {
            const containerHeight = containerRect.height;
            const progress = triggerPoint - containerRect.top;
            let percent = (progress / containerHeight) * 100;
            percent = Math.max(0, Math.min(100, percent));
            timelineProgressEl.style.height = percent + '%';
        } else {
            timelineProgressEl.style.height = '0%';
        }
    }

    /* ==========================================================================
       INTERSECTION OBSERVER — SCROLL REVEALS
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealElements.forEach(el => revealObserver.observe(el));

    /* Reveal-flip observer for timeline cards */
    const flipElements = document.querySelectorAll('.reveal-flip');
    const flipObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, i * 150);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    flipElements.forEach(el => flipObserver.observe(el));

    /* ==========================================================================
       STATISTICS INCREMENT COUNTER
       ========================================================================== */
    const statNumbers = document.querySelectorAll('.stat-number');
    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const value = parseFloat(target.getAttribute('data-target'));
                const isDecimal = target.hasAttribute('data-decimal');
                const duration = 2000;
                const startTime = performance.now();

                function updateCount(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const ease = progress * (2 - progress);
                    const currentVal = ease * value;

                    if (isDecimal) {
                        target.innerText = currentVal.toFixed(1) + '%';
                    } else {
                        target.innerText = Math.floor(currentVal) + '+';
                    }

                    if (progress < 1) {
                        requestAnimationFrame(updateCount);
                    } else {
                        target.innerText = isDecimal ? value.toFixed(1) + '%' : value + '+';
                    }
                }
                requestAnimationFrame(updateCount);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    statNumbers.forEach(num => countObserver.observe(num));

    /* ==========================================================================
       ANIMATED SKILL BARS (triggered on scroll)
       ========================================================================== */
    const pillBars = document.querySelectorAll('.pill-bar');
    let skillBarsAnimated = false;

    function animateSkillBars() {
        if (skillBarsAnimated) return;
        const skillsSection = document.getElementById('skills');
        if (!skillsSection) return;
        const rect = skillsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
            skillBarsAnimated = true;
            pillBars.forEach((bar, i) => {
                setTimeout(() => {
                    bar.classList.add('animated');
                }, i * 120);
            });
        }
    }

    /* ==========================================================================
       INTERACTIVE PROJECTS EXPANDABLE CARDS
       ========================================================================== */
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        const btn = card.querySelector('.project-expand-btn');
        if (!btn) return;
        btn.addEventListener('click', () => {
            projectCards.forEach(otherCard => {
                if (otherCard !== card && otherCard.classList.contains('expanded')) {
                    otherCard.classList.remove('expanded');
                    const otherBtn = otherCard.querySelector('.project-expand-btn span');
                    if (otherBtn) otherBtn.innerText = otherCard.id === 'project-souled-store' ? 'View Case Study' : 'View Pitch Details';
                }
            });

            card.classList.toggle('expanded');
            const isExpanded = card.classList.contains('expanded');
            const buttonText = card.id === 'project-souled-store'
                ? (isExpanded ? 'Collapse Case Study' : 'View Case Study')
                : (isExpanded ? 'Collapse Pitch Details' : 'View Pitch Details');
            btn.querySelector('span').innerText = buttonText;
        });
    });

    /* ==========================================================================
       INTERACTIVE ROTATING NAVIGATION WHEEL
       ========================================================================== */
    const navWheelWrapper = document.getElementById('navWheelWrapper');
    const wheelToggleBtn = document.getElementById('wheelToggleBtn');
    const navWheelContainer = document.getElementById('navWheelContainer');
    const navWheel = document.getElementById('navWheel');
    const wheelSegments = document.querySelectorAll('.wheel-segment');

    let isDraggingWheel = false;
    let wheelDragStartX, wheelDragStartY;
    let wheelInitialLeft, wheelInitialTop;

    wheelToggleBtn.addEventListener('mousedown', (e) => {
        isDraggingWheel = false;
        wheelDragStartX = e.clientX;
        wheelDragStartY = e.clientY;
        
        const rect = navWheelWrapper.getBoundingClientRect();
        wheelInitialLeft = rect.left;
        wheelInitialTop = rect.top;
        
        document.addEventListener('mousemove', onWheelMouseMove);
        document.addEventListener('mouseup', onWheelMouseUp);
    });

    function onWheelMouseMove(e) {
        const dx = e.clientX - wheelDragStartX;
        const dy = e.clientY - wheelDragStartY;
        
        // Threshold to distinguish click from drag
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
            isDraggingWheel = true;
            // Clear right/bottom so left/top can take over
            navWheelWrapper.style.right = 'auto';
            navWheelWrapper.style.bottom = 'auto';
            navWheelWrapper.style.left = (wheelInitialLeft + dx) + 'px';
            navWheelWrapper.style.top = (wheelInitialTop + dy) + 'px';
        }
    }

    function onWheelMouseUp() {
        document.removeEventListener('mousemove', onWheelMouseMove);
        document.removeEventListener('mouseup', onWheelMouseUp);
    }

    wheelToggleBtn.addEventListener('click', (e) => {
        if (isDraggingWheel) {
            e.preventDefault();
            e.stopPropagation();
            return; // Don't toggle if we just dragged
        }
        navWheelContainer.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
        if (!navWheelWrapper.contains(e.target)) {
            navWheelContainer.classList.remove('open');
        }
    });

    let currentRotation = 0;
    wheelSegments.forEach((seg, idx) => {
        seg.addEventListener('click', () => {
            const targetId = seg.getAttribute('data-target');
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                const targetRotation = -idx * 40;
                navWheel.style.transform = `rotate(${targetRotation}deg)`;
                currentRotation = targetRotation;
                wheelSegments.forEach((s, sIdx) => {
                    const icon = s.querySelector('.wheel-icon');
                    icon.style.transform = `translate(-50%, -50%) rotate(${(-sIdx * 40) - targetRotation}deg)`;
                });
                wheelSegments.forEach(s => s.classList.remove('active'));
                seg.classList.add('active');
                targetEl.scrollIntoView({ behavior: 'smooth' });
                setTimeout(() => navWheelContainer.classList.remove('open'), 500);
            }
        });
    });

    /* ==========================================================================
       SCROLL SPY (Navbar + Wheel + Section Indicators)
       ========================================================================== */
    const spySections = document.querySelectorAll('section');
    const sectionInds = document.querySelectorAll('.section-ind');

    function scrollSpy() {
        const fromTop = window.scrollY + 120;
        spySections.forEach(section => {
            if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
                const id = section.getAttribute('id');

                // Standard navbar
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) link.classList.add('active');
                });

                // Wheel
                wheelSegments.forEach((seg, idx) => {
                    seg.classList.remove('active');
                    if (seg.getAttribute('data-target') === id) {
                        seg.classList.add('active');
                        const targetRotation = -idx * 40;
                        navWheel.style.transform = `rotate(${targetRotation}deg)`;
                        wheelSegments.forEach((s, sIdx) => {
                            const icon = s.querySelector('.wheel-icon');
                            icon.style.transform = `translate(-50%, -50%) rotate(${(-sIdx * 40) - targetRotation}deg)`;
                        });
                    }
                });

                // Section indicators
                sectionInds.forEach(ind => {
                    ind.classList.remove('active');
                    if (ind.getAttribute('data-target') === id) ind.classList.add('active');
                });
            }
        });
    }

    window.addEventListener('scroll', scrollSpy);
    scrollSpy();

    /* Section indicator click navigation */
    sectionInds.forEach(ind => {
        ind.addEventListener('click', () => {
            const targetId = ind.getAttribute('data-target');
            const targetEl = document.getElementById(targetId);
            if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
        });
    });

    /* ==========================================================================
       3D PORTRAIT PARALLAX TILT
       ========================================================================== */
    const portraitTilt = document.getElementById('portraitTilt');
    const heroSection = document.getElementById('home');

    if (portraitTilt && heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const deltaX = (e.clientX - centerX) / (rect.width / 2);
            const deltaY = (e.clientY - centerY) / (rect.height / 2);

            const rotateY = deltaX * 10;
            const rotateX = -deltaY * 8;

            portraitTilt.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        heroSection.addEventListener('mouseleave', () => {
            portraitTilt.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    }

    /* ==========================================================================
       EXTRA CARD TILT EFFECT
       ========================================================================== */
    document.querySelectorAll('.extra-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rotX = ((y - cy) / cy) * -6;
            const rotY = ((x - cx) / cx) * 6;
            card.style.transform = `perspective(500px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(500px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });

    /* ==========================================================================
       ACHIEVEMENT CONFETTI BURST
       ========================================================================== */
    const CONFETTI_COLORS = ['#2563eb', '#e2b846', '#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6'];

    function createConfetti(container) {
        // Clear existing
        container.innerHTML = '';
        for (let i = 0; i < 18; i++) {
            const particle = document.createElement('span');
            const size = Math.random() * 6 + 4;
            const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
            const startX = Math.random() * 100;
            const endX = (Math.random() - 0.5) * 180;
            const endY = -(Math.random() * 120 + 60);
            const rotation = Math.random() * 540;
            const delay = Math.random() * 0.2;

            particle.style.cssText = `
                position: absolute;
                width: ${size}px; height: ${size}px;
                background: ${color};
                border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
                left: ${startX}%; top: 60%;
                transform: translate(0, 0) rotate(0deg);
                opacity: 1;
                pointer-events: none;
                animation: confettiFly 0.8s ${delay}s ease-out forwards;
            `;

            // Inject keyframe per particle via style tag
            const styleId = `confetti-kf-${i}-${Date.now()}`;
            const kfStyle = document.createElement('style');
            kfStyle.id = styleId;
            kfStyle.textContent = `
                @keyframes confettiFly_${styleId} {
                    0%   { transform: translate(0, 0) rotate(0deg); opacity: 1; }
                    100% { transform: translate(${endX}px, ${endY}px) rotate(${rotation}deg); opacity: 0; }
                }
            `;
            document.head.appendChild(kfStyle);
            particle.style.animation = `confettiFly_${styleId} 0.8s ${delay}s ease-out forwards`;

            container.appendChild(particle);

            // Cleanup
            setTimeout(() => {
                kfStyle.remove();
                particle.remove();
            }, 1200);
        }
    }

    document.querySelectorAll('.achievement-card').forEach(card => {
        const confettiContainer = card.querySelector('.ach-confetti');
        let confettiCooldown = false;
        card.addEventListener('mouseenter', () => {
            if (confettiContainer && !confettiCooldown) {
                confettiCooldown = true;
                createConfetti(confettiContainer);
                setTimeout(() => { confettiCooldown = false; }, 1500);
            }
        });
    });

    /* ==========================================================================
       SKILLS ORBIT INTERACTIVE POPUPS
       ========================================================================== */
    const orbitItems = document.querySelectorAll('.orbit-item');
    const skillDescriptions = {
        'AI': 'Artificial Intelligence: Leveraging models for workflow automation and data modeling.',
        'Coding': 'Basic Coding: HTML, CSS, JavaScript, and Python logic for problem solving.',
        'Office': 'Microsoft Office: Advanced Excel spreadsheets, complex modeling, and PowerPoint layouts.',
        'Research': 'Business Research: Structured market intelligence, industry profiling, and literature review.',
        'Strategy': 'Business Strategy: Framework assessment, competitive differentiation, and business design.',
        'Leadership': 'Leadership: Managing student groups, event coordination, and strategic planning.',
        'Finance': 'Finance: Basic capital modeling, market pricing, and spreadsheet forecasting.',
        'Marketing': 'Marketing Strategy: Branding design, target marketing, consumer behavior mapping.',
        'Analysis': 'Data Analytics: Quantitative profiling, surveys parsing, data validation.',
        'Presentation': 'Presentation Skills: Creating and defending decks before panels, clear communication.',
        'Teamwork': 'Teamwork & Adaptability: Collaborating across committees, event operations, and athletics.'
    };

    orbitItems.forEach(item => {
        item.addEventListener('click', () => {
            const skillName = item.getAttribute('data-skill');
            const desc = skillDescriptions[skillName] || 'Core IPM competency.';
            const alertBox = document.createElement('div');
            alertBox.className = 'glass-card orbit-skill-popup';
            alertBox.style.cssText = `
                position: absolute; top: 50%; left: 50%;
                transform: translate(-50%, -50%) scale(0.8);
                z-index: 200; text-align: center; max-width: 280px;
                transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s;
                opacity: 0; pointer-events: auto;
            `;
            alertBox.innerHTML = `
                <h4 style="margin-bottom:10px; color:var(--accent-gold); font-family:var(--font-heading); font-weight:700;">${skillName}</h4>
                <p style="font-size:0.9rem; line-height:1.5; color:var(--text-primary); margin-bottom:15px;">${desc}</p>
                <button class="btn btn-secondary-sm" id="closeSkillAlert">Close</button>
            `;
            const container = document.getElementById('orbitContainer');
            const oldBox = container.querySelector('.orbit-skill-popup');
            if (oldBox) oldBox.remove();
            container.appendChild(alertBox);
            setTimeout(() => {
                alertBox.style.transform = 'translate(-50%, -50%) scale(1)';
                alertBox.style.opacity = '1';
            }, 50);
            alertBox.querySelector('#closeSkillAlert').addEventListener('click', () => {
                alertBox.style.transform = 'translate(-50%, -50%) scale(0.8)';
                alertBox.style.opacity = '0';
                setTimeout(() => alertBox.remove(), 300);
            });
        });
    });

    /* ==========================================================================
       CONTACT FORM
       ========================================================================== */
    const contactForm = document.getElementById('portfolioContactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('formName').value.trim();
            const email = document.getElementById('formEmail').value.trim();
            const message = document.getElementById('formMessage').value.trim();

            if (!name || !email || !message) {
                formStatus.className = 'form-status error';
                formStatus.innerText = 'Please fill out all required fields.';
                return;
            }

            submitBtn.disabled = true;
            submitBtn.querySelector('span').innerText = 'Sending...';

            setTimeout(() => {
                formStatus.className = 'form-status success';
                formStatus.innerText = `Thank you, ${name}! Your message has been sent successfully. Tanmay will get in touch with you shortly.`;
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.querySelector('span').innerText = 'Send Message';
                setTimeout(() => { formStatus.style.display = 'none'; }, 5000);
            }, 1500);
        });
    }

    /* ==========================================================================
       DRAGGABLE EXTRACURRICULAR SCROLL CONTAINER
       ========================================================================== */
    const slider = document.querySelector('.extra-scroll-container');
    let isDown = false;
    let startX;
    let scrollLeftVal;

    if (slider) {
        // Wrap it in a scroll-wrapper if not already done (for fade edges)
        const parent = slider.parentNode;
        const wrapper = document.createElement('div');
        wrapper.className = 'extra-scroll-wrapper';
        parent.insertBefore(wrapper, slider);
        wrapper.appendChild(slider);

        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            slider.classList.add('active');
            startX = e.pageX - slider.offsetLeft;
            scrollLeftVal = slider.scrollLeft;
        });
        slider.addEventListener('mouseleave', () => { isDown = false; slider.classList.remove('active'); });
        slider.addEventListener('mouseup', () => { isDown = false; slider.classList.remove('active'); });
        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2;
            slider.scrollLeft = scrollLeftVal - walk;
        });
    }

    /* ==========================================================================
       PARTICLE CANVAS (HERO)
       ========================================================================== */
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];

        function resizeCanvas() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.radius = Math.random() * 1.5 + 0.4;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.alpha = Math.random() * 0.5 + 0.1;
                this.color = Math.random() > 0.6 ? '#e2b846' : '#2563eb';
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.globalAlpha = this.alpha;
                ctx.fillStyle = this.color;
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        }

        // Create particles
        for (let i = 0; i < 80; i++) particles.push(new Particle());

        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 100) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.globalAlpha = (1 - dist / 100) * 0.08;
                        ctx.strokeStyle = '#2563eb';
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                        ctx.globalAlpha = 1;
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            drawConnections();
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    /* ==========================================================================
       MAGNETIC NAVBAR LINKS (subtle text shift)
       ========================================================================== */
    navLinks.forEach(link => {
        link.addEventListener('mousemove', (e) => {
            const rect = link.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
            link.style.transform = `translate(${x}px, ${y}px)`;
        });
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translate(0, 0)';
        });
    });

    // Reinit lucide after all DOM manipulation
    setTimeout(() => {
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }, 100);
});
