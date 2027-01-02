import { data } from '/EHD.js';

// ============================================================
// DATA — Reforge Tables with specific Click counts (Pity)
// ============================================================

const ARMOR_DATA = {
    tenebrous: {
        label: 'Tenebrous',
        icon: '/images/teneico.webp',
        mat2: { id: 'tasma', label: 'Tasma Aura', icon: '/images/tasma.png' },
        mat1: { id: 'tenebrous', label: 'Tenebrous Aura', icon: '/images/teneaura.png' },
        weeklyMat: 'm1',
        stages: [
            { toLv: 1,  clicks: 2,   m2: 2000, m1: 15, crystals: 100, ed: 300000 },
            { toLv: 2,  clicks: 4,   m2: 2000, m1: 15, crystals: 100, ed: 300000 },
            { toLv: 3,  clicks: 5,   m2: 2000, m1: 15, crystals: 100, ed: 300000 },
            { toLv: 4,  clicks: 2,   m2: 2000, m1: 15, crystals: 100, ed: 300000 },
            { toLv: 5,  clicks: 4,   m2: 2000, m1: 15, crystals: 100, ed: 300000 },
            { toLv: 6,  clicks: 5,   m2: 2000, m1: 15, crystals: 100, ed: 300000 },
            { toLv: 7,  clicks: 2,   m2: 2000, m1: 15, crystals: 100, ed: 300000 },
            { toLv: 8,  clicks: 5,   m2: 2000, m1: 15, crystals: 100, ed: 300000 },
            { toLv: 9,  clicks: 7,   m2: 4000, m1: 15, crystals: 100, ed: 300000 },
            { toLv: 10, clicks: 4,   m2: 4000, m1: 30, crystals: 200, ed: 900000 },
            { toLv: 11, clicks: 5,   m2: 4000, m1: 30, crystals: 200, ed: 900000 },
            { toLv: 12, clicks: 7,   m2: 4000, m1: 30, crystals: 200, ed: 900000 },
            { toLv: 13, clicks: 7,   m2: 4000, m1: 30, crystals: 200, ed: 900000 },
            { toLv: 14, clicks: 10,  m2: 4000, m1: 30, crystals: 200, ed: 900000 },
            { toLv: 15, clicks: 14,  m2: 4000, m1: 30, crystals: 200, ed: 900000 },
            { toLv: 16, clicks: 14,  m2: 6000, m1: 45, crystals: 300, ed: 1800000 },
            { toLv: 17, clicks: 27,  m2: 6000, m1: 45, crystals: 300, ed: 1800000 },
            { toLv: 18, clicks: 53,  m2: 6000, m1: 45, crystals: 300, ed: 1800000 },
            { toLv: 19, clicks: 14,  m2: 6000, m1: 45, crystals: 300, ed: 1800000 },
            { toLv: 20, clicks: 35,  m2: 6000, m1: 45, crystals: 300, ed: 1800000 },
            { toLv: 21, clicks: 60,  m2: 6000, m1: 45, crystals: 300, ed: 1800000 }
        ]
    },
    exascale: {
        label: 'Exascale',
        icon: '/images/exaico.webp',
        mat2: { id: 'zetrium', label: 'Zetrium Steel', icon: '/images/zetrium.png' },
        mat1: { id: 'exikel', label: 'Refined Exikel', icon: '/images/exikel.png' },
        weeklyMat: 'm1',
        stages: [
            { toLv: 1,  clicks: 5,   m2: 2000, m1: 20, crystals: 100, ed: 300000 },
            { toLv: 2,  clicks: 10,  m2: 2000, m1: 20, crystals: 100, ed: 300000 },
            { toLv: 3,  clicks: 15,  m2: 2000, m1: 20, crystals: 100, ed: 300000 },
            { toLv: 4,  clicks: 5,   m2: 2000, m1: 20, crystals: 100, ed: 300000 },
            { toLv: 5,  clicks: 10,  m2: 2000, m1: 20, crystals: 100, ed: 300000 },
            { toLv: 6,  clicks: 15,  m2: 2000, m1: 20, crystals: 100, ed: 300000 },
            { toLv: 7,  clicks: 5,   m2: 2000, m1: 20, crystals: 100, ed: 300000 },
            { toLv: 8,  clicks: 15,  m2: 2000, m1: 20, crystals: 100, ed: 300000 },
            { toLv: 9,  clicks: 20,  m2: 2000, m1: 20, crystals: 100, ed: 300000 },
            { toLv: 10, clicks: 10,  m2: 4000, m1: 40, crystals: 200, ed: 900000 },
            { toLv: 11, clicks: 15,  m2: 4000, m1: 40, crystals: 200, ed: 900000 },
            { toLv: 12, clicks: 20,  m2: 4000, m1: 40, crystals: 200, ed: 900000 },
            { toLv: 13, clicks: 20,  m2: 4000, m1: 40, crystals: 200, ed: 900000 },
            { toLv: 14, clicks: 31,  m2: 4000, m1: 40, crystals: 200, ed: 900000 },
            { toLv: 15, clicks: 40,  m2: 4000, m1: 40, crystals: 200, ed: 900000 },
            { toLv: 16, clicks: 60,  m2: 6000, m1: 60, crystals: 300, ed: 1800000 },
            { toLv: 17, clicks: 100, m2: 6000, m1: 60, crystals: 300, ed: 1800000 },
            { toLv: 18, clicks: 180, m2: 6000, m1: 60, crystals: 300, ed: 1800000 },
            { toLv: 19, clicks: 80,  m2: 6000, m1: 60, crystals: 300, ed: 1800000 },
            { toLv: 20, clicks: 160, m2: 6000, m1: 60, crystals: 300, ed: 1800000 },
            { toLv: 21, clicks: 270, m2: 6000, m1: 60, crystals: 300, ed: 1800000 }
        ]
    },
    nebulonsuit: {
        label: 'Nebulon Suit',
        icon: '/images/nebico.webp',
        mat1: { id: 'methane', label: 'Methane Ampoule', icon: '/images/methane.png' },
        mat2: { id: 'metholone', label: 'Metholone', icon: '/images/metholone.png' },
        weeklyMat: 'm1',
        stages: [
            { toLv: 1,  clicks: 5,   m1: 20,  m2: 2000, crystals: 100, ed: 300000 },
            { toLv: 2,  clicks: 10,  m1: 20,  m2: 2000, crystals: 100, ed: 300000 },
            { toLv: 3,  clicks: 15,  m1: 20,  m2: 2000, crystals: 100, ed: 300000 },
            { toLv: 4,  clicks: 5,   m1: 20,  m2: 2000, crystals: 100, ed: 300000 },
            { toLv: 5,  clicks: 10,  m1: 20,  m2: 2000, crystals: 100, ed: 300000 },
            { toLv: 6,  clicks: 15,  m1: 20,  m2: 2000, crystals: 100, ed: 300000 },
            { toLv: 7,  clicks: 5,   m1: 20,  m2: 2000, crystals: 100, ed: 300000 },
            { toLv: 8,  clicks: 15,  m1: 20,  m2: 2000, crystals: 100, ed: 300000 },
            { toLv: 9,  clicks: 20,  m1: 20,  m2: 2000, crystals: 100, ed: 300000 },
            { toLv: 10, clicks: 10,  m1: 40,  m2: 4000, crystals: 200, ed: 900000 },
            { toLv: 11, clicks: 15,  m1: 40,  m2: 4000, crystals: 200, ed: 900000 },
            { toLv: 12, clicks: 20,  m1: 40,  m2: 4000, crystals: 200, ed: 900000 },
            { toLv: 13, clicks: 20,  m1: 40,  m2: 4000, crystals: 200, ed: 900000 },
            { toLv: 14, clicks: 31,  m1: 40,  m2: 4000, crystals: 200, ed: 900000 },
            { toLv: 15, clicks: 40,  m1: 40,  m2: 4000, crystals: 200, ed: 900000 },
            { toLv: 16, clicks: 60,  m1: 60,  m2: 6000, crystals: 300, ed: 1800000 },
            { toLv: 17, clicks: 100, m1: 60,  m2: 6000, crystals: 300, ed: 1800000 },
            { toLv: 18, clicks: 180, m1: 60,  m2: 6000, crystals: 300, ed: 1800000 },
            { toLv: 19, clicks: 80,  m1: 60,  m2: 6000, crystals: 300, ed: 1800000 },
            { toLv: 20, clicks: 160, m1: 60,  m2: 6000, crystals: 300, ed: 1800000 },
            { toLv: 21, clicks: 270, m1: 60,  m2: 6000, crystals: 300, ed: 1800000 }
        ]
    }
};

