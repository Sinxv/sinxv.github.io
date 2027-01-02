import { data } from '/EHD.js';
import { initConceptTriggers, initTableNotes } from '/data.js';
import { guideData } from '/guide-data.js';
import { renderStatChangeCalculator } from '/scc.js';
import { renderParrySimulator } from '/ps.js';
import { renderRadioSimulator } from '/rs.js';
import { renderReforgeCalculator } from '/rc.js';
import { renderERPCalculator } from '/ec.js';
import { renderCritCalculator } from '/cc.js';

const GUIDE_OVERLAY_ID = 'guide-modal-overlay';
const GUIDE_MODAL_ID = 'guide-modal';
const CALCULATOR_OVERLAY_ID = 'calculator-modal-overlay';
const CALCULATOR_MODAL_ID = 'calculator-modal';
const BUTTON_LABEL_KEY = 'general.open_guide';
const CATEGORY_ORDER = ['system', 'raid', 'misc', 'tips'];
const CATEGORY_LABELS = {
    system: 'System Explanation',
    raid: 'Raid Guides',
    misc: 'Miscellaneous',
    tips: 'Tips & Tricks'
};
const RAID_ORDER = ['Rosso','Berthe','Abyss','Serpentium','Doom Aporia','Nebulon']
let lastGuideTrigger = null;

// ============================================================
// RAID COLOR THEMING
// ============================================================
const RAID_COLOR_MAP = {
    'Rosso': 'color-red',
    'Berthe': 'color-yellow',
    'Abyss': 'color-purple',
    'Serpentium': 'color-yellow',
    'Doom Aporia': 'color-blue',
    'Nebulon': 'color-mint',
    // Add more as needed
    'Other': 'color-yellow',
    'Miscellaneous': 'color-yellow'
};

function getRaidColorClass(entry) {
    if (!entry || !entry.belongsto) return 'color-yellow';
    return RAID_COLOR_MAP[entry.belongsto] || 'color-yellow';
}

function applyRaidColorTheme(entry) {
    // Remove any existing color classes
    const colorClasses = ['color-red', 'color-blue', 'color-mint', 'color-purple', 'color-pink', 'color-darkblue', 'color-yellow'];
    document.body.classList.remove(...colorClasses);
    
    // Apply the new color class
    const colorClass = getRaidColorClass(entry);
    document.body.classList.add(colorClass);
}

function resetRaidColorTheme() {
    const colorClasses = ['color-red', 'color-blue', 'color-mint', 'color-purple', 'color-pink', 'color-darkblue', 'color-yellow'];
    document.body.classList.remove(...colorClasses);
}

function getCurrentLang() {
    return window.translationManager?.currentLang || localStorage.getItem('elhelper-lang') || 'en';
}

function getTranslationObject(key, warnOnMissing = true) {
    if (!key) return null;
    const keys = key.split('.');
    let node = data.translations;

    for (const part of keys) {
        if (!node || typeof node !== 'object' || !(part in node)) {
            if (warnOnMissing) {
                console.warn(`Guide manager translation key not found: ${key}`);
            }
            return null;
        }
        node = node[part];
    }
    return node;
}

function getLocalizedValue(value, terminologyContext = null) {
    const lang = getCurrentLang();

    if (value === null || value === undefined) {
        return '';
    }

    if (typeof value === 'string') {
        return window.translationManager?.resolveTerminologyTokens(value, terminologyContext) ?? value;
    }

    if (Array.isArray(value)) {
        return value.flatMap(item => {
            const resolved = getLocalizedValue(item, terminologyContext);
            return Array.isArray(resolved) ? resolved : [resolved];
        });
    }

    if (typeof value === 'object') {
        const scope = value.terminology ? value : terminologyContext;
        // Normal language fallback
        if (Object.prototype.hasOwnProperty.call(value, lang)) {
            return getLocalizedValue(value[lang], scope);
        }
        if (Object.prototype.hasOwnProperty.call(value, 'en')) {
            return getLocalizedValue(value.en, scope);
        }
        return Object.values(value).flatMap(item => {
            const resolved = getLocalizedValue(item, scope);
            return Array.isArray(resolved) ? resolved : [resolved];
        });
    }

    return String(value);
}

function getTranslation(key) {
    const obj = getTranslationObject(key);
    const value = getLocalizedValue(obj);
    if (Array.isArray(value)) {
        return value.join(' ');
    }
    return value;
}

function getMultiline(key) {
    const obj = getTranslationObject(key);
    const value = getLocalizedValue(obj);
    return Array.isArray(value) ? value : value ? [value] : [];
}

function createElement(tag, attributes = {}, children = []) {
    const element = document.createElement(tag);
    Object.entries(attributes).forEach(([name, value]) => {
        if (name === 'class') {
            element.className = value;
        } else if (name === 'dataset') {
            Object.entries(value).forEach(([dataKey, dataValue]) => {
                element.dataset[dataKey] = dataValue;
            });
        } else if (name === 'html' && value !== null && value !== undefined) {
            element.innerHTML = value;
        } else if (value !== null && value !== undefined) {
            element.setAttribute(name, value);
        }
    });

    children.flat().forEach(child => {
        if (child instanceof Node) {
            element.appendChild(child);
        } else if (child !== null && child !== undefined) {
            element.appendChild(document.createTextNode(String(child)));
        }
    });

    return element;
}

function getRenderedText(text, baseObject = null) {
    const raw = String(text === null || text === undefined ? '' : text);
    if (window.translationManager?.renderWithBase) {
        return window.translationManager.renderWithBase(raw, baseObject);
    }
    if (window.translationManager?.renderRichText) {
        return window.translationManager.renderRichText(raw);
    }
    return raw;
}

function createFragmentFromHtml(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    return document.importNode(template.content, true);
}

function renderParagraphElements(value, baseObject = null) {
    const resolved = getLocalizedValue(value, baseObject);
    const lines = Array.isArray(resolved) ? resolved : [resolved];
    return lines.flatMap(line => {
        const rendered = getRenderedText(line, baseObject);
        if (!rendered) {
            return [];
        }

        const isBlockContent = /<(table|thead|tbody|tfoot|tr|td|th|img|audio|video|figure|abbr|figcaption|div|section|article|ul|ol|iframe|h[1-6])\b/i.test(rendered);
        if (isBlockContent) {
            return Array.from(createFragmentFromHtml(rendered).childNodes);
        }

        return [createElement('p', { html: rendered })];
    });
}

function renderGroupTitle(title) {
    if (!title) return null;
    return createElement('div', { class: 'guide-group-title' }, [title]);
}

const MECH_KNOWN_KEYS = new Set([
    'name', 'forcedat', 'description', 'note', 'concepts',
    'derivated_mechs', 'alt', 'img', 'vid', 'ico',
    'variants', 'inlineOnly', 'derivationClass', 'separation'
]);
const CONCEPT_KNOWN_KEYS = new Set(['name', 'title', 'description', 'img', 'variants', 'inlineOnly']);

function isLangLeaf(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return false;
    }
    return Object.prototype.hasOwnProperty.call(value, 'en');
}

function renderMechanicEntry(item) {
    const wrapper = createElement('div', { class: 'mech' }, []);

    if (item.vid) {
        const videoEl = renderVideoElement(item.vid);
        if (videoEl) wrapper.appendChild(videoEl);
    }

    const nameText = getLocalizedValue(item.name, item);
    if (nameText) {
        // Ensure nameText is a string before calling toLowerCase
        const nameStr = Array.isArray(nameText) ? nameText.join(' ') : String(nameText);
        const anchorId = nameStr.toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
        wrapper.id = anchorId;
        
        const nameWrapper = createElement('div', { class: 'mechname-wrapper' }, []);
        const renderedName = getRenderedText(nameStr, item);
        const nameEl = createElement('div', { class: 'mechname', html: renderedName }, []);
        nameWrapper.appendChild(nameEl);
        
        const statusIcons = renderStatusIcons(item, true);
        statusIcons.forEach(icon => nameWrapper.appendChild(icon));
        
        wrapper.appendChild(nameWrapper);
    }

    if (item.forcedat) {
        wrapper.appendChild(createElement('div', { class: 'mechforcedat' }, [getLocalizedValue(item.forcedat, item)]));
    }

    if (item.description) {
        renderParagraphElements(item.description, item).forEach(el => wrapper.appendChild(el));
    }

    // Variants section
    if (item.variants) {
        const variantsSection = renderVariantsSection(item.variants);
        if (variantsSection) wrapper.appendChild(variantsSection);
    }

    if (item.note) {
        renderParagraphElements(item.note, item).forEach(el => {
            el.classList.add('mechnote');
            wrapper.appendChild(el);
        });
    }

    if (item.concepts) {
        wrapper.appendChild(createElement('div', { class: 'concept' }));
        Object.values(item.concepts).forEach(concept => {
            if (concept.title) {
                wrapper.appendChild(createElement('div', { class: 'ctitle' }, [getLocalizedValue(concept.title, concept)]));
            }
            if (concept.description) {
                renderParagraphElements(concept.description, concept).forEach(el => wrapper.appendChild(el));
            }
        });
    }

    if (item.img && !item.inlineOnly) {
        const hasBlockLayers =
            (Array.isArray(item.img.primary) && item.img.primary.length) ||
            (Array.isArray(item.img.secondary) && item.img.secondary.length) ||
            (Array.isArray(item.img.tertiary) && item.img.tertiary.length);

        if (hasBlockLayers) {
            const mechImgWrapper = createElement('div', { class: 'mech-image-wrapper' }, []);
            renderGenericValue(mechImgWrapper, 'img', item.img);
            wrapper.appendChild(mechImgWrapper);
        }
    }

    if (item.derivated_mechs) {
        Object.values(item.derivated_mechs).forEach(derived => {
            const derivedWrapper = createElement('div', { class: 'concept' }, []);
            derivedWrapper.appendChild(renderMechanicEntry(derived));
            wrapper.appendChild(derivedWrapper);
        });
    }

    if (item.alt) {
        Object.values(item.alt).forEach(altEntry => {
            const altWrapper = createElement('div', { class: 'concept' }, []);
            altWrapper.appendChild(renderMechanicEntry(altEntry));
            wrapper.appendChild(altWrapper);
        });
    }

    Object.entries(item).forEach(([key, value]) => {
    if (MECH_KNOWN_KEYS.has(key) || key === 'variants' || MECH_STATUS_CONFIG[key] || !value || typeof value !== 'object') {
        return;
    }

    if (isLangLeaf(value)) {
        renderParagraphElements(value, item).forEach(el => wrapper.appendChild(el));
    } else if (value.name && !value.description && !value.forcedat) {
        // Simple nested object with just a name - treat as concept
        const derivedWrapper = createElement('div', { class: 'concept' }, []);
        derivedWrapper.appendChild(renderMechanicEntry(value));
        wrapper.appendChild(derivedWrapper);
    } else {
        // Has name + description/forcedat - render as styled sub-mech
        let subClass = 'concept sub-mech';
        
        // Check for derivation class
        if (value.derivationClass) {
            subClass += ` ${value.derivationClass}`;
        }
        
        const subWrapper = createElement('div', { class: subClass }, []);
        
        // Add ico BEFORE title if present
        if (value.ico) {
            const icoWrapper = createElement('div', { class: 'mech-ico-wrapper' }, []);
            renderGenericValue(icoWrapper, 'img', value.ico);
            subWrapper.appendChild(icoWrapper);
        }
        
        // Add the name as a ctitle
        const nameText = getLocalizedValue(value.name, value);
        if (nameText) {
            subWrapper.appendChild(createElement('div', { class: 'ctitle' }, [nameText]));
        }
        
        // Add forcedat if present
        if (value.forcedat) {
            subWrapper.appendChild(createElement('div', { class: 'mechforcedat' }, [getLocalizedValue(value.forcedat, value)]));
        }
        
        if (value.description) {
            renderParagraphElements(value.description, value).forEach(el => subWrapper.appendChild(el));
        }
        if (value.note) {
            renderParagraphElements(value.note, value).forEach(el => {
                el.classList.add('mechnote');
                subWrapper.appendChild(el);
            });
        }
        
        // Add img if present
        if (value.img) {
            const hasBlockLayers =
                (Array.isArray(value.img.primary) && value.img.primary.length) ||
                (Array.isArray(value.img.secondary) && value.img.secondary.length) ||
                (Array.isArray(value.img.tertiary) && value.img.tertiary.length) ||
                (value.img.icoBlock === true && Array.isArray(value.img.ico) && value.img.ico.length);

            if (hasBlockLayers) {
                const mechImgWrapper = createElement('div', { class: 'mech-image-wrapper' }, []);
                renderGenericValue(mechImgWrapper, 'img', value.img);
                subWrapper.appendChild(mechImgWrapper);
            }
        }
        
        // Add vid if present
        if (value.vid) {
            const videoEl = renderVideoElement(value.vid);
            if (videoEl) subWrapper.appendChild(videoEl);
        }
        
        // Add variants if present
        if (value.variants) {
            const variantsSection = renderVariantsSection(value.variants);
            if (variantsSection) subWrapper.appendChild(variantsSection);
        }
        
        wrapper.appendChild(subWrapper);
    }
});
    return wrapper;
}

