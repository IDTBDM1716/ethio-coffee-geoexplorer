document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Hamburger Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
            
            // Optional: Animate hamburger into 'X'
            const spans = hamburger.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'translateY(8px) rotate(45deg)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when a link is clicked
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // --- Active Link Outline ---
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        if (item.getAttribute('href') === currentPath) {
            item.classList.add('active');
        }
    });

    // --- Contact Form Validation ---
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Reset state
            let isValid = true;
            const formMessage = document.getElementById('formMessage');
            formMessage.className = 'form-message';
            formMessage.style.display = 'none';
            
            // Fields
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            // Reset borders
            [nameInput, emailInput, messageInput].forEach(el => {
                el.classList.remove('invalid');
                el.nextElementSibling.style.display = 'none'; // hide error text
            });

            // Validate Name
            if (nameInput.value.trim() === '') {
                isValid = false;
                showFieldError(nameInput, 'Please enter your name.');
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput.value.trim() === '') {
                isValid = false;
                showFieldError(emailInput, 'Please enter your email.');
            } else if (!emailRegex.test(emailInput.value.trim())) {
                isValid = false;
                showFieldError(emailInput, 'Please enter a valid email address.');
            }

            // Validate Message
            if (messageInput.value.trim() === '') {
                isValid = false;
                showFieldError(messageInput, 'Please enter a message.');
            }

            if (isValid) {
                // Show Success
                formMessage.textContent = 'Thank you! Your message has been sent successfully.';
                formMessage.classList.add('success');
                formMessage.style.display = 'block';
                contactForm.reset();
            } else {
                // Show Global Error
                formMessage.textContent = 'Please fix the errors below and try again.';
                formMessage.classList.add('error');
                formMessage.style.display = 'block';
            }
        });
    }

    function showFieldError(inputElement, message) {
        inputElement.classList.add('invalid');
        const errorEl = inputElement.nextElementSibling;
        errorEl.textContent = message;
        errorEl.style.display = 'block';
    }
});
