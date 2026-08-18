const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#main-nav');

if (toggle && nav) {
    toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');

        toggle.setAttribute('aria-expanded', open);
    });

    nav.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            nav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

const form = document.querySelector('#projectForm');
const status = document.querySelector('#formStatus');

if (form && status) {
    form.addEventListener('submit', e => {
        e.preventDefault();

        status.textContent =
            'Thank you. Your enquiry has been prepared for the studio.';

        form.reset();
    });
}