function renderConceptEntry(concept) {
    const wrapper = createElement('div', { class: 'concept' }, []);

    // Check for derivation class
    if (concept.derivationClass) {
        wrapper.classList.add(concept.derivationClass);
        wrapper.classList.add('sub-mech');
    }

    // Add ico BEFORE title if present
    if (concept.ico) {
        const icoWrapper = createElement('div', { class: 'mech-ico-wrapper' }, []);
        renderGenericValue(icoWrapper, 'img', concept.ico);
        wrapper.appendChild(icoWrapper);
    }

    const titleText = getLocalizedValue(concept.title || concept.name, concept);
    if (titleText) {
        wrapper.appendChild(createElement('div', { class: 'ctitle' }, [titleText]));
    }

    if (concept.description) {
        renderParagraphElements(concept.description, concept).forEach(el => wrapper.appendChild(el));
    }

    // Handle img inside concepts
    if (concept.img && !concept.inlineOnly) {
        const hasBlockLayers =
            (Array.isArray(concept.img.primary) && concept.img.primary.length) ||
            (Array.isArray(concept.img.secondary) && concept.img.secondary.length) ||
            (Array.isArray(concept.img.tertiary) && concept.img.tertiary.length);

        if (hasBlockLayers) {
            const conceptImgWrapper = createElement('div', { class: 'mech-image-wrapper' }, []);
            renderGenericValue(conceptImgWrapper, 'img', concept.img);
            wrapper.appendChild(conceptImgWrapper);
        }
    }

    // Handle vid inside concepts
    if (concept.vid) {
        const videoEl = renderVideoElement(concept.vid);
        if (videoEl) wrapper.appendChild(videoEl);
    }

    // Variants inside concepts
    if (concept.variants) {
        const variantsSection = renderVariantsSection(concept.variants);
        if (variantsSection) wrapper.appendChild(variantsSection);
    }

    Object.entries(concept).forEach(([key, value]) => {
        if (CONCEPT_KNOWN_KEYS.has(key) || key === 'variants' || key === 'img' || key === 'vid' || key === 'ico' || key === 'derivationClass' || !value || typeof value !== 'object') {
            return;
        }

        if (isLangLeaf(value)) {
            renderParagraphElements(value, concept).forEach(el => wrapper.appendChild(el));
        } else {
            const derivedWrapper = createElement('div', { class: 'concept' }, []);
            derivedWrapper.appendChild(renderConceptEntry(value));
            wrapper.appendChild(derivedWrapper);
        }
    });

    return wrapper;
}

function renderConceptsSection(concepts) {
    if (!concepts || typeof concepts !== 'object') {
        return null;
    }

    const group = createElement('div', { class: 'concepts-group' }, []);
    Object.values(concepts).forEach(concept => {
        group.appendChild(renderConceptEntry(concept));
    });

    return group;
}

function renderMechanicGroup(label, mechanics) {
    if (!mechanics || typeof mechanics !== 'object') {
        return null;
    }

    const group = createElement('div', { class: 'mechanic-group' }, []);
    group.appendChild(createElement('div', { class: 'mechanic-group-title' }, [label]));

    const entries = Object.entries(mechanics);
    
    entries.forEach(([key, item]) => {
        if (item && typeof item === 'object' && item.separation !== undefined) {
            const sepText = getLocalizedValue(item.separation, item);
            if (sepText) {
                // Run through renderRichText if available, otherwise use as-is
                const renderedText = getRenderedText(sepText, item);
                group.appendChild(createElement('div', { class: 'mech-separation', html: renderedText }, []));
            }
        } else {
            group.appendChild(renderMechanicEntry(item));
        }
    });

    return group;
}

function renderRaidSection(sectionKey, guideId) {
    const section = getTranslationObject(sectionKey);
    if (!section) {
        return null;
    }

    const sectionWrapper = createRaidSectionShell(section, guideId);
    Object.entries(section.content || {}).forEach(([phaseId, phaseData], index) => {
        sectionWrapper.appendChild(renderRaidPhase(phaseId, phaseData, guideId, index));
    });

    return sectionWrapper;
}

function createRaidSectionShell(section, guideId) {
    const sectionWrapper = createElement('div', { class: 'guide-raid-section' }, []);
    sectionWrapper.dataset.guideId = guideId;
    const title = getLocalizedValue(section.name, section.titlekey);
    const number = getLocalizedValue(section.num, section);

    if (number) {
        sectionWrapper.appendChild(createElement('h3', { class: 'RAID_DUNG_NUM' }, [number]));
    }
    if (title) {
        sectionWrapper.appendChild(createElement('h3', { class: 'RAID_DUNG_TITLE' }, [title]));
    }

    return sectionWrapper;
}

function renderRaidPhase(phaseId, phaseData, guideId, index) {
    const phaseWrapper = createElement('div', { class: 'phase-section' }, []);
    phaseWrapper.dataset.phaseId = phaseId;
    phaseWrapper.id = `${guideId}-phase-${index + 1}`;
    if (phaseData.phasenum || phaseData.phasebname) {
        const imgphaseHeader = createElement('div', { class: 'IMGPHASEHEADER' }, []);
        imgphaseHeader.id = `${guideId}${index + 1}`;
        const phaseHeader = imgphaseHeader.appendChild(createElement('div', { class: 'phaseheader' }));
        if (phaseData.phasenum) {
            phaseHeader.appendChild(createElement('div', { class: 'PHASENUM' }, [getLocalizedValue(phaseData.phasenum, phaseData)]));
        }
        if (phaseData.phasebname) {
            phaseHeader.appendChild(createElement('div', { class: 'PHASEBNAME' }, [getLocalizedValue(phaseData.phasebname, phaseData)]));
        }
        phaseWrapper.appendChild(imgphaseHeader);
        phaseWrapper.appendChild(createElement('hr', { class: 'titledivider' }));
    }

    if (phaseData.concepts) {
        const conceptsSection = renderConceptsSection(phaseData.concepts);
        if (conceptsSection) phaseWrapper.appendChild(conceptsSection);
    }
    if (phaseData.description) {
        renderParagraphElements(phaseData.description, phaseData).forEach(el => phaseWrapper.appendChild(el));
    }
    if (phaseData.np) {
        const npGroup = renderMechanicGroup(getSectionLabel('np'), phaseData.np);
        if (npGroup) phaseWrapper.appendChild(npGroup);
    }
    if (phaseData.mechs) {
        const mechGroup = renderMechanicGroup(getSectionLabel('mechs'), phaseData.mechs);
        if (mechGroup) phaseWrapper.appendChild(mechGroup);
    }
    if (phaseData.forcedmechs) {
        const forcedGroup = renderMechanicGroup(getSectionLabel('forcedmechs'), phaseData.forcedmechs);
        if (forcedGroup) {
            forcedGroup.id = `${guideId}-phase-${index + 1}-forced-mechanics`;
            phaseWrapper.appendChild(forcedGroup);
        }
    }
    if (phaseData.np) {
        const normalPatterns = [...phaseWrapper.children].find(child => child.textContent.startsWith(getSectionLabel('np')));
        if (normalPatterns) normalPatterns.id = `${guideId}-phase-${index + 1}-normal-patterns`;
    }
    if (phaseData.mechs) {
        const mechanics = [...phaseWrapper.children].find(child => child.textContent.startsWith(getSectionLabel('mechs')));
        if (mechanics) mechanics.id = `${guideId}-phase-${index + 1}-mechanics`;
    }
    return phaseWrapper;
}

function getSectionLabel(type) {
    const lang = getCurrentLang();
    const labels = {
        np: {
            en: 'Normal Patterns',
            es: 'Patrones Normales',
            kr: '일반 패턴',
            jp: '通常パターン',
            br: 'Padrões Normais'
        },
        mechs: {
            en: 'Mechanics',
            es: 'Mecánicas',
            kr: '메커니즘',
            jp: 'メカニズム',
            br: 'Mecânicas'
        },
        forcedmechs: {
            en: 'Forced Mechanics',
            es: 'Mecánicas Forzadas',
            kr: '강제 메커니즘',
            jp: '強制メカニズム',
            br: 'Mecânicas Forçadas'
        },
        concepts: {
            en: 'Concepts',
            es: 'Conceptos',
            kr: '개념',
            jp: '概念',
            br: 'Conceitos'
        }
    };
    
    return labels[type]?.[lang] || labels[type]?.en || type;
}
function isTranslationPath(value) {
    if (typeof value !== 'string' || !/^[a-zA-Z_][a-zA-Z0-9_]*(\.[a-zA-Z_][a-zA-Z0-9_]*)+$/.test(value)) {
        return false;
    }
    return getTranslationObject(value) !== null;
}

function resolveHeaderLabel(col) {
    if (col.blank) {
        return '';
    }
    if (col.labelKey && col.labelKey.includes('.')) {
        return getTranslation(col.labelKey) || col.labelKey;
    }
    return col.labelKey || getLocalizedValue(col.label, col) || '';
}

function createCellLines(lines) {
    if (!lines.length) {
        return [];
    }
    if (lines.length === 1) {
        return [lines[0]];
    }
    return lines.map(line => createElement('div', {}, [line]));
}

function appendCollapsibleTableTitle(wrapper, titleText) {
    const heading = createElement('div', { class: 'collapsible-table-heading' }, []);
    const title = createElement('h2', { class: 'table-section-title' }, [titleText]);
    const toggle = createElement('button', {
        class: 'table-collapse-toggle',
        type: 'button',
        'aria-expanded': 'true',
        'aria-label': `Collapse table: ${titleText}`
    }, ['−']);
    toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        toggle.setAttribute('aria-label', `${expanded ? 'Expand' : 'Collapse'} table: ${titleText}`);
        toggle.textContent = expanded ? '+' : '−';
        wrapper.classList.toggle('is-collapsed', expanded);
    });
    heading.append(title, toggle);
    wrapper.appendChild(heading);
}

function appendClassicCollapsibleTableTitle(table, titleText, columnCount) {
    const titleCell = createElement('th', {
        class: 'table-title-collapser',
        colspan: String(columnCount),
        role: 'button',
        tabindex: '0',
        'aria-label': `Collapse table: ${titleText}`
    }, [titleText]);
    const titleRow = createElement('tr', {}, [titleCell]);
    const expanded = table.dataset.important === 'true';
    titleCell.dataset.collapseReady = 'true';
    titleCell.setAttribute('aria-expanded', String(expanded));
    titleCell.classList.toggle('collapsed', !expanded);
    table.appendChild(titleRow);

    const setExpanded = nextExpanded => {
        titleCell.setAttribute('aria-expanded', String(nextExpanded));
        titleCell.setAttribute('aria-label', `${nextExpanded ? 'Collapse' : 'Expand'} table: ${titleText}`);
        titleCell.classList.toggle('collapsed', !nextExpanded);
        Array.from(table.rows).slice(1).forEach(row => {
            row.style.display = nextExpanded ? '' : 'none';
        });
        if (nextExpanded) window.updateTableVisibility?.(table.parentElement);
    };
    const toggle = () => setExpanded(titleCell.getAttribute('aria-expanded') !== 'true');
    titleCell.addEventListener('click', toggle);
    titleCell.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        toggle();
    });

    if (!expanded) {
        Array.from(table.rows).slice(1).forEach(row => {
            row.style.display = 'none';
        });
    }
}

