/* ============================================
   LUXURY ISLAMIC WEDDING INVITATION
   JavaScript — Interactive Features
   ============================================ */

(function() {
    'use strict';

    // ============================================
    // DOM Elements
    // ============================================
    const introScreen = document.getElementById('introScreen');
    const enterBtn = document.getElementById('enterBtn');
    const envelopeOverlay = document.getElementById('envelopeOverlay');
    const envelopeContainer = envelopeOverlay.querySelector('.envelope-container');
    const mainContent = document.getElementById('mainContent');
    const audioBtn = document.getElementById('audioBtn');
    const audioIcon = document.getElementById('audioIcon');
    const particlesContainer = document.getElementById('particlesContainer');
    const flowersContainer = document.getElementById('flowersContainer');
    const introParticles = document.getElementById('introParticles');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const rsvpForm = document.getElementById('rsvpForm');
    const rsvpSuccess = document.getElementById('rsvpSuccess');

    // ============================================
    // Audio Setup (Simulated — user provides own music file)
    // ============================================
    let audio = null;
    let isPlaying = false;

    function initAudio() {
        // Create audio element — user should replace with actual music file
        audio = new Audio();
        audio.loop = true;
        audio.volume = 0.4;

        // Note: Add your music file path here
        // audio.src = 'music/background.mp3';

        audioBtn.addEventListener('click', toggleAudio);
    }

    function toggleAudio() {
        if (!audio || !audio.src) {
            // Show a gentle notification if no music is loaded
            showNotification('Add your music file to enable background music 🎵');
            return;
        }

        if (isPlaying) {
            audio.pause();
            audioBtn.classList.remove('playing');
            audioIcon.textContent = '🎵';
            isPlaying = false;
        } else {
            audio.play().catch(err => {
                console.log('Audio playback failed:', err);
                showNotification('Click again to play music');
            });
            audioBtn.classList.add('playing');
            audioIcon.textContent = '🔊';
            isPlaying = true;
        }
    }

    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'audio-notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 24px;
            background: rgba(10, 77, 60, 0.9);
            color: #C9A84C;
            padding: 12px 20px;
            border-radius: 8px;
            font-family: 'Poppins', sans-serif;
            font-size: 12px;
            letter-spacing: 1px;
            z-index: 1001;
            animation: fadeInDown 0.4s ease forwards;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(201, 168, 76, 0.3);
        `;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.4s ease forwards';
            setTimeout(() => notification.remove(), 400);
        }, 3000);
    }

    // ============================================
    // Intro Particles
    // ============================================
    function createIntroParticles() {
        const count = 30;
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'intro-particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 8 + 4) + 's';
            particle.style.animationDelay = Math.random() * 5 + 's';
            particle.style.width = (Math.random() * 3 + 2) + 'px';
            particle.style.height = particle.style.width;
            particle.style.opacity = Math.random() * 0.3 + 0.1;
            introParticles.appendChild(particle);
        }
    }

    // ============================================
    // Main Floating Particles
    // ============================================
    function createParticles() {
        const count = 50;
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.width = (Math.random() * 4 + 1) + 'px';
            particle.style.height = particle.style.width;
            particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particlesContainer.appendChild(particle);
        }
    }

    // ============================================
    // Floating Flowers
    // ============================================
    const flowerEmojis = ['❀', '✿', '❁', '✾', '❃'];

    function createFlowers() {
        const count = 15;
        for (let i = 0; i < count; i++) {
            const flower = document.createElement('div');
            flower.className = 'flower';
            flower.textContent = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
            flower.style.left = Math.random() * 100 + '%';
            flower.style.top = Math.random() * 100 + '%';
            flower.style.animationDuration = (Math.random() * 25 + 15) + 's';
            flower.style.animationDelay = Math.random() * 15 + 's';
            flowersContainer.appendChild(flower);
        }
    }

    // ============================================
    // Envelope Animation Sequence
    // ============================================
    function openEnvelope() {
        return new Promise(resolve => {
            envelopeOverlay.classList.add('active');

            setTimeout(() => {
                envelopeContainer.classList.add('open');
            }, 500);

            setTimeout(() => {
                envelopeOverlay.style.opacity = '0';
                envelopeOverlay.style.pointerEvents = 'none';
                setTimeout(() => {
                    envelopeOverlay.style.display = 'none';
                    resolve();
                }, 500);
            }, 3000);
        });
    }

    // ============================================
    // Enter Button Click Handler
    // ============================================
    enterBtn.addEventListener('click', async () => {
        // Fade out intro
        introScreen.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        introScreen.style.opacity = '0';
        introScreen.style.transform = 'scale(1.1)';

        setTimeout(() => {
            introScreen.style.display = 'none';
        }, 800);

        // Show envelope animation
        await openEnvelope();

        // Show main content
        mainContent.classList.add('visible');

        // Initialize particles and flowers
        createParticles();
        createFlowers();

        // Start countdown
        startCountdown();

        // Initialize scroll reveal
        initScrollReveal();

        // Initialize audio
        initAudio();
    });

    // ============================================
    // Countdown Timer
    // ============================================
    function startCountdown() {
        const targetDate = new Date('2026-11-15T12:00:00').getTime();

        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                daysEl.textContent = '00';
                hoursEl.textContent = '00';
                minutesEl.textContent = '00';
                secondsEl.textContent = '00';
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            daysEl.textContent = String(days).padStart(2, '0');
            hoursEl.textContent = String(hours).padStart(2, '0');
            minutesEl.textContent = String(minutes).padStart(2, '0');
            secondsEl.textContent = String(seconds).padStart(2, '0');

            // Animate the number change
            [daysEl, hoursEl, minutesEl, secondsEl].forEach(el => {
                el.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    el.style.transform = 'scale(1)';
                }, 150);
            });
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // ============================================
    // Scroll Reveal Animation
    // ============================================
    function initScrollReveal() {
        const revealElements = document.querySelectorAll(
            '.section-header, .countdown-card, .couple-card, .detail-card, ' +
            '.gallery-item, .map-container, .rsvp-card, .event-type-banner'
        );

        revealElements.forEach((el, index) => {
            el.classList.add('reveal');
            el.classList.add(`reveal-delay-${(index % 4) + 1}`);
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => observer.observe(el));
    }

    // ============================================
    // Gallery Lightbox
    // ============================================
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const captionTitle = item.querySelector('.caption-title')?.textContent || '';
            const captionDesc = item.querySelector('.caption-desc')?.textContent || '';

            lightboxImg.src = img.src;
            lightboxCaption.textContent = captionTitle + (captionDesc ? ' — ' + captionDesc : '');
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            lightboxImg.src = '';
        }, 400);
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-backdrop')) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    // ============================================
    // RSVP Form
    // ============================================
    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(rsvpForm);
        const data = Object.fromEntries(formData);

        // Simulate form submission
        const submitBtn = rsvpForm.querySelector('.rsvp-submit-btn');
        const originalText = submitBtn.querySelector('.btn-text').textContent;

        submitBtn.querySelector('.btn-text').textContent = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            // In a real implementation, you would send data to a server here
            console.log('RSVP Data:', data);

            rsvpForm.style.display = 'none';
            rsvpSuccess.classList.add('active');

            // Reset form after delay (for demo)
            setTimeout(() => {
                rsvpForm.reset();
                submitBtn.querySelector('.btn-text').textContent = originalText;
                submitBtn.disabled = false;
            }, 5000);
        }, 1500);
    });

    // ============================================
    // Smooth Scroll for Anchor Links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // Parallax Effect on Hero
    // ============================================
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                const hero = document.querySelector('.hero-content');
                if (hero && scrollY < window.innerHeight) {
                    hero.style.transform = `translateY(${scrollY * 0.3}px)`;
                    hero.style.opacity = 1 - (scrollY / window.innerHeight) * 0.8;
                }
                ticking = false;
            });
            ticking = true;
        }
    });

    // ============================================
    // Gold Shimmer Effect on Scroll
    // ============================================
    function addShimmerOnScroll() {
        const shimmerElements = document.querySelectorAll('.section-title, .couple-name');

        shimmerElements.forEach(el => {
            el.style.background = 'linear-gradient(90deg, var(--emerald) 0%, var(--gold) 50%, var(--emerald) 100%)';
            el.style.backgroundSize = '200% auto';
            el.style.webkitBackgroundClip = 'text';
            el.style.webkitTextFillColor = 'transparent';
            el.style.backgroundClip = 'text';
        });
    }

    // ============================================
    // Mouse Move Effect (Subtle parallax on cards)
    // ============================================
    document.addEventListener('mousemove', (e) => {
        const cards = document.querySelectorAll('.couple-card, .countdown-card, .detail-card');
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;

        cards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const cardCenterX = rect.left + rect.width / 2;
            const cardCenterY = rect.top + rect.height / 2;
            const distX = (e.clientX - cardCenterX) / window.innerWidth;
            const distY = (e.clientY - cardCenterY) / window.innerHeight;

            const intensity = 3;
            card.style.transform = `translate(${distX * intensity}px, ${distY * intensity}px)`;
        });
    });

    // ============================================
    // Initialize Intro Particles
    // ============================================
    createIntroParticles();

    // ============================================
    // Add fadeOut keyframe for notifications
    // ============================================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeOut {
            from { opacity: 1; transform: translateY(0); }
            to { opacity: 0; transform: translateY(-10px); }
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // Preload Images
    // ============================================
    function preloadImages() {
        const images = document.querySelectorAll('.gallery-image img');
        images.forEach(img => {
            const preloadImg = new Image();
            preloadImg.src = img.src;
        });
    }

    window.addEventListener('load', preloadImages);

    // ============================================
    // Handle Visibility Change (Pause animations when tab hidden)
    // ============================================
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            document.querySelectorAll('.particle, .flower, .intro-particle').forEach(el => {
                el.style.animationPlayState = 'paused';
            });
        } else {
            document.querySelectorAll('.particle, .flower, .intro-particle').forEach(el => {
                el.style.animationPlayState = 'running';
            });
        }
    });

})();
