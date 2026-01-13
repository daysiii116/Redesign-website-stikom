document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('navLinks');

    // Toggle Mobile Menu 
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Tambahkan animasi pada bar menu jika diinginkan
    });

    // Contoh interaksi sederhana: Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});