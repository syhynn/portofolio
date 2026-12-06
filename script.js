// --- ANIMASI ANGKA MENGHITUNG SAAT DISEGARKAN / DISCROLL ---
document.addEventListener("DOMContentLoaded", function() {
    const counterSection = document.getElementById('counter-section');
    let hasCounted = false;

    const startCounting = () => {
        const counters = document.querySelectorAll('.counter');
        const speed = 150; // Semakin kecil angka, semakin cepat hitungannya

        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            let count = 0;

            const updateCount = () => {
                const increment = target / speed;
                count += increment;

                if (count < target) {
                    counter.innerText = Math.ceil(count);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };

            updateCount();
        });
    };

    if (counterSection) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasCounted) {
                    startCounting();
                    hasCounted = true; 
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counterObserver.observe(counterSection);
    }
});

// --- TOMBOL MELAYANG: WhatsApp berganti jadi 'ke atas' saat footer (atau ujung halaman) terlihat ---
document.addEventListener("DOMContentLoaded", function() {
    const toTop = document.querySelector('.to-top');
    if (!toTop) return;
    const footer = document.querySelector('footer');

    const update = () => {
        const atBottom = footer
            ? footer.getBoundingClientRect().top < window.innerHeight
            : window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
        document.documentElement.classList.toggle('at-bottom', atBottom);
    };

    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
});
