document.addEventListener('DOMContentLoaded', () => {
    // Parallax effect on hero
    const hero = document.querySelector('.hero');
    const slide = document.querySelector('.slide');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (scrolled < hero.offsetHeight) {
            // Apply slight transform for parallax
            slide.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    // Reveal animations using Intersection Observer
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach(reveal => {
        observer.observe(reveal);
    });

    // Initial load animation for hero
    setTimeout(() => {
        document.querySelector('.hero-content').classList.add('active');
    }, 150);
});
