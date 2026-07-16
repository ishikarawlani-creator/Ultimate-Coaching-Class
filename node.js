document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Optimized Responsive Navigation Engine ---
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        menuToggle.classList.toggle('open');
        navMenu.classList.toggle('active');
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Auto-collapse layout menu interface on dynamic anchors navigation targets select
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.classList.remove('open');
                navMenu.classList.remove('active');
            }
        });
    });


    // --- 2. Advanced Dynamic Matrix Course Filtering Engine ---
    const filterTabs = document.querySelectorAll('.filter-tab');
    const courseGrid = document.getElementById('courseGrid');
    const matrixCards = courseGrid.querySelectorAll('.matrix-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Functional UI State management Updates
            filterTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            const criteria = tab.getAttribute('data-filter');

            // High performance structural updates handling
            matrixCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (criteria === 'all' || category === criteria) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });


    // --- 3. Robust Corporate Validation Form Architecture ---
    const intakeForm = document.getElementById('secureIntakeForm');
    const nameIn = document.getElementById('studentName');
    const phoneIn = document.getElementById('studentPhone');
    const emailIn = document.getElementById('studentEmail');

    const nameErr = document.getElementById('nameValidationError');
    const phoneErr = document.getElementById('phoneValidationError');
    const emailErr = document.getElementById('emailValidationError');
    const successBanner = document.getElementById('formSubmissionSuccessBanner');

    intakeForm.addEventListener('submit', (event) => {
        event.preventDefault();
        
        let formPassed = true;

        // Clean operational diagnostics state
        nameErr.textContent = '';
        phoneErr.textContent = '';
        emailErr.textContent = '';
        successBanner.style.display = 'none';

        // 3a. String validation processing
        if (nameIn.value.trim() === '') {
            nameErr.textContent = 'Legal Full Name parameter field is required.';
            formPassed = false;
        }

        // 3b. Phone regular expression filtering (Strict 10 digit parameters)
        const digitsRegex = /^\d{10}$/;
        if (!digitsRegex.test(phoneIn.value.trim())) {
            phoneErr.textContent = 'A valid corporate primary contact number must be exactly 10 digits.';
            formPassed = false;
        }

        // 3c. Secure Email checking structure matching parameters RFC standards
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailIn.value.trim())) {
            emailErr.textContent = 'Institutional email syntax parsing error. Verify email format.';
            formPassed = false;
        }

        // Processing success routines configuration
        if (formPassed) {
            successBanner.style.display = 'block';
            intakeForm.reset();
        }
    });
});