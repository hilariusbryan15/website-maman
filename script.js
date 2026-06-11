/**
 * PT. Cahaya Niaga Persada Overseas
 * Main JavaScript
 */

/** Global WhatsApp number (single source of truth) */
const WA_NUMBER = '6281234567890';

document.addEventListener('DOMContentLoaded', function () {
    initNavbar();
    initContactForm();
    initWhatsAppLinks();
    updateCopyrightYear();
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
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validation
        if (!name || !email || !phone || !subject || !message) {
            alert('Mohon lengkapi semua field yang wajib diisi.');
            return;
        }

        // Build WhatsApp message
        let waMessage = `Halo, saya ingin inquiry:\n\n`;
        waMessage += `*Nama:* ${name}\n`;
        if (company) waMessage += `*Perusahaan:* ${company}\n`;
        waMessage += `*Email:* ${email}\n`;
        waMessage += `*Telepon:* ${phone}\n`;
        waMessage += `*Subjek:* ${subject}\n`;
        waMessage += `*Pesan:*\n${message}`;

        // Encode and redirect to WhatsApp
        const encodedMessage = encodeURIComponent(waMessage);
        const whatsappUrl = `https://wa.me/${WA_NUMBER}?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
    });
}

/**
 * Replace WhatsApp href attributes with the global WA_NUMBER
 */
function initWhatsAppLinks() {
    document.querySelectorAll('a[href*="wa.me/"]').forEach(function (link) {
        const href = link.getAttribute('href');
        const updated = href.replace(/wa\.me\/\d+/, 'wa.me/' + WA_NUMBER);
        if (updated !== href) {
            link.setAttribute('href', updated);
        }
    });
}


/**
 * Update copyright year dynamically
 */
function updateCopyrightYear() {
    document.querySelectorAll('.footer-bottom span:first-child').forEach(function (span) {
        const currentYear = new Date().getFullYear();
        span.textContent = span.textContent.replace(/\d{4}/, currentYear);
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