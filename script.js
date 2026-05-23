
    const handleNavbar = () => {
        const nav = document.querySelector('.navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.style.background = "rgba(149, 117, 205, 0.95)"; 
                nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
                nav.style.padding = "10px 0";
            } else {
                nav.style.background = "transparent";
                nav.style.padding = "20px 0";
            }
        });
    };
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    document.addEventListener('DOMContentLoaded', () => {
        observeElements();
        handleNavbar();
    });