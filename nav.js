document.addEventListener("DOMContentLoaded", () => {
    const serverProfiles = window.elhelperServerProfiles || {};
    const terminologyLanguageNames = window.elhelperTerminologyLanguageNames || {};

    function readPreference(name) {
        try {
            const stored = localStorage.getItem(name);
            if (stored !== null) return stored;
        } catch (_) {}

        const cookie = document.cookie.split('; ').find((item) => item.startsWith(`${name}=`));
        if (cookie) {
            const value = decodeURIComponent(cookie.slice(name.length + 1));
            try {
                if (localStorage.getItem(name) !== value) localStorage.setItem(name, value);
            } catch (_) {}
            return value;
        }
        return null;
    }

    function savePreference(name, value) {
        try {
            localStorage.setItem(name, value);
        } catch (_) {}
        if (readPreference("elhelper-cookie-consent") === "accept") {
            document.cookie = `${name}=${encodeURIComponent(value)}; max-age=31536000; path=/; samesite=lax`;
        }
    }

    function getSavedServer() {
        const savedServer = readPreference("elhelper-server");
        if (serverProfiles[savedServer]) return savedServer;

        const legacyRegion = readPreference("elhelper-region");
        const migratedServer = legacyRegion === "na" || legacyRegion === "int" ? "na-int" : "eu";
        const server = serverProfiles[migratedServer] ? migratedServer : Object.keys(serverProfiles)[0];
        if (server) savePreference("elhelper-server", server);
        return server;
    }

    function getTerminologyLanguage(server) {
        const profile = serverProfiles[server];
        if (!profile) return "";
        const savedLanguage = readPreference("elhelper-terminology-lang");
        return profile.terminologyLanguages.includes(savedLanguage)
            ? savedLanguage
            : profile.defaultTerminologyLanguage;
    }

    // Overlay for mobile menu
    const overlay = document.createElement("div");
    overlay.id = "nav-overlay";
    document.body.appendChild(overlay);

    // Language-aware nav labels
    function getUiText(key, fallback) {
        return window.translationManager?.getTranslation(`general.${key}`) || fallback;
    }

    function getNavLabels() {
        const lang = localStorage.getItem("elhelper-lang") || "en";
        const fallback = {
            en: { home: "Home", progression: "Game Progression", guides: "Guides", calculators: "Calculators" },
            es: { home: "Inicio", progression: "Progresión del Juego", guides: "Guías", calculators: "Calculadoras" }
        };
        const labels = fallback[lang] || fallback.en;
        return {
            home: getUiText("nav.home", labels.home),
            progression: getUiText("nav.progression", labels.progression),
            guides: getUiText("nav.guides", labels.guides),
            calculators: getUiText("nav.calculators", labels.calculators)
        };
    }

    function updateNavigationLabels() {
        const labels = getNavLabels();
        const desktopHome = navDesktop.querySelector('a[href="/index.html"]');
        const desktopProgression = navDesktop.querySelector('a[href="/prog/s1.html"]');
        const desktopGuides = navDesktop.querySelector('a[href="/guides.html"]');
        const desktopCalculators = navDesktop.querySelector('a[href="/calculators.html"]');
        if (desktopHome) desktopHome.textContent = labels.home;
        if (desktopProgression) desktopProgression.textContent = labels.progression;
        if (desktopGuides) desktopGuides.textContent = labels.guides;
        if (desktopCalculators) desktopCalculators.textContent = labels.calculators;

        const mobileHome = navMobile.querySelector('a[href="/index.html"]');
        const mobileProgression = navMobile.querySelector('a[href="/prog/s1.html"]');
        const mobileGuides = navMobile.querySelector('a[href="/guides.html"]');
        const mobileCalculators = navMobile.querySelector('a[href="/calculators.html"]');
        if (mobileHome) mobileHome.textContent = labels.home;
        if (mobileProgression) mobileProgression.textContent = labels.progression;
        if (mobileGuides) mobileGuides.textContent = labels.guides;
        if (mobileCalculators) mobileCalculators.textContent = labels.calculators;
    }

    // Desktop nav
    const navDesktop = document.createElement("nav");
    navDesktop.id = "main-nav-desktop";
    navDesktop.setAttribute("aria-label", "Main navigation");
    const labels = getNavLabels();
    navDesktop.innerHTML = `
      <ul>
        <li><a href="/index.html">${labels.home}</a></li>
        <li class="nav-progression"><a href="/prog/s1.html">${labels.progression}</a></li>
        <li><a href="/guides.html">${labels.guides}</a></li>
        <li><a href="/calculators.html">${labels.calculators}</a></li>
        <li class="navigation-theme"><button type="button" class="theme-toggle" id="theme-toggle-desktop" aria-label="Toggle light mode"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/></svg></button></li>
        <li class="navigation-settings"><button type="button" class="settings-icon" id="settings-icon-desktop" aria-label="Open settings"><img class="settings-icon-image" src="/images/gear-white.svg" alt="" aria-hidden="true"></button></li>
      </ul>
    `;
    document.body.prepend(navDesktop);

    // Mobile nav (hamburger)
    const navMobile = document.createElement("nav");
    navMobile.id = "main-nav-mobile";
    navMobile.setAttribute("aria-label", "Main navigation");
    navMobile.innerHTML = `
    <div class="menu-bar">
        <button type="button" class="menu-icon" id="menu-icon" aria-label="Open navigation menu" aria-expanded="false" aria-controls="hamburger-nav"></button>
    </div>
    <div class="hamburger-nav" id="hamburger-nav" aria-label="Site pages">
        <button type="button" class="theme-toggle" id="theme-toggle-mobile" aria-label="Toggle light mode"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/></svg></button>
        <button type="button" class="settings-icon" id="settings-icon-mobile" aria-label="Open settings"><img class="settings-icon-image" src="/images/gear-white.svg" alt="" aria-hidden="true"></button>
        <ul>
            <li><a href="/index.html">${labels.home}</a></li>
            <li class="nav-progression"><a href="/prog/s1.html">${labels.progression}</a></li>
            <li><a href="/guides.html">${labels.guides}</a></li>
            <li><a href="/calculators.html">${labels.calculators}</a></li>
        </ul>
    </div>
`;
    document.body.prepend(navMobile);

    updateNavigationLabels();

    // Settings icon positions
    document.getElementById("settings-icon-mobile").style.position = "fixed";
    document.getElementById("settings-icon-mobile").style.right = "25px";
    document.getElementById("settings-icon-mobile").style.top = "22px";
    document.getElementById("settings-icon-mobile").style.zIndex = "1002";

    // Hamburger menu logic
    const menuIcon = document.getElementById("menu-icon");
    const hamburgerNav = document.getElementById("hamburger-nav");
    menuIcon.addEventListener("click", () => {
        try {
            const menuBar = document.querySelector('.menu-bar');
            if (hamburgerNav.classList.contains("open")) {
                hamburgerNav.classList.remove("open");
                overlay.classList.remove("open");
                document.body.style.overflow = "";
                menuBar.classList.remove('no-pointer');
                menuIcon.setAttribute("aria-expanded", "false");
            } else {
                hamburgerNav.classList.add("open");
                overlay.classList.add("open");
                document.body.style.overflow = "hidden";
                menuBar.classList.add('no-pointer');
                menuIcon.setAttribute("aria-expanded", "true");
                Array.from(hamburgerNav.children).forEach((el, i) => {
                    el.style.setProperty('--delay', `${0.1 + i * 0.08}s`);
                });
            }
        } catch (err) {
            console.error('[ERROR] menuIcon click handler:', err);
        }
    });
    overlay.addEventListener("click", () => {
        try {
            hamburgerNav.classList.remove("open");
            overlay.classList.remove("open");
            document.body.style.overflow = "";
            const menuBar = document.querySelector('.menu-bar');
            menuBar.classList.remove('no-pointer');
            menuIcon.setAttribute("aria-expanded", "false");
        } catch (err) {
            console.error('[ERROR] overlay click handler:', err);
        }
    });

    // Show/hide navs depending on screen size
    function handleNavVisibility() {
        try {
            if (window.innerWidth <= 900) {
                navDesktop.style.display = "none";
                navMobile.style.display = "block";
            } else {
                navDesktop.style.display = "block";
                navMobile.style.display = "none";
                hamburgerNav.classList.remove("open");
                overlay.classList.remove("open");
                document.body.style.overflow = "";
                menuIcon.setAttribute("aria-expanded", "false");
            }
        } catch (err) {
            console.error('[ERROR] handleNavVisibility:', err);
        }
    }
    window.addEventListener("resize", handleNavVisibility);
    handleNavVisibility();

    // Settings popup logic (shared for both icons)
    function updateGearIcon() {
        const isLight = readPreference("elhelper-mode") === "light";
        document.body.classList.toggle("light-mode", isLight);
        document.documentElement.classList.toggle("light-mode", isLight);
        const desktopGear = document.getElementById("settings-icon-desktop");
        const mobileGear = document.getElementById("settings-icon-mobile");
        if (desktopGear) {
            desktopGear.style.backgroundColor = isLight ? "#f1f1f5" : "#343440";
            desktopGear.style.color = isLight ? "#20202a" : "#f2f2f5";
            desktopGear.querySelector('.settings-icon-image')?.setAttribute('src', isLight ? '/images/gear-black.svg' : '/images/gear-white.svg');
        }
        navDesktop.style.backgroundColor = isLight ? "#fff" : "#282832";
        if (mobileGear) {
            mobileGear.style.backgroundColor = isLight ? "#f1f1f5" : "#343440";
            mobileGear.style.color = isLight ? "#20202a" : "#f2f2f5";
            mobileGear.querySelector('.settings-icon-image')?.setAttribute('src', isLight ? '/images/gear-black.svg' : '/images/gear-white.svg');
        }
        document.querySelectorAll('.theme-toggle').forEach((button) => {
            button.style.backgroundColor = isLight ? "#f1f1f5" : "#343440";
            button.style.color = isLight ? "#20202a" : "#f2f2f5";
        });
    }
    
    function updateMenuIcon() {
        const isLight = readPreference("elhelper-mode") === "light";
        menuIcon.style.backgroundImage = `url('/images/menu-${isLight ? 'black' : 'white'}.png')`;
        menuIcon.style.width = "40px";
        menuIcon.style.height = "40px";
        menuIcon.style.backgroundSize = "contain";
        menuIcon.style.backgroundRepeat = "no-repeat";
        menuIcon.style.backgroundColor = isLight ? "#cccccc" : "#282832";
    }
    
    updateMenuIcon();
    updateGearIcon();

    function applyThemeMode(isLight) {
        savePreference("elhelper-mode", isLight ? "light" : "dark");
        document.body.classList.toggle("light-mode", isLight);
        document.documentElement.classList.toggle("light-mode", isLight);
        updateMenuIcon();
        updateGearIcon();
        document.querySelectorAll('.theme-toggle').forEach((button) => {
            button.setAttribute('aria-pressed', String(isLight));
            button.dataset.theme = isLight ? 'light' : 'dark';
        });
    }

    document.querySelectorAll('.theme-toggle').forEach((button) => {
        button.setAttribute('aria-pressed', String(readPreference("elhelper-mode") === "light"));
        button.addEventListener('click', () => {
            button.blur();
            applyThemeMode(readPreference("elhelper-mode") !== "light");
        });
    });

    window.addEventListener("storage", (e) => {
        if (e.key === "elhelper-mode") {
            updateMenuIcon();
            updateGearIcon();
        }
    });
    document.getElementById("mode-switch")?.addEventListener("change", () => {
        updateMenuIcon();
        updateGearIcon();
    });

    function getSettingsHTML() {
        const savedLang = readPreference("elhelper-lang") || "en";
        const savedServer = getSavedServer();
        const serverProfile = serverProfiles[savedServer];
        const terminologyLanguage = getTerminologyLanguage(savedServer);
        const terminologyLanguages = serverProfile?.terminologyLanguages || [];
        const nerdMode = readPreference("elhelper-nerd-mode") === "true";
        
        return `
            <div class="settings-header">
                <span>${getUiText("settings.preferences", "Preferences")}</span>
                <small>${getUiText("settings.display_data", "Display &amp; data")}</small>
            </div>
            <div class="settings-section">
                <label for="lang-select">${getUiText("settings.language", "Language")}</label>
                <select id="lang-select">
                    <option value="en" ${savedLang === 'en' ? 'selected' : ''}>English</option>
                    <option value="es" disabled ${savedLang === 'es' ? 'selected' : ''}>Español (Incompleto)</option>
                    <!--
                    <option value="kr" disabled ${savedLang === 'kr' ? 'selected' : ''}>한국어</option>
                    <option value="jp" disabled ${savedLang === 'jp' ? 'selected' : ''}>日本語</option>
                    <option value="br" disabled ${savedLang === 'br' ? 'selected' : ''}>Português</option> -->
                </select>
            </div>
            <div class="settings-section">
                <label for="server-select">${getUiText("settings.server", "Server")}</label>
                <select id="server-select">
                    ${Object.entries(serverProfiles).map(([id, profile]) =>
                        `<option value="${id}" ${savedServer === id ? 'selected' : ''}>${profile.label}</option>`
                    ).join('')}
                </select>
            </div>
            <div class="settings-section" id="terminology-language-section" ${terminologyLanguages.length > 1 ? '' : 'hidden'}>
                <label for="terminology-language-select">${getUiText("settings.terminology_language", "Terminology Language")}</label>
                <select id="terminology-language-select">
                    ${terminologyLanguages.map((lang) =>
                        `<option value="${lang}" ${terminologyLanguage === lang ? 'selected' : ''}>${getUiText(`terminology_languages.${lang}`, terminologyLanguageNames[lang] || lang)}</option>`
                    ).join('')}
                </select>
            </div>
            <div class="settings-section settings-toggle-section">
                <div>
                    <label for="nerd-mode-switch">${getUiText("settings.nerd_mode", "Nerd Mode")}</label>
                    <small>${getUiText("settings.nerd_mode_description", "Detailed stat tables and advanced info")}</small>
                </div>
                <label class="switch">
                    <input type="checkbox" id="nerd-mode-switch" ${nerdMode ? 'checked' : ''}>
                    <span class="slider"></span>
                </label>
            </div>
        `;
    }

    function bindSettingsEvents(container) {
        const langSelect = container.querySelector("#lang-select");
        const serverSelect = container.querySelector("#server-select");
        const terminologyLanguageSection = container.querySelector("#terminology-language-section");
        const terminologyLanguageSelect = container.querySelector("#terminology-language-select");
        const modeSwitch = container.querySelector("#mode-switch");
        const nerdModeSwitch = container.querySelector("#nerd-mode-switch");

        function refreshTerminologyLanguageOptions(server, preferredLanguage) {
            const profile = serverProfiles[server];
            if (!profile || !terminologyLanguageSection || !terminologyLanguageSelect) return;

            const languages = profile.terminologyLanguages;
            const selectedLanguage = languages.includes(preferredLanguage)
                ? preferredLanguage
                : profile.defaultTerminologyLanguage;
            terminologyLanguageSelect.innerHTML = languages.map((lang) =>
                `<option value="${lang}">${getUiText(`terminology_languages.${lang}`, terminologyLanguageNames[lang] || lang)}</option>`
            ).join('');
            terminologyLanguageSelect.value = selectedLanguage;
            terminologyLanguageSection.hidden = languages.length < 2;
            savePreference("elhelper-terminology-lang", selectedLanguage);
        }

        function refreshCurrentContent() {
            window.translationManager?.applyTranslations();
            const openOverlay = document.getElementById('guide-modal-overlay');
            if (openOverlay) {
                const hash = window.location.hash.replace('#', '');
                if (hash && window.openGuide) window.openGuide(hash);
            }
        }
        
        if (langSelect) {
            langSelect.addEventListener("change", (e) => {
                const lang = e.target.value;
                if (window.translationManager) {
                    window.translationManager.switchLanguage(lang);
                }
                updateNavigationLabels();
            });
        }
        
        if (serverSelect) {
            serverSelect.addEventListener("change", (e) => {
                const server = e.target.value;
                savePreference("elhelper-server", server);
                refreshTerminologyLanguageOptions(
                    server,
                    readPreference("elhelper-terminology-lang")
                );
                window.location.reload();
            });
        }

        if (terminologyLanguageSelect) {
            terminologyLanguageSelect.addEventListener("change", (e) => {
                savePreference("elhelper-terminology-lang", e.target.value);
                refreshCurrentContent();
            });
        }
        
        if (modeSwitch) {
            modeSwitch.addEventListener("change", (e) => {
                const isLight = e.target.checked;
                savePreference("elhelper-mode", isLight ? "light" : "dark");
                if (isLight) {
                    document.body.classList.add("light-mode");
                } else {
                    document.body.classList.remove("light-mode");
                }
                updateMenuIcon();
                updateGearIcon();
            });
        }
        
        if (nerdModeSwitch) {
            nerdModeSwitch.addEventListener("change", (e) => {
                const enabled = e.target.checked;
                savePreference("elhelper-nerd-mode", enabled ? "true" : "false");
                
                // Re-open current guide to refresh tables
                const openOverlay = document.getElementById('guide-modal-overlay');
                if (openOverlay) {
                    const hash = window.location.hash.replace('#', '');
                    if (hash && window.openGuide) {
                        window.openGuide(hash);
                    }
                }
            });
        }
    }

    // SETTINGS POPUP PC ver.
    function showSettingsPopupPC() {
        const existing = document.getElementById("settings-popup");
        if (existing) {
            existing.remove();
            return;
        }
        
        const desktopIcon = document.getElementById("settings-icon-desktop");
        const popup = document.createElement("div");
        popup.id = "settings-popup";
        popup.innerHTML = getSettingsHTML();
        document.body.appendChild(popup);
        
        // Position popup
        const rect = desktopIcon.getBoundingClientRect();
        const popupWidth = 280;
        let left = rect.right - popupWidth - 8;
        let top = rect.bottom + 8;
        if (left < 8) left = 8;
        if (left + popupWidth > window.innerWidth - 8) left = window.innerWidth - popupWidth - 8;
        popup.style.position = "fixed";
        popup.style.left = `${left}px`;
        popup.style.top = `${top}px`;
        popup.style.maxHeight = "calc(100vh - 100px)";
        popup.style.overflowY = "auto";
        
        // Bind events
        bindSettingsEvents(popup);
    }

    // SETTINGS POPUP MOBILE ver.
    function toggleSettingsMenuMobile() {
        try {
            const hamburgerNav = document.getElementById("hamburger-nav");
            let settingsMenu = hamburgerNav.querySelector('.settings-menu');
            
            if (hamburgerNav.classList.contains("open") && !hamburgerNav.classList.contains("settings-open")) {
                hamburgerNav.classList.add("menu-slide-out");
                setTimeout(() => {
                    hamburgerNav.classList.remove("menu-slide-out");
                    hamburgerNav.classList.add("settings-open");
                    if (!settingsMenu) {
                        let menu = document.createElement("div");
                        menu.className = "settings-popup";
                        menu.innerHTML = getSettingsHTML();
                        hamburgerNav.appendChild(menu);
                        bindSettingsEvents(menu);
                    } else {
                        settingsMenu.style.display = 'flex';
                    }
                }, 350);
            } else if (hamburgerNav.classList.contains("settings-open")) {
                hamburgerNav.classList.add("menu-slide-in");
                setTimeout(() => {
                    hamburgerNav.classList.remove("settings-open");
                    hamburgerNav.classList.remove("menu-slide-in");
                    if (settingsMenu) settingsMenu.remove();
                }, 350);
            } else {
                hamburgerNav.classList.add("open");
                overlay.classList.add("open");
                document.body.style.overflow = "hidden";
                menuIcon.setAttribute("aria-expanded", "true");
                Array.from(hamburgerNav.children).forEach((el, i) => {
                    el.style.setProperty('--delay', `${0.1 + i * 0.08}s`);
                });
                setTimeout(() => {
                    try {
                        toggleSettingsMenuMobile();
                    } catch (err) {
                        console.error('[ERROR] setTimeout toggleSettingsMenuMobile:', err);
                    }
                }, 350);
            }
        } catch (err) {
            console.error('[ERROR] toggleSettingsMenuMobile:', err);
        }
    }

    // --- EVENT BINDINGS ---
    document.getElementById("settings-icon-desktop").addEventListener("click", (event) => {
        event.stopPropagation();
        try {
            if (window.innerWidth > 900) {
                showSettingsPopupPC();
            }
        } catch (err) {
            console.error('[ERROR] settings-icon-desktop click handler:', err);
        }
    });
    
    document.getElementById("settings-icon-mobile").addEventListener("click", (event) => {
        event.stopPropagation();
        try {
            if (window.innerWidth <= 900) {
                toggleSettingsMenuMobile();
            }
        } catch (err) {
            console.error('[ERROR] settings-icon-mobile click handler:', err);
        }
    });

    hamburgerNav.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            hamburgerNav.classList.remove("open");
            overlay.classList.remove("open");
            document.body.style.overflow = "";
            menuIcon.setAttribute("aria-expanded", "false");
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && hamburgerNav.classList.contains("open")) {
            hamburgerNav.classList.remove("open", "settings-open");
            overlay.classList.remove("open");
            document.body.style.overflow = "";
            menuIcon.setAttribute("aria-expanded", "false");
        }
    });

    // Close PC popup when clicking outside
    document.addEventListener("click", (e) => {
        const popup = document.getElementById("settings-popup");
        if (popup && !popup.contains(e.target) &&
            !document.getElementById("settings-icon-desktop").contains(e.target)) {
            popup.remove();
        }
    });

    function setCookiePreference(name, value) {
        document.cookie = `${name}=${encodeURIComponent(value)}; max-age=31536000; path=/; samesite=lax`;
    }

    function clearPreferenceCookies() {
        ['elhelper-mode', 'elhelper-lang', 'elhelper-server', 'elhelper-terminology-lang', 'elhelper-region', 'elhelper-nerd-mode', 'elhelper-cookie-consent']
            .forEach((name) => {
                document.cookie = `${name}=; max-age=0; path=/; samesite=lax`;
            });
    }

    function showCookieConsent() {
        if (readPreference("elhelper-cookie-consent")) return;

        const overlay = document.createElement("div");
        overlay.className = "cookie-consent-overlay";
        overlay.innerHTML = `
            <section class="cookie-consent" role="dialog" aria-modal="true" aria-labelledby="cookie-consent-title">
                <div>
                    <h2 id="cookie-consent-title">Cookie preferences</h2>
                    <p>We use storage to remember display preferences and keep this site working consistently.</p>
                </div>
                <div class="cookie-consent-actions">
                    <button type="button" class="cookie-consent-reject" data-cookie-choice="reject">Reject</button>
                    <button type="button" class="cookie-consent-necessary" data-cookie-choice="necessary">Only necessary</button>
                    <button type="button" class="cookie-consent-accept" data-cookie-choice="accept">Accept all</button>
                </div>
            </section>
        `;
        document.body.appendChild(overlay);

        overlay.querySelectorAll('[data-cookie-choice]').forEach((button) => {
            button.addEventListener('click', () => {
                const choice = button.dataset.cookieChoice;
                if (choice === 'accept') {
                    setCookiePreference('elhelper-cookie-consent', 'accept');
                    ['elhelper-mode', 'elhelper-lang', 'elhelper-server', 'elhelper-terminology-lang', 'elhelper-nerd-mode'].forEach((name) => {
                        const value = readPreference(name);
                        if (value !== null) setCookiePreference(name, value);
                    });
                } else if (choice === 'necessary') {
                    clearPreferenceCookies();
                    setCookiePreference('elhelper-cookie-consent', 'necessary');
                } else {
                    clearPreferenceCookies();
                    setCookiePreference('elhelper-cookie-consent', 'reject');
                }
                overlay.remove();
            });
        });
    }

    showCookieConsent();
});