function renderRowGroupsTable(tableSpec) {
    const wrapper = createElement('div', { class: 'collapsible-table' }, []);
    const dataset = { brief: 'true' };
    if (tableSpec.important) {
        dataset.important = 'true';
    }
    const table = createElement('table', {
        id: tableSpec.id || 'gridtable',
        class: 'stat-table',
        dataset: dataset
    }, []);
    table.classList.add('rowgroups-table');
    if (tableSpec.titleKey || tableSpec.title) {
        const titleText = tableSpec.titleKey ? getTranslation(tableSpec.titleKey) : getLocalizedValue(tableSpec.title, tableSpec);
        appendClassicCollapsibleTableTitle(table, titleText, tableSpec.columns?.length || 4);
    }

    if (Array.isArray(tableSpec.columns)) {
        table.appendChild(createElement('tr', {}, tableSpec.columns.map(col =>
            createElement('th', {}, [resolveHeaderLabel(col)])
        )));
    }

    if (getLocalizedValue(tableSpec.title, tableSpec) === 'Set Effects' && tableSpec.columns.length === 3) {
        tableSpec.rowGroups.forEach((group) => {
            const groupLabel = group.labelKey ? getTranslation(group.labelKey) : getLocalizedValue(group.label, group);
            const rangeLines = String(group.range || '').split('\n').filter(Boolean);
            const rangeContent = rangeLines.map(line => createElement('div', { html: getRenderedText(line) }, []));
            const effectRows = (Array.isArray(group.rows) ? group.rows : []).map(row => {
                const label = row.labelKey ? getTranslation(row.labelKey) : getLocalizedValue(row.label, row);
                return createElement('div', { class: 'set-effect-description-line', html: getRenderedText(label) }, []);
            });

            table.appendChild(createElement('tr', {}, [
                createElement('td', { class: 'set-effect-category' }, [groupLabel]),
                createElement('td', { class: 'set-effect-range' }, rangeContent),
                createElement('td', { class: 'set-effect-description' }, effectRows)
            ]));
        });

        wrapper.appendChild(table);
        return wrapper;
    }

    if (getLocalizedValue(tableSpec.title, tableSpec) === 'Effect Combinations' && tableSpec.columns.length === 4) {
        tableSpec.rowGroups.forEach((group) => {
            const groupLabel = group.labelKey ? getTranslation(group.labelKey) : getLocalizedValue(group.label, group);
            const groupRange = String(group.range || '');
            const rows = Array.isArray(group.rows) ? group.rows : [];

            rows.forEach((row, rowIndex) => {
                const effectLabel = row.labelKey ? getTranslation(row.labelKey) : getLocalizedValue(row.label, row);
                const effectRange = String(row.range || '');
                const cells = [];
                if (rowIndex === 0) {
                    cells.push(
                        createElement('td', {
                            class: 'effect-combination-condition',
                            rowspan: String(rows.length)
                        }, [createElement('span', { html: getRenderedText(groupLabel) }, [])]),
                        createElement('td', {
                            class: 'effect-combination-condition-range',
                            rowspan: String(rows.length)
                        }, [groupRange])
                    );
                }
                cells.push(
                    createElement('td', { class: 'effect-combination-effect' }, [
                        createElement('span', { html: getRenderedText(effectLabel) }, [])
                    ]),
                    createElement('td', { class: 'effect-combination-range' }, [effectRange])
                );
                table.appendChild(createElement('tr', {}, cells));
            });
        });

        wrapper.appendChild(table);
        return wrapper;
    }

    function getRowsSignature(rows) {
        return rows.map(row => {
            const label = row.labelKey ? getTranslation(row.labelKey) : getLocalizedValue(row.label, row);
            const range = row.range !== undefined ? String(row.range) : '';
            return `${label}|||${range}`;
        }).sort().join(':::');
    }

    const groupSignatures = tableSpec.rowGroups.map(group => ({
        group,
        signature: getRowsSignature(group.rows)
    }));

    const renderedSignatures = new Set();
    const mergedGroups = [];

    tableSpec.rowGroups.forEach((group, index) => {
        const sig = groupSignatures[index].signature;
        if (renderedSignatures.has(sig)) {
            const existing = mergedGroups.find(mg => mg.signature === sig);
            if (existing) {
                existing.effect1Labels.push(group.labelKey ? getTranslation(group.labelKey) : getLocalizedValue(group.label, group));
                existing.effect1Ranges.push(group.range !== undefined ? String(group.range) : '');
            }
        } else {
            renderedSignatures.add(sig);
            mergedGroups.push({
                signature: sig,
                effect1Labels: [group.labelKey ? getTranslation(group.labelKey) : getLocalizedValue(group.label, group)],
                effect1Ranges: [group.range !== undefined ? String(group.range) : ''],
                rows: group.rows
            });
        }
    });

    mergedGroups.forEach(merged => {
        const rows = Array.isArray(merged.rows) ? merged.rows : [];
        const totalRows = rows.length + 1;

        const mergedEffect1Label = merged.effect1Labels.join('<br>');
        
        const uniqueRanges = [...new Set(merged.effect1Ranges.filter(r => r !== ''))];
        let mergedEffect1Range = '';
        if (uniqueRanges.length === 1) {
            mergedEffect1Range = uniqueRanges[0];
        } else if (uniqueRanges.length > 1) {
            mergedEffect1Range = uniqueRanges.join('<br>');
        }

        const headerCells = [
            createElement('th', { rowspan: String(totalRows), html: mergedEffect1Label }, [])
        ];

        if (mergedEffect1Range) {
            headerCells.push(createElement('td', { rowspan: String(totalRows), html: mergedEffect1Range }, []));
        }

        table.appendChild(createElement('tr', {}, headerCells));

        rows.forEach(row => {
            const cells = [];
            
            // Get the columns for this table
            const columns = tableSpec.columns || [];
            
            // Check for full-width row (any column has ColSpan/Colspan equal to totalCols)
            let fullWidthCol = null;
            columns.forEach(col => {
                const colspan = row[`${col.key}ColSpan`] || row[`${col.key}Colspan`];
                if (colspan && parseInt(colspan) === columns.length) {
                    fullWidthCol = col;
                }
            });
            
            if (fullWidthCol) {
                // Full-width row - single cell spanning all columns
                const raw = row[fullWidthCol.key];
                const labelText = raw !== undefined && raw !== null ? String(raw) : '';
                const colspan = row[`${fullWidthCol.key}ColSpan`] || row[`${fullWidthCol.key}Colspan`];
                const cellClass = row[`${fullWidthCol.key}Class`] || '';
                
                const cellAttrs = { colspan: String(colspan) };
                if (cellClass) cellAttrs.class = cellClass;
                
                let rowClass = row.rowClass || '';
                const rowAttrs = { class: rowClass };
                
                table.appendChild(createElement('tr', rowAttrs, [
                    createElement('td', cellAttrs, [createElement('span', {}, [labelText])])
                ]));
                return;
            }
            
            // Regular row - render only the columns that follow the row-group label/range
            columns.slice(2).forEach(col => {
                const raw = row[col.key];
                
                // Skip hidden cells
                if (row[`${col.key}Hidden`] === true) return;
                
                let content = [];
                if (raw !== undefined && raw !== null) {
                    if (isTranslationPath(raw)) {
                        content = createCellLines(getMultiline(raw));
                    } else {
                        const lines = String(raw).split('\n');
                        content = lines.length > 1
                            ? lines.map(line => createElement('div', {}, [line]))
                            : [String(raw)];
                    }
                }
                
                const attrs = {};
                
                // Custom colspan/rowspan
                const colspan = row[`${col.key}ColSpan`] || row[`${col.key}Colspan`] || 1;
                const rowspan = row[`${col.key}RowSpan`] || row[`${col.key}Rowspan`] || 1;
                if (colspan > 1) attrs.colspan = String(colspan);
                if (rowspan > 1) attrs.rowspan = String(rowspan);
                
                // Cell class
                if (row[`${col.key}Class`]) {
                    attrs.class = row[`${col.key}Class`];
                }
                if (col.cellId) {
                    attrs.id = col.cellId;
                    attrs.class = attrs.class ? `${attrs.class} ${col.cellId}` : col.cellId;
                }
                
                cells.push(createElement('td', attrs, content));
            });
            
            let rowClass = row.rowClass || '';
            if (row.goodStat) rowClass = (rowClass + ' good-stat').trim();
            if (row.hidden) rowClass = (rowClass + ' niche-stat').trim();
            const rowAttrs = { class: rowClass };
            if (row.hidden) {
                rowAttrs.dataset = { hidden: 'true' };
            }
            
            table.appendChild(createElement('tr', rowAttrs, cells));
        });
    });

    wrapper.appendChild(table);
    return wrapper;
}

function renderTableFromSpec(tableSpec) {
    if (!tableSpec) {
        return null;
    }

    // Check nerd mode rules
    const nerdMode = isNerdModeEnabled();
    const isNerdTable = tableSpec.nerd === true;
    
    // If it's a nerd table and nerd mode is off, try to render the simple version
    if (isNerdTable && !nerdMode) {
        if (tableSpec.simpleTable) {
            return renderTableFromSpec(tableSpec.simpleTable);
        }
        // No simple alternative - hide entirely
        return null;
    }
    
    // If it's a simple-only table (simpleTable: true) and nerd mode is on,
    // optionally hide it if it has a nerd table alternative
    if (tableSpec.simpleOnly === true && nerdMode) {
        // Hide the simple version when nerd mode is on
        return null;
    }

    if (Array.isArray(tableSpec.tabs)) {
        return renderTabbedTable(tableSpec);
    }

    if (Array.isArray(tableSpec.rowGroups)) {
        return renderRowGroupsTable(tableSpec);
    }

    if (!Array.isArray(tableSpec.rows) || !Array.isArray(tableSpec.columns)) {
        return null;
    }

    const wrapper = createElement('div', { class: 'collapsible-table' }, []);
    
    const dataset = { brief: 'true' };
    if (tableSpec.important) {
        dataset.important = 'true';
    }
    
    const table = createElement('table', {
        id: tableSpec.id || 'gridtable',
        class: 'stat-table',
        dataset: dataset
    }, []);

    if (tableSpec.titleKey || tableSpec.title) {
        const titleText = tableSpec.titleKey ? getTranslation(tableSpec.titleKey) : getLocalizedValue(tableSpec.title, tableSpec);
        appendClassicCollapsibleTableTitle(table, titleText, tableSpec.columns.length);
    }

    const hasRowHeaders = Array.isArray(tableSpec.rowHeaders) && tableSpec.rowHeaders.length > 0;

    if (tableSpec.headerRow !== false) {
        const headerCells = tableSpec.columns.map(col =>
            createElement('th', {}, [resolveHeaderLabel(col)])
        );
        table.appendChild(createElement('tr', {}, headerCells));
    }

        const labelColKey = tableSpec.labelColumnKey || tableSpec.columns[0].key;
    const valueCols = tableSpec.columns.filter(col => col.key !== labelColKey);

    function renderRow(row, includeLabel, rowHeader = null) {
        const cells = [];
        if (rowHeader) {
            cells.push(createElement('th', { rowspan: String(rowHeader.rowspan) }, [rowHeader.label]));
        }
        tableSpec.columns.forEach(col => {
            // Row headers use the label column's space rather than adding a
            // separate column before the table's configured columns.
            if (hasRowHeaders && col.key === labelColKey) return;

            let raw = row.cells ? row.cells[col.key] : row[col.key];
            if (raw === undefined && col.key === labelColKey) {
                raw = row.labelKey ? getTranslation(row.labelKey) : row.label;
            }
            
            // Check if this cell should be hidden/merged
            if (row[`${col.key}Hidden`] === true) return;
            
            let content = [];
            if (raw !== undefined && raw !== null) {
                let lines;
                if (isTranslationPath(raw)) {
                    lines = getMultiline(raw);
                } else {
                    lines = String(raw).split('\n');
                }

                content = lines.length > 1
                    ? lines.map(line => createElement('div', { html: getRenderedText(line) }, []))
                    : [createElement('span', { html: getRenderedText(lines[0] ?? '') }, [])];
            }
            
            const attrs = {};
            if (col.cellId) {
                attrs.id = col.cellId;
                attrs.class = col.cellId;
            }
            
            // Custom colspan/rowspan
            const colspan = row[`${col.key}Colspan`] || 1;
            const rowspan = row[`${col.key}Rowspan`] || 1;
            if (colspan > 1) attrs.colspan = String(colspan);
            if (rowspan > 1) attrs.rowspan = String(rowspan);
            
            // Cell class
            if (row[`${col.key}Class`]) {
                attrs.class = attrs.class ? `${attrs.class} ${row[`${col.key}Class`]}` : row[`${col.key}Class`];
            }
            
            cells.push(createElement('td', attrs, content));
        });

        let rowClass = row.rowClass || '';
        if (row.goodStat) rowClass = (rowClass + ' good-stat').trim();
        if (row.hidden) rowClass = (rowClass + ' niche-stat').trim();
        const rowAttrs = { class: rowClass };
        if (row.hidden) {
            rowAttrs.dataset = { hidden: 'true' };
        }

        table.appendChild(createElement('tr', rowAttrs, cells));
    }

    if (Array.isArray(tableSpec.rowHeaders) && tableSpec.rowHeaders.length) {
        const hasRowContent = row => tableSpec.columns.some(col => {
            if (row[`${col.key}Hidden`] === true) return false;
            let raw = row.cells ? row.cells[col.key] : row[col.key];
            if (raw === undefined && col.key === labelColKey) {
                raw = row.labelKey ? getTranslation(row.labelKey) : row.label;
            }
            return raw !== undefined && raw !== null && String(raw).trim() !== '';
        });
        const rowHeadersByIndex = new Map();
        let rowIndex = 0;

        tableSpec.rowHeaders.forEach(group => {
            const label = group.labelKey ? getTranslation(group.labelKey) : getLocalizedValue(group.label, group);
            const requestedRows = Math.max(Number(group.rowspan) || 1, 1);
            let assignedRows = 0;
            let segmentStart = null;
            let segmentLength = 0;

            while (rowIndex < tableSpec.rows.length && assignedRows < requestedRows) {
                const index = rowIndex++;
                if (!hasRowContent(tableSpec.rows[index])) {
                    if (segmentStart !== null) {
                        rowHeadersByIndex.set(segmentStart, { label, rowspan: segmentLength });
                        segmentStart = null;
                        segmentLength = 0;
                    }
                    continue;
                }

                if (segmentStart === null) segmentStart = index;
                segmentLength++;
                assignedRows++;
            }

            if (segmentStart !== null) {
                rowHeadersByIndex.set(segmentStart, { label, rowspan: segmentLength });
            }
        });

        tableSpec.rows.forEach((row, index) => {
            renderRow(row, false, rowHeadersByIndex.get(index) || null);
        });
    } else {
        tableSpec.rows.forEach(row => renderRow(row, true));
    }

    wrapper.appendChild(table);
    return wrapper;
}

