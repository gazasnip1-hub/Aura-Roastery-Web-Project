// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (toggleBtn && navLinks) {
        toggleBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Menu Filter Functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-filter');

            menuItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Reservation Form Validation
    const resForm = document.getElementById('reservationForm');
    if (resForm) {
        resForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const name = document.getElementById('resName');
            const email = document.getElementById('resEmail');
            const phone = document.getElementById('resPhone');
            const date = document.getElementById('resDate');
            const guests = document.getElementById('resGuests');

            // Helper
            const checkField = (input, errId, condition) => {
                const errEl = document.getElementById(errId);
                if (!condition) {
                    errEl.style.display = 'block';
                    input.style.borderColor = '#D9534F';
                    isValid = false;
                } else {
                    errEl.style.display = 'none';
                    input.style.borderColor = '#E6DFD5';
                }
            };

            checkField(name, 'errName', name.value.trim().length >= 3);
            checkField(email, 'errEmail', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
            checkField(phone, 'errPhone', phone.value.trim().length >= 9);
            checkField(date, 'errDate', date.value !== '');
            checkField(guests, 'errGuests', guests.value >= 1 && guests.value <= 12);

            if (isValid) {
                const successBox = document.getElementById('resSuccess');
                successBox.textContent = `Thank you, ${name.value}! Your table for ${guests.value} on ${date.value} has been reserved.`;
                successBox.style.display = 'block';
                resForm.reset();
                window.scrollTo({ top: successBox.offsetTop - 100, behavior: 'smooth' });
            }
        });
    }

    // Contact Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const cName = document.getElementById('contactName');
            const cEmail = document.getElementById('contactEmail');
            const cMsg = document.getElementById('contactMsg');

            const checkField = (input, errId, condition) => {
                const errEl = document.getElementById(errId);
                if (!condition) {
                    errEl.style.display = 'block';
                    input.style.borderColor = '#D9534F';
                    isValid = false;
                } else {
                    errEl.style.display = 'none';
                    input.style.borderColor = '#E6DFD5';
                }
            };

            checkField(cName, 'errCName', cName.value.trim().length >= 3);
            checkField(cEmail, 'errCEmail', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cEmail.value.trim()));
            checkField(cMsg, 'errCMsg', cMsg.value.trim().length >= 10);

            if (isValid) {
                const successBox = document.getElementById('contactSuccess');
                successBox.style.display = 'block';
                contactForm.reset();
            }
        });
    }
});
