/**
 * Main JS for Portfolio
 * Handles premium scroll effects and navigation
 */

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const reveals = document.querySelectorAll('[data-reveal]');

    // --- Navbar Scroll Effect ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Reveal on Scroll ---
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;

        reveals.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('revealed');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    // --- Persistence of Nav Scroll on Mobile ---
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        // Restore scroll position
        const savedScroll = sessionStorage.getItem('navScrollLeft');
        if (savedScroll) {
            navLinks.scrollLeft = parseInt(savedScroll, 10);
        }

        // Save scroll position on scroll
        navLinks.addEventListener('scroll', () => {
            sessionStorage.setItem('navScrollLeft', navLinks.scrollLeft);
        });
    }

    // --- Dynamic Card Interactions ---
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.borderColor = 'var(--accent)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.borderColor = 'var(--border)';
        });
    });
});
