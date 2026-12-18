const WHATSAPP_NUMERO = "5586994532553";

let currentLightboxIndex = 0;
let galleryImages = [];
let touchStartX = 0;
let touchEndX = 0;

// Lista exata dos arquivos dentro de assets/img/galeria/
const FOTOS_GALERIA = [
    "evento 1 (0).webp",
    "evento 1 (1).webp",
    "evento 1 (2).webp",
    "evento 1 (3).webp",
    "evento 1 (4).webp",
    "evento 1 (5).webp",
    "evento 2 (0).webp",
    "evento 2 (1).webp",
    "evento 2 (2).webp",
    "evento 2 (3).webp",
    "evento 2 (4).webp",
    "evento 2 (5).webp",
    "evento 2 (6).webp",
    "evento 3 (0).webp",
    "evento 3 (1).webp",
    "evento 3 (2).webp",
    "evento 3 (3).webp",
    "evento 3 (4).webp",
    "evento 4 (0).webp",
    "evento 4 (1).webp",
    "evento 4 (2).webp",
    "evento 4 (3).webp",
    "evento 4 (4).webp",
    "evento 5 (0).webp",
    "evento 5 (1).webp",
    "evento 5 (2).webp",
    "evento 5 (3).webp",
    "evento 5 (4).webp",
    "evento 5 (5).webp",
    "evento 5 (6).webp",
    "evento 6 (0).webp",
    "evento 6 (1).webp",
    "evento 6 (2).webp",
    "evento 6 (3).webp",
    "evento 6 (4).webp",
];

const FOTOS_POR_VEZ_MOBILE = 6;
let fotosVisiveisMobile = FOTOS_POR_VEZ_MOBILE;

function renderizarGaleria() {
    const carousel = document.getElementById('gallery-carousel');
    const loadMoreWrapper = document.getElementById('gallery-load-more-wrapper');
    if (!carousel) return;

    carousel.innerHTML = FOTOS_GALERIA.map((arquivo, index) => {
        const caminho = encodeURI(`assets/img/galeria/${arquivo}`);
        // No mobile, esconde as fotos além do limite inicial; no desktop (md:block), exibe todas no carrossel
        const classeVisibilidade = index >= fotosVisiveisMobile ? 'hidden md:block' : 'block';

        return `
            <div onclick="openLightbox(this)" class="carousel-card ${classeVisibilidade} md:snap-start md:shrink-0 w-full md:w-[360px] lg:w-[380px] aspect-[3/4] rounded-xl md:rounded-2xl overflow-hidden shadow-sm bg-white cursor-zoom-in magazine-zoom relative group">
                <img src="${caminho}" 
                     data-hd="${caminho}"
                     alt="Registro fotográfico ${index + 1} - itsjuliano fotografia" 
                     loading="lazy"
                     class="w-full h-full object-cover">
            </div>
        `;
    }).join('');

    if (loadMoreWrapper) {
        if (fotosVisiveisMobile >= FOTOS_GALERIA.length) {
            loadMoreWrapper.classList.add('hidden');
        } else {
            loadMoreWrapper.classList.remove('hidden');
        }
    }
}

function mostrarMaisFotos() {
    const cards = document.querySelectorAll('#gallery-carousel .carousel-card');
    const loadMoreWrapper = document.getElementById('gallery-load-more-wrapper');

    fotosVisiveisMobile += FOTOS_POR_VEZ_MOBILE;

    cards.forEach((card, index) => {
        if (index < fotosVisiveisMobile) {
            card.classList.remove('hidden');
            card.classList.add('block');
        }
    });

    if (loadMoreWrapper && fotosVisiveisMobile >= cards.length) {
        loadMoreWrapper.classList.add('hidden');
    }
}

