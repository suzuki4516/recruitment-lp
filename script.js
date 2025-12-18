// ==================== //
// DOM Content Loaded
// ==================== //

document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initPageTopButton();
    initSmoothScroll();
    initMobileMenu();
    initFormValidation();
});

// ==================== //
// Scroll Animations
// ==================== //

function initScrollAnimations() {
    const scrollElements = document.querySelectorAll('.scroll-fade');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    scrollElements.forEach(element => {
        observer.observe(element);
    });
}

// ==================== //
// Page Top Button
// ==================== //

function initPageTopButton() {
    const pageTopButton = document.getElementById('pageTop');

    if (!pageTopButton) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            pageTopButton.classList.add('visible');
        } else {
            pageTopButton.classList.remove('visible');
        }
    });

    pageTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==================== //
// Smooth Scroll
// ==================== //

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const nav = document.querySelector('.header-nav');
                const menuToggle = document.querySelector('.menu-toggle');
                if (nav && nav.classList.contains('active')) {
                    nav.classList.remove('active');
                    menuToggle.classList.remove('active');
                }
            }
        });
    });
}

// ==================== //
// Mobile Menu
// ==================== //

function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.header-nav');

    if (!menuToggle || !nav) return;

    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !nav.contains(e.target)) {
            nav.classList.remove('active');
            menuToggle.classList.remove('active');
        }
    });
}

// ==================== //
// Form Validation
// ==================== //

function initFormValidation() {
    const form = document.querySelector('.entry-form');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic validation
        const name = form.querySelector('input[name="name"]');
        const email = form.querySelector('input[name="email"]');
        const tel = form.querySelector('input[name="tel"]');
        const position = form.querySelector('select[name="position"]');
        const checkbox = form.querySelector('input[type="checkbox"]');

        let isValid = true;

        // Clear previous errors
        form.querySelectorAll('.error').forEach(el => el.remove());
        form.querySelectorAll('.form-control').forEach(el => el.classList.remove('error-border'));

        // Validate name
        if (!name.value.trim()) {
            showError(name, 'お名前を入力してください');
            isValid = false;
        }

        // Validate email
        if (!email.value.trim() || !isValidEmail(email.value)) {
            showError(email, '有効なメールアドレスを入力してください');
            isValid = false;
        }

        // Validate phone
        if (!tel.value.trim()) {
            showError(tel, '電話番号を入力してください');
            isValid = false;
        }

        // Validate position
        if (!position.value) {
            showError(position, '希望職種を選択してください');
            isValid = false;
        }

        // Validate checkbox
        if (!checkbox.checked) {
            showError(checkbox.parentElement, 'プライバシーポリシーに同意してください');
            isValid = false;
        }

        if (isValid) {
            // Show success message
            showSuccessMessage();
            form.reset();
        }
    });
}

function showError(element, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    errorDiv.style.cssText = 'color: #ef4444; font-size: 12px; margin-top: 5px;';
    errorDiv.textContent = message;

    if (element.classList.contains('form-control')) {
        element.classList.add('error-border');
        element.style.borderColor = '#ef4444';
    }

    element.parentElement.appendChild(errorDiv);
}

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function showSuccessMessage() {
    const form = document.querySelector('.entry-form');
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.cssText = `
        background-color: #10b981;
        color: white;
        padding: 20px;
        border-radius: 8px;
        text-align: center;
        margin-bottom: 20px;
        animation: fadeIn 0.5s ease;
    `;
    successDiv.innerHTML = `
        <p style="font-weight: 600; margin-bottom: 5px;">エントリーありがとうございます！</p>
        <p style="font-size: 14px;">担当者より3営業日以内にご連絡いたします。</p>
    `;

    // Remove any existing success message
    const existingSuccess = form.querySelector('.success-message');
    if (existingSuccess) {
        existingSuccess.remove();
    }

    form.insertBefore(successDiv, form.firstChild);

    // Scroll to success message
    successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Remove after 5 seconds
    setTimeout(() => {
        successDiv.style.opacity = '0';
        successDiv.style.transition = 'opacity 0.5s ease';
        setTimeout(() => successDiv.remove(), 500);
    }, 5000);
}

// ==================== //
// Header Scroll Effect
// ==================== //

let lastScrollY = 0;

window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const currentScrollY = window.scrollY;

    if (currentScrollY > 100) {
        header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.12)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.08)';
    }

    lastScrollY = currentScrollY;
});

// ==================== //
// Number Counter Animation
// ==================== //

function initNumberAnimation() {
    const numbers = document.querySelectorAll('.number-value');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    numbers.forEach(number => {
        observer.observe(number);
    });
}

function animateNumber(element) {
    const text = element.textContent;
    const match = text.match(/(\d+)/);

    if (!match) return;

    const targetNumber = parseInt(match[1]);
    const unit = element.querySelector('.number-unit');
    const unitText = unit ? unit.textContent : '';

    let currentNumber = 0;
    const duration = 1500;
    const steps = 60;
    const increment = targetNumber / steps;
    const stepDuration = duration / steps;

    const timer = setInterval(() => {
        currentNumber += increment;

        if (currentNumber >= targetNumber) {
            currentNumber = targetNumber;
            clearInterval(timer);
        }

        element.innerHTML = Math.floor(currentNumber) + (unitText ? `<span class="number-unit">${unitText}</span>` : '');
    }, stepDuration);
}

// Initialize number animation on load
document.addEventListener('DOMContentLoaded', initNumberAnimation);
