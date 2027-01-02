import { data } from '/EHD.js';
import { setupProgressionChecklist } from '/progression-checklist.js';
import './table-briefing.js';

const progressionRegionThemes = {
    varnimyr: 'red',
    pruinaum: 'yellow',
    'pruinaum-outskirts': 'yellow',
    abyss: 'purple',
    serpentium: 'mint',
    'doom-aporia': 'blue',
    'nebulon-region': 'green',
    'nebulon-raid': 'green'
};

document.querySelectorAll('.progression-phase > .progression-region-title').forEach((heading) => {
    const region = document.createElement('section');
    const theme = progressionRegionThemes[heading.id];
    region.className = `progression-region${theme ? ` progression-region--${theme}` : ''}`;
    region.setAttribute('aria-labelledby', heading.id);
    heading.before(region);

    let node = heading;
    while (node && (
        node === heading
        || node.nodeType !== Node.ELEMENT_NODE
        || !node.matches('h2, h3.progression-region-title')
    )) {
        const next = node.nextSibling;
        region.appendChild(node);
        node = next;
    }
});

window.decorateProgressionHeadings = (unlockLabel = 'Unlock condition:') => {
    document.querySelectorAll('.progression-region-title[data-cp], .progression-region-title[data-quest]').forEach((heading) => {
        const title = heading.querySelector('.progression-region-name')?.textContent.trim() || heading.textContent.trim();
        const titleLabel = document.createElement('span');
        titleLabel.className = 'progression-region-name';
        titleLabel.textContent = title;
        heading.replaceChildren(titleLabel);

        const meta = document.createElement('span');
        meta.className = 'progression-heading-meta';

        if (heading.dataset.cp) {
            const badge = document.createElement('span');
            badge.className = 'progression-cp-badge rich-tip';
            badge.tabIndex = 0;
            badge.textContent = '';

            const icon = document.createElement('img');
            icon.className = 'progression-cp-icon';
            icon.src = '/images/cp-swords.svg';
            icon.alt = '';
            icon.setAttribute('aria-hidden', 'true');

            const value = document.createElement('span');
            value.className = 'progression-cp-value';
            value.textContent = heading.dataset.cp;

            const minimum = heading.dataset.cpMin;
            const tooltip = minimum
                ? `Entry requirement: ${heading.dataset.cp} CP. Minimum requirement: ${minimum} CP.`
                : `Combat Power required to enter: ${heading.dataset.cp} CP.`;
            badge.dataset.tip = tooltip;
            badge.setAttribute('aria-label', tooltip);
            badge.append(icon, value);
            meta.appendChild(badge);
        }

        if (heading.dataset.quest) {
            const unlock = document.createElement('span');
            unlock.className = 'progression-unlock rich-tip';
            unlock.tabIndex = 0;

            const condition = heading.dataset.unlockCondition || '';
            const tooltip = `${unlockLabel} Complete Epic Quest ${heading.dataset.quest}${condition ? ` by ${condition}` : ''}`;
            unlock.dataset.tip = tooltip;
            unlock.setAttribute('aria-label', tooltip);

            const label = document.createElement('span');
            label.className = 'progression-unlock-label';

            const lockIcon = document.createElement('img');
            lockIcon.src = '/images/unlock-icon.svg';
            lockIcon.alt = '';
            lockIcon.setAttribute('aria-hidden', 'true');
            label.appendChild(lockIcon);

            const quest = document.createElement('span');
            quest.className = 'epic-quest-reference';

            const icon = document.createElement('img');
            icon.src = '/images/epic-quest-icon.png';
            icon.alt = '';
            icon.setAttribute('aria-hidden', 'true');

            const name = document.createElement('span');
            name.textContent = heading.dataset.quest;
            quest.append(icon, name);
            unlock.append(label, quest);
            meta.appendChild(unlock);
        }

        heading.appendChild(meta);
    });
};