// ==========================================
// CARROSSEL DA GALERIA
// ==========================================
function scrollCarousel(direction) {
    const carousel = document.getElementById('gallery-carousel');
    const card = carousel.querySelector('.carousel-card');
    const scrollAmount = card ? card.offsetWidth + 24 : 380;
    carousel.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

// ==========================================
// LIGHTBOX HD COM NAVEGAÇÃO (TECLADO E SWIPE)
// ==========================================
function getGalleryImages() {
    return Array.from(document.querySelectorAll('#gallery-carousel .carousel-card img'));
}

function updateLightboxContent() {
    const modalImg = document.getElementById('lightbox-img');
    const counter = document.getElementById('lightbox-counter');
    const targetImg = galleryImages[currentLightboxIndex];

    if (!targetImg) return;

    const hdSrc = targetImg.getAttribute('data-hd') || targetImg.src;
    modalImg.style.opacity = '0.3';

    setTimeout(() => {
        modalImg.src = hdSrc;
        modalImg.alt = targetImg.alt;
        modalImg.style.opacity = '1';
        counter.textContent = `${currentLightboxIndex + 1} / ${galleryImages.length}`;
    }, 120);
}

function openLightbox(cardElement) {
    galleryImages = getGalleryImages();
    const clickedImg = cardElement.querySelector('img');
    currentLightboxIndex = galleryImages.indexOf(clickedImg);

    const modal = document.getElementById('lightbox-modal');
    const modalImg = document.getElementById('lightbox-img');
    const counter = document.getElementById('lightbox-counter');

    const hdSrc = clickedImg.getAttribute('data-hd') || clickedImg.src;
    modalImg.src = hdSrc;
    modalImg.alt = clickedImg.alt;
    counter.textContent = `${currentLightboxIndex + 1} / ${galleryImages.length}`;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
        modal.classList.remove('opacity-0');
        modalImg.classList.remove('scale-95', 'opacity-0');
        modalImg.classList.add('scale-100', 'opacity-100');
    });
}

function changeLightboxImage(direction, event) {
    if (event) event.stopPropagation();
    if (!galleryImages.length) return;

    currentLightboxIndex = (currentLightboxIndex + direction + galleryImages.length) % galleryImages.length;
    updateLightboxContent();
}

function closeLightbox(event, force = false) {
    if (!force && event.target.id !== 'lightbox-modal') return;

    const modal = document.getElementById('lightbox-modal');
    const modalImg = document.getElementById('lightbox-img');

    modal.classList.add('opacity-0');
    modalImg.classList.remove('scale-100', 'opacity-100');
    modalImg.classList.add('scale-95', 'opacity-0');

    setTimeout(() => {
        modal.classList.add('hidden');
        modalImg.src = '';
        document.body.style.overflow = '';
    }, 350);
}

// ==========================================
// FILTRO DE PACOTES & WHATSAPP
// ==========================================
function filterPackages(event, category) {
    const cards = document.querySelectorAll('.package-card');
    const buttons = document.querySelectorAll('.package-tab-btn');

    buttons.forEach(btn => {
        btn.classList.remove('active', 'bg-brand-graphite', 'text-brand-bg');
        btn.classList.add('border-stone-200', 'text-brand-muted');
    });

    event.currentTarget.classList.add('active', 'bg-brand-graphite', 'text-brand-bg');
    event.currentTarget.classList.remove('border-stone-200', 'text-brand-muted');

    cards.forEach(card => {
        card.style.transition = 'all 0.4s ease-in-out';
        if (category === 'todos' || card.getAttribute('data-pcat') === category) {
            card.style.display = 'flex';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 350);
        }
    });
}

function requestPackage(packageName, price) {
    const mensagem = `Olá Juliano! Acessei o seu site de orçamentos e gostaria de solicitar o agendamento do pacote: *${packageName}* (${price}).`;
    const encodedText = encodeURIComponent(mensagem);
    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodedText}`;
    window.open(url, '_blank');
}

function handleFormSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('client-name').value;
    const whatsapp = document.getElementById('client-whatsapp').value;
    const message = document.getElementById('client-msg').value;

    const baseMessage = `Olá Juliano! Meu nome é *${name}* (${whatsapp}). Gostaria de informações sobre: \n\n"${message}"`;
    const encodedText = encodeURIComponent(baseMessage);
    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodedText}`;
    window.open(url, '_blank');
}

// ==========================================
// MENU MOBILE & EVENTOS GLOBAIS
// ==========================================
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

document.addEventListener("DOMContentLoaded", () => {
    // Animação de entrada ao rolar a página
    renderizarGaleria();
    const sections = document.querySelectorAll('.fade-in-section');
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Navegação por teclado dentro do Lightbox
    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('lightbox-modal');
        if (!modal || modal.classList.contains('hidden')) return;

        if (e.key === 'Escape') {
            closeLightbox(e, true);
        } else if (e.key === 'ArrowRight') {
            changeLightboxImage(1);
        } else if (e.key === 'ArrowLeft') {
            changeLightboxImage(-1);
        }
    });

    // Gestos de deslize (Swipe) no celular dentro do Lightbox
    const lightboxModal = document.getElementById('lightbox-modal');
    if (lightboxModal) {
        lightboxModal.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        lightboxModal.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const swipeDistance = touchEndX - touchStartX;

            if (Math.abs(swipeDistance) > 45) {
                if (swipeDistance < 0) {
                    changeLightboxImage(1);
                } else {
                    changeLightboxImage(-1);
                }
            }
        }, { passive: true });
    }
});