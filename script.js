/**
 * PT. Cahaya Niaga Persada Overseas
 * Main JavaScript
 */

document.addEventListener('DOMContentLoaded', function () {
    initNavbar();
    initScrollReveal();
    initContactForm();
});

/**
 * Navbar scroll effect
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    let lastScroll = 0;

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    const hamburger = navbar.querySelector('.nav-hamburger');
    const mobileNav = navbar.querySelector('.nav-mobile');

    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', function () {
            mobileNav.classList.toggle('open');
            hamburger.classList.toggle('active');
        });

        // Close mobile menu when clicking a link
        const mobileLinks = mobileNav.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function () {
                mobileNav.classList.remove('open');
                hamburger.classList.remove('active');
            });
        });
    }
}

/**
 * Scroll reveal animation
 */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    if (reveals.length === 0) return;

    const revealOnScroll = function () {
        reveals.forEach(reveal => {
            const windowHeight = window.innerHeight;
            const revealTop = reveal.getBoundingClientRect().top;
            const revealPoint = 150;

            if (revealTop < windowHeight - revealPoint) {
                reveal.classList.add('visible');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', revealOnScroll);

    // Initial check for elements already in view
    revealOnScroll();
}

/**
 * Contact form handling - WhatsApp redirect
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const company = document.getElementById('company').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const product = document.getElementById('product').value;
        const message = document.getElementById('message').value.trim();

        // Validation
        if (!name || !company || !email || !product || !message) {
            alert('Mohon lengkapi semua field yang wajib diisi.');
            return;
        }

        // Build WhatsApp message
        let waMessage = `Halo, saya ingin inquiry:\n\n`;
        waMessage += `*Nama:* ${name}\n`;
        waMessage += `*Perusahaan:* ${company}\n`;
        waMessage += `*Email:* ${email}\n`;
        if (phone) waMessage += `*Telepon:* ${phone}\n`;
        waMessage += `*Produk:* ${product}\n`;
        waMessage += `*Kebutuhan:*\n${message}`;

        // Encode and redirect to WhatsApp
        const encodedMessage = encodeURIComponent(waMessage);
        const whatsappUrl = `https://wa.me/6281234567890?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
    });
}

/**
 * Smooth scroll to section
 */
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navbarHeight = document.getElementById('navbar')?.offsetHeight || 0;
        const sectionTop = section.offsetTop - navbarHeight;
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}
