document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Trigger for Hero Visual Elements
    const animatedElements = document.querySelectorAll('.animate-fade-up');
    animatedElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
            element.style.transition = 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
        }, index * 150);
    });

    // Dynamic Navigation transformation on scroll context
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.style.padding = '14px 0';
            navbar.style.background = 'rgba(253, 239, 242, 0.95)';
        } else {
            navbar.style.padding = '24px 0';
            navbar.style.background = 'rgba(253, 239, 242, 0.85)';
        }
    });
});