const FALLBACK = {
    'ui.armor': 'Armor',
    'ui.fee_discount': 'Fee Discount',
    'ui.durability': 'Durability',
    'ui.target_level': 'Target Level',
    'ui.material': 'Materials',
    'ui.reforge': 'Reforge',
    'ui.from': 'Level',
    'ui.to': 'To',
    'ui.amount': 'Amount',
    'ui.mat_crystals': 'Magic Crystals',
    'ui.mat_ed': 'ED',
    'ui.mat_chlorite': 'Chlorites',
    'ui.or': 'or',
    'ui.attempts': 'Attempts',
    'ui.reaches': 'Reaches',
    'ui.max': 'MAX'
};

const SETUP_COPY = {
    en: {
        savedSetups: 'Saved reforge setups',
        saveCurrent: 'Save current setup',
        setupLoaded: 'Setup loaded into the selected armor.',
        setupSaved: 'Setup saved.',
        setupUpdated: 'Saved setup updated from the current values.',
        setupPrompt: 'Name for this reforge setup:',
        defaultSetup: 'Saved setup',
        emptySetups: 'No saved reforge setups.',
        piece: 'Piece',
        loadSetup: 'Load',
        updateSetup: 'Update',
        removeSetup: 'Remove',
        removeSetupLabel: name => `Remove saved setup ${name}`
    },
    es: {
        savedSetups: 'Configuraciones de refinamiento guardadas',
        saveCurrent: 'Guardar configuración actual',
        setupLoaded: 'Configuración cargada en la armadura seleccionada.',
        setupSaved: 'Configuración guardada.',
        setupUpdated: 'Configuración guardada actualizada con los valores actuales.',
        setupPrompt: 'Nombre para esta configuración de refinamiento:',
        defaultSetup: 'Configuración guardada',
        emptySetups: 'No hay configuraciones de refinamiento guardadas.',
        piece: 'Pieza',
        loadSetup: 'Cargar',
        updateSetup: 'Actualizar',
        removeSetup: 'Eliminar',
        removeSetupLabel: name => `Eliminar configuración guardada ${name}`
    }
};

function setupText(key, ...args) {
    const language = window.translationManager?.currentLang || 'en';
    const value = SETUP_COPY[language === 'es' ? 'es' : 'en'][key];
    return typeof value === 'function' ? value(...args) : value;
}

function armorPieceName(index) {
    const language = window.translationManager?.currentLang === 'es' ? 'es' : 'en';
    const names = language === 'es'
        ? ['Parte superior', 'Parte inferior', 'Guantes', 'Botas']
        : ['Top', 'Bottom', 'Gloves', 'Shoes'];
    return names[index] || `${setupText('piece')} ${index + 1}`;
}

function t(path) {
    const keys = `system.simulator.reforge.${path}`.split('.');
    let node = data.translations;
    for (const k of keys) {
        if (!node || typeof node !== 'object' || !(k in node)) return FALLBACK[path] || path;
        node = node[k];
    }
    const lang = window.translationManager?.currentLang || 'en';
    const value = node[lang] || node.en || FALLBACK[path] || path;
    const manager = window.translationManager;
    return manager?.resolveTerminologyTokens(value, manager.findBaseObjectForKey(keys.join('.'))) ?? value;
}

const MAX_LV = 21;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fmt = (n) => Math.round(n).toLocaleString('en-US');
const SAVED_REFORGE_SETUPS_COOKIE = 'rc_saved_setups';
const CROSS_LOAD_ARMORS = new Set(['exascale', 'nebulonsuit']);

export function readSavedReforgeSetups() {
    const cookie = document.cookie.split('; ').find(part => part.startsWith(`${SAVED_REFORGE_SETUPS_COOKIE}=`));
    if (!cookie) return [];
    try {
        const parsed = JSON.parse(decodeURIComponent(cookie.slice(cookie.indexOf('=') + 1)));
        return Array.isArray(parsed)
            ? parsed.filter(entry => entry && typeof entry.id === 'string' && typeof entry.name === 'string' && entry.setup && typeof entry.setup === 'object')
            : [];
    } catch (error) {
        console.warn('Could not parse saved reforge setups.', error);
        return [];
    }
}

