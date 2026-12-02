/**
 * IESP Huanta - Script Principal y Cargador Modular de Componentes
 * Replica fiel, interactiva y modular de https://iesphuanta.edu.pe/
 */

// Sincroniza el esquema cromático del header según ruta (landing vs páginas internas)
if (window.location.pathname.includes('/pages/')) {
    document.documentElement.classList.add('is-inner-page');
}

// ==========================================
// 1. CARGADOR MODULAR DE COMPONENTES
// ==========================================
async function loadComponent(element) {
    let file = element.getAttribute('data-include');
    if (!file) return;

    // Soporte universal para rutas relativas y absolutas desde / o subdirectorios (/pages/)
    if (!file.startsWith('/') && !file.startsWith('http') && !file.startsWith('.')) {
        file = '/' + file;
    }

    try {
        const response = await fetch(file);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status} al cargar ${file}`);
        }
        const rawHtml = await response.text();
        // Evita que el script inyectado por VS Code Live Server rompa fragmentos HTML
        const html = rawHtml.replace(/<!--\s*Code injected by live-server\s*-->[\s\S]*?<\/script>/gi, '');
        element.innerHTML = html;
    } catch (error) {
        console.error(`[ComponentLoader] Error cargando ${file}:`, error);
        if (window.location.protocol === 'file:') {
            showFileProtocolWarning();
        }
    }
}

function showFileProtocolWarning() {
    if (document.getElementById('cors-warning')) return;
    const banner = document.createElement('div');
    banner.id = 'cors-warning';
    banner.className = 'bg-amber-100 border-l-4 border-amber-500 text-amber-900 p-4 m-4 rounded-xl shadow-md text-sm sticky top-0 z-50';
    banner.innerHTML = `
        <strong>Aviso de Arquitectura (CORS):</strong> 
        Estás abriendo la página directamente con el protocolo <code>file://</code>. Los navegadores bloquean la carga de componentes externos con <code>fetch</code> en archivos locales. 
        Para visualizar todos los componentes cargados, ejecuta un servidor local (por ejemplo con <em>Live Server</em> de VS Code o <code>npx serve .</code>).
    `;
    document.body.prepend(banner);
}

// ==========================================
// 2. CONTROL DE PESTAÑAS (MISIÓN, VISIÓN, VALORES)
// ==========================================
window.switchTab = function (tabId) {
    document.querySelectorAll('.tab-pane').forEach(el => el.classList.add('hidden'));
    const target = document.getElementById('tab-' + tabId);
    if (target) {
        target.classList.remove('hidden');
    }

    document.querySelectorAll('.ct-tab-title').forEach(btn => btn.classList.remove('active'));

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('shadow-brand', 'bg-gradient-brand', 'text-white');
        btn.classList.add('bg-slate-100', 'text-slate-700');
    });

    const activeBtn = document.getElementById('tab-btn-' + tabId);
    if (activeBtn) {
        if (activeBtn.classList.contains('ct-tab-title')) {
            activeBtn.classList.add('active');
        } else {
            activeBtn.classList.remove('bg-slate-100', 'text-slate-700');
            activeBtn.classList.add('shadow-brand', 'bg-gradient-brand', 'text-white');
        }
    }
};

// ==========================================
// 3. SLIDER HERO INTERACTIVO (SLIDER REVOLUTION STYLE)
// ==========================================
let currentSlide = 1;
let sliderInterval = null;

function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const sliderContainer = document.getElementById('hero-slider');

    if (!slides.length) return;

    function goToSlide(n) {
        slides.forEach(s => {
            s.classList.remove('opacity-100', 'active', 'pointer-events-auto');
            s.classList.add('opacity-0', 'pointer-events-none');
        });

        dots.forEach(d => {
            d.classList.remove('w-8', 'bg-purple-500');
            d.classList.add('w-2.5', 'bg-white/40');
        });

        const activeSlide = document.querySelector(`.hero-slide[data-slide="${n}"]`);
        const activeDot = document.querySelector(`.slider-dot[data-index="${n}"]`);

        if (activeSlide) {
            activeSlide.classList.remove('opacity-0', 'pointer-events-none');
            activeSlide.classList.add('opacity-100', 'active', 'pointer-events-auto');
        }

        if (activeDot) {
            activeDot.classList.remove('w-2.5', 'bg-white/40');
            activeDot.classList.add('w-8', 'bg-purple-500');
        }

        currentSlide = n;
    }

    function nextSlide() {
        const next = currentSlide >= slides.length ? 1 : currentSlide + 1;
        goToSlide(next);
    }

    function prevSlide() {
        const prev = currentSlide <= 1 ? slides.length : currentSlide - 1;
        goToSlide(prev);
    }

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetTimer(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetTimer(); });

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const idx = parseInt(e.target.getAttribute('data-index'), 10);
            goToSlide(idx);
            resetTimer();
        });
    });

    function startTimer() {
        sliderInterval = setInterval(nextSlide, 7000);
    }

    function resetTimer() {
        clearInterval(sliderInterval);
        startTimer();
    }

    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => clearInterval(sliderInterval));
        sliderContainer.addEventListener('mouseleave', startTimer);
    }

    startTimer();
}

// ==========================================
// 4. MODAL DE VIDEO INSTITUCIONAL
// ==========================================
function initVideoModal() {
    const openBtn = document.getElementById('open-video-modal');
    const closeBtn = document.getElementById('close-video-modal');
    const modal = document.getElementById('video-modal');
    const video = document.getElementById('institution-video');

    if (!modal) return;

    if (openBtn) {
        openBtn.addEventListener('click', () => {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            if (video) video.play().catch(() => { });
        });
    }

    function closeModal() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        if (video) {
            video.pause();
            video.currentTime = 0;
        }
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

// ==========================================
// 5. LIGHTBOX DE GALERÍA
// ==========================================
window.openLightbox = function (src, caption) {
    const lightbox = document.getElementById('gallery-lightbox') || document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img') || document.getElementById('lightbox-image');
    const cap = document.getElementById('lightbox-caption');

    if (!lightbox || !img) return;

    img.src = src;
    if (cap) cap.textContent = caption || '';
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
};

window.closeLightbox = function () {
    const lightbox = document.getElementById('gallery-lightbox') || document.getElementById('lightbox-modal');
    if (lightbox) {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
    }
    document.body.style.overflow = '';
};

function initLightbox() {
    const lightbox = document.getElementById('gallery-lightbox') || document.getElementById('lightbox-modal');
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) window.closeLightbox();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
                window.closeLightbox();
            }
        });
    }
}

// ==========================================
// 6. CONTADORES NUMÉRICOS ANIMADOS
// ==========================================
function animateSingleCounter(counter, duration = 2000) {
    if (counter.dataset.animated === 'true') return;
    counter.dataset.animated = 'true';

    const target = parseInt(counter.getAttribute('data-target'), 10);
    if (isNaN(target)) return;

    const startTime = performance.now();

    function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(target * eased);
        counter.textContent = progress >= 1 ? target : value;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

function initCounters() {
    const counters = document.querySelectorAll('.counter-val');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window)) {
        counters.forEach(c => animateSingleCounter(c));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSingleCounter(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    counters.forEach(counter => observer.observe(counter));
}

// ==========================================
// 7. CARRUSEL DE TESTIMONIOS
// ==========================================
function initTestimonialsCarousel() {
    const container = document.getElementById('testimonial-carousel');
    if (!container) return;

    const pages = container.querySelectorAll('.testimonial-page');
    const dots = container.querySelectorAll('.ct-testimonial-dot');
    if (!pages.length || !dots.length) return;

    let currentPage = 1;
    let timer = null;

    function goToPage(pageNum) {
        pages.forEach(p => {
            const isActive = p.getAttribute('data-page') === String(pageNum);
            p.classList.toggle('is-active', isActive);
            p.classList.toggle('is-hidden', !isActive);
        });
        dots.forEach(d => {
            d.classList.toggle('active', d.getAttribute('data-target-page') === String(pageNum));
        });
        currentPage = pageNum;
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const target = parseInt(dot.getAttribute('data-target-page'), 10);
            if (!isNaN(target)) {
                goToPage(target);
                resetTimer();
            }
        });
    });

    function startTimer() {
        timer = setInterval(() => {
            const next = currentPage >= pages.length ? 1 : currentPage + 1;
            goToPage(next);
        }, 6500);
    }

    function resetTimer() {
        clearInterval(timer);
        startTimer();
    }

    container.addEventListener('mouseenter', () => clearInterval(timer));
    container.addEventListener('mouseleave', startTimer);

    // Soporte real de arrastre (drag/swipe) acorde al cursor DRAG
    let dragStartX = null;
    container.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        dragStartX = e.clientX;
    });
    container.addEventListener('pointerup', (e) => {
        if (dragStartX === null) return;
        const deltaX = e.clientX - dragStartX;
        dragStartX = null;
        if (Math.abs(deltaX) > 45) {
            const next = currentPage >= pages.length ? 1 : currentPage + 1;
            goToPage(next);
            resetTimer();
        }
    });
    container.addEventListener('pointercancel', () => {
        dragStartX = null;
    });

    startTimer();
}

// ==========================================
// 7A. CARRUSEL DE GALERÍA EN PÁGINA LOCAL
// ==========================================
function initLocalCarousel() {
    const container = document.getElementById('local-gallery-carousel');
    if (!container) return;

    const slides = container.querySelectorAll('.local-slide');
    const dots = container.querySelectorAll('.local-dot');
    if (!slides.length || !dots.length) return;

    let currentSlide = 1;
    let timer = null;

    function goToSlide(num) {
        slides.forEach(s => {
            const isActive = s.getAttribute('data-slide') === String(num);
            s.classList.toggle('is-active', isActive);
            s.classList.toggle('is-hidden', !isActive);
        });
        dots.forEach(d => {
            d.classList.toggle('active', d.getAttribute('data-target-slide') === String(num));
        });
        currentSlide = num;
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const target = parseInt(dot.getAttribute('data-target-slide'), 10);
            if (!isNaN(target)) {
                goToSlide(target);
                resetTimer();
            }
        });
    });

    function startTimer() {
        timer = setInterval(() => {
            const next = currentSlide >= slides.length ? 1 : currentSlide + 1;
            goToSlide(next);
        }, 5500);
    }

    function resetTimer() {
        clearInterval(timer);
        startTimer();
    }

    let dragStartX = null;
    container.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        dragStartX = e.clientX;
    });
    container.addEventListener('pointerup', (e) => {
        if (dragStartX === null) return;
        const deltaX = e.clientX - dragStartX;
        dragStartX = null;
        if (Math.abs(deltaX) > 40) {
            const next = currentSlide >= slides.length ? 1 : currentSlide + 1;
            goToSlide(next);
            resetTimer();
        }
    });

    container.addEventListener('mouseenter', () => clearInterval(timer));
    container.addEventListener('mouseleave', startTimer);
    startTimer();
}

// ==========================================
// 7C. ACORDEONES OFICIALES (.ct-accordion1)
// ==========================================
function initAccordions() {
    document.querySelectorAll('.ct-accordion1').forEach((accordion) => {
        const items = Array.from(accordion.querySelectorAll('.ct-accordion-item'));
        items.forEach((item) => {
            const title = item.querySelector('.ct-ac-title');
            if (!title) return;

            const trigger = title.querySelector('.ct-ac-title-text') || title;
            trigger.setAttribute('aria-expanded', item.classList.contains('active') ? 'true' : 'false');

            title.addEventListener('click', (e) => {
                e.preventDefault();
                const isActive = item.classList.contains('active');

                items.forEach((other) => {
                    other.classList.remove('active');
                    const otherTitle = other.querySelector('.ct-ac-title');
                    if (otherTitle) {
                        otherTitle.classList.remove('active');
                        const otherTrigger = otherTitle.querySelector('.ct-ac-title-text') || otherTitle;
                        otherTrigger.setAttribute('aria-expanded', 'false');
                    }
                });

                if (!isActive) {
                    item.classList.add('active');
                    title.classList.add('active');
                    trigger.setAttribute('aria-expanded', 'true');
                }
            });
        });
    });
}

// ==========================================
// 7D. PESTAÑAS Y ACORDEÓN DE CARRERAS
// ==========================================
function initCareerTabsAndToggles() {
    document.querySelectorAll('[data-career-tabs]').forEach((container) => {
        const buttons = Array.from(container.querySelectorAll('.career-tab-btn'));
        const panes = Array.from(container.querySelectorAll('.career-tab-pane'));

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const targetId = btn.getAttribute('data-tab-target');
                buttons.forEach((b) => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                panes.forEach((p) => p.classList.remove('active'));

                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');
                const targetPane = container.querySelector('#' + targetId);
                if (targetPane) targetPane.classList.add('active');
            });
        });
    });

    document.querySelectorAll('.career-toggle').forEach((toggleList) => {
        toggleList.querySelectorAll('.career-toggle-item').forEach((item) => {
            const btn = item.querySelector('.career-toggle-title');
            if (!btn) return;
            btn.addEventListener('click', () => {
                const isActive = item.classList.toggle('active');
                btn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
            });
        });
    });
}

// ==========================================
// 7B. CURSOR SEGUIDOR OFICIAL (.ct-cursor)
// ==========================================
function initCustomCursor() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (!document.querySelector('[data-cursor-label]')) return;

    let cursor = document.querySelector('.ct-js-cursor');
    if (!cursor) {
        cursor = document.createElement('div');
        cursor.className = 'ct-cursor ct-js-cursor';
        cursor.innerHTML = `
            <div class="ct-cursor-wrapper">
                <div class="ct-cursor--follower ct-js-follower"></div>
                <div class="ct-cursor--label ct-js-label"></div>
            </div>
        `;
        document.body.appendChild(cursor);
    }

    const labelEl = cursor.querySelector('.ct-js-label');
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = null;
    let enabled = window.innerWidth >= 992;

    function syncBreakpoint() {
        enabled = window.innerWidth >= 992;
        cursor.classList.toggle('is-enabled', enabled);
    }

    function updateStateFromTarget(el) {
        if (!enabled || !el || !(el instanceof Element)) {
            cursor.classList.remove('is-active', 'has-label');
            if (labelEl) labelEl.textContent = '';
            return;
        }

        // Si pasa por un botón o enlace (ej. las 2 bolitas de paginación), desactiva DRAG sin romper al salir
        const interactive = el.closest('a, button, input, textarea, select, [role="button"]');
        if (interactive) {
            cursor.classList.add('is-active');
            cursor.classList.remove('has-label');
            if (labelEl) labelEl.textContent = '';
            return;
        }

        const labelZone = el.closest('[data-cursor-label]');
        if (labelZone) {
            cursor.classList.add('is-active', 'has-label');
            if (labelEl) labelEl.textContent = labelZone.getAttribute('data-cursor-label') || '';
            return;
        }

        cursor.classList.remove('is-active', 'has-label');
        if (labelEl) labelEl.textContent = '';
    }

    function scheduleRender() {
        if (!rafId && enabled) {
            rafId = requestAnimationFrame(render);
        }
    }

    document.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        cursor.classList.remove('is-hidden');
        scheduleRender();
    }, { passive: true });

    document.addEventListener('mouseover', (e) => {
        updateStateFromTarget(e.target);
    });

    document.addEventListener('mouseleave', () => {
        cursor.classList.add('is-hidden');
    });

    document.addEventListener('mousedown', () => cursor.classList.add('is-mouse-down'));
    document.addEventListener('mouseup', () => cursor.classList.remove('is-mouse-down'));
    window.addEventListener('resize', syncBreakpoint);

    syncBreakpoint();

    function render() {
        currentX += (targetX - currentX) * 0.25;
        currentY += (targetY - currentY) * 0.25;
        cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

        if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
            rafId = requestAnimationFrame(render);
        } else {
            rafId = null;
        }
    }
}

// ==========================================
// 8. FILTRADO DE PROGRAMAS (PÁGINA CARRERAS)
// ==========================================
window.filterPrograms = function (category, triggerEl) {
    const cards = document.querySelectorAll('.program-card');
    const buttons = document.querySelectorAll('.filter-btn');
    if (!cards.length) return;

    buttons.forEach(btn => {
        btn.classList.remove('bg-purple-600', 'text-white', 'shadow-brand', 'active');
        btn.classList.add('bg-slate-100', 'text-slate-700');
    });

    const activeBtn = triggerEl || (typeof window.event !== 'undefined' && window.event && window.event.currentTarget)
        || Array.from(buttons).find(btn => (btn.getAttribute('onclick') || '').includes(`'${category}'`));
    if (activeBtn) {
        activeBtn.classList.remove('bg-slate-100', 'text-slate-700');
        activeBtn.classList.add('bg-purple-600', 'text-white', 'shadow-brand', 'active');
    }

    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
};

// ==========================================
// 9. INTERACCIONES GENERALES (NAVBAR, SCROLL, ENLACES)
// ==========================================
function markActiveNavLink() {
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/index.html';
    const navItems = document.querySelectorAll('#main-header nav li.group');

    navItems.forEach(li => {
        const links = li.querySelectorAll('a[href]');
        const isMatch = Array.from(links).some(a => {
            const href = (a.getAttribute('href') || '').split('#')[0].split('?')[0];
            if (!href || href === '#') return false;
            return currentPath === href || currentPath + '.html' === href;
        });

        if (isMatch) {
            const bar = li.querySelector('.header-hover-bar');
            const topTrigger = li.querySelector('.header-nav-link');
            if (bar) {
                bar.classList.remove('w-0');
                bar.classList.add('w-full');
            }
            if (topTrigger) {
                topTrigger.classList.add('text-[#1475F7]');
            }
        }
    });
}

function normalizeNavigationLinks() {
    const isSubfolder = window.location.pathname.includes('/pages/');

    document.querySelectorAll('a').forEach(anchor => {
        const href = anchor.getAttribute('href');
        if (!href) return;

        // Corrección automática: si estamos en /pages/ y un enlace apunta a "index.html" relativo
        if (isSubfolder && (href === 'index.html' || href === './index.html')) {
            anchor.setAttribute('href', '../index.html');
        }

        // Corrección automática: si un ancla tipo "#nosotros" o "#contacto" no existe en la página actual
        if (isSubfolder && href.startsWith('#') && href !== '#' && href.length > 1) {
            const targetId = href.substring(1);
            if (!document.getElementById(targetId)) {
                anchor.setAttribute('href', '../index.html' + href);
            }
        }
    });
}

function initInteractions() {
    normalizeNavigationLinks();
    markActiveNavLink();

    // Año dinámico en footer
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    // Menú Móvil (hamburguesa + submenús acordeón .mobile-dropdown-btn)
    document.addEventListener('click', (e) => {
        const toggleBtn = e.target.closest('#mobile-menu-btn');
        if (toggleBtn) {
            const menu = document.getElementById('mobile-menu');
            if (menu) menu.classList.toggle('hidden');
            return;
        }

        const dropdownBtn = e.target.closest('.mobile-dropdown-btn');
        if (dropdownBtn) {
            const submenu = dropdownBtn.nextElementSibling;
            const icon = dropdownBtn.querySelector('i');
            if (submenu) {
                const isHidden = submenu.classList.toggle('hidden');
                dropdownBtn.setAttribute('aria-expanded', String(!isHidden));
            }
            if (icon) {
                icon.classList.toggle('rotate-180');
            }
            return;
        }

        const mobileLink = e.target.closest('#mobile-menu a');
        if (mobileLink) {
            const menu = document.getElementById('mobile-menu');
            if (menu) menu.classList.add('hidden');
        }
    });

    // Scroll to Top
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Efecto de Navbar Fixed al deslizar hacia abajo (evita el bloqueo de sticky dentro de data-include)
    const header = document.getElementById('main-header');
    if (header) {
        const topBar = header.previousElementSibling;
        let spacer = document.getElementById('header-spacer');
        if (!spacer) {
            spacer = document.createElement('div');
            spacer.id = 'header-spacer';
            spacer.style.height = '0px';
            header.parentNode.insertBefore(spacer, header.nextSibling);
        }

        function updateStickyHeader() {
            const threshold = topBar ? topBar.offsetHeight : 0;
            if (window.scrollY > threshold) {
                if (!header.classList.contains('fixed')) {
                    spacer.style.height = header.offsetHeight + 'px';
                    header.classList.remove('sticky');
                    header.classList.add('fixed', 'top-0', 'left-0', 'right-0', 'shadow-lg');
                }
            } else {
                if (header.classList.contains('fixed')) {
                    spacer.style.height = '0px';
                    header.classList.remove('fixed', 'top-0', 'left-0', 'right-0', 'shadow-lg');
                    header.classList.add('sticky');
                }
            }
        }

        window.addEventListener('scroll', updateStickyHeader, { passive: true });
        window.addEventListener('resize', updateStickyHeader);
        updateStickyHeader();
    }
}

// ==========================================
// 9. CARGA Y ARRANQUE DE LA APLICACIÓN
// ==========================================
async function loadAllComponents() {
    const elements = document.querySelectorAll('[data-include]');
    await Promise.all(Array.from(elements).map(loadComponent));

    // Inicializar todos los módulos una vez inyectado el HTML
    initInteractions();
    initHeroSlider();
    initVideoModal();
    initLightbox();
    initCounters();
    initTestimonialsCarousel();
    initLocalCarousel();
    initAccordions();
    initCareerTabsAndToggles();
    initCustomCursor();
}

document.addEventListener('DOMContentLoaded', loadAllComponents);
