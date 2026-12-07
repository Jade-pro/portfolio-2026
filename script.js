// --- INTERACTIONS AU SURVOL (HOVER) ---
const hoverTargets = document.querySelectorAll(".hover-target");

hoverTargets.forEach(target => {
    target.addEventListener("mouseover", () => {
        // No cursor effects
    });
    
    target.addEventListener("mouseleave", () => {
        // No cursor effects
    });
});

// --- LOGIQUE LIGHTBOX ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const images = Array.from(document.querySelectorAll('.stories-showcase img:not(.card-img), .inktober-gallery img, .inktober-prompt-poster img'));
let currentIndex = 0;

if (lightbox) {
    function showLightboxImage(index) {
        const img = images[index];
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;

        if (lightboxCaption) {
            const artwork = img.closest('.inktober-artwork');
            const title = artwork ? artwork.querySelector('figcaption h3') : null;
            lightboxCaption.textContent = title ? title.textContent.trim() : img.alt;
        }
    }

    images.forEach((img, index) => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            lightbox.style.display = 'flex';
            currentIndex = index;
            showLightboxImage(currentIndex);
        });
    });

    document.querySelector('.lightbox-close').addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    document.querySelector('.lightbox-next').addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % images.length;
        showLightboxImage(currentIndex);
    });

    document.querySelector('.lightbox-prev').addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showLightboxImage(currentIndex);
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.style.display = 'none';
    });
}

// --- LOGIQUE CARROUSEL ---
document.querySelectorAll('.carousel-container').forEach(carousel => {
    const wrapper = carousel.querySelector('.carousel-wrapper');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const nextBtn = carousel.querySelector('.carousel-btn.next');
    const prevBtn = carousel.querySelector('.carousel-btn.prev');

    if (!wrapper || slides.length === 0 || !nextBtn || !prevBtn) return;

    let slideIndex = 0;

    function updateCarousel() {
        wrapper.style.transform = `translateX(${-slideIndex * 100}%)`;
    }

    nextBtn.addEventListener('click', () => {
        slideIndex = (slideIndex + 1) % slides.length;
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        slideIndex = (slideIndex - 1 + slides.length) % slides.length;
        updateCarousel();
    });
});

// --- LOGIQUE MENU BURGER (UNIQUE ET NETTOYÉE) ---
document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('nav-links');

    if (burger && navLinks) {
        // Au clic sur le burger
        burger.addEventListener('click', () => {
            navLinks.classList.toggle('active'); // Ouvre/ferme le menu
            burger.classList.toggle('toggle');   // Anime le burger en X
            burger.setAttribute('aria-expanded', navLinks.classList.contains('active'));
            burger.setAttribute('aria-label', navLinks.classList.contains('active') ? 'Fermer le menu' : 'Ouvrir le menu');
        });

        // Ferme le menu automatiquement quand on clique sur un lien
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                burger.classList.remove('toggle');
                burger.setAttribute('aria-expanded', 'false');
                burger.setAttribute('aria-label', 'Ouvrir le menu');
            });
        });
    }

    const categoryButtons = Array.from(document.querySelectorAll('.catalogue-category'));

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedPanel = document.getElementById(button.dataset.categoryTarget);
            if (!selectedPanel) return;

            categoryButtons.forEach(categoryButton => {
                const isSelected = categoryButton === button;
                categoryButton.classList.toggle('is-active', isSelected);
                categoryButton.setAttribute('aria-pressed', String(isSelected));

                const panel = document.getElementById(categoryButton.dataset.categoryTarget);
                if (panel) panel.hidden = !isSelected;
            });
        });
    });
});