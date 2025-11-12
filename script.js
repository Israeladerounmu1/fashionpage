// Navbar fade-in on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('bg-dark');
    } else {
        navbar.classList.remove('bg-dark');
    }
});

// Smooth scrolling for navigation links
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

// Gallery modal functionality
document.querySelectorAll('.collection-card').forEach(card => {
    card.addEventListener('click', function() {
        const img = this.querySelector('img');
        const title = this.querySelector('.collection-overlay h5').textContent;
        const description = this.querySelector('.collection-overlay p').textContent;

        document.getElementById('modalImage').src = img.src;
        document.getElementById('modalImage').alt = img.alt;
        document.getElementById('modalCaption').textContent = `${title}: ${description}`;

        const modal = new bootstrap.Modal(document.getElementById('galleryModal'));
        modal.show();
    });
});

// Form validation and submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const fields = [...this.querySelectorAll('input, textarea')];
    let valid = true;

    fields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('error');
            valid = false;
        } else {
            field.classList.remove('error');
        }
    });

    const email = this.querySelector('input[type="email"]');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.classList.add('error');
        valid = false;
    }

    const msg = document.getElementById('formMsg');
    if (valid) {
        msg.textContent = 'Thank you! We will contact you shortly.';
        msg.className = 'success animate-floatIn';
        this.reset();
    } else {
        msg.textContent = 'Please fill all required fields correctly.';
        msg.className = 'error animate-floatIn';
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-floatIn');
        }
    });
}, observerOptions);

// Observe sections for fade-in
document.querySelectorAll('.section-title, .about-text, .testimonial-card, .booking-form').forEach(el => {
    observer.observe(el);
});

// Parallax effect for hero section (optional)
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero-section');
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    hero.style.transform = `translateY(${rate}px)`;
});

// Preloader
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 500);
});

// Scroll Progress Bar
window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.offsetHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    document.getElementById('scrollProgress').style.width = scrollPercent + '%';
});

// Dark Mode Toggle
document.getElementById('themeToggle').addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    const icon = this.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('theme', 'dark');
    } else {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('theme', 'light');
    }
});

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    document.getElementById('themeToggle').querySelector('i').classList.replace('fa-sun', 'fa-moon');
} else {
    document.getElementById('themeToggle').querySelector('i').classList.replace('fa-moon', 'fa-sun');
}

// Collection Filtering
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const filter = this.getAttribute('data-filter');
        const items = document.querySelectorAll('.collection-item');

        // Update active button
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        // Filter items
        items.forEach(item => {
            if (filter === 'all' || item.classList.contains(filter)) {
                item.style.display = 'block';
                item.classList.add('animate__fadeInUp');
            } else {
                item.style.display = 'none';
                item.classList.remove('animate__fadeInUp');
            }
        });
    });
});

// Enhanced form validation
document.getElementById('bookingForm').addEventListener('input', function(e) {
    const field = e.target;
    if (field.value.trim()) {
        field.classList.remove('error');
    }
});

// Auto-play testimonials
let testimonialIndex = 0;
const testimonials = document.querySelectorAll('.carousel-item');
setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    const carousel = new bootstrap.Carousel(document.getElementById('testimonialCarousel'));
    carousel.to(testimonialIndex);
}, 5000); // Change testimonial every 5 seconds

// Enhanced form submission feedback
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        const msg = document.getElementById('formMsg');
        msg.textContent = 'Thank you! We will contact you within 24 hours.';
        msg.className = 'success animate-floatIn';
        this.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;

        // Clear success message after 5 seconds
        setTimeout(() => {
            msg.textContent = '';
        }, 5000);
    }, 2000);
});

// Smooth scrolling enhancements
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Lazy loading images
const images = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            observer.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));

// AI Assistant Widget
const aiWidget = document.createElement('div');
aiWidget.id = 'aiWidget';
aiWidget.innerHTML = `
    <div class="ai-icon">
        <img src="./HOME.png" alt="Isabella Couture Logo" class="ai-logo">
        <i class="fas fa-robot"></i>
    </div>
    <div class="ai-panel">
        <div class="ai-header">
            <img src="./HOME.png" alt="Isabella Couture Logo" class="ai-header-logo">
            <h5>AI Assistant</h5>
            <button class="ai-close">&times;</button>
        </div>
        <div class="ai-messages"></div>
        <div class="ai-input">
            <input type="text" placeholder="Ask me anything about Isabella Couture...">
            <button><i class="fas fa-paper-plane"></i></button>
        </div>
    </div>
`;
document.body.appendChild(aiWidget);

// AI Widget functionality
const aiIcon = aiWidget.querySelector('.ai-icon');
const aiPanel = aiWidget.querySelector('.ai-panel');
const aiClose = aiWidget.querySelector('.ai-close');
const aiInput = aiWidget.querySelector('input');
const aiSend = aiWidget.querySelector('button');
const aiMessages = aiWidget.querySelector('.ai-messages');

aiIcon.addEventListener('click', () => {
    aiPanel.classList.toggle('active');
});

aiClose.addEventListener('click', () => {
    aiPanel.classList.remove('active');
});

aiSend.addEventListener('click', sendMessage);
aiInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
    const message = aiInput.value.trim();
    if (!message) return;

    addMessage(message, 'user');
    aiInput.value = '';

    // Enhanced mock AI responses
    setTimeout(() => {
        const responses = [
            "I'd be happy to help you with that! Isabella specializes in custom designs tailored to your unique style.",
            "Great question! Our collections include evening wear, bridal gowns, and casual chic pieces. Which interests you most?",
            "Absolutely! We offer comprehensive design consultations to bring your vision to life. Let's schedule one!",
            "Isabella has over 10 years of experience in haute couture. Her work blends traditional craftsmanship with modern elegance.",
            "We can definitely accommodate custom requests. From fabric selection to final fittings, we handle everything!",
            "Our services include custom design, expert tailoring, alterations, professional photography, workshops, and styling consultations.",
            "We'd love to work with you! Please fill out our booking form or contact us directly for a personalized consultation."
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addMessage(randomResponse, 'ai');
    }, 1000);
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ${sender}`;
    messageDiv.textContent = text;
    aiMessages.appendChild(messageDiv);
    aiMessages.scrollTop = aiMessages.scrollHeight;
}
