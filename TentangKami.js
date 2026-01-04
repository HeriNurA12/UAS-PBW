document.addEventListener('DOMContentLoaded', () => {
    
    // Opsi untuk Observer (threshold 0.2 berarti animasi mulai saat 20% elemen terlihat)
    const observerOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Hentikan observasi setelah animasi berjalan sekali
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Pilih semua elemen yang ingin dianimasikan
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .slide-in-up');
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Tambahan: Smooth scroll untuk link navigasi (opsional)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});