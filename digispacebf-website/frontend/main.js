// Menu de navigation
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navbar = document.getElementById('navbar');

// Ouvre ou ferme le menu (mobile)
navToggle?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Ferme le menu quand on clique sur un lien (mobile)
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) navMenu.classList.remove('active');
    });
});

// Effet au défilement sur la navbar
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    navbar.style.boxShadow = scrolled > 100
        ? '0 4px 15px rgba(0,0,0,0.15)'
        : '0 2px 10px rgba(0,0,0,0.1)';
});

// Filtre des produits
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Active le bouton cliqué
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.dataset.filter;

        // Affiche uniquement les produits correspondants
        productCards.forEach(card => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.style.display = match ? 'block' : 'none';
            if (match) card.style.animation = 'fadeInUp 0.5s ease';
        });
    });
});

// Défilement fluide vers les sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Animation à l’apparition
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

// Prépare les éléments à animer
document.querySelectorAll('.service-card, .product-card, .service-detail-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Année automatique dans le pied de page
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    footerYear.innerHTML = footerYear.innerHTML.replace(/\d{4}/, new Date().getFullYear());
}
