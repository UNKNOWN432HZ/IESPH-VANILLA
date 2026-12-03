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
// 10. AVISO INSTITUCIONAL ANIMADO (AVIÓN DE PAPEL)
// ==========================================
function escapeAvisoHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function initAvisoPaperPlane() {
    const startFetch = async () => {
        try {
            const resp = await fetch('/assets/data/avisos.json', { cache: 'no-cache' });
            if (!resp.ok) return;
            const aviso = await resp.json();
            if (!aviso || !aviso.activo) return;
            mountAvisoController(aviso);
        } catch (err) {
            console.warn('[AvisoPaperPlane] No se pudo cargar avisos.json:', err);
        }
    };

    if ('requestIdleCallback' in window) {
        window.requestIdleCallback(startFetch, { timeout: 1200 });
    } else {
        setTimeout(startFetch, 300);
    }
}

function mountAvisoController(aviso) {
    if (document.getElementById('aviso-fab')) return;

    const storageKey = 'iesph_aviso_visto_' + (aviso.titulo || '1').slice(0, 32);
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSeen = Boolean(sessionStorage.getItem(storageKey));

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'aviso-fab';
    fab.className = 'aviso-fab' + (isSeen ? ' is-seen' : '');
    fab.setAttribute('aria-label', 'Ver comunicado');
    fab.innerHTML = `
        <span class="aviso-fab-dot" aria-hidden="true"></span>
        <i class="fa-solid fa-paper-plane text-xs" aria-hidden="true"></i>
        <span class="hidden sm:inline">Comunicado</span>
    `;
    document.body.appendChild(fab);

    let modalRoot = null;
    let timers = [];
    let currentPhase = 'closed';

    function clearPhaseTimers() {
        timers.forEach(clearTimeout);
        timers = [];
    }

    function buildCardHtml() {
        const tipo = ['imagen', 'pdf', 'aviso', 'completo'].includes(aviso.tipo) ? aviso.tipo : 'aviso';
        const redirectUrl = aviso.url_redireccion || aviso.url || '';
        const titulo = escapeAvisoHtml(aviso.titulo || 'Comunicado');
        const subtitulo = escapeAvisoHtml(aviso.subtitulo || 'Comunicado Oficial');
        const descripcion = aviso.descripcion ? `<p class="text-xs sm:text-sm text-[#383838] leading-relaxed m-0">${escapeAvisoHtml(aviso.descripcion)}</p>` : '';
        const closeBtnHtml = `
            <button type="button" id="aviso-close-btn" data-aviso-close aria-label="Cerrar comunicado"
                class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1475F7]">
                <i class="fa-solid fa-xmark text-sm" aria-hidden="true"></i>
            </button>
        `;

        if (tipo === 'imagen') {
            const imgNode = `
                <img src="${escapeAvisoHtml(aviso.imagen)}"
                    alt="${titulo}"
                    class="block w-auto max-w-full max-h-[76vh] h-auto object-contain mx-auto">
            `;
            const wrappedImg = redirectUrl
                ? `<a href="${escapeAvisoHtml(redirectUrl)}" class="block">${imgNode}</a>`
                : imgNode;

            return {
                stageClass: 'aviso-card-stage is-mode-imagen',
                inner: `
                    <div class="aviso-card">
                        <div class="h-1 w-full bg-gradient-brand shrink-0"></div>
                        <button type="button" id="aviso-close-btn" data-aviso-close aria-label="Cerrar comunicado"
                            class="aviso-close-floating focus:outline-none focus-visible:ring-2 focus-visible:ring-[#08D9FF]">
                            <i class="fa-solid fa-xmark text-sm" aria-hidden="true"></i>
                        </button>
                        <div class="p-3 sm:p-4 overflow-y-auto bg-slate-50 flex items-center justify-center">
                            <div class="rounded-lg overflow-hidden border border-slate-200/80 bg-white">
                                ${wrappedImg}
                            </div>
                        </div>
                        <div class="px-4 py-3 bg-white border-t border-slate-100 flex items-center justify-end gap-2.5 shrink-0">
                            <button type="button" data-aviso-close
                                class="px-4 py-2 rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer">
                                Cerrar
                            </button>
                            ${redirectUrl ? `
                                <a href="${escapeAvisoHtml(redirectUrl)}"
                                    class="bg-gradient-brand text-white text-xs sm:text-sm font-bold px-5 py-2 rounded-full shadow-brand hover:shadow-brand-hover inline-flex items-center gap-2 transition-transform hover:scale-105">
                                    <span>Ver más</span>
                                    <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
                                </a>
                            ` : ''}
                        </div>
                        <div class="aviso-flap aviso-flap-left" aria-hidden="true"></div>
                        <div class="aviso-flap aviso-flap-right" aria-hidden="true"></div>
                    </div>
                `
            };
        }

        if (tipo === 'pdf') {
            const pdfHref = escapeAvisoHtml(aviso.pdf || redirectUrl || '#');
            const isLocalPdf = Boolean(aviso.pdf && !/^https?:\/\//i.test(aviso.pdf));
            return {
                stageClass: 'aviso-card-stage is-mode-pdf',
                inner: `
                    <div class="aviso-card">
                        <div class="h-1 w-full bg-gradient-brand shrink-0"></div>
                        <div class="px-5 sm:px-6 pt-4 pb-3.5 flex items-start justify-between gap-4 border-b border-slate-100 shrink-0">
                            <div>
                                <span class="block text-[11px] font-bold uppercase tracking-wider text-[#1475F7]">
                                    ${subtitulo}
                                </span>
                                <h2 class="text-base sm:text-lg font-bold text-[#08203a] leading-snug font-heading mt-0.5 mb-0">
                                    ${titulo}
                                </h2>
                            </div>
                            ${closeBtnHtml}
                        </div>
                        <div class="p-4 sm:p-5 space-y-3.5 overflow-y-auto">
                            ${isLocalPdf ? `
                                <div class="hidden md:block rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-[58vh]">
                                    <iframe src="${pdfHref}#toolbar=1&navpanes=0" title="${titulo}" class="w-full h-full border-0 block"></iframe>
                                </div>
                            ` : ''}
                            <div class="${isLocalPdf ? 'flex md:hidden' : 'flex'} items-center gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50">
                                <div class="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
                                    <i class="fa-solid fa-file-pdf text-2xl" aria-hidden="true"></i>
                                </div>
                                <div class="min-w-0">
                                    <p class="text-sm font-bold text-[#08203a] m-0">Documento PDF oficial</p>
                                    <p class="text-xs text-[#666666] mt-0.5 mb-0">Ábrelo en una pestaña nueva para leerlo o descargarlo.</p>
                                </div>
                            </div>
                            ${descripcion}
                        </div>
                        <div class="px-5 sm:px-6 py-3.5 bg-slate-50/70 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5 shrink-0">
                            <button type="button" data-aviso-close
                                class="px-4 py-2 rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer">
                                Cerrar
                            </button>
                            <a href="${pdfHref}" target="_blank" rel="noopener noreferrer"
                                class="bg-gradient-brand text-white text-xs sm:text-sm font-bold px-5 py-2 rounded-full shadow-brand hover:shadow-brand-hover inline-flex items-center gap-2 transition-transform hover:scale-105">
                                <i class="fa-solid fa-file-pdf text-xs" aria-hidden="true"></i>
                                <span>Abrir PDF</span>
                            </a>
                        </div>
                        <div class="aviso-flap aviso-flap-left" aria-hidden="true"></div>
                        <div class="aviso-flap aviso-flap-right" aria-hidden="true"></div>
                    </div>
                `
            };
        }

        return {
            stageClass: 'aviso-card-stage',
            inner: `
                <div class="aviso-card">
                    <div class="h-1 w-full bg-gradient-brand shrink-0"></div>
                    <div class="px-5 sm:px-6 pt-4 pb-3.5 flex items-start justify-between gap-4 border-b border-slate-100 shrink-0">
                        <div>
                            <span class="block text-[11px] font-bold uppercase tracking-wider text-[#1475F7]">
                                ${subtitulo}
                            </span>
                            <h2 class="text-base sm:text-lg font-bold text-[#08203a] leading-snug font-heading mt-0.5 mb-0">
                                ${titulo}
                            </h2>
                        </div>
                        ${closeBtnHtml}
                    </div>
                    <div class="p-4 sm:p-5 space-y-3.5 overflow-y-auto">
                        ${aviso.imagen ? `
                            <div class="rounded-xl overflow-hidden bg-slate-50 border border-slate-200/80 flex items-center justify-center">
                                <img src="${escapeAvisoHtml(aviso.imagen)}"
                                    alt="${titulo}"
                                    class="block w-auto max-w-full max-h-[55vh] h-auto object-contain">
                            </div>
                        ` : ''}
                        ${descripcion}
                    </div>
                    <div class="px-5 sm:px-6 py-3.5 bg-slate-50/70 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5 shrink-0">
                        <button type="button" data-aviso-close
                            class="px-4 py-2 rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer">
                            Cerrar
                        </button>
                        ${redirectUrl ? `
                            <a href="${escapeAvisoHtml(redirectUrl)}"
                                class="bg-gradient-brand text-white text-xs sm:text-sm font-bold px-5 py-2 rounded-full shadow-brand hover:shadow-brand-hover inline-flex items-center gap-2 transition-transform hover:scale-105">
                                <span>Ver noticias</span>
                                <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
                            </a>
                        ` : ''}
                    </div>
                    <div class="aviso-flap aviso-flap-left" aria-hidden="true"></div>
                    <div class="aviso-flap aviso-flap-right" aria-hidden="true"></div>
                </div>
            `
        };
    }

    function ensureModalDom() {
        if (modalRoot) return modalRoot;

        modalRoot = document.createElement('div');
        modalRoot.id = 'aviso-modal';
        modalRoot.className = 'aviso-modal-root hidden';
        modalRoot.setAttribute('role', 'dialog');
        modalRoot.setAttribute('aria-modal', 'true');
        modalRoot.setAttribute('aria-label', aviso.titulo || 'Comunicado');
        modalRoot.setAttribute('tabindex', '-1');
        modalRoot.setAttribute('data-phase', 'closed');

        const cardLayout = buildCardHtml();

        modalRoot.innerHTML = `
            <div class="aviso-backdrop" data-aviso-close aria-hidden="true"></div>

            <div class="aviso-plane-wrap" aria-hidden="true">
                <svg width="240" height="240" viewBox="0 0 240 240" class="w-44 h-44 sm:w-52 sm:h-52">
                    <defs>
                        <linearGradient id="aviso-left-wing" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#ffffff" />
                            <stop offset="100%" stop-color="#f1f5f9" />
                        </linearGradient>
                        <linearGradient id="aviso-right-wing" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#e2e8f0" />
                            <stop offset="100%" stop-color="#cbd5e1" />
                        </linearGradient>
                        <linearGradient id="aviso-keel-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.8" />
                            <stop offset="100%" stop-color="#64748b" stop-opacity="0.95" />
                        </linearGradient>
                    </defs>
                    <g transform="translate(120, 120)">
                        <polygon points="0,-105 -5,80 0,95 5,80" fill="url(#aviso-keel-shadow)" />
                        <polygon points="0,-105 -88,72 -20,60" fill="url(#aviso-left-wing)" stroke="#e2e8f0" stroke-width="0.75" />
                        <polygon points="0,-105 -20,60 0,90" fill="#e8ecf2" stroke="#cbd5e1" stroke-width="0.5" />
                        <polygon points="0,-105 0,90 20,60" fill="#cbd5e1" stroke="#94a3b8" stroke-width="0.5" />
                        <polygon points="0,-105 20,60 88,72" fill="url(#aviso-right-wing)" stroke="#cbd5e1" stroke-width="0.75" />
                        <line x1="0" y1="-105" x2="0" y2="90" stroke="#94a3b8" stroke-width="1" stroke-linecap="round" />
                    </g>
                </svg>
            </div>

            <div class="${cardLayout.stageClass}">
                ${cardLayout.inner}
            </div>
        `;

        document.body.appendChild(modalRoot);

        modalRoot.addEventListener('click', (e) => {
            if (e.target.closest('[data-aviso-close]')) {
                closeAvisoModal();
            }
        });

        return modalRoot;
    }

    function setPhase(phase) {
        currentPhase = phase;
        if (modalRoot) modalRoot.setAttribute('data-phase', phase);
    }

    function finishClose() {
        clearPhaseTimers();
        setPhase('closed');
        if (modalRoot) modalRoot.classList.add('hidden');
        document.body.style.overflow = '';
        document.body.classList.remove('has-aviso-open');
    }

    function openAvisoModal() {
        ensureModalDom();
        clearPhaseTimers();
        sessionStorage.setItem(storageKey, 'true');
        fab.classList.add('is-seen');

        modalRoot.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        document.body.classList.add('has-aviso-open');

        if (isReducedMotion) {
            setPhase('open');
            modalRoot.focus({ preventScroll: true });
            return;
        }

        setPhase('flight-in');
        timers.push(setTimeout(() => setPhase('unfolding'), 750));
        timers.push(setTimeout(() => {
            setPhase('open');
            modalRoot.focus({ preventScroll: true });
        }, 1230));
    }

    function closeAvisoModal() {
        if (!modalRoot || currentPhase === 'closed' || currentPhase === 'flight-out' || currentPhase === 'folding') {
            return;
        }
        clearPhaseTimers();

        if (isReducedMotion || currentPhase === 'flight-in') {
            finishClose();
            return;
        }

        setPhase('folding');
        timers.push(setTimeout(() => setPhase('flight-out'), 380));
        timers.push(setTimeout(finishClose, 980));
    }

    fab.addEventListener('click', openAvisoModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && currentPhase !== 'closed') {
            closeAvisoModal();
        }
    });

    window.openAvisoModal = openAvisoModal;

    const path = window.location.pathname;
    const isHome = path === '/' || path === '/index.html' || path === '/index';
    const hasHash = window.location.hash === '#comunicado' || window.location.hash === '#aviso';

    if (hasHash || (isHome && !isSeen)) {
        setTimeout(openAvisoModal, hasHash ? 250 : 1200);
    }
}

// ==========================================
// 11. CARGA Y ARRANQUE DE LA APLICACIÓN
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
    initAvisoPaperPlane();
}

document.addEventListener('DOMContentLoaded', loadAllComponents);