function writeSavedReforgeSetups(setups) {
    const encoded = encodeURIComponent(JSON.stringify(setups));
    document.cookie = `${SAVED_REFORGE_SETUPS_COOKIE}=${encoded}; path=/; max-age=31536000; SameSite=Lax`;
}

function validateReforgeSetup(setup) {
    if (!setup || typeof setup !== 'object' || !Array.isArray(setup.pieces)) {
        throw new Error('A reforge setup must include piece values.');
    }
}

export function saveReforgeSetup(name, setup) {
    const normalizedName = String(name || '').trim();
    if (!normalizedName) throw new Error('A reforge setup name is required.');
    validateReforgeSetup(setup);
    const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: normalizedName,
        setup
    };
    writeSavedReforgeSetups([...readSavedReforgeSetups(), entry]);
    return entry;
}

export function updateSavedReforgeSetup(id, setup) {
    if (typeof id !== 'string' || !id) throw new Error('A saved reforge setup ID is required.');
    validateReforgeSetup(setup);
    const setups = readSavedReforgeSetups();
    const index = setups.findIndex(entry => entry.id === id);
    if (index < 0) throw new Error(`Saved reforge setup "${id}" was not found.`);
    setups[index] = { ...setups[index], setup };
    writeSavedReforgeSetups(setups);
    return setups[index];
}

export function removeSavedReforgeSetup(id) {
    writeSavedReforgeSetups(readSavedReforgeSetups().filter(entry => entry.id !== id));
}

// ---------- Pure calculation helpers ----------
const emptyCost = () => ({ m1: 0, m2: 0, crystals: 0, ed: 0, clicks: 0 });

function addStage(cost, stage, clicks) {
    cost.m1 += stage.m1 * clicks;
    cost.m2 += stage.m2 * clicks;
    cost.crystals += stage.crystals * clicks;
    cost.ed += stage.ed * clicks;
    cost.clicks += clicks;
}

function costBetween(armorKey, from, to, startProgress = 0) {
    const cost = emptyCost();
    ARMOR_DATA[armorKey].stages.forEach(s => {
        if (s.toLv > from && s.toLv <= to) {
            const clicks = s.toLv === from + 1 ? s.clicks - startProgress : s.clicks;
            addStage(cost, s, clicks);
        }
    });
    return cost;
}

function reforgeClicksAt(armorKey, level) {
    return level >= MAX_LV ? 0 : ARMOR_DATA[armorKey].stages[level].clicks;
}

function addCost(target, source) {
    target.m1 += source.m1;
    target.m2 += source.m2;
    target.crystals += source.crystals;
    target.ed += source.ed;
    target.clicks += source.clicks;
}

function addMaterialAttempts(cost, stage, clicks, matKey) {
    cost[matKey] += stage[matKey] * clicks;
    cost.crystals += stage.crystals * clicks;
    cost.ed += stage.ed * clicks;
    cost.clicks += clicks;
}

function simulateMaterials(startingPieces, budgets) {
    const cost = emptyCost();
    const armorKeys = [...new Set(startingPieces.map(piece => piece.armor))];
    const pieceCounts = startingPieces.reduce((counts, piece) => {
        counts[piece.armor] = (counts[piece.armor] || 0) + 1;
        return counts;
    }, {});
    const remaining = Object.fromEntries(armorKeys.map(armorKey => {
        const budget = budgets[armorKey] || {};
        const count = pieceCounts[armorKey];
        return [armorKey, {
            m1: (Number(budget.m1) || 0) * count,
            m2: (Number(budget.m2) || 0) * count
        }];
    }));

    const pieces = startingPieces.map(start => {
        const stages = ARMOR_DATA[start.armor].stages;
        let level = start.level;
        let progress = start.progress;
        while (level < MAX_LV && progress >= stages[level].clicks) {
            progress -= stages[level].clicks;
            level++;
        }
        return { armor: start.armor, level, progress, clicks: 0 };
    });

    for (let threshold = 3; threshold <= MAX_LV; threshold += 3) {
        let madeProgress;
        do {
            madeProgress = false;
            for (const piece of pieces) {
                if (piece.level >= threshold) continue;

                const armor = ARMOR_DATA[piece.armor];
                const stages = armor.stages;
                const pieceRemaining = remaining[piece.armor];
                const weeklyKey = armor.weeklyMat;
                const otherKey = weeklyKey === 'm1' ? 'm2' : 'm1';
                const stage = stages[piece.level];
                const weeklyClicks = Math.min(
                    1,
                    Math.floor(pieceRemaining[weeklyKey] / stage[weeklyKey])
                );
                pieceRemaining[weeklyKey] -= weeklyClicks * stage[weeklyKey];
                addMaterialAttempts(cost, stage, weeklyClicks, weeklyKey);

                const otherClicks = Math.min(
                    1 - weeklyClicks,
                    Math.floor(pieceRemaining[otherKey] / stage[otherKey])
                );
                pieceRemaining[otherKey] -= otherClicks * stage[otherKey];
                addMaterialAttempts(cost, stage, otherClicks, otherKey);

                if (weeklyClicks + otherClicks === 0) continue;

                madeProgress = true;
                const attempts = weeklyClicks + otherClicks;
                piece.clicks += attempts;
                piece.progress += attempts;
                if (piece.progress >= stage.clicks) {
                    piece.level++;
                    piece.progress = 0;
                }
            }
        } while (madeProgress);
    }

    return { pieces, cost, remaining };
}

function chloritesNeeded(clicks, durability) {
    return clicks <= durability ? 0 : Math.ceil((clicks - durability) / 10);
}

// ---------- UI ----------