function renderTabbedTable(tableSpec) {
    const wrapper = createElement('div', { class: 'collapsible-table tabbed-table' }, []);

    if (tableSpec.titleKey || tableSpec.title) {
        const titleText = tableSpec.titleKey ? getTranslation(tableSpec.titleKey) : getLocalizedValue(tableSpec.title, tableSpec);
        appendCollapsibleTableTitle(wrapper, titleText);
    }

    // Tab navigation
    const tabNav = createElement('div', { class: 'tab-nav' }, []);
    wrapper.appendChild(tabNav);

    // Single table that gets rebuilt on tab switch
    const tableContainer = createElement('div', { class: 'tab-table-container' }, []);
    wrapper.appendChild(tableContainer);

    let activeIndex = 0;

    function renderTab(index) {
        const tab = tableSpec.tabs[index];
        activeIndex = index;

        // Update active button
        tabNav.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
        const activeButton = tabNav.querySelector(`[data-tab-index="${index}"]`);
        if (activeButton) activeButton.classList.add('active');

        // Rebuild table
        tableContainer.innerHTML = '';

        const tableDataset = { brief: 'true' };
        if (tableSpec.important) {
            tableDataset.important = 'true';
        }
        const table = createElement('table', {
            id: tableSpec.id || 'gridtable',
            class: 'stat-table tabbed-stat-table',
            dataset: { ...tableDataset, hasHeader: tab.headerRow !== false ? 'true' : 'false' }
        }, []);
        const headerLabels = tab.columns.map(resolveHeaderLabel);

        if (tab.headerRow !== false) {
            table.appendChild(createElement('tr', { class: 'tabbed-stat-table-header' }, tab.columns.map((col, columnIndex) =>
                createElement('th', { scope: 'col' }, [headerLabels[columnIndex]])
            )));
        }

        tab.rows.forEach(row => {
            const cells = tab.columns.map((col, columnIndex) => {
                const raw = row[col.key];
                let content = [];
                if (raw !== undefined && raw !== null) {
                    const lines = String(raw).split('\n');
                    content = lines.length > 1
                        ? lines.map(line => createElement('div', {}, [line]))
                        : [String(raw)];
                }
                return createElement('td', { dataset: { label: headerLabels[columnIndex] } }, content);
            });

            table.appendChild(createElement('tr', {}, cells));
        });

        tableContainer.appendChild(table);
        if (window.updateTableVisibility) {
            window.updateTableVisibility(tableContainer);
        }
    }

    // Create tab buttons
    tableSpec.tabs.forEach((tab, index) => {
        const tabButton = createElement('button', {
            class: `tab-button${index === 0 ? ' active' : ''}`,
            type: 'button',
            dataset: { tabIndex: index }
        }, [getLocalizedValue(tab.label, tab) || tab.label]);

        tabButton.addEventListener('click', () => renderTab(index));
        tabNav.appendChild(tabButton);
    });

    // Render initial tab
    renderTab(0);

    return wrapper;
}

function renderGenericValue(container, key, value, sectionKey, parentKey) {
    if (key === 'title' || key === 'name' || !value) {
        return;
    }

    const isTableSpec = typeof value === 'object' && !Array.isArray(value)
        && (Array.isArray(value.rows) || Array.isArray(value.rowGroups));

    if (key === 'tableGroup' && Array.isArray(value)) {
        const nerdMode = isNerdModeEnabled();
        
        // Find the right table to show
        let tableToShow = null;
        
        if (nerdMode) {
            // Show the first table marked as nerd, or the last table
            tableToShow = value.find(t => t.nerd === true) || value[value.length - 1];
        } else {
            // Show the first table marked as simpleOnly, or the first table
            tableToShow = value.find(t => t.simpleOnly === true) || value[0];
        }
        
        if (tableToShow) {
            const tableEl = renderTableFromSpec(tableToShow);
            if (tableEl) container.appendChild(tableEl);
        }
        return;
    }

    if (key === 'table' || isTableSpec) {
        const tableEl = renderTableFromSpec(value);
        if (tableEl) container.appendChild(tableEl);
        return;
    }

    if (key === 'img' && typeof value === 'object' && !Array.isArray(value)) {
        const imgWrapper = createElement('div', { class: 'guide-image-group' }, []);

        const layers = [
            { key: 'primary',   containerClass: 'image-layer-primary' },
            { key: 'secondary', containerClass: 'image-layer-secondary' },
            { key: 'tertiary',  containerClass: 'image-layer-tertiary' },
            { key: 'normal',    containerClass: 'image-layer-normal' },
            { key: 'small',     containerClass: 'image-layer-small' }
        ];

        // Opt-in: include ico as a block layer
        if (value.icoBlock === true) {
            layers.push({ key: 'ico', containerClass: 'image-layer-ico' });
        }

        layers.forEach(layer => {
            const layerData = value[layer.key];
            if (!layerData) return;

            const images = Array.isArray(layerData) ? layerData : [layerData];

            const isIcoBlock = value.icoBlock === true && layer.key === 'ico';
            const blockImages = isIcoBlock
                ? images
                : images.filter(img => !(img && typeof img === 'object' && img.inline === true));

            if (blockImages.length === 0) return;

            const layerContainer = createElement('div', { 
                class: `image-layer ${layer.containerClass}` 
            }, []);

            blockImages.forEach(imgData => {
                const figure = createElement('figure', { class: 'guide-image-figure' }, []);

                let src, altText;
                if (typeof imgData === 'string') {
                    src = imgData;
                    altText = '';
                } else if (typeof imgData === 'object') {
                    src = imgData.src;
                    altText = getLocalizedValue(imgData.alt, imgData) || '';
                }
                if (!src) return;

                const img = createElement('img', {
                    src: src,
                    alt: altText,
                    title: altText,
                    loading: 'lazy'
                }, []);
                img.addEventListener('click', () => openImageLightbox(src, altText));
                figure.appendChild(img);

                if (altText) {
                    const caption = createElement('figcaption', { class: 'guide-image-caption' }, [altText]);
                    figure.appendChild(caption);
                }

                layerContainer.appendChild(figure);
            });

            imgWrapper.appendChild(layerContainer);
        });

        if (imgWrapper.children.length > 0) {
            container.appendChild(imgWrapper);
        }
        return;
    }

    if (Array.isArray(value) || isLangLeaf(value)) {
        const baseObject = parentKey
            ? getTranslationObject(`${sectionKey}.${parentKey}`)
            : getTranslationObject(sectionKey);
        renderParagraphElements(value, baseObject).forEach(el => container.appendChild(el));
        return;
    }

    if (typeof value === 'object') {
        const path = parentKey ? `${sectionKey}.${parentKey}.${key}` : `${sectionKey}.${key}`;
        const nestedSection = renderGenericSection(path, value);
        if (nestedSection) container.appendChild(nestedSection);
    }
}

function isNerdModeEnabled() {
    return localStorage.getItem('elhelper-nerd-mode') === 'true';
}

function openImageLightbox(src, alt) {
    // Remove any existing lightbox
    closeImageLightbox();

    const overlay = createElement('div', { 
        class: 'image-lightbox-overlay',
        id: 'image-lightbox-overlay',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': alt || 'Image preview',
        tabindex: '-1'
    }, []);

    const lightboxContent = createElement('div', { class: 'image-lightbox-content' }, []);

    const img = createElement('img', {
        src: src,
        alt: alt,
        class: 'lightbox-image'
    }, []);

    const closeBtn = createElement('button', {
        type: 'button',
        class: 'lightbox-close',
        'aria-label': 'Close image'
    }, ['×']);

    const altText = createElement('div', { class: 'lightbox-alt-text' }, [alt]);

    closeBtn.addEventListener('click', closeImageLightbox);
    
    lightboxContent.appendChild(closeBtn);
    lightboxContent.appendChild(img);
    if (alt) lightboxContent.appendChild(altText);
    overlay.appendChild(lightboxContent);

    overlay.addEventListener('click', (event) => {
        if (event.target === overlay) {
            closeImageLightbox();
        }
    });

    document.body.appendChild(overlay);
    document.body.classList.add('lightbox-open');
    closeBtn.focus();
}

function closeImageLightbox() {
    const overlay = document.getElementById('image-lightbox-overlay');
    if (overlay) {
        overlay.remove();
    }
    document.body.classList.remove('lightbox-open');
}

function handleEscapeKey(event) {
    const lightbox = document.getElementById('image-lightbox-overlay');
    if (event.key === 'Tab' && lightbox) {
        event.preventDefault();
        lightbox.querySelector('.lightbox-close')?.focus();
        return;
    }

    const modal = document.getElementById(GUIDE_MODAL_ID);
    if (event.key === 'Tab' && modal) {
        const focusable = [...modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
            .filter(element => element.getClientRects().length > 0);
        if (!focusable.length) {
            event.preventDefault();
            modal.focus();
            return;
        }

        const calculatorModal = document.getElementById(CALCULATOR_MODAL_ID);
        if (event.key === 'Tab' && calculatorModal) {
            const focusable = [...calculatorModal.querySelectorAll(
                'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )].filter(element => element.getClientRects().length > 0);
            if (!focusable.length) {
                event.preventDefault();
                calculatorModal.focus();
                return;
            }
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && (document.activeElement === first || document.activeElement === calculatorModal || !calculatorModal.contains(document.activeElement))) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === calculatorModal || !calculatorModal.contains(document.activeElement))) {
                event.preventDefault();
                first.focus();
            }
            return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === modal || !modal.contains(document.activeElement))) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === modal || !modal.contains(document.activeElement))) {
            event.preventDefault();
            first.focus();
        }
        return;
    }

    if (event.key === 'Escape') {
        const openToc = document.querySelector('.guide-raid-toc.is-open');
        if (openToc) {
            closeRaidGuideTableOfContents(openToc);
            openToc.closest('.guide-modal')?.querySelector('.guide-raid-toc-toggle')?.focus();
            return;
        }

        const lightbox = document.getElementById('image-lightbox-overlay');
        if (lightbox) {
            closeImageLightbox();
            return;
        }
        if (document.body.dataset.page === 'calculators' && closeInlineCalculator()) {
            return;
        }
        if (document.getElementById(GUIDE_OVERLAY_ID)) {
            closeGuide();
        }
    }
}

function renderGenericSection(sectionKey, providedSection) {
    const section = providedSection || getTranslationObject(sectionKey);
    if (!section || typeof section !== 'object') {
        return null;
    }

    const sectionWrapper = createElement('div', { class: 'guide-generic-section' }, []);
    const sectionTitle = getLocalizedValue(section.title || section.name, section);
    if (sectionTitle) {
        sectionWrapper.appendChild(createElement('h3', { class: 'guide-generic-title' }, [sectionTitle]));
    }

    Object.entries(section).forEach(([key, value]) => {
        if (key === 'title' || key === 'name') return;
        renderGenericValue(sectionWrapper, key, value, sectionKey, null);
    });

    return sectionWrapper;
}

function renderGuideContent(entry, container = null, options = {}) {
    const contentWrapper = createElement('div', { class: 'guide-content' }, []);

    // Add guide-level status warnings at the very top
    const warnings = renderGuideStatusWarnings(entry);
    if (warnings) {
        contentWrapper.appendChild(warnings);
    }

    if (entry.introKey) {
        const introLines = getMultiline(entry.introKey);
        introLines.forEach(line => renderParagraphElements(line).forEach(el => contentWrapper.appendChild(el)));
    }

    if (entry.noticeKeys) {
        entry.noticeKeys.forEach(key => {
            const notice = getTranslation(key);
            if (notice) {
                renderParagraphElements(notice).forEach(el => {
                    el.classList.add('guide-notice');
                    contentWrapper.appendChild(el);
                });
            }
        });
    }

    if (entry.sectionKeys) {
        entry.sectionKeys.forEach(key => {
            const genericSection = renderGenericSection(key);
            if (genericSection) {
                contentWrapper.appendChild(genericSection);
            }
        });
    }

    if (entry.raidKeys && !options.excludeRaid) {
        entry.raidKeys.forEach(key => {
            const raidSection = renderRaidSection(key, entry.id);
            if (raidSection) {
                contentWrapper.appendChild(raidSection);
            }
        });
    }

    if (entry.extraTextKey) {
        const extraText = getTranslation(entry.extraTextKey);
        if (extraText) {
            renderParagraphElements(extraText).forEach(el => {
                el.classList.add('guide-extra-text');
                contentWrapper.appendChild(el);
            });
        }
    }

    return contentWrapper;
}

function renderCalculatorWidget(entry, container) {
    switch (entry.calculatorType) {
        case 'stat-change':
            return renderStatChangeCalculator(container);
        case 'erp':
            return renderERPCalculator(container);
        case 'reforge':
            return renderReforgeCalculator(container);
        case 'crit':
            return renderCritCalculator(container);
        default:
            console.warn(`Unsupported calculator type: ${entry.calculatorType}`);
            return null;
    }
}

// ============================================================
// VARIANT CONFIG - defines what variants exist and their display properties
// ============================================================
const VARIANT_CONFIG = {
    diff3: {
        id: 'toggle-diff3',
        label: 'Hide D3 Variants',
        labelHidden: 'Show D3 Variants',
        cssClass: 'variant-block-diff3',
        headerClass: 'variant-header-diff3',
        defaultName: 'Difficulty 3 Variation'
    },
    solo: {
        id: 'toggle-solo',
        label: 'Hide Solo Variants',
        labelHidden: 'Show Solo Variants',
        cssClass: 'variant-block-solo',
        headerClass: 'variant-header-solo',
        defaultName: 'Solo Mode Variation'
    }
};

// ============================================================
// RENDER VARIANT BLOCKS
// ============================================================
function renderVariantBlock(variantData, variantKey) {
    const config = VARIANT_CONFIG[variantKey];
    if (!config || !variantData) return null;
    
    const wrapper = createElement('div', { class: `variant-block ${config.cssClass}` }, []);
    
    const headerText = getLocalizedValue(variantData.name, variantData) || config.defaultName;
    const renderedHeader = getRenderedText(headerText, variantData);
    const header = createElement('div', { class: `variant-header ${config.headerClass}`, html: renderedHeader }, []);
    wrapper.appendChild(header);
    
    if (variantData.description) {
        renderParagraphElements(variantData.description).forEach(el => {
            el.classList.add('variant-content');
            wrapper.appendChild(el);
        });
    }
    
    return wrapper;
}

function renderVariantsSection(variants) {
    if (!variants || typeof variants !== 'object') return null;
    
    const activeVariants = Object.keys(variants).filter(key => VARIANT_CONFIG[key]);
    if (activeVariants.length === 0) return null;
    
    const wrapper = createElement('div', { class: 'variants-container' }, []);
    
    activeVariants.forEach(key => {
        const variantBlock = renderVariantBlock(variants[key], key);
        if (variantBlock) wrapper.appendChild(variantBlock);
    });
    
    return wrapper;
}

