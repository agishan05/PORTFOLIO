// ================================
// TYPING ANIMATION
// ================================

const typingText = document.querySelector('.typing-text');
const texts = ['Kabhilan L', 'Web Developer', 'UI/UX Designer', 'Tech Enthusiast'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeAnimation() {
    const currentText = texts[textIndex];
    
    if (!isDeleting) {
        if (charIndex < currentText.length) {
            typingText.textContent += currentText.charAt(charIndex);
            charIndex++;
            setTimeout(typeAnimation, 100);
        } else {
            isDeleting = true;
            setTimeout(typeAnimation, 2000);
        }
    } else {
        if (charIndex > 0) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            setTimeout(typeAnimation, 50);
        } else {
            textIndex = (textIndex + 1) % texts.length;
            isDeleting = false;
            setTimeout(typeAnimation, 500);
        }
    }
}

// Start typing animation when page loads
window.addEventListener('load', () => {
    setTimeout(typeAnimation, 1000);
});

// ================================
// THEME TOGGLE
// ================================

const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    htmlElement.style.colorScheme = 'dark';
    document.body.classList.add('dark-mode');
    themeToggle.checked = true;
}

themeToggle.addEventListener('change', () => {
    if (themeToggle.checked) {
        document.body.classList.add('dark-mode');
        htmlElement.style.colorScheme = 'dark';
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-mode');
        htmlElement.style.colorScheme = 'light';
        localStorage.setItem('theme', 'light');
    }
});

// ================================
// SCROLL PROGRESS BAR
// ================================

window.addEventListener('scroll', () => {
    const scrollProgress = document.querySelector('.scroll-progress');
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    scrollProgress.style.width = scrollPercentage + '%';
});

// ================================
// NAVBAR MOBILE MENU
// ================================

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// ================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ================================
// SCROLL REVEAL ANIMATIONS
// ================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.section-padding').forEach(section => {
    observer.observe(section);
});

// ================================
// SKILL PROGRESS BARS ANIMATION
// ================================

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const observerOptions = {
        threshold: 0.5
    };

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.style.width;
                skillBar.style.width = '0';
                setTimeout(() => {
                    skillBar.style.width = width;
                }, 100);
                skillObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

// Call when skills section is visible
window.addEventListener('load', animateSkillBars);

// ================================
// ANIMATED COUNTERS
// ================================

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                let current = 0;

                const increment = Math.ceil(target / 50);
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        counter.textContent = current;
                    }
                }, 30);

                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

window.addEventListener('load', animateCounters);

// ================================
// BACK TO TOP BUTTON
// ================================

const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ================================
// CONTACT FORM HANDLING
// ================================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = new FormData(contactForm);
    
    // Validate form
    const inputs = contactForm.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#ef4444';
        } else {
            input.style.borderColor = '';
        }
    });
    
    if (isValid) {
        // Show success message
        showToast('✓ Message sent successfully! I\'ll get back to you soon.');
        
        // Reset form
        contactForm.reset();
        
        // Here you would typically send the form data to a server
        console.log('Form submitted with data:', {
            name: inputs[0].value,
            email: inputs[1].value,
            subject: inputs[2].value,
            message: inputs[3].value
        });
    } else {
        showToast('⚠ Please fill in all fields');
    }
});

// ================================
// TOAST NOTIFICATION
// ================================

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ================================
// DOWNLOAD RESUME
// ================================

function downloadResume() {
    // Create a simple PDF or document download
    // For now, we'll show a message
    showToast('📄 Resume download started...');
    
    // You can replace this with actual resume file:
    // const link = document.createElement('a');
    // link.href = 'assets/resume.pdf';
    // link.download = 'Kabhilan_L_Resume.pdf';
    // link.click();
}

// ================================
// LAZY LOADING IMAGES
// ================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ================================
// PROJECT FILTERING (Optional)
// ================================

// Add filter functionality if needed
const projectCards = document.querySelectorAll('.project-card');

// ================================
// NAVBAR SCROLL EFFECT
// ================================

let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// ================================
// PAGE LOAD ANIMATION
// ================================

window.addEventListener('load', () => {
    // Hide loader
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.display = 'none';
    }, 2000);
    
    // Animate elements on page load
    animateOnLoad();
});

function animateOnLoad() {
    const elements = document.querySelectorAll('.section-title, .section-header');
    elements.forEach((element, index) => {
        element.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s forwards`;
        element.style.opacity = '0';
    });
}

// ================================
// RESPONSIVE ADJUSTMENTS
// ================================

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// ================================
// MOUSE FOLLOWER (Optional Enhancement)
// ================================

const createMouseFollower = () => {
    const follower = document.createElement('div');
    follower.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(99, 102, 241, 0.4), transparent);
        border: 2px solid rgba(99, 102, 241, 0.6);
        border-radius: 50%;
        pointer-events: none;
        z-index: -1;
        mix-blend-mode: multiply;
    `;
    document.body.appendChild(follower);

    let x = 0, y = 0;
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    const animate = () => {
        x += (mouseX - x) * 0.3;
        y += (mouseY - y) * 0.3;

        follower.style.left = x - 10 + 'px';
        follower.style.top = y - 10 + 'px';

        requestAnimationFrame(animate);
    };

    animate();
};

// Only enable mouse follower on desktop devices
if (window.innerWidth > 768) {
    window.addEventListener('load', createMouseFollower);
}

// ================================
// FORM INPUT FOCUS EFFECTS
// ================================

const formInputs = document.querySelectorAll('.form-input, .form-textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });

    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// ================================
// ACTIVE LINK HIGHLIGHTING IN NAVBAR
// ================================

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--primary-color)';
        } else {
            link.style.color = '';
        }
    });
});

// ================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ================================

const animateOnScroll = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    // Observe project cards
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });

    // Observe service cards
    document.querySelectorAll('.service-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });

    // Observe achievement cards
    document.querySelectorAll('.achievement-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });

    // Observe why cards
    document.querySelectorAll('.why-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
};

window.addEventListener('load', animateOnScroll);

// ================================
// UTILITY FUNCTIONS
// ================================

// Debounce function for scroll events
const debounce = (func, delay) => {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
};

// ================================
// ACCESSIBILITY IMPROVEMENTS
// ================================

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// ================================
// PERFORMANCE OPTIMIZATION
// ================================

// Optimize expensive scroll operations
const optimizedScroll = debounce(() => {
    // Scroll-related animations
}, 100);

window.addEventListener('scroll', optimizedScroll);

// ================================
// INITIAL PAGE SETUP
// ================================

document.addEventListener('DOMContentLoaded', () => {
    // Ensure all interactive elements are properly initialized
    console.log('Portfolio loaded successfully!');
});
