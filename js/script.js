/* 
 * Abtahee's AgriVerse - JavaScript 
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Sticky Navigation & Scroll Styling ---
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 2. Mobile Menu Toggle ---
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon between bars and times
            const icon = menuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // --- 3. Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    // Trigger once on load
    revealOnScroll();
    // Trigger on scroll
    window.addEventListener('scroll', revealOnScroll);

    // --- 4. Order / Reservation Modal ---
    const modal = document.getElementById('orderModal');
    const closeBtns = document.querySelectorAll('.close-modal, .close-btn-secondary');
    const orderBtns = document.querySelectorAll('.order-btn, .reserve-btn');
    const modalProductName = document.getElementById('modalProductName');
    const whatsappCheckoutBtn = document.getElementById('whatsappCheckoutBtn');
    
    const whatsappNumber = '8801648247532'; // Store phone number

    // Open Modal
    orderBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const product = btn.getAttribute('data-product') || btn.getAttribute('data-bull');
            
            modalProductName.textContent = product;
            
            // Format WhatsApp Message
            const message = encodeURIComponent(`Hello Abtahee's AgriVerse! I am interested in ordering/reserving: ${product}. Please let me know the process.`);
            whatsappCheckoutBtn.href = `https://wa.me/${whatsappNumber}?text=${message}`;
            
            // Show modal
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });

    // Close Modal Functions
    const closeModal = () => {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto'; // Restore scrolling
    };

    closeBtns.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    // Close when clicking outside content
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
});