window.refreshProgressionForceCards = () => {
    const table = document.querySelector('.progression-table-wrap #gridtable');
    const cards = document.querySelector('.progression-force-cards');
    if (!table || !cards) return;

    const labels = [...table.querySelectorAll('thead th')].slice(1).map((cell) => cell.textContent.trim());
    const fragment = document.createDocumentFragment();

    table.querySelectorAll('tbody tr').forEach((row) => {
        const cells = [...row.cells];
        if (cells.length !== labels.length + 1) return;

        const card = document.createElement('article');
        card.className = 'progression-force-card';

        const title = document.createElement('h4');
        title.className = 'progression-force-card-title';
        const skillIcon = cells[0].querySelector('img');
        if (skillIcon) {
            const image = skillIcon.cloneNode(true);
            image.alt = '';
            title.appendChild(image);
        }
        title.append(document.createTextNode(cells[0].textContent.trim()));
        card.appendChild(title);

        const details = document.createElement('dl');
        details.className = 'progression-force-card-details';
        cells.slice(1).forEach((cell, index) => {
            const label = document.createElement('dt');
            label.textContent = labels[index];
            const value = document.createElement('dd');
            const content = cell.cloneNode(true);
            content.querySelectorAll('.progression-force-tier-label').forEach((tierLabel) => tierLabel.remove());
            value.append(...content.childNodes);
            details.append(label, value);
        });
        card.appendChild(details);
        fragment.appendChild(card);
    });

    cards.replaceChildren(fragment);
};

function updateCurrentProgressionStage() {
    const headings = [...document.querySelectorAll('.progression-phase > h2')];
    const groups = [...document.querySelectorAll('.progression-nav-group')];
    if (!headings.length || headings.length !== groups.length) return;

    const activationLine = 150;
    let activeIndex = 0;
    headings.forEach((heading, index) => {
        if (heading.getBoundingClientRect().top <= activationLine) {
            activeIndex = index;
        }
    });

    groups.forEach((group, index) => {
        const summary = group.querySelector(':scope > summary');
        if (index === activeIndex) {
            summary?.setAttribute('aria-current', 'location');
        } else {
            summary?.removeAttribute('aria-current');
        }

        if (group.dataset.manualPinned !== 'true') {
            group.open = index === activeIndex;
        }
    });

    const activePhase = headings[activeIndex].closest('.progression-phase');
    let activeRegion = null;
    document.querySelectorAll('.progression-region-title').forEach((heading) => {
        if (heading.closest('.progression-phase') === activePhase
            && heading.getBoundingClientRect().top <= activationLine) {
            activeRegion = heading;
        }
    });

    const regionLinks = [...document.querySelectorAll('.progression-subnav a')];
    regionLinks.forEach((link) => {
        if (activeRegion && link.getAttribute('href') === `#${activeRegion.id}`) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });

    if (activeRegion) {
        const activeLink = regionLinks.find((link) => link.getAttribute('href') === `#${activeRegion.id}`);
        const group = activeLink?.closest('.progression-nav-group');
        if (group && group.dataset.manualPinned !== 'true') group.open = true;
    }
}

let progressionStageUpdateQueued = false;
function queueCurrentProgressionStageUpdate() {
    if (progressionStageUpdateQueued) return;

    progressionStageUpdateQueued = true;
    window.requestAnimationFrame(() => {
        progressionStageUpdateQueued = false;
        updateCurrentProgressionStage();
    });
}

if (document.querySelector('.progression-layout')) {
    const collapseAllButton = document.querySelector('.progression-toc-collapse');
    collapseAllButton?.addEventListener('click', () => {
        document.querySelectorAll('.progression-toc .progression-nav-group').forEach((group) => {
            group.dataset.manualPinned = 'true';
            group.open = false;
        });
    });

    queueCurrentProgressionStageUpdate();
    window.addEventListener('scroll', queueCurrentProgressionStageUpdate, { passive: true });
    window.addEventListener('resize', queueCurrentProgressionStageUpdate);
}

window.addEventListener('resize', ajustarAltura);

const info = document.querySelector('.info');
const container = document.querySelector('.container');