function renderVideoElement(videoData) {
    if (!videoData || !videoData.src) return null;
    
    const src = getLocalizedValue(videoData.src, videoData);
    if (!src) return null;
    
    const wrapper = createElement('div', { class: 'mech-video-wrapper' }, []);
    
    const video = createElement('video', {
        class: 'mech-video',
        src: src,
        muted: '',
        playsinline: '',
        preload: 'metadata',
        loop: ''
    }, []);
    
    const fallback = document.createTextNode('Your browser does not support the video tag.');
    video.appendChild(fallback);
    
    wrapper.appendChild(video);
    
    // Intersection Observer to play/pause based on visibility
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                video.play().catch(() => {
                    // Autoplay might be blocked, user interaction needed
                });
            } else {
                video.pause();
            }
        });
    }, {
        threshold: 0.3  // At least 30% visible before playing
    });
    
    observer.observe(video);
    
    // Clean up observer when video is removed from DOM
    const cleanupObserver = new MutationObserver(() => {
        if (!document.contains(video)) {
            observer.disconnect();
            cleanupObserver.disconnect();
        }
    });
    cleanupObserver.observe(document.body, { childList: true, subtree: true });
    
    // Add caption if provided
    if (videoData.caption) {
        const captionText = getLocalizedValue(videoData.caption, videoData);
        if (captionText) {
            const caption = createElement('div', { class: 'guide-video-caption' }, [captionText]);
            wrapper.appendChild(caption);
        }
    }
    
    return wrapper;
}

// ============================================================
// CONTROL PANEL
// ============================================================
function createControlPanel(scrollContent) {
    // Check which variants actually exist in the content
    const activeVariants = Object.keys(VARIANT_CONFIG).filter(key => {
        return scrollContent.querySelector(`.${VARIANT_CONFIG[key].cssClass}`);
    });

    if (activeVariants.length === 0) return null;

    const panel = createElement('div', { class: 'guide-control-panel' }, []);
    
    activeVariants.forEach(key => {
        const config = VARIANT_CONFIG[key];
        const btn = createElement('button', {
            type: 'button',
            class: 'guide-control-btn',
            id: config.id,
            dataset: { active: 'true', variant: key }
        }, [config.label]);
        panel.appendChild(btn);
    });

    return panel;
}

function setupControlPanelListeners(panel, modal) {
    const scrollContent = modal.querySelector('.guide-modal-scroll');
    if (!scrollContent) return;

    panel.querySelectorAll('.guide-control-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const variantKey = btn.dataset.variant;
            const config = VARIANT_CONFIG[variantKey];
            if (!config) return;
            
            const isActive = btn.dataset.active === 'true';
            const blocks = scrollContent.querySelectorAll(`.${config.cssClass}`);
            
            blocks.forEach(block => {
                block.style.display = isActive ? 'none' : '';
            });
            
            btn.dataset.active = isActive ? 'false' : 'true';
            btn.textContent = isActive ? config.labelHidden : config.label;
        });
    });
}

function createGuideModal(entry) {
    const overlay = createElement('div', { id: GUIDE_OVERLAY_ID, class: 'guide-modal-overlay' }, []);
    const isRaidGuide = entry.category === 'raid' || Boolean(entry.belongsto);
    const modal = createElement('div', {
        id: GUIDE_MODAL_ID,
        class: `guide-modal${isRaidGuide ? ' is-raid-guide' : ''}`,
        dataset: { guideId: entry.id },
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'guide-modal-title',
        tabindex: '-1'
    }, []);

    const closeButton = createElement('button', { 
        type: 'button', 
        class: 'guide-modal-close', 
        'aria-label': 'Close guide'
    }, ['×']);
    closeButton.addEventListener('click', () => closeGuide());
    modal.appendChild(closeButton);

    const scrollContent = createElement('div', { class: 'guide-modal-scroll' }, []);
    const title = getTranslation(entry.titleKey) || entry.id;
    scrollContent.appendChild(createElement('h2', {
        class: 'guide-modal-title',
        id: 'guide-modal-title'
    }, [title]));
    const content = createElement('div', { class: 'guide-content' }, []);
    scrollContent.appendChild(content);

    if (entry.raidKeys?.length) {
        content.appendChild(createGuideLoadingSkeleton());
        let loadedSections = 0;
        entry.raidKeys.forEach(key => loadRaidGuideSectionProgressively(content, key, entry.id, () => {
            loadedSections += 1;
            if (loadedSections === entry.raidKeys.length) {
                content.querySelector(':scope > .guide-loading-skeleton')?.remove();
            }
        }));
    } else {
        content.appendChild(createGuideLoadingSkeleton());
        requestAnimationFrame(() => {
            setTimeout(() => {
                if (!content.isConnected) return;
                const rendered = renderGuideContent(entry);
                if (!isRaidGuide) {
                    const duplicatedTitle = [...rendered.querySelectorAll('.guide-generic-title')]
                        .find(element => element.textContent.trim() === title);
                    duplicatedTitle?.remove();
                }

                content.replaceChildren(...rendered.childNodes);

                if (entry.simulatorType === 'undertow-parry') {
                    const simHost = document.createElement('div');
                    simHost.className = 'guide-simulator-host';
                    content.appendChild(simHost);
                    renderParrySimulator(simHost, entry.simulatorOptions || {});
                }
                if (entry.simulatorType === 'undertow-radio') {
                    const simHost = document.createElement('div');
                    simHost.className = 'guide-simulator-host';
                    content.appendChild(simHost);
                    renderRadioSimulator(simHost, entry.simulatorOptions || {});
                }

                resolveMechReferences(content);
                initConceptTriggers(content);
                initTableNotes(content);
                if (window.translationManager?.applyTranslations) {
                    window.translationManager.applyTranslations(content);
                }
            }, 32);
        });
    }

    modal.appendChild(scrollContent);
    overlay.appendChild(modal);
    if (isRaidGuide) {
        const toc = createRaidGuideTableOfContents(entry);
        if (toc) {
            const tocBackdrop = createElement('button', {
                type: 'button',
                class: 'guide-raid-toc-backdrop',
                'aria-label': 'Close guide contents'
            }, []);
            overlay.appendChild(toc);
            overlay.appendChild(tocBackdrop);
            const tocToggle = createElement('button', {
                type: 'button',
                class: 'guide-raid-toc-toggle',
                'aria-label': 'Open guide contents',
                'aria-expanded': 'false',
                'aria-controls': 'guide-raid-toc'
            }, [
                createElement('span', { 'aria-hidden': 'true' }, ['›']),
                createElement('span', { class: 'guide-raid-toc-toggle-label' }, ['Contents'])
            ]);
            const setTocOpen = isOpen => {
                toc.classList.toggle('is-open', isOpen);
                tocBackdrop.classList.toggle('is-open', isOpen);
                tocToggle.setAttribute('aria-expanded', String(isOpen));
            };
            tocToggle.addEventListener('click', () => {
                setTocOpen(!toc.classList.contains('is-open'));
            });
            tocBackdrop.addEventListener('click', () => setTocOpen(false));
            modal.appendChild(tocToggle);

            let touchStart = null;
            modal.addEventListener('touchstart', event => {
                const touch = event.changedTouches[0];
                if (touch.clientX <= 56) {
                    touchStart = { x: touch.clientX, y: touch.clientY };
                }
            }, { passive: true });
            modal.addEventListener('touchend', event => {
                if (!touchStart) return;
                const touch = event.changedTouches[0];
                const deltaX = touch.clientX - touchStart.x;
                const deltaY = Math.abs(touch.clientY - touchStart.y);
                touchStart = null;
                if (deltaX > 72 && deltaY < 64) {
                    setTocOpen(true);
                }
            }, { passive: true });
        }
    }

    // Now that the modal is in the DOM, resolve mech references
    resolveMechReferences(scrollContent);

    setTimeout(() => {
        const controlPanel = createControlPanel(scrollContent);
        if (controlPanel) {
            modal.appendChild(controlPanel);
            setupControlPanelListeners(controlPanel, modal);
        }
    }, 50);

    return overlay;
}

function createRaidGuideTableOfContents(entry) {
    if (!entry.raidKeys?.length) return null;
    const toc = createElement('nav', {
        id: 'guide-raid-toc',
        class: 'guide-raid-toc',
        'aria-label': 'Guide contents'
    }, []);
    const closeButton = createElement('button', {
        type: 'button',
        class: 'guide-raid-toc-close',
        'aria-label': 'Close guide contents'
    }, ['×']);
    closeButton.addEventListener('click', () => closeRaidGuideTableOfContents(toc));
    toc.appendChild(closeButton);
    toc.appendChild(createElement('h3', {}, ['Contents']));

    entry.raidKeys.forEach(key => {
        const section = getTranslationObject(key);
        if (!section) return;
        Object.entries(section.content || {}).forEach(([phaseId, phaseData], index) => {
            const phaseName = getLocalizedValue(phaseData.phasenum, phaseData)
                || getLocalizedValue(phaseData.phasebname, phaseData)
                || `Phase ${index + 1}`;
            const phaseTargetId = `${entry.id}-phase-${index + 1}`;
            const phaseLink = createElement('button', {
                type: 'button',
                class: 'guide-raid-toc-phase',
                dataset: { targetId: phaseTargetId }
            }, [phaseName]);
            phaseLink.addEventListener('click', () => {
                document.getElementById(phaseTargetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                closeRaidGuideTableOfContents(toc);
            });
            toc.appendChild(phaseLink);

            [
                [phaseData.np, 'normal-patterns', getSectionLabel('np')],
                [phaseData.mechs, 'mechanics', getSectionLabel('mechs')],
                [phaseData.forcedmechs, 'forced-mechanics', getSectionLabel('forcedmechs')]
            ].forEach(([data, suffix, label]) => {
                if (!data) return;
                const targetId = `${entry.id}-phase-${index + 1}-${suffix}`;
                const link = createElement('button', {
                    type: 'button',
                    class: 'guide-raid-toc-subitem',
                    dataset: { targetId }
                }, [label]);
                link.addEventListener('click', () => {
                    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    closeRaidGuideTableOfContents(toc);
                });
                toc.appendChild(link);
            });
        });
    });

    return toc;
}

function closeRaidGuideTableOfContents(toc) {
    const overlay = toc.closest('.guide-modal-overlay');
    toc.classList.remove('is-open');
    overlay?.querySelector('.guide-raid-toc-backdrop')?.classList.remove('is-open');
    overlay?.querySelector('.guide-raid-toc-toggle')?.setAttribute('aria-expanded', 'false');
}

function readGuideScrollPosition(key) {
    try {
        const stored = localStorage.getItem(key);
        if (stored !== null) return stored;
    } catch (error) {
        console.warn(`Could not read guide scroll position "${key}" from local storage.`, error);
    }
    const cookie = document.cookie.split('; ').find(part => part.startsWith(`${key}=`));
    return cookie ? decodeURIComponent(cookie.slice(key.length + 1)) : null;
}

function saveGuideScrollPosition(key, position) {
    const value = String(Math.round(position));
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.warn(`Could not save guide scroll position "${key}" to local storage.`, error);
    }
    const consent = document.cookie.split('; ').find(part => part.startsWith('elhelper-cookie-consent='));
    if (consent && decodeURIComponent(consent.slice(consent.indexOf('=') + 1)) === 'accept') {
        document.cookie = `${key}=${encodeURIComponent(value)}; max-age=31536000; path=/; samesite=lax`;
    }
}

function setupRaidGuideScrollPersistence(modal) {
    if (!modal.classList.contains('is-raid-guide')) return;
    const key = `elhelper-raid-scroll-${modal.dataset.guideId}`;
    const scrollContent = modal.querySelector('.guide-modal-scroll');
    if (!scrollContent) return;

    let saveTimer;
    const save = () => {
        window.clearTimeout(saveTimer);
        saveTimer = window.setTimeout(() => saveGuideScrollPosition(key, scrollContent.scrollTop), 180);
    };
    scrollContent.addEventListener('scroll', save, { passive: true });
    window.addEventListener('pagehide', () => {
        window.clearTimeout(saveTimer);
        saveGuideScrollPosition(key, scrollContent.scrollTop);
    }, { once: true });

    const restore = () => {
        const position = Number(readGuideScrollPosition(key));
        if (Number.isFinite(position) && position > 0) scrollContent.scrollTop = position;
    };
    const content = scrollContent.querySelector('.guide-content');
    if (!content?.querySelector('.guide-loading-skeleton')) {
        requestAnimationFrame(restore);
        return;
    }
    const observer = new MutationObserver(() => {
        if (content.querySelector('.guide-loading-skeleton')) return;
        observer.disconnect();
        restore();
    });
    observer.observe(content, { childList: true, subtree: true });
}

function createGuideLoadingSkeleton(rest = false) {
    return createElement('div', {
        class: `guide-loading-skeleton${rest ? ' guide-loading-skeleton-rest' : ''}`,
        'aria-label': 'Loading guide content'
    }, []);
}

