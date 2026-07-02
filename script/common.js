document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const bar = document.getElementById('bar');
    const close = document.getElementById('close');

    if (bar && navbar) {
        bar.addEventListener('click', () => {
            navbar.classList.add('active');
        });
    }

    if (close && navbar) {
        close.addEventListener('click', (event) => {
            event.preventDefault();
            navbar.classList.remove('active');
        });
    }

    if (navbar) {
        navbar.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
            });
        });
    }
});