function ajustarAltura() {
    if (container.offsetHeight < window.innerHeight) {
        info.style.height = 'calc(100vh - 150px)';
    } else {
        info.style.height = '';
    }
}

ajustarAltura();
window.addEventListener('resize', ajustarAltura);

// Unified Info System Manager
class InfoSystem {
    constructor() {
        this.currentPanel = null;
        this.activeElement = null;
        this.isDragging = false;
        this.startY = 0;
        
        this.initElements();
        this.setupEventListeners();
    }
    
    initElements() {
        // Clear existing info triggers
        document.querySelectorAll('.info-trigger, .table-note').forEach(el => el.remove());
        
        // Initialize table notes with translation support
        document.querySelectorAll('[data-note-type]').forEach(el => {
        const noteType = el.getAttribute('data-note-type');
        const noteSection = el.getAttribute('data-note-section');
        
        // Get the localized note
        const note = this.getLocalizedTableNote(noteType, noteSection);
        
        if (note) {
            const marker = document.createElement('span');
            marker.className = 'table-note';
            marker.dataset.infoContent = note;
            marker.textContent = '*';
            el.appendChild(marker);
            
            // Add translation attribute
            marker.setAttribute('data-translate', `tableNotes.${noteType}`);
        }
        });
    }

    getLocalizedTableNote(noteType, noteSection) {
    // Get the note from the archive
    const noteData = data.translations.tableNotes[noteType];
    if (!noteData) return null;
    
    // If there's a section, look for it in the note structure
    if (noteSection) {
      const sectionData = noteData[noteSection];
      return sectionData ? this.getLocalizedValue(sectionData) : null;
    }
    
    return this.getLocalizedValue(noteData);
  } 
    getLocalizedValue(obj) {
        const lang = localStorage.getItem('elhelper-lang') || 'en';
        const value = obj?.[lang] || obj?.en || '';
        return window.translationManager?.resolveTerminologyTokens(value, obj?.terminology ? obj : null) ?? value;
    }
    
    setupEventListeners() {
        // Mouse events
        document.addEventListener('mousedown', this.handleStart.bind(this));
        document.addEventListener('mousemove', this.handleMove.bind(this));
        document.addEventListener('mouseup', this.handleEnd.bind(this));
        
        // Touch events
        document.addEventListener('touchstart', this.handleStart.bind(this));
        document.addEventListener('touchmove', this.handleMove.bind(this));
        document.addEventListener('touchend', this.handleEnd.bind(this));
    }
    
    handleStart(e) {
        const trigger = e.target.closest('.info-trigger, .table-note');
        if (trigger) {
            this.isDragging = true;
            this.activeElement = trigger;
            this.startY = e.clientY || e.touches[0].clientY;
            trigger.classList.add('dragging');
            e.preventDefault();
        }
    }
    
    handleMove(e) {
        if (!this.isDragging) return;
        
        const currentY = e.clientY || e.touches[0].clientY;
        const distance = Math.abs(currentY - this.startY);
        
        if (distance > 20) {
            this.showPanel(this.activeElement, distance);
        }
    }
    
    handleEnd() {
        if (this.isDragging) {
            this.isDragging = false;
            if (this.activeElement) {
                this.activeElement.classList.remove('dragging');
                this.hidePanel();
            }
            this.activeElement = null;
        }
    }
    
    showPanel(element, distance) {
        if (!this.currentPanel) {
            this.currentPanel = document.createElement('div');
            this.currentPanel.className = 'info-panel';
            
            const title = element.dataset.infoTitle || 'Note';
            const content = element.dataset.infoContent || '';
            
            this.currentPanel.innerHTML = `
                <h3>${title}</h3>
                <div class="info-content">${content}</div>
            `;
            
            document.body.appendChild(this.currentPanel);
        }
        
        const rect = element.getBoundingClientRect();
        this.currentPanel.style.left = `${rect.left + window.scrollX}px`;
        this.currentPanel.style.top = `${rect.bottom + window.scrollY + 5}px`;
        
        const maxDistance = 100;
        const progress = Math.min(distance / maxDistance, 1);
        this.currentPanel.style.opacity = progress;
        this.currentPanel.style.transform = `translateY(${10 * (1 - progress)}px)`;
        
        if (progress > 0.7) {
            this.currentPanel.classList.add('visible');
        } else {
            this.currentPanel.classList.remove('visible');
        }
    }
    