function loadRaidGuideSectionProgressively(content, sectionKey, guideId, onComplete) {
    const section = getTranslationObject(sectionKey);
    if (!section) return;

    const sectionWrapper = createRaidSectionShell(section, guideId);
    const phases = Object.entries(section.content || {});
    if (!phases.length) return;

    const appendPhase = (phase, index) => {
        sectionWrapper.appendChild(renderRaidPhase(phase[0], phase[1], guideId, index));
    };

    const initializeRenderedParts = () => {
        resolveMechReferences(sectionWrapper);
        initConceptTriggers(sectionWrapper);
        initTableNotes(sectionWrapper);
        if (window.translationManager?.applyTranslations) {
            window.translationManager.applyTranslations(sectionWrapper);
        }
        if (window.updateTableVisibility) {
            window.updateTableVisibility(sectionWrapper);
        }
    };

    setTimeout(() => {
        if (!content.isConnected) return;
        appendPhase(phases[0], 0);

        let index = 1;
        const appendRemaining = () => {
            if (!content.isConnected) return;
            const end = Math.min(index + 2, phases.length);
            for (; index < end; index++) {
                appendPhase(phases[index], index);
            }
            if (index < phases.length) {
                if ('requestIdleCallback' in window) {
                    window.requestIdleCallback(appendRemaining, { timeout: 250 });
                } else {
                    setTimeout(appendRemaining, 16);
                }
            } else {
                initializeRenderedParts();
                content.appendChild(sectionWrapper);
                onComplete?.();
            }
        };

        if (phases.length > 1) {
            if ('requestIdleCallback' in window) {
                window.requestIdleCallback(appendRemaining, { timeout: 250 });
            } else {
                setTimeout(appendRemaining, 16);
            }
        } else {
            initializeRenderedParts();
            content.appendChild(sectionWrapper);
            onComplete?.();
        }
    }, 0);
}

// ============================================================
// GUIDE STATUS CONFIG - top-level warnings for guides
// ============================================================
const GUIDE_STATUS_CONFIG = {
    noimg: {
        color: 'yellow',
        class: 'guide-status-yellow',
        // Shows for ALL languages (no language restriction)
        showForAllLanguages: true,
        info: { 
            en: "This guide does not have images yet, please contact the developer if you can provide images for this guide.",
            es: "Esta guía aún no tiene imágenes, por favor contacta al desarrollador si puedes proporcionar imágenes para esta guía.",
            kr: "이 가이드는 아직 이미지가 없습니다. 이 가이드에 이미지를 제공할 수 있다면 개발자에게 연락해 주세요.",
            jp: "このガイドにはまだ画像がありません。このガイド用の画像を提供できる場合は、開発者にご連絡ください。",
            br: "Este guia ainda não tem imagens, por favor entre em contato com o desenvolvedor se puder fornecer imagens para este guia."
        }
    },
    unsuplang: {
        color: 'red',
        class: 'guide-status-red',
        // Only shows when current language is NOT in the guide's available languages
        showForAllLanguages: false,
        info: {
            en: "This guide is not available in your selected language, please contact the developer if you can provide a translation for this guide.",
            es: "Esta guía no está disponible en tu idioma seleccionado, por favor contacta al desarrollador si puedes proporcionar una traducción para esta guía.",
            kr: "이 가이드는 선택한 언어로 제공되지 않습니다. 이 가이드의 번역을 제공할 수 있다면 개발자에게 연락해 주세요.",
            jp: "このガイドは選択した言語では利用できません。このガイドの翻訳を提供できる場合は、開発者にご連絡ください。",
            br: "Este guia não está disponível no idioma selecionado, por favor entre em contato com o desenvolvedor se puder fornecer uma tradução para este guia."
        }
    },
    autotrlang: {
        color: 'yellow',
        class: 'guide-status-yellow',
        // Only shows when current language IS in the guide's available languages
        // (since auto-translation applies only to available languages)
        showForAllLanguages: false,
        showOnlyForAvailableLanguages: true,
        info: {
            en: "The translation for this guide was automatically generated, please contact the developer if you can provide a better translation for this guide.",
            es: "La traducción de esta guía fue generada automáticamente, por favor contacta al desarrollador si puedes proporcionar una mejor traducción para esta guía.",
            kr: "이 가이드의 번역은 자동으로 생성되었습니다. 더 나은 번역을 제공할 수 있다면 개발자에게 연락해 주세요.",
            jp: "このガイドの翻訳は自動生成されました。より良い翻訳を提供できる場合は、開発者にご連絡ください。",
            br: "A tradução deste guia foi gerada automaticamente, por favor entre em contato com o desenvolvedor se puder fornecer uma tradução melhor para este guia."
        }
    }
};

function renderGuideStatusWarnings(entry) {
    const warnings = [];
    const currentLang = getCurrentLang();
    
    // Get the list of languages this guide is available in
    // This should be an array like ['en', 'es'] stored in the guide entry
    const availableLanguages = entry.availableLanguages || ['en'];
    const isLangAvailable = availableLanguages.includes(currentLang);
    
    Object.keys(GUIDE_STATUS_CONFIG).forEach(statusKey => {
        if (entry[statusKey] !== true) return;
        
        const config = GUIDE_STATUS_CONFIG[statusKey];
        
        // Language-based filtering
        if (!config.showForAllLanguages) {
            // For warnings that only appear when the language is NOT available
            if (config.showOnlyForAvailableLanguages === undefined) {
                if (isLangAvailable) return; // Skip if language is available
            }
            // For warnings that only appear when the language IS available
            if (config.showOnlyForAvailableLanguages === true) {
                if (!isLangAvailable) return; // Skip if language is not available
            }
        }
        
        const message = getLocalizedValue(config.info, config);
        if (!message) return;
        
        const warning = createElement('div', {
            class: `guide-status-warning ${config.class}`
        }, []);
        
        const icon = createElement('span', { class: 'guide-status-warning-icon' }, ['⚠']);
        const text = createElement('span', { class: 'guide-status-warning-text' }, [message]);
        
        warning.appendChild(icon);
        warning.appendChild(text);
        warnings.push(warning);
    });
    
    if (warnings.length === 0) return null;
    
    const wrapper = createElement('div', { class: 'guide-status-warnings' }, []);
    warnings.forEach(w => wrapper.appendChild(w));
    return wrapper;
}

// ============================================================
// MECH STATUS ICONS CONFIG
// ============================================================
const MECH_STATUS_CONFIG = {
    unavoidable: {
        icon: '/images/unavoidable.png',
        info: {
            en: 'Resurrection titles and effects do not work during this mechanic.',
            es: 'Los títulos y efectos de resurrección no funcionan durante esta mecánica.',
            kr: '이 메커니즘 동안 부활 타이틀과 효과가 작동하지 않습니다.',
            jp: 'このメカニズム中、復活タイトルと効果は機能しません。',
            br: 'Títulos e efeitos de ressurreição não funcionam durante esta mecânica.'
        },
        class: 'mech-status-unavoidable'
    },
    iframe: {
        icon: '/images/iframe.png',
        info: {
            en: 'Invincibility frames are bypassed by this mechanic.',
            es: 'Los marcos de invencibilidad son ignorados por esta mecánica.',
            kr: '이 메커니즘은 무적 프레임을 무시합니다.',
            jp: 'このメカニズムは無敵フレームを無視します。',
            br: 'Frames de invencibilidade são ignorados por esta mecânica.'
        },
        class: 'mech-status-iframe'
    },
    groggy: {
        icon: '/images/groggy.png',
        info: {
            en: 'The boss enters groggy state after mechanic completion.',
            es: 'El jefe entra en estado groggy después de completar la mecánica.',
            kr: '메커니즘 완료 후 보스가 그로기 상태에 들어갑니다.',
            jp: 'メカニズム完了後、ボスがグロッキー状態になります。',
            br: 'O chefe entra em estado groggy após a conclusão da mecânica.'
        },
        class: 'mech-status-groggy'
    },
    heal: {
        icon: '/images/heal.png',
        info: {
            en: 'Failing to fulfill the mechanic clear condition results in boss healing.',
            es: 'No cumplir la condición de superación de la mecánica resulta en curación del jefe.',
            kr: '메커니즘 클리어 조건을 충족하지 못하면 보스가 회복합니다.',
            jp: 'メカニズムのクリア条件を満たさないと、ボスが回復します。',
            br: 'Falhar em cumprir a condição de conclusão da mecânica resulta em cura do chefe.'
        },
        class: 'mech-status-heal'
    },
    timed: {
        icon: '/images/timed.png',
        info: {
            en: 'This mech has a time limit until mechanic ends in failure if its condition is not fulfilled.',
            es: 'Esta mecánica tiene un límite de tiempo hasta que termina en fracaso si no se cumple su condición.',
            kr: '이 메커니즘은 조건이 충족되지 않으면 실패로 끝나는 시간 제한이 있습니다.',
            jp: 'このメカニズムは条件が満たされない場合、失敗で終了する時間制限があります。',
            br: 'Esta mecânica tem um limite de tempo até terminar em falha se sua condição não for cumprida.'
        },
        class: 'mech-status-timed'
    },
    deathtimed: {
        icon: '/images/timed.png',
        info: {
            en: 'This mech has a time limit until mechanic ends in death if its condition is not fulfilled.',
            es: 'Esta mecánica tiene un límite de tiempo hasta que termina en muerte si no se cumple su condición.',
            kr: '이 메커니즘은 조건이 충족되지 않으면 죽음으로 끝나는 시간 제한이 있습니다.',
            jp: 'このメカニズムは条件が満たされない場合、死亡で終了する時間制限があります。',
            br: 'Esta mecânica tem um limite de tempo até terminar em morte se sua condição não for cumprida.'
        },
        class: 'mech-status-deathtimed'
    },
    wipetimed: {
        icon: '/images/timed.png',
        info: {
            en: 'This mech has a time limit until mechanic ends in party wipe if its condition is not fulfilled.',
            es: 'Esta mecánica tiene un límite de tiempo hasta que termina en eliminación del grupo si no se cumple su condición.',
            kr: '이 메커니즘은 조건이 충족되지 않으면 파티 전멸로 끝나는 시간 제한이 있습니다.',
            jp: 'このメカニズムは条件が満たされない場合、パーティ全滅で終了する時間制限があります。',
            br: 'Esta mecânica tem um limite de tempo até terminar em wipe do grupo se sua condição não for cumprida.'
        },
        class: 'mech-status-wipetimed'
    },
    magneticfield: {
        icon: '/images/magneticfield.png',
        info: {
            en: 'This attack increases magnetic field size.',
            es: 'Este ataque aumenta el tamaño del campo magnético.',
            kr: '이 공격은 자기장 크기를 증가시킵니다.',
            jp: 'この攻撃は磁場のサイズを増加させます。',
            br: 'Este ataque aumenta o tamanho do campo magnético.'
        },
        class: 'mech-status-magneticfield'
    },
    superarmor: {
        icon: '/images/superarmor.png',
        info: {
            en: 'Super Armor is bypassed by this mechanic.',
            es: 'La Súper Armadura es ignorada por esta mecánica.',
            kr: '이 메커니즘은 슈퍼 아머를 무시합니다.',
            jp: 'このメカニズムはスーパーアーマーを無視します。',
            br: 'Super Armadura é ignorada por esta mecânica.'
        },
        class: 'mech-status-superarmor'
    },
    hyper: {
        icon: '/images/hyper.png',
        info: {
            en: 'Boss enters Hyper Armor state during this mechanic.\n Hyper Armor: Becomes immune to knockback effects and debuffs.',
            es: 'El jefe entra en el estado de Hiper Armadura durante esta mecánica.\n Hiper Armadura: Se vuelve inmune a los efectos de empuje y debuffs.',
            kr: '보스는 이 메커니즘 동안 하이퍼 아머 상태로 진입합니다.\n 하이퍼 아머: 넉백 효과와 디버프에 대해 면역이 됩니다.',
            jp: 'ボスはこのメカニズム中にハイパーアーマー状態に進入します。\n ハイパーアーマー: ノックバック効果とデバフに免疫を持ちます。',
            br: 'Chefe entra no estado de Hiper Armadura durante esta mecânica.\n Hiper Armadura: Torna-se imune aos efeitos de empurrão e debuffs.'
        },
        class: 'mech-status-hyper'
    },
    inv: {
        icon: '/images/inv.png',
        info: {
            en: 'Boss enters Invincibility state during this mechanic.\n Invincibility: Becomes immune to all damage.',
            es: 'El jefe entra en el estado de Invincibilidad durante esta mecánica.\n Invincibilidad: Se vuelve inmune a todo el daño.',
            kr: '보스는 이 메커니즘 동안 무적 상태로 진입합니다.\n 무적: 모든 데미지에 대해 면역이 됩니다.',
            jp: 'ボスはこのメカニズム中に無敵状態に進入します。\n 無敵: すべてのダメージに免疫を持ちます。',
            br: 'Chefe entra no estado de Invencibilidade durante esta mecânica.\n Invencibilidade: Torna-se imune a todo o dano.'
        },
        class: 'mech-status-inv'
    }
};

function createStatusIcon(statusKey, customLabel, showText = false) {
    const config = MECH_STATUS_CONFIG[statusKey];
    if (!config) return null;
    
    // Only use customLabel if provided, otherwise use config.label
    const labelText = customLabel || config.label || null;
    // Use getLocalizedValue for info since it's now a multilingual object
    const tooltipText = getLocalizedValue(config.info, config) || '';
    
    const icon = createElement('span', {
        class: `mech-status-icon ${config.class}`,
        dataset: { tooltip: tooltipText }
    }, []);
    
    const img = createElement('img', {
        src: config.icon,
        alt: statusKey,
        loading: 'lazy'
    }, []);
    icon.appendChild(img);
    
    // Only add label if showText is true AND we have text to show
    if (showText && labelText) {
        const label = createElement('span', { class: 'mech-status-label' }, [labelText]);
        icon.appendChild(label);
    }
    
    // Tooltip on hover
    icon.addEventListener('mouseenter', (e) => {
        const tooltip = createElement('div', { class: 'mech-status-tooltip' }, [tooltipText]);
        tooltip.style.position = 'fixed';
        document.body.appendChild(tooltip);
        
        const rect = icon.getBoundingClientRect();
        tooltip.style.left = rect.left + 'px';
        tooltip.style.top = (rect.bottom + 6) + 'px';
        
        icon._tooltip = tooltip;
    });
    
    icon.addEventListener('mouseleave', () => {
        if (icon._tooltip) {
            icon._tooltip.remove();
            icon._tooltip = null;
        }
    });
    
    return icon;
}