export function renderReforgeCalculator(container) {
    const state = {
        armor: 'tenebrous',
        mode: 'target',
        start: 0,
        target: MAX_LV,
        startProgress: 0,
        pieceCount: 1,
        differentLevels: false,
        pieceLevels: [0],
        pieceProgress: [0],
        pieceArmors: ['tenebrous'],
        materialBudgets: {
            tenebrous: { m1: 0, m2: 0 },
            exascale: { m1: 0, m2: 0 },
            nebulonsuit: { m1: 0, m2: 0 }
        },
        discount: 0,
        durability: 100
    };

    const root = document.createElement('div');
    root.className = 'rc-root';
    root.innerHTML = `
        <div class="rc-top">
            <div class="rc-armor">
                <div class="rc-select-wrap">
                    <select class="rc-ghost-select rc-armor-select" data-ref="armor" aria-label="${t('ui.armor')}"></select>
                </div>
                <div class="rc-icon-box"></div>
            </div>

            <div class="rc-center">
                <div class="rc-title">${t('ui.reforge')}</div>
                <div class="rc-range">
                    <div class="rc-field">
                        <span class="rc-label" data-ref="startLabel">${t('ui.from')}</span>
                        <div class="rc-level-controls" data-ref="startField">
                            <select class="rc-big-select" data-ref="start" aria-label="${t('ui.from')}"></select>
                            <select class="rc-pct-select" data-ref="startProgress" aria-label="Starting level progress"></select>
                        </div>
                    </div>

                    <div class="rc-field" data-ref="targetField">
                        <span class="rc-label">${t('ui.to')}</span>
                        <select class="rc-big-select" data-ref="target" aria-label="${t('ui.to')}"></select>
                    </div>

                    <div class="rc-field rc-mats-field" data-ref="matsField">
                        <div class="rc-material-budgets" data-ref="materialBudgets"></div>
                    </div>
                </div>
            </div>

            <div class="rc-tabs" role="tablist">
                <button type="button" class="rc-tab" data-mode="target">${t('ui.target_level')}</button>
                <button type="button" class="rc-tab" data-mode="mats">${t('ui.material')}</button>
            </div>
        </div>

        <div class="rc-piece-settings">
            <div class="rc-piece-count" role="group" aria-label="Number of pieces">
                <span class="rc-piece-label">Pieces</span>
                ${[1, 2, 3, 4].map(count => `
                    <button type="button" class="rc-piece-button${count === 1 ? ' active' : ''}"
                            data-piece-count="${count}" aria-pressed="${count === 1}">${count}</button>
                `).join('')}
            </div>
            <label class="rc-different-levels">
                <input type="checkbox" data-ref="differentLevels">
                <span>Different R-lv between pieces</span>
            </label>
            <div class="rc-piece-levels" data-ref="pieceLevels" hidden></div>
        </div>

        <div class="rc-summary" data-ref="summary"></div>
        <div class="rc-results" data-ref="results"></div>
        <div class="rc-attempts" data-ref="attempts"></div>

        <div class="rc-options">
            <label class="rc-option">
                <span>${t('ui.fee_discount')} (%)</span>
                <input type="number" min="0" max="10" class="rc-input" data-ref="discount" value="0">
            </label>
            <label class="rc-option">
                <span>${t('ui.durability')}</span>
                <input type="number" min="0" max="100" class="rc-input" data-ref="durability" value="100">
            </label>
        </div>
        <section class="rc-saved-setups" aria-label="${setupText('savedSetups')}">
            <div class="rc-saved-setups-heading">
                <h3>${setupText('savedSetups')}</h3>
                <button type="button" class="rc-save-setup" data-ref="saveSetup">${setupText('saveCurrent')}</button>
            </div>
            <p class="rc-save-status" data-ref="saveStatus" aria-live="polite"></p>
            <div class="rc-saved-setups-list" data-ref="savedSetups"></div>
        </section>
    `;
    container.appendChild(root);

    const $ = (name) => root.querySelector(`[data-ref="${name}"]`);
    const els = {
        armor: $('armor'), start: $('start'), target: $('target'),
        targetField: $('targetField'), matsField: $('matsField'),
        materialBudgets: $('materialBudgets'),
        startField: $('startField'), startLabel: $('startLabel'),
        startProgress: $('startProgress'),
        differentLevels: $('differentLevels'), pieceLevels: $('pieceLevels'),
        summary: $('summary'), results: $('results'), attempts: $('attempts'),
        discount: $('discount'), durability: $('durability'),
        icon: root.querySelector('.rc-icon-box'),
        tabs: root.querySelectorAll('.rc-tab'),
        pieceButtons: root.querySelectorAll('.rc-piece-button'),
        saveSetup: $('saveSetup'),
        saveStatus: $('saveStatus'),
        savedSetups: $('savedSetups')
    };

    // ---------- Option lists ----------
    Object.entries(ARMOR_DATA).forEach(([key, a]) => els.armor.add(new Option(a.label, key)));
    for (let i = 0; i <= MAX_LV; i++) els.start.add(new Option(i, i));

    function fillTargetOptions() {
        const startingLevels = state.differentLevels
            ? state.pieceLevels.slice(0, state.pieceCount)
            : [state.start];
        const activeLevels = startingLevels.filter(level => level < MAX_LV);
        els.target.innerHTML = '';
        if (!activeLevels.length) {
            state.target = MAX_LV;
            els.target.add(new Option(MAX_LV, MAX_LV));
            els.target.value = state.target;
            els.target.disabled = true;
            return;
        }
        els.target.disabled = false;
        const highestStart = Math.max(...activeLevels);
        for (let i = highestStart + 1; i <= MAX_LV; i++) els.target.add(new Option(i, i));
        state.target = clamp(state.target, highestStart + 1, MAX_LV);
        els.target.value = state.target;
    }

    function fillProgressOptions() {
        const maxClicks = reforgeClicksAt(state.armor, state.start);
        els.startProgress.innerHTML = '';
        for (let progressed = 0; progressed <= maxClicks; progressed++) {
            const pct = maxClicks ? (progressed / maxClicks) * 100 : 0;
            const digits = pct < 10 ? 2 : 1;
            const label = `${Number(pct.toFixed(digits))}%`;
            els.startProgress.add(new Option(maxClicks ? label : '0%', progressed));
        }
        state.startProgress = clamp(state.startProgress, 0, maxClicks);
        els.startProgress.value = state.startProgress;
        els.startProgress.disabled = maxClicks === 0;
    }

    function fillPieceLevelOptions() {
        state.pieceArmors = Array.from({ length: state.pieceCount }, (_, index) =>
            state.armor === 'nebulonsuit'
                ? (CROSS_LOAD_ARMORS.has(state.pieceArmors[index]) ? state.pieceArmors[index] : state.armor)
                : state.armor
        );
        state.pieceLevels = Array.from({ length: state.pieceCount }, (_, index) =>
            clamp(state.pieceLevels[index] ?? state.start, 0, MAX_LV)
        );
        state.pieceProgress = Array.from({ length: state.pieceCount }, (_, index) => {
            const maxProgress = reforgeClicksAt(state.pieceArmors[index], state.pieceLevels[index]);
            return clamp(state.pieceProgress[index] ?? 0, 0, maxProgress);
        });
        els.pieceLevels.replaceChildren();

        state.pieceLevels.forEach((level, index) => {
            const piece = document.createElement('div');
            piece.className = 'rc-piece-level';

            const caption = document.createElement('span');
            caption.textContent = armorPieceName(index);
            piece.appendChild(caption);

            if (state.pieceCount > 1 && state.armor === 'nebulonsuit') {
                const armorSelect = document.createElement('select');
                armorSelect.className = 'rc-piece-armor-select';
                armorSelect.setAttribute('aria-label', `${armorPieceName(index)} armor type`);
                for (const armorKey of CROSS_LOAD_ARMORS) {
                    armorSelect.add(new Option(ARMOR_DATA[armorKey].label, armorKey));
                }
                armorSelect.value = state.pieceArmors[index];
                armorSelect.addEventListener('change', event => {
                    state.pieceArmors[index] = event.target.value;
                    updateMaterialBudgetInputs();
                    calculate();
                });
                piece.appendChild(armorSelect);
            }

            if (!state.differentLevels) {
                els.pieceLevels.appendChild(piece);
                return;
            }

            const select = document.createElement('select');
            select.className = 'rc-big-select';
            select.dataset.pieceIndex = String(index);
            select.setAttribute('aria-label', `${armorPieceName(index)} starting reforge level`);
            for (let lv = 0; lv < MAX_LV; lv++) {
                select.add(new Option(lv, lv));
            }
            select.add(new Option(MAX_LV, MAX_LV));
            select.value = level;
            select.addEventListener('change', event => {
                state.pieceLevels[index] = parseInt(event.target.value, 10);
                state.pieceProgress[index] = 0;
                fillPieceLevelOptions();
                fillTargetOptions();
                calculate();
            });

            const progressSelect = document.createElement('select');
            progressSelect.className = 'rc-pct-select';
            progressSelect.setAttribute('aria-label', `${armorPieceName(index)} starting level progress`);
            const maxClicks = reforgeClicksAt(state.pieceArmors[index], level);
            for (let progressed = 0; progressed <= maxClicks; progressed++) {
                const pct = maxClicks ? (progressed / maxClicks) * 100 : 0;
                const digits = pct < 10 ? 2 : 1;
                progressSelect.add(new Option(maxClicks ? `${Number(pct.toFixed(digits))}%` : '0%', progressed));
            }
            progressSelect.value = state.pieceProgress[index];
            progressSelect.disabled = maxClicks === 0;
            progressSelect.addEventListener('change', event => {
                state.pieceProgress[index] = parseInt(event.target.value, 10);
                calculate();
            });

            piece.append(select, progressSelect);
            els.pieceLevels.appendChild(piece);
        });
    }

    function updatePieceLevelVisibility() {
        els.startField.style.display = state.differentLevels ? 'none' : '';
        const canChoosePieceArmor = state.pieceCount > 1 && state.armor === 'nebulonsuit';
        els.pieceLevels.hidden = !state.differentLevels && !canChoosePieceArmor;
    }

    function getStartingPieces() {
        return state.differentLevels
            ? state.pieceLevels.slice(0, state.pieceCount).map((level, index) => ({
                armor: state.pieceArmors[index],
                level,
                progress: state.pieceProgress[index] ?? 0
            }))
            : Array.from({ length: state.pieceCount }, (_, index) => ({
                armor: state.pieceArmors[index] || state.armor,
                level: state.start,
                progress: state.startProgress
            }));
    }

    function groupPieceResults(pieces) {
        const groups = new Map();
        const mixedArmors = new Set(pieces.map(piece => piece.armor)).size > 1;
        pieces.forEach((piece, index) => {
            const pct = piece.progress && ARMOR_DATA[piece.armor].stages[piece.level]
                ? (piece.progress / ARMOR_DATA[piece.armor].stages[piece.level].clicks) * 100
                : 0;
            const key = `${piece.armor}:${piece.level}:${pct.toFixed(1)}`;
            const group = groups.get(key) || { armor: piece.armor, level: piece.level, pct, indexes: [] };
            group.indexes.push(index + 1);
            groups.set(key, group);
        });

        return Array.from(groups.values()).map(group => {
            const typeLabel = mixedArmors ? ` (${ARMOR_DATA[group.armor].label})` : '';
            const pieceLabel = group.indexes.map(index => armorPieceName(index - 1)).join(', ') + typeLabel;
            const progressLabel = group.pct > 0
                ? ` + ${group.pct.toFixed(1)}% → ${group.level + 1}`
                : '';
            return `${pieceLabel}: Reforge ${group.level}${progressLabel}`;
        }).join('<br>');
    }

    function updateMaterialBudgetInputs() {
        const armorKeys = [...new Set(getStartingPieces().map(piece => piece.armor))];
        els.materialBudgets.replaceChildren();
        armorKeys.forEach(armorKey => {
            const armor = ARMOR_DATA[armorKey];
            const budget = state.materialBudgets[armorKey];
            const group = document.createElement('div');
            group.className = 'rc-material-budget-group';
            const heading = document.createElement('span');
            heading.className = 'rc-material-budget-title';
            heading.textContent = armor.label;
            group.appendChild(heading);

            [['m1', armor.mat1], ['m2', armor.mat2]].forEach(([key, material]) => {
                const label = document.createElement('label');
                label.className = 'rc-material-budget';
                const text = document.createElement('span');
                text.className = 'rc-label';
                text.textContent = material.label;
                const input = document.createElement('input');
                input.type = 'number';
                input.min = '0';
                input.step = '1';
                input.className = 'rc-input rc-input-wide';
                input.value = budget[key];
                input.setAttribute('aria-label', `${material.label} available per piece`);
                input.addEventListener('focus', () => input.select());
                input.addEventListener('input', event => {
                    budget[key] = Math.max(0, parseInt(event.target.value, 10) || 0);
                    calculate();
                });
                label.append(text, input);
                group.appendChild(label);
            });
            els.materialBudgets.appendChild(group);
        });
    }

    function updateIcon() {
        const a = ARMOR_DATA[state.armor];
        els.icon.innerHTML = '';
        const img = new Image();
        img.alt = a.label;
        img.src = a.icon;
        img.onerror = () => {
            els.icon.innerHTML = `<span class="rc-icon-fallback">${a.label[0]}</span>`;
        };
        els.icon.appendChild(img);
    }

    // ---------- Icon paths for static results ----------
    const ICONS = {
        crystals: '/images/magcryico.webp',
        ed: '/images/EDico.png',
        chlorite: '/images/chloico.webp'
    };

    // Renders a single result block with Icon and Value (Label removed, Icons make it clear)
    const item = (iconSrc, value, sub = false) => `
        <div class="rc-res-item${sub ? ' rc-res-sub' : ''}">
            <img src="${iconSrc}" class="rc-res-icon" onerror="this.style.display='none'">
            <span class="rc-res-val">${fmt(value)}</span>
        </div>`;

    const remainingItem = (material, value) => `
        <div class="rc-res-item rc-res-remaining">
            <img src="${material.icon}" class="rc-res-icon" onerror="this.style.display='none'">
            <div class="rc-res-col">
                <span class="rc-res-val">${fmt(value)}</span>
                <span class="rc-res-subtitle">${material.label} remaining</span>
            </div>
        </div>`;

    // ---------- Calculation + render ----------
    function calculate() {
        let cost;
        let summary = '';
        let materialsHtml = '';
        let pieceClickCounts = [];

        if (state.mode === 'target') {
            cost = emptyCost();
            const startingPieces = getStartingPieces();
            const materialCosts = {};
            startingPieces.forEach(start => {
                if (start.level >= MAX_LV) return;
                const pieceCost = costBetween(
                    start.armor,
                    start.level,
                    state.target,
                    start.progress
                );
                addCost(
                    cost,
                    pieceCost
                );
                materialCosts[start.armor] ||= emptyCost();
                addCost(materialCosts[start.armor], pieceCost);
                pieceClickCounts.push(pieceCost.clicks);
            });
            materialsHtml = Object.entries(materialCosts).map(([armorKey, armorCost]) => {
                const armor = ARMOR_DATA[armorKey];
                return `
                    <div class="rc-material-cost-group">
                        <span class="rc-material-budget-title">${armor.label}</span>
                        <div class="rc-material-cost-options">
                            ${item(armor.mat1.icon, armorCost.m1)}
                            <div class="rc-res-or">${t('ui.or')}</div>
                            ${item(armor.mat2.icon, armorCost.m2, true)}
                        </div>
                    </div>`;
            }).join('');
        } else {
            const sim = simulateMaterials(
                getStartingPieces(),
                state.materialBudgets
            );
            cost = sim.cost;
            pieceClickCounts = sim.pieces.map(piece => piece.clicks);
            summary = groupPieceResults(sim.pieces);
            if (sim.pieces.every(piece => piece.level >= MAX_LV)) {
                summary += `<br><span class="rc-pct">${t('ui.max')}</span>`;
            }
            Object.entries(sim.remaining).forEach(([armorKey, remaining]) => {
                const armor = ARMOR_DATA[armorKey];
                if (remaining.m1 > 0) materialsHtml += remainingItem(armor.mat1, remaining.m1);
                if (remaining.m2 > 0) materialsHtml += remainingItem(armor.mat2, remaining.m2);
            });
        }

        const ed = Math.floor(cost.ed * (1 - state.discount / 100));
        const chlorites = pieceClickCounts.reduce(
            (total, clicks) => total + chloritesNeeded(clicks, state.durability),
            0
        );

        els.summary.innerHTML = summary;
        els.summary.style.display = summary ? '' : 'none';

        // Append materials and the rest of the stats
        els.results.innerHTML = `
            ${materialsHtml}
            ${materialsHtml ? '<div class="rc-res-divider"></div>' : ''}
            ${item(ICONS.crystals, cost.crystals)}
            ${item(ICONS.ed, ed)}
            ${item(ICONS.chlorite, chlorites)}
        `;

        els.attempts.textContent = `${t('ui.attempts')}: ${fmt(cost.clicks)}`;
    }

    function refreshMode() {
        els.tabs.forEach(b => b.classList.toggle('active', b.dataset.mode === state.mode));
        
        // Hide target input if in mats mode
        els.targetField.style.display = state.mode === 'target' ? '' : 'none';
        els.startLabel.hidden = state.mode === 'mats' || state.differentLevels;
        updatePieceLevelVisibility();
        
        // Show material inputs only in materials mode.
        els.matsField.style.display = state.mode === 'mats' ? '' : 'none';
    }

    // ---------- Events ----------
    els.armor.addEventListener('change', e => {
        state.armor = e.target.value;
        state.startProgress = 0;
        state.pieceArmors = Array(state.pieceCount).fill(state.armor);
        updateIcon();
        fillProgressOptions();
        fillPieceLevelOptions();
        updateMaterialBudgetInputs();
        updatePieceLevelVisibility();
        calculate();
    });

    els.tabs.forEach(btn => btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        refreshMode();
        calculate();
    }));

    els.pieceButtons.forEach(button => button.addEventListener('click', () => {
        state.pieceCount = parseInt(button.dataset.pieceCount, 10);
        els.pieceButtons.forEach(pieceButton => {
            const isActive = pieceButton === button;
            pieceButton.classList.toggle('active', isActive);
            pieceButton.setAttribute('aria-pressed', String(isActive));
        });
        fillPieceLevelOptions();
        updateMaterialBudgetInputs();
        updatePieceLevelVisibility();
        fillTargetOptions();
        calculate();
    }));

    els.differentLevels.addEventListener('change', event => {
        state.differentLevels = event.target.checked;
        fillPieceLevelOptions();
        fillTargetOptions();
        updatePieceLevelVisibility();
        refreshMode();
        calculate();
    });

    els.start.addEventListener('change', e => {
        state.start = parseInt(e.target.value, 10);
        state.startProgress = 0;
        state.pieceLevels = Array(state.pieceCount).fill(state.start);
        state.pieceProgress = Array(state.pieceCount).fill(0);
        fillTargetOptions();
        fillProgressOptions();
        fillPieceLevelOptions();
        calculate();
    });

    els.target.addEventListener('change', e => {
        state.target = parseInt(e.target.value, 10);
        calculate();
    });

    els.startProgress.addEventListener('change', e => {
        state.startProgress = parseInt(e.target.value, 10);
        calculate();
    });

    els.discount.addEventListener('input', e => {
        state.discount = clamp(parseInt(e.target.value, 10) || 0, 0, 10);
        calculate();
    });

    els.durability.addEventListener('input', e => {
        state.durability = clamp(parseInt(e.target.value, 10) || 0, 0, 100);
        calculate();
    });

    root.querySelectorAll('.rc-input').forEach(inp =>
        inp.addEventListener('focus', () => inp.select()));

    function currentSetupSnapshot() {
        const pieces = getStartingPieces().map(piece => {
            const clicks = reforgeClicksAt(piece.armor, piece.level);
            return {
                armor: piece.armor,
                level: piece.level,
                progress: piece.progress,
                percent: clicks ? Number(((piece.progress / clicks) * 100).toFixed(1)) : 0
            };
        });
        return {
            armor: state.armor,
            mode: state.mode,
            start: state.start,
            target: state.target,
            startProgress: state.startProgress,
            pieceCount: state.pieceCount,
            differentLevels: state.differentLevels,
            pieces,
            materialBudgets: JSON.parse(JSON.stringify(state.materialBudgets)),
            m1Mats: state.materialBudgets[state.armor].m1,
            m2Mats: state.materialBudgets[state.armor].m2,
            discount: state.discount,
            durability: state.durability
        };
    }

    function loadSetup(setup) {
        if (!Object.prototype.hasOwnProperty.call(ARMOR_DATA, setup.armor)) return;
        const loadedPieces = Array.isArray(setup.pieces) ? setup.pieces.slice(0, 4) : [];
        const pieceCount = clamp(Number(setup.pieceCount) || loadedPieces.length || 1, 1, 4);
        const canLoadAcrossArmors = state.armor === 'nebulonsuit' && CROSS_LOAD_ARMORS.has(setup.armor);
        const targetArmor = canLoadAcrossArmors ? state.armor : setup.armor;
        const hasPieceArmors = loadedPieces.some(piece => Object.prototype.hasOwnProperty.call(ARMOR_DATA, piece.armor));
        const sourceArmorFor = piece => Object.prototype.hasOwnProperty.call(ARMOR_DATA, piece.armor)
            ? piece.armor
            : setup.armor;
        const pieceProgressRatio = (piece, level, sourceArmor) => {
            if (level >= MAX_LV) return 0;
            if (piece.percent !== undefined && piece.percent !== null && Number.isFinite(Number(piece.percent))) {
                return clamp(Number(piece.percent), 0, 100) / 100;
            }
            const sourceClicks = reforgeClicksAt(sourceArmor, level);
            const sourceProgress = Number(piece.progress);
            return Number.isFinite(sourceProgress)
                ? clamp(sourceProgress, 0, sourceClicks) / sourceClicks
                : 0;
        };
        state.armor = targetArmor;
        state.mode = setup.mode === 'mats' ? 'mats' : 'target';
        state.pieceCount = pieceCount;
        state.differentLevels = typeof setup.differentLevels === 'boolean'
            ? setup.differentLevels
            : loadedPieces.length > 1;
        state.pieceArmors = Array.from({ length: pieceCount }, (_, index) => {
            const piece = loadedPieces[index] || {};
            const savedArmor = sourceArmorFor(piece);
            if (targetArmor !== 'nebulonsuit') return targetArmor;
            if (hasPieceArmors) return CROSS_LOAD_ARMORS.has(savedArmor) ? savedArmor : targetArmor;
            return targetArmor;
        });
        state.pieceLevels = Array.from({ length: pieceCount }, (_, index) =>
            clamp(Number(loadedPieces[index]?.level) || 0, 0, MAX_LV)
        );
        state.pieceProgress = state.pieceLevels.map((level, index) => {
            const piece = loadedPieces[index] || {};
            const sourceArmor = sourceArmorFor(piece);
            const targetPieceArmor = state.pieceArmors[index];
            const maxProgress = reforgeClicksAt(targetPieceArmor, level);
            const convertsArmor = sourceArmor !== targetPieceArmor &&
                CROSS_LOAD_ARMORS.has(sourceArmor) && CROSS_LOAD_ARMORS.has(targetPieceArmor);
            if (convertsArmor) {
                return Math.round(pieceProgressRatio(piece, level, sourceArmor) * maxProgress);
            }
            if (piece.progress !== undefined && piece.progress !== null && Number.isFinite(Number(piece.progress))) {
                return clamp(Number(piece.progress), 0, maxProgress);
            }
            return Math.round(pieceProgressRatio(piece, level, sourceArmor) * maxProgress);
        });
        const savedStart = Number(setup.start);
        state.start = clamp(Number.isFinite(savedStart) ? savedStart : state.pieceLevels[0], 0, MAX_LV);
        const savedStartProgress = Number(setup.startProgress);
        const startPiece = loadedPieces[0] || {};
        const startSourceArmor = sourceArmorFor(startPiece);
        const startTargetArmor = state.pieceArmors[0] || targetArmor;
        const startMaxProgress = reforgeClicksAt(startTargetArmor, state.start);
        const convertsStartArmor = startSourceArmor !== startTargetArmor &&
            CROSS_LOAD_ARMORS.has(startSourceArmor) && CROSS_LOAD_ARMORS.has(startTargetArmor);
        if (convertsStartArmor) {
            const sourceClicks = reforgeClicksAt(startSourceArmor, state.start);
            const progressRatio = loadedPieces.length
                ? pieceProgressRatio(startPiece, state.start, startSourceArmor)
                : Number.isFinite(savedStartProgress)
                    ? (sourceClicks ? clamp(savedStartProgress, 0, sourceClicks) / sourceClicks : 0)
                    : 0;
            state.startProgress = Math.round(progressRatio * startMaxProgress);
        } else {
            state.startProgress = clamp(
                Number.isFinite(savedStartProgress) ? savedStartProgress : 0,
                0,
                startMaxProgress
            );
        }
        const savedTarget = Number(setup.target);
        state.target = clamp(Number.isFinite(savedTarget) ? savedTarget : MAX_LV, 1, MAX_LV);
        const defaults = {
            tenebrous: { m1: 0, m2: 0 },
            exascale: { m1: 0, m2: 0 },
            nebulonsuit: { m1: 0, m2: 0 }
        };
        Object.keys(defaults).forEach(armorKey => {
            const savedBudget = setup.materialBudgets?.[armorKey] || {};
            defaults[armorKey] = {
                m1: Math.max(0, Number(savedBudget.m1) || 0),
                m2: Math.max(0, Number(savedBudget.m2) || 0)
            };
        });
        if (!setup.materialBudgets) {
            defaults[setup.armor] = {
                m1: Math.max(0, Number(setup.m1Mats) || 0),
                m2: Math.max(0, Number(setup.m2Mats) || 0)
            };
        }
        state.materialBudgets = defaults;
        const savedDiscount = Number(setup.discount);
        state.discount = clamp(Number.isFinite(savedDiscount) ? savedDiscount : 0, 0, 10);
        const savedDurability = Number(setup.durability);
        state.durability = clamp(Number.isFinite(savedDurability) ? savedDurability : 100, 0, 100);
        els.armor.value = state.armor;
        els.start.value = state.start;
        els.discount.value = state.discount;
        els.durability.value = state.durability;
        els.differentLevels.checked = state.differentLevels;
        els.pieceButtons.forEach(button => {
            const active = Number(button.dataset.pieceCount) === state.pieceCount;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        fillProgressOptions();
        fillPieceLevelOptions();
        updateMaterialBudgetInputs();
        fillTargetOptions();
        els.startProgress.value = state.startProgress;
        updateIcon();
        refreshMode();
        calculate();
        els.saveStatus.textContent = setupText('setupLoaded');
    }

    function savedPiecesSummary(setup) {
        if (!Array.isArray(setup.pieces) || !setup.pieces.length) return '';
        const pieceArmors = setup.pieces.map(piece =>
            Object.prototype.hasOwnProperty.call(ARMOR_DATA, piece.armor) ? piece.armor : setup.armor
        );
        const mixedArmors = new Set(pieceArmors).size > 1;
        return setup.pieces.map((piece, index) => {
            const level = Number(piece.level);
            const levelText = Number.isFinite(level) ? `R${level}` : 'R—';
            let percent = Number(piece.percent);
            if (!Number.isFinite(percent)) {
                const progress = Number(piece.progress);
                const armor = ARMOR_DATA[pieceArmors[index]];
                if (Number.isFinite(progress) && armor && Number.isFinite(level)) {
                    const clicks = armor.stages[level]?.clicks;
                    percent = clicks ? (progress / clicks) * 100 : NaN;
                }
            }
            const progressText = Number.isFinite(percent) ? ` - ${Number(percent.toFixed(1))}%` : '';
            const armorText = mixedArmors ? ` (${ARMOR_DATA[pieceArmors[index]].label})` : '';
            return `${armorPieceName(index)}${armorText}: ${levelText}${progressText}`;
        }).join(' - ');
    }

    function renderSavedSetups() {
        els.savedSetups.replaceChildren();
        const setups = readSavedReforgeSetups();
        if (!setups.length) {
            const empty = document.createElement('p');
            empty.textContent = setupText('emptySetups');
            els.savedSetups.appendChild(empty);
            return;
        }
        setups.forEach(entry => {
            const row = document.createElement('div');
            row.className = 'rc-saved-setup';
            const info = document.createElement('div');
            info.className = 'rc-saved-setup-info';
            const name = document.createElement('strong');
            name.textContent = entry.name;
            const armor = document.createElement('span');
            const pieceArmors = new Set((entry.setup.pieces || []).map(piece =>
                Object.prototype.hasOwnProperty.call(ARMOR_DATA, piece.armor) ? piece.armor : entry.setup.armor
            ));
            armor.textContent = pieceArmors.size > 1
                ? [...pieceArmors].map(armorKey => ARMOR_DATA[armorKey].label).join(' + ')
                : ARMOR_DATA[entry.setup.armor]?.label || entry.setup.armor || '';
            info.append(name, armor);
            const pieces = document.createElement('p');
            pieces.className = 'rc-saved-setup-pieces';
            pieces.textContent = savedPiecesSummary(entry.setup);
            const actions = document.createElement('div');
            actions.className = 'rc-saved-setup-actions';
            const load = document.createElement('button');
            load.type = 'button';
            load.textContent = setupText('loadSetup');
            load.addEventListener('click', () => loadSetup(entry.setup));
            const update = document.createElement('button');
            update.type = 'button';
            update.textContent = setupText('updateSetup');
            update.addEventListener('click', () => {
                updateSavedReforgeSetup(entry.id, currentSetupSnapshot());
                els.saveStatus.textContent = setupText('setupUpdated');
                renderSavedSetups();
            });
            const remove = document.createElement('button');
            remove.type = 'button';
            remove.textContent = setupText('removeSetup');
            remove.setAttribute('aria-label', setupText('removeSetupLabel', entry.name));
            remove.addEventListener('click', () => {
                removeSavedReforgeSetup(entry.id);
                renderSavedSetups();
            });
            actions.append(load, update, remove);
            row.append(info, pieces, actions);
            els.savedSetups.appendChild(row);
        });
    }

    els.saveSetup.addEventListener('click', () => {
        const name = window.prompt(setupText('setupPrompt'), setupText('defaultSetup'));
        if (!name?.trim()) return;
        saveReforgeSetup(name, currentSetupSnapshot());
        els.saveStatus.textContent = setupText('setupSaved');
        renderSavedSetups();
    });

    // ---------- Init ----------
    els.start.value = state.start;
    fillTargetOptions();
    fillProgressOptions();
    fillPieceLevelOptions();
    updateMaterialBudgetInputs();
    updatePieceLevelVisibility();
    updateIcon();
    refreshMode();
    calculate();
    renderSavedSetups();

    return root;
}