    hidePanel() {
        if (this.currentPanel) {
            this.currentPanel.remove();
            this.currentPanel = null;
        }
    }
}

function setupHeroCarousel() {
    const banner = document.querySelector('.hero-banner');
    if (!banner || banner.querySelector('.hero-slide')) return;

    const slides = [
        '/images/NeverEndingDarknessBanner.png',
        '/images/CrimsonCradleOfFlamesBanner.png',
        '/images/AltarOfInvocationBanner.png',
        '/images/SavageWhiteGhostCastleBanner.png',
        '/images/SunkenHolyGroundBanner.png',
        '/images/BirthOfOriginBanner.png',
        '/images/oh1.png',
        '/images/WiltingTowerBanner.png'
    ];
    const fragment = document.createDocumentFragment();

    slides.forEach((src, index) => {
        const slide = document.createElement('div');
        slide.className = `hero-slide${index === 0 ? ' is-active' : ''}`;
        slide.style.backgroundImage = `url("${src}")`;
        slide.setAttribute('aria-hidden', 'true');
        fragment.appendChild(slide);
    });
    banner.prepend(fragment);

    let activeIndex = 0;
    window.setInterval(() => {
        const current = banner.querySelectorAll('.hero-slide');
        if (current.length < 2) return;
        const leaving = current[activeIndex];
        leaving.classList.remove('is-active');
        leaving.classList.add('is-leaving');
        activeIndex = (activeIndex + 1) % current.length;
        current[activeIndex].classList.add('is-active');
        window.setTimeout(() => leaving.classList.remove('is-leaving'), 1400);
    }, 8000);
}

function setupProgressiveSectionLoading() {
    const sections = document.querySelectorAll('.progression-phase, .progression-region');
    if (!sections.length) return;

    sections.forEach((section) => {
        section.classList.add('progressive-section');
        section.querySelectorAll('img').forEach((image) => {
            image.loading = 'lazy';
            image.decoding = 'async';
        });
    });

    if (!('IntersectionObserver' in window)) {
        sections.forEach((section) => section.classList.add('progressive-loaded'));
        return;
    }

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const section = entry.target;
            section.classList.add('progressive-loaded');
            section.querySelectorAll('img').forEach((image) => {
                if (image.dataset.src) {
                    image.src = image.dataset.src;
                    image.removeAttribute('data-src');
                }
            });
            sectionObserver.unobserve(section);
        });
    }, { rootMargin: '280px 0px', threshold: 0.02 });

    sections.forEach((section) => sectionObserver.observe(section));
}

function readSavedValue(key) {
    try {
        const stored = localStorage.getItem(key);
        if (stored !== null) return stored;
    } catch (error) {
        console.warn(`Could not read saved value "${key}" from local storage.`, error);
    }

    const cookie = document.cookie.split('; ').find((part) => part.startsWith(`${key}=`));
    return cookie ? decodeURIComponent(cookie.slice(key.length + 1)) : null;
}

function saveValue(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.warn(`Could not save "${key}" to local storage.`, error);
    }

    const consent = document.cookie.split('; ').find((part) => part.startsWith('elhelper-cookie-consent='));
    if (consent && decodeURIComponent(consent.slice(consent.indexOf('=') + 1)) === 'accept') {
        document.cookie = `${key}=${encodeURIComponent(value)}; max-age=31536000; path=/; samesite=lax`;
    }
}