function renderStatusIcons(item, showText = false) {
    if (!item || typeof item !== 'object') return [];
    
    const icons = [];
    Object.keys(MECH_STATUS_CONFIG).forEach(statusKey => {
        if (item[statusKey] !== undefined && item[statusKey] !== false) {
            const value = item[statusKey];
            // If value is a string, use it as custom label
            // If true, use default label from config
            const customLabel = typeof value === 'string' ? value : null;
            
            const icon = createStatusIcon(statusKey, customLabel, showText);
            if (icon) icons.push(icon);
        }
    });
    
    return icons;
}

function resolveMechReferences(container) {
    if (!window.translationManager?.renderRichText) return;
    
    // Find all mech names in the container
    const mechNames = new Set();
    container.querySelectorAll('.mechname').forEach(el => {
        const text = el.textContent.trim();
        if (text) mechNames.add(text);
    });
    
    container.querySelectorAll('.variant-header, .ctitle').forEach(el => {
        const text = el.textContent.trim();
        if (text) mechNames.add(text);
    });
    
    console.log('resolveMechReferences - Found mech names:', Array.from(mechNames));
    
    if (mechNames.size === 0) return;
    
    const anchorMap = new Map();
    mechNames.forEach(name => {
        const anchor = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        anchorMap.set(anchor, name);
    });
    
    console.log('resolveMechReferences - Anchor map:', Array.from(anchorMap.entries()));
    
    // Walk ALL text nodes (not just ones with <>)
    const walker = document.createTreeWalker(
        container,
        NodeFilter.SHOW_TEXT,
        {
            acceptNode: function(node) {
                if (node.parentElement.tagName === 'SCRIPT' || 
                    node.parentElement.tagName === 'STYLE' ||
                    node.parentElement.closest('.mechname') ||
                    node.parentElement.closest('.mech-reference') ||
                    node.parentElement.closest('a') ||
                    node.parentElement.closest('.glossary-term')) {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        }
    );
    
    const nodesToReplace = [];
    let node;
    while (node = walker.nextNode()) {
        const text = node.textContent || '';
        // Accept any node that contains < or could match a mech name
        if (/</.test(text) || Array.from(anchorMap.keys()).some(k => text.toLowerCase().includes(k))) {
            nodesToReplace.push(node);
        }
    }
    
    console.log('resolveMechReferences - Text nodes to process:', nodesToReplace.length);

    console.log('resolveMechReferences - container HTML snippet:', container.innerHTML.substring(0, 500));
    
    nodesToReplace.forEach(node => {
        const parent = node.parentElement;
        const text = node.textContent;
        
        console.log('Processing text:', text.substring(0, 100));
        
        // Process <> patterns
        let processed = text.replace(/<([^>]+)>/g, (match, token) => {
            const trimmed = token.trim();
            if (!trimmed) return '';
            
            // Skip HTML tags
            if (/^(\/)?(strong|em|b|i|u|br|p|span|div|h[1-6]|ul|ol|li|a|img|audio|video|source|table|tbody|thead|abbr|tfoot|tr|td|th|caption|colgroup|col|iframe|figure|figcaption)\b/i.test(trimmed)) {
                return match;
            }
            
            const anchor = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
            console.log('  Checking token:', trimmed, '-> anchor:', anchor, 'exists:', anchorMap.has(anchor));
            
            if (anchorMap.has(anchor)) {
                const color = window.translationManager?.getPrimaryColor?.() || '#ffe066';
                return `<a class="mech-reference" data-mech-anchor="${anchor}" style="color:${color};cursor:pointer;">${trimmed}</a>`;
            }
            
            // Not a mech - return the text without brackets
            return trimmed;
        });
        
        if (processed !== text) {
            console.log('  Replacing node with processed HTML');
            const span = document.createElement('span');
            span.innerHTML = processed;
            parent.replaceChild(span, node);
        }
    });
}

function processMechTokens(text, mechNames) {
    return text.replace(/<([^>]+)>/g, (match, token) => {
        const trimmed = token.trim();
        if (!trimmed) return '';
        
        if (/^(\/)?(strong|em|b|i|u|br|p|span|div|h[1-6]|ul|ol|li|a|img|audio|video|source|table|tbody|thead|abbr|tfoot|tr|td|th|caption|colgroup|col|iframe|figure|figcaption)\b/i.test(trimmed)) {
            return match;
        }
        
        const anchorId = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        const found = Array.from(mechNames).some(name => {
            const nameAnchor = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
            return nameAnchor === anchorId;
        });
        
        if (found) {
            return `<a class="mech-reference" data-mech-anchor="${anchorId}">${trimmed}</a>`;
        }
        
        return trimmed;
    });
}

// ============================================================
// URL ROUTING & DEEP LINKING
// ============================================================

function updateUrlForGuide(guideId) {
    const entry = guideData.find(item => item.id === guideId);
    if (!entry) return;
    
    // Use hash-based URL: /guides.html#cop
    const newUrl = `${window.location.origin}${window.location.pathname}${window.location.search}#${entry.id}`;
    window.history.pushState({ guideId: guideId }, '', newUrl);
    
    if (entry.meta) {
        updateMetaTags(entry);
    }
}

function updateMetaTags(entry) {
    if (!entry.meta) return;
    
    const title = getLocalizedValue(entry.meta.title, entry.meta) || '';
    const description = getLocalizedValue(entry.meta.description, entry.meta) || '';
    const image = entry.meta.image || '';
    const url = `${window.location.origin}${window.location.pathname}${window.location.search}#${entry.id}`;
    
    document.title = title || document.title;
    
    updateMetaTag('og:title', title);
    updateMetaTag('og:description', description);
    updateMetaTag('og:image', image);
    updateMetaTag('og:url', url);
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', image);
    updateMetaTag('description', description);
}

function updateMetaTag(property, content) {
    if (!content) return;
    let meta = document.querySelector(`meta[property="${property}"]`) ||
               document.querySelector(`meta[name="${property}"]`);
    if (meta) meta.setAttribute('content', content);
}

function handlePopState() {
    handleHashChange();
}

// Also handle hash changes (for when someone navigates via hash directly)
function handleHashChange() {
    const hash = window.location.hash.replace('#', '');
    if (document.body.dataset.page === 'calculators') {
        const calculator = guideData.find(item => item.id === hash && item.calculatorType);
        if (calculator) {
            showInlineCalculator(calculator);
        } else {
            closeInlineCalculator(false);
        }
        return;
    }

    if (hash) {
        const entry = guideData.find(item => item.id === hash);
        if (entry && !entry.calculatorType) {
            openGuide(entry.id, { updateHistory: false });
        } else {
            closeGuide({ clearHash: false });
        }
    } else {
        closeGuide({ clearHash: false });
    }
}

function checkUrlForGuide() {
    // Check hash on page load
    const hash = window.location.hash.replace('#', '');
    if (hash) {
        const entry = guideData.find(item => item.id === hash);
        if (entry && !entry.calculatorType) {
            setTimeout(() => openGuide(entry.id, { updateHistory: false }), 100);
        }
    }
}

function openGuide(guideId, { updateHistory = true } = {}) {
    const entry = guideData.find(item => item.id === guideId);
    if (!entry) {
        console.warn(`Guide not found: ${guideId}`);
        return;
    }

    if (document.body.dataset.page === 'calculators' && entry.calculatorType) {
        showInlineCalculator(entry);
        return;
    }
    if (entry.calculatorType) return;

    const currentModal = document.getElementById(GUIDE_MODAL_ID);
    if (currentModal?.dataset.guideId === guideId) return;
    if (!currentModal) {
        lastGuideTrigger = document.activeElement;
    }
    closeGuide({ clearHash: false, restoreFocus: false });

    const overlay = createGuideModal(entry);
    document.body.appendChild(overlay);
    setupRaidGuideScrollPersistence(overlay.querySelector('.guide-modal'));
    overlay.querySelector('.guide-modal-close')?.focus();
    
    // Apply raid color theme
    applyRaidColorTheme(entry);
    
    if (updateHistory) updateUrlForGuide(guideId);
    
    requestAnimationFrame(() => {
        initConceptTriggers(overlay);
        initTableNotes(overlay);
        if (window.translationManager?.applyTranslations) {
            window.translationManager.applyTranslations(overlay);
        }
        if (window.updateTableVisibility) {
            window.updateTableVisibility(overlay);
        }
    });
    
    document.body.classList.add('guide-modal-open');
}

function closeGuide({ clearHash = true, restoreFocus = true } = {}) {
    const overlay = document.getElementById(GUIDE_OVERLAY_ID);
    if (overlay) {
        overlay.classList.add('animate-close-down');
        overlay.addEventListener('animationend', () => {
            overlay.remove();
        }, { once: true });
    }
    document.body.classList.remove('guide-modal-open');
    
    // Reset raid color theme
    resetRaidColorTheme();
    
    if (clearHash && window.location.hash) {
        window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}`);
    }

    if (restoreFocus && lastGuideTrigger?.isConnected) {
        lastGuideTrigger.focus();
    }
    if (restoreFocus) lastGuideTrigger = null;
}

function showInlineCalculator(entry) {
    closeInlineCalculator(false);

    let overlay = document.getElementById(CALCULATOR_OVERLAY_ID);
    if (!overlay) {
        overlay = createElement('div', {
            id: CALCULATOR_OVERLAY_ID,
            class: 'calculator-modal-overlay'
        }, []);

        const modal = createElement('div', {
            id: CALCULATOR_MODAL_ID,
            class: 'calculator-modal',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': getTranslation(entry.titleKey) || entry.id,
            tabindex: '-1'
        }, []);

        const closeButton = createElement('button', {
            type: 'button',
            class: 'calculator-modal-close',
            'aria-label': 'Close calculator'
        }, ['×']);
        closeButton.addEventListener('click', () => closeInlineCalculator());

        const host = createElement('div', {
            class: 'calculator-modal-content',
            id: 'calculator-widget-host'
        }, []);
        modal.append(closeButton, host);
        overlay.appendChild(modal);
        overlay.addEventListener('click', (event) => {
            if (event.target === overlay) closeInlineCalculator();
        });
        document.body.appendChild(overlay);
    }

    const host = overlay.querySelector('#calculator-widget-host');
    host.querySelectorAll('.calculator-widget-panel').forEach(panel => {
        panel.hidden = panel.dataset.calculatorId !== entry.id;
    });

    let panel = Array.from(host.querySelectorAll('.calculator-widget-panel'))
        .find(item => item.dataset.calculatorId === entry.id);
    if (!panel) {
        panel = createElement('div', {
            class: 'calculator-widget-panel',
            id: `calculator-widget-${entry.id}`,
            dataset: { calculatorId: entry.id }
        }, []);
        host.appendChild(panel);
        renderCalculatorWidget(entry, panel);
    }
    panel.hidden = false;
    window.translationManager?.applyTranslations(panel);
    overlay.querySelector('.calculator-modal')?.setAttribute(
        'aria-label',
        getTranslation(entry.titleKey) || entry.id
    );

    if (window.location.hash !== `#${entry.id}`) {
        window.history.replaceState(
            { calculatorId: entry.id },
            '',
            `${window.location.pathname}${window.location.search}#${entry.id}`
        );
    }

    document.body.classList.add('calculator-modal-open');
    overlay.querySelector('.calculator-modal-close')?.focus();
}

function closeInlineCalculator(clearHash = true) {
    const overlay = document.getElementById(CALCULATOR_OVERLAY_ID);
    if (!overlay) return false;

    overlay.classList.add('animate-close-down');
    overlay.addEventListener('animationend', () => overlay.remove(), { once: true });
    document.body.classList.remove('calculator-modal-open');

    if (clearHash && window.location.hash) {
        window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}`);
    }
    return true;
}

function toggleInlineCalculator(entry) {
    const overlay = document.getElementById(CALCULATOR_OVERLAY_ID);
    const visiblePanel = overlay?.querySelector('.calculator-widget-panel:not([hidden])');
    if (overlay && visiblePanel?.dataset.calculatorId === entry.id) {
        closeInlineCalculator();
        return;
    }
    showInlineCalculator(entry);
}


function getCategoryLabel(category) {
    const guideSections = getTranslationObject(`general.guide_sections.${category}`, false);
    const gameSections = guideSections
        ? null
        : getTranslationObject(`general.game_sections.${category}`, false);
    const label = getLocalizedValue(guideSections || gameSections);
    if (Array.isArray(label)) return label.join(' ');
    return label || CATEGORY_LABELS[category] || CATEGORY_LABELS.misc;
}

function renderGuideCard(entry) {
    const isCalculator = Boolean(entry.calculatorType && document.body.dataset.page === 'calculators');
    const titleText = getTranslation(entry.titleKey) || entry.id;
    const searchText = [
        titleText,
        isCalculator ? 'calculator' : entry.category,
        entry.belongsto,
        isCalculator ? getLocalizedValue(entry.summary, entry) : '',
        entry.searchTerms
    ].filter(Boolean).join(' ').toLowerCase();
    const card = createElement('article', {
        class: 'guide-card',
        dataset: { searchText }
    }, []);

    const trigger = createElement('button', {
        type: 'button',
        class: 'guide-card-trigger',
        dataset: { guideId: entry.id },
        'aria-expanded': 'false',
        'aria-controls': isCalculator ? CALCULATOR_MODAL_ID : null,
        'aria-haspopup': isCalculator ? null : 'dialog',
        'aria-labelledby': `guide-card-title-${entry.id}`
    }, []);
    const iconWrapper = createElement('span', { class: 'guide-card-icon' }, []);
    
    if (entry.icon) {
        trigger.classList.add('has-icon');
        const iconSrc = getLocalizedValue(entry.icon);
        const img = createElement('img', {
            src: iconSrc,
            alt: '',
            loading: 'lazy'
        }, []);
        iconWrapper.appendChild(img);
    } else {
        iconWrapper.hidden = true;
    }
    
    trigger.append(
        iconWrapper,
        createElement('span', { class: 'guide-card-title' }, [titleText]),
        createElement('span', { class: 'guide-card-arrow', 'aria-hidden': 'true' }, [
            isCalculator ? '+' : '→'
        ])
    );
    const summary = getLocalizedValue(entry.summary, entry);
    trigger.querySelector('.guide-card-title').id = `guide-card-title-${entry.id}`;
    card.appendChild(trigger);
    if (isCalculator && summary) card.appendChild(createElement('p', { class: 'guide-card-summary' }, [summary]));
    return card;
}

function buildGuideIndex() {
    const listContainer = document.getElementById('guide-list');
    if (!listContainer) {
        return;
    }

    listContainer.innerHTML = '';
    if (listContainer.dataset.indexMode === 'calculators') {
        const section = createElement('section', { class: 'guide-section' }, []);
        const grid = createElement('div', { class: 'guide-section-grid' }, []);
        guideData
            .filter(entry => entry.calculatorType)
            .forEach(entry => grid.appendChild(renderGuideCard(entry)));
        section.appendChild(grid);
        listContainer.appendChild(section);
    } else {
        const grouped = {};

        guideData.filter(entry => !entry.calculatorType).forEach(entry => {
            const category = entry.category || 'misc';
            if (!grouped[category]) grouped[category] = [];
            grouped[category].push(entry);
        });

        CATEGORY_ORDER.forEach(category => {
            const entries = grouped[category];
            if (!entries || !entries.length) return;

            const section = createElement('section', { class: 'guide-section' }, [
                createElement('h2', { class: 'guide-section-title' }, [getCategoryLabel(category)])
            ]);

            if (category === 'raid') {
                const byRaid = {};
                entries.forEach(entry => {
                    const owner = entry.belongsto || 'Other';
                    if (!byRaid[owner]) byRaid[owner] = [];
                    byRaid[owner].push(entry);
                });

                RAID_ORDER.concat(Object.keys(byRaid).filter(owner => !RAID_ORDER.includes(owner)))
                    .forEach(owner => {
                        const raidEntries = byRaid[owner];
                        if (!raidEntries?.length) return;

                        const raidSection = createElement('section', { class: 'guide-raid-group' }, [
                            createElement('h3', { class: 'raid-owner-title' }, [owner])
                        ]);
                        const grid = createElement('div', { class: 'guide-section-grid' }, []);
                        raidEntries.forEach(entry => grid.appendChild(renderGuideCard(entry)));
                        raidSection.appendChild(grid);
                        section.appendChild(raidSection);
                    });
            } else {
                const grid = createElement('div', { class: 'guide-section-grid' }, []);
                entries.forEach(entry => grid.appendChild(renderGuideCard(entry)));
                section.appendChild(grid);
            }

            listContainer.appendChild(section);
        });
    }

    initializeResourceSearch(listContainer);
}

function initializeResourceSearch(listContainer) {
    const input = document.getElementById('guide-search');
    const status = document.getElementById('guide-search-status');
    if (!input) return;

    input.placeholder = getTranslation('general.resource_search.placeholder');

    const updateResults = () => {
        const query = input.value.trim().toLowerCase();
        let visibleCount = 0;

        listContainer.querySelectorAll('.guide-card').forEach(card => {
            const matches = !query || card.dataset.searchText.includes(query);
            card.hidden = !matches;
            if (matches) visibleCount++;
        });

        listContainer.querySelectorAll('.guide-raid-group').forEach(group => {
            group.hidden = !group.querySelector('.guide-card:not([hidden])');
        });
        listContainer.querySelectorAll('.guide-section').forEach(section => {
            section.hidden = !section.querySelector('.guide-card:not([hidden])');
        });

        if (status) {
            status.textContent = visibleCount === 0
                ? getTranslation('general.resource_search.no_results')
                : `${getTranslation('general.resource_search.result_count')} ${visibleCount}`;
        }
    };

    input.addEventListener('input', updateResults);
    updateResults();
}

function handleGuideLinkClick(event) {
    const button = event.target.closest('[data-guide-id]');
    if (!button) {
        return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();
    const guideId = button.dataset.guideId;
    if (guideId) {
        const entry = guideData.find(item => item.id === guideId);
        if (entry?.calculatorType) {
            if (document.body.dataset.page === 'calculators') toggleInlineCalculator(entry);
        } else {
            openGuide(guideId);
        }
    }
}

function renderGenericImage(value) {
    if (!value || typeof value !== 'object') return null;

    const imgWrapper = createElement('div', { class: 'guide-image-group' }, []);

    const layers = [
        { key: 'primary',   containerClass: 'image-layer-primary' },
        { key: 'secondary', containerClass: 'image-layer-secondary' },
        { key: 'tertiary',  containerClass: 'image-layer-tertiary' },
        { key: 'normal',    containerClass: 'image-layer-normal' },
        { key: 'small',     containerClass: 'image-layer-small' }
    ];

    if (value.icoBlock === true) {
        layers.push({ key: 'ico', containerClass: 'image-layer-ico' });
    }

    layers.forEach(layer => {
        const layerData = value[layer.key];
        if (!layerData) return;

        const images = Array.isArray(layerData) ? layerData : [layerData];

        const isIcoBlock = value.icoBlock === true && layer.key === 'ico';
        const blockImages = isIcoBlock
            ? images
            : images.filter(img => !(img && typeof img === 'object' && img.inline === true));

        if (blockImages.length === 0) return;

        const layerContainer = createElement('div', { 
            class: `image-layer ${layer.containerClass}` 
        }, []);

        blockImages.forEach(imgData => {
            const figure = createElement('figure', { class: 'guide-image-figure' }, []);

            let src, altText, captionType;
            if (typeof imgData === 'string') {
                src = imgData;
                altText = '';
                captionType = 'default';
            } else if (typeof imgData === 'object') {
                src = imgData.src;
                altText = getLocalizedValue(imgData.alt, imgData) || '';
                captionType = imgData.captionType || 'default';
            }
            if (!src) return;

            const img = createElement('img', {
                src: src,
                alt: altText,
                title: altText,
                loading: 'lazy',
                class: 'guide-image'
            }, []);
            img.addEventListener('click', () => openImageLightbox(src, altText));
            figure.appendChild(img);

            if (altText) {
                const caption = createElement('figcaption', { class: 'guide-image-caption' }, []);
                if (captionType === 'quote') {
                    caption.textContent = `"${altText}"`;
                    caption.classList.add('caption-quote');
                } else {
                    caption.textContent = altText;
                }
                figure.appendChild(caption);
            }

            layerContainer.appendChild(figure);
        });

        imgWrapper.appendChild(layerContainer);
    });

    return imgWrapper;
}

window.renderGenericImage = renderGenericImage;
window.openImageLightbox = openImageLightbox;
window.closeImageLightbox = closeImageLightbox;

function initializeGuideManager() {
    buildGuideIndex();
    initializeProgressionNavigation();

    document.body.addEventListener('click', handleGuideLinkClick);
    document.addEventListener('keydown', handleEscapeKey);
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    
    // Handle mech reference clicks inside guide modal
    setupMechReferenceHandler();
    
    checkUrlForGuide();
}

function initializeProgressionNavigation() {
    const groups = document.querySelectorAll('.progression-nav-group');
    groups.forEach((group) => {
        const summary = group.querySelector(':scope > summary');
        summary?.addEventListener('click', () => {
            group.dataset.manualPinned = 'true';
        });
    });
}

function setupMechReferenceHandler() {
    document.body.addEventListener('click', (event) => {
        const link = event.target.closest('.mech-reference[data-mech-anchor]');
        if (!link) return;
        
        const modal = link.closest('.guide-modal');
        if (!modal) return;
        
        event.preventDefault();
        
        const targetId = link.getAttribute('data-mech-anchor');
        console.log('Looking for mech target:', targetId);
        
        // Try finding by ID first
        let target = modal.querySelector(`#${CSS.escape(targetId)}`);
        
        // If not found, try finding by mechname text content
        if (!target) {
            const allMechs = modal.querySelectorAll('.mech[id]');
            for (const mech of allMechs) {
                if (mech.id === targetId) {
                    target = mech;
                    break;
                }
            }
        }
        
        if (!target) {
            console.warn('Mech target not found:', targetId);
            return;
        }
        
        console.log('Found target:', target, 'Scrolling...');
        
        const scrollContainer = modal.querySelector('.guide-modal-scroll');
        if (!scrollContainer) return;
        
        // Save current scroll position
        const previousScroll = scrollContainer.scrollTop;
        
        // Calculate position to center the target
        const containerHeight = scrollContainer.clientHeight;
        const targetHeight = target.offsetHeight;
        const targetOffsetTop = target.offsetTop;
        
        let scrollTarget = targetOffsetTop - (containerHeight / 2) + (targetHeight / 2);
        scrollTarget = Math.max(0, scrollTarget);
        
        // Scroll to target
        scrollContainer.scrollTo({ top: scrollTarget, behavior: 'smooth' });
        
        // Highlight the target after scroll completes
        setTimeout(() => {
            highlightMechTarget(target, scrollContainer);
        }, 400); // Wait for smooth scroll
        
        // Show back button
        showMechBackButton(modal, scrollContainer, previousScroll, target);
    });
}