function setupProgressionScrollPersistence() {
    if (!document.querySelector('.progression-layout')) return;

    const key = 'elhelper-scroll-s1';
    const restore = () => {
        if (window.location.hash) return;
        const position = Number(readSavedValue(key));
        if (Number.isFinite(position) && position > 0) window.scrollTo(0, position);
    };
    let saveTimer;
    const save = () => {
        window.clearTimeout(saveTimer);
        saveTimer = window.setTimeout(() => saveValue(key, String(Math.round(window.scrollY))), 180);
    };

    window.addEventListener('scroll', save, { passive: true });
    window.addEventListener('pagehide', () => {
        window.clearTimeout(saveTimer);
        saveValue(key, String(Math.round(window.scrollY)));
    });
    if (document.readyState === 'complete') {
        window.setTimeout(restore, 250);
    } else {
        window.addEventListener('load', () => window.setTimeout(restore, 250), { once: true });
    }
}

function setupMediaLoadingPlaceholders() {
    const initialize = (media) => {
        if (media.dataset.mediaPlaceholderReady === 'true') return;
        media.dataset.mediaPlaceholderReady = 'true';
        media.classList.add('media-loading');
        const markLoaded = () => {
            media.classList.remove('media-loading');
            media.classList.add('media-loaded');
        };

        if (media instanceof HTMLImageElement) {
            const width = Number(media.getAttribute('width'));
            const height = Number(media.getAttribute('height'));
            if (width > 0 && height > 0 && !media.style.aspectRatio) {
                media.style.aspectRatio = `${width} / ${height}`;
            }
            media.addEventListener('load', markLoaded, { once: true });
            if (media.complete && media.naturalWidth > 0) markLoaded();
        } else if (media instanceof HTMLVideoElement) {
            media.addEventListener('loadeddata', markLoaded, { once: true });
            media.addEventListener('canplay', markLoaded, { once: true });
            if (media.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) markLoaded();
        }
    };
    const scan = (node) => {
        if (!(node instanceof Element)) return;
        if (node.matches('img, video')) initialize(node);
        node.querySelectorAll('img, video').forEach(initialize);
    };

    scan(document.documentElement);
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => mutation.addedNodes.forEach(scan));
    });
    observer.observe(document.body, { childList: true, subtree: true });
}

function setupPresentationalAnimations() {
    const pageLoader = document.createElement('div');
    pageLoader.className = 'page-loading';
    pageLoader.setAttribute('aria-hidden', 'true');
    document.body.appendChild(pageLoader);
    const finishPageLoader = () => {
        window.setTimeout(() => {
            pageLoader.classList.add('is-finished');
            window.setTimeout(() => pageLoader.remove(), 240);
        }, 120);
    };
    if (document.readyState === 'complete') {
        finishPageLoader();
    } else {
        window.addEventListener('load', finishPageLoader, { once: true });
    }

    const revealTargets = document.querySelectorAll(
        '.hero-banner, .resource-index-header, .feature-card, .guide-card, .guide-section, .stat-table, .progression-phase, .progression-region, .guide-modal-scroll > *'
    );

    setupMediaLoadingPlaceholders();
    setupProgressionScrollPersistence();
    setupProgressionChecklist();

    if (!('IntersectionObserver' in window)) {
        revealTargets.forEach((element) => element.classList.add('reveal-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealTargets.forEach((element, index) => {
        if (element.classList.contains('reveal-visible')) return;
        element.classList.add('reveal-ready');
        element.style.transitionDelay = `${Math.min(index % 6, 5) * 45}ms`;
        observer.observe(element);
    });

    const mutationObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            mutation.addedNodes.forEach((node) => {
                if (!(node instanceof Element)) return;
                node.querySelectorAll('.guide-card, .guide-section, .stat-table, .guide-modal-scroll > *').forEach((element) => {
                    if (element.classList.contains('reveal-ready') || element.classList.contains('reveal-visible')) return;
                    element.classList.add('reveal-ready');
                    observer.observe(element);
                });
                if (node.matches('.guide-card, .guide-section, .stat-table')) {
                    if (!node.classList.contains('reveal-ready') && !node.classList.contains('reveal-visible')) {
                        node.classList.add('reveal-ready');
                        observer.observe(node);
                    }
                }
            });
        });
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    setupHeroCarousel();
    setupProgressiveSectionLoading();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupPresentationalAnimations, { once: true });
} else {
    setupPresentationalAnimations();
}