function highlightMechTarget(target, scrollContainer) {
    // Remove any existing highlight
    const existing = document.querySelector('.mech-highlight');
    if (existing) existing.classList.remove('mech-highlight');
    
    // Add highlight
    target.classList.add('mech-highlight');
    
    // Remove highlight when scrolling away or clicking back
    const removeHighlight = () => {
        target.classList.remove('mech-highlight');
        scrollContainer.removeEventListener('scroll', scrollCheck);
    };
    
    const scrollCheck = () => {
        const targetRect = target.getBoundingClientRect();
        const containerRect = scrollContainer.getBoundingClientRect();
        const isVisible = targetRect.bottom > containerRect.top && targetRect.top < containerRect.bottom;
        
        if (!isVisible) {
            removeHighlight();
        }
    };
    
    scrollContainer.addEventListener('scroll', scrollCheck, { once: false });
    
    // Store cleanup function on the target
    target._removeHighlight = removeHighlight;
    
    // Auto-remove after 8 seconds
    target._highlightTimeout = setTimeout(removeHighlight, 8000);
}

function showMechBackButton(modal, scrollContainer, previousScroll, target) {
    // Remove any existing back button
    const existing = modal.querySelector('.mech-back-button');
    if (existing) {
        clearTimeout(existing._timeout);
        existing.remove();
    }
    
    // Remove highlight on previous target
    const prevHighlight = document.querySelector('.mech-highlight');
    if (prevHighlight && prevHighlight._removeHighlight) {
        clearTimeout(prevHighlight._highlightTimeout);
        prevHighlight._removeHighlight();
    }
    
    const backBtn = document.createElement('button');
    backBtn.className = 'mech-back-button';
    backBtn.textContent = '← Back';
    backBtn.addEventListener('click', () => {
        scrollContainer.scrollTo({ top: previousScroll, behavior: 'smooth' });
        backBtn.classList.remove('is-visible');
        
        // Remove highlight when clicking back
        if (target._removeHighlight) {
            clearTimeout(target._highlightTimeout);
            target._removeHighlight();
        }
        
        setTimeout(() => backBtn.remove(), 300);
    });
    
    modal.appendChild(backBtn);
    
    // Small delay to trigger transition
    requestAnimationFrame(() => {
        backBtn.classList.add('is-visible');
    });
    
    // Hide back button when target scrolls out of view
    const scrollHandler = () => {
        const targetRect = target.getBoundingClientRect();
        const containerRect = scrollContainer.getBoundingClientRect();
        const isVisible = targetRect.bottom > containerRect.top && targetRect.top < containerRect.bottom;
        
        if (!isVisible) {
            backBtn.classList.remove('is-visible');
            setTimeout(() => {
                if (!backBtn.classList.contains('is-visible')) {
                    backBtn.remove();
                }
            }, 300);
        } else {
            backBtn.classList.add('is-visible');
        }
    };
    
    scrollContainer.addEventListener('scroll', scrollHandler, { once: false });
    
    // Clean up when modal closes
    const observer = new MutationObserver(() => {
        if (!document.contains(modal)) {
            backBtn.remove();
            scrollContainer.removeEventListener('scroll', scrollHandler);
            observer.disconnect();
        }
    });
    observer.observe(document.body, { childList: true });
    
    // Auto-hide after 10 seconds
    const hideAfterDelay = setTimeout(() => {
        backBtn.classList.remove('is-visible');
        setTimeout(() => backBtn.remove(), 300);
    }, 10000);
    
    backBtn._timeout = hideAfterDelay;
    
    // Reset timeout on interaction
    backBtn.addEventListener('mouseenter', () => {
        clearTimeout(backBtn._timeout);
        backBtn._timeout = setTimeout(() => {
            backBtn.classList.remove('is-visible');
            setTimeout(() => backBtn.remove(), 300);
        }, 5000);
    });
}

window.openGuide = openGuide;

if (document.readyState === 'loading' || document.readyState === 'interactive') {
    document.addEventListener('DOMContentLoaded', initializeGuideManager, { once: true });
} else {
    initializeGuideManager();
}
