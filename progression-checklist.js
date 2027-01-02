import { data } from '/EHD.js';
import { readSavedReforgeSetups, saveReforgeSetup } from '/rc.js';
import { readSavedWeaponRolls } from '/scc.js';

const PROFILE_KEY = 'elhelper-progression-profile-v3';
const LEGACY_PROFILE_KEY = 'elhelper-progression-profile-v2';
const PACIFIC_TIME_ZONE = 'America/Los_Angeles';
const ARMOR_TYPES = ['elrianode', 'amethystine', 'tenebrous', 'exascale'];
const ARMOR_PIECES = ['top', 'bottom', 'gloves', 'shoes'];
const PROGRESSION_SECTIONS = [
    ['elrianode', 'elrianode'],
    ['varnimyr', 'varnimyr'],
    ['rigomor', 'rigomor'],
    ['pruinaum', 'pruinaum'],
    ['pruinaum-outskirts', 'pruinaum_outskirts'],
    ['tirnog', 'tirnog'],
    ['abyss', 'abyss'],
    ['monaterra', 'monaterra'],
    ['serpentium', 'serpentium'],
    ['atmaram', 'atmaram'],
    ['mirror-del', 'mirror_del'],
    ['doom-aporia', 'doom_aporia'],
    ['nebulon-region', 'nebulon'],
    ['high-entropy', 'high_entropy'],
    ['nebulon-raid', 'nebulon_raid']
].map(([id, translationKey], index) => ({ id, translationKey, index }));

const SECTION_ERP_BENCHMARKS = [
    { section: 'serpentium', value: 200 },
    { section: 'nebulon-region', value: 400 },
    { section: 'high-entropy', value: 500 },
    { section: 'nebulon-raid', value: 550 }
];

const COPY = {
    en: {
        title: 'Progression Checklist',
        gearTab: 'Gear Checklist',
        contentTab: 'Recommended Content',
        gearGroupAccessories: 'Accessories',
        gearGroupEquipment: 'Equipment',
        gearGroupCustomization: 'Customization',
        combatProfile: 'Combat Profile',
        progressionSection: 'Last reachable section',
        progressionHint: 'Choose the latest progression section you can currently reach.',
        erp: 'Current ERP',
        save: 'Save',
        saveStatus: 'Save your gear to build recommendations.',
        saved: 'Saved',
        unsaved: 'Unsaved changes',
        accessoryTier: 'Exodia Tier',
        standaloneTier: 'Standalone Tier',
        faceBottom: 'Face Bottom',
        ringTier: 'Ring Tier',
        slotOne: 'Slot 1',
        slotTwo: 'Slot 2',
        coreTier: 'Core Set Tier',
        armorTier: 'Armor Tier',
        iceBurner: 'Ice Burner Sets',
        weaponTier: 'Weapon Tier',
        customization: 'Skill Cut-In & Awakening Effect',
        petTier: 'Pet Tier',
        owned: 'Owned',
        setPieces: 'Pieces owned',
        accessory: 'Accessory',
        atmaQuality: "Atma'ram quality",
        averageReforge: 'Reforge level',
        reforgePercent: 'Progress to next level (%)',
        circuits: 'Circuit stat (%)',
        chipSuccess: 'Chip success',
        armorPiece: 'Armor piece',
        armorSet: 'Armor set',
        saveReforge: 'Save this reforge setup',
        reforgeName: 'Setup name',
        saveSetup: 'Save setup',
        loadReforge: 'Load a saved Reforge setup',
        chooseSetup: 'Choose a saved setup',
        load: 'Load',
        noReforgeSaves: 'No saved Reforge setups yet.',
        savedSetup: 'Reforge setup saved.',
        loadedSetup: 'Reforge setup loaded. Save the checklist to keep these changes.',
        enterSetupName: 'Enter a name before saving.',
        savedWeapon: 'Load a saved Weapon Roll',
        chooseWeaponRoll: 'Choose a saved Weapon Roll',
        loadScore: 'Load score',
        noWeaponRolls: 'No saved Weapon Rolls found.',
        weaponScore: 'Weapon score (pt)',
        scoreRange: 'Score from 0 to 35.',
        noOwnedPets: 'No paid pet options are tracked.',
        frequencyDaily: 'Daily',
        frequencyWeekly: 'Weekly',
        frequencyRepeatable: 'Repeatable',
        done: 'Done',
        completed: 'Completed this reset',
        reward: 'Rewards',
        priorityHigh: 'High priority',
        priorityMedium: 'Medium priority',
        priorityLow: 'Low priority',
        priorityOptional: 'Optional',
        none: 'None',
        notOwned: 'Not owned',
        accessoryOwnedCount: 'Accessories',
        petCount: 'Challenge pets owned',
        noteLegacy: 'Reforge is not available for this armor tier; values are shown as 21.',
        noRecommendation: 'No recommended content for this saved profile yet.',
        resetCompleted: 'Reset completed content using Pacific Time.',
        sectionReforge: 'Reforge settings',
        circuitsAndChips: 'Circuits and chips',
        iceFive: '5/5 set',
        iceThree: '3/3 set',
        metaAge: 'Meta',
        competentAge: 'Competent',
        outdatedAge: 'Outdated',
        notOwnedAge: 'Not Owned',
        iceAgeHint: 'Meta: under 9 months, Competent: under 2 years, Outdated: 2 years or older.',
        weaponStage: 'Weapon advancement stage',
        skillCutIn: 'Skill Cut-In obtained',
        awakeningEffect: 'Awakening Effect obtained',
        sanctuary: 'Sanctuary of the Soul',
        loadingDock: 'Methane Loading Dock',
        miningSite: 'Methane Mining Site',
        aquaWhistle: 'Aqua Whistle',
        heroicDungeon: 'Heroic Dungeon',
        eventDungeon: 'Event Dungeon',
        masterRoad: 'Master Road Dungeons',
        rossoRaid: 'Rosso Raid',
        abyssRaid: 'Abyss Raid',
        bertheRaid: 'Berthe Raid',
        serpentiumRaid: 'Serpentium Raid',
        aporiaRaid: 'Doom Aporia Raid',
        nebulonRaid: 'Nebulon Raid',
        henir: "Henir's Time and Space - Devil of Chaos",
        itemsRosso: 'Rosso accessories',
        itemsAbyss: 'Abyss accessories',
        itemsAporia: 'Doom Aporia accessories',
        itemsBerthe: 'Berthe accessories',
        mysticEnhancement: 'Mystic Enhancement',
        mysticTransfer: 'Mystic Transfer',
        imprint: 'Imprint',
        itemsSerpentium: 'Serpentium accessories',
        itemsNebulon: 'Nebulon accessories',
        faceguardReward: "Elite Glitter's Faceguard",
        atmaStone: 'Atma Magic Stone',
        ed: 'ED',
        circuitsReward: 'Circuits',
        chipsReward: 'Chips',
        nebulonSuit: 'Nebulon Suit',
        weaponAdvancement: 'Weapon Stage Advancement',
        petRecluse: 'Recluse',
        petAnnihilator: 'Annihilator',
        xp: 'EXP',
        ring: 'Ring upgrade',
        reasonRosso: 'Weekly clears can award the remaining accessories.',
        reasonChallengeRosso: 'Challenge clears can reward Recluse; these raids do not drop Rosso accessories.',
        reasonAbyss: 'Continue Abyss accessory and ring progression.',
        reasonBerthe: 'Weekly clears can award the remaining accessories.',
        reasonChallengeBerthe: 'Challenge clears can reward Annihilator; these raids do not drop Berthe accessories.',
        reasonSerpentium: 'Raid rewards include accessories and chips.',
        reasonAporia: 'Raid rewards include accessories, circuits, and chips.',
        reasonNebulon: 'Raid clears can award accessories and Nebulon Suit materials.',
        reasonFaceguard: 'Farm this dungeon for Elite Glitter’s Faceguard.',
        reasonMiningSite: 'A daily clear gives EXP and a chance at a Dock accessory.',
        reasonAqua: 'Collect Atma materials and ED from this daily dungeon.',
        reasonHeroic: 'Earn ED and materials in Heroic Dungeons.',
        reasonEvent: 'Event Dungeons provide customization and pet rewards.',
        reasonMasterRoad: 'Collect accessories from Master Road dungeons.',
        reasonSanctuary: 'Clear the dungeon for Baryon’s Fur.',
        reasonHenir: 'Practice raid mechanics and earn useful reward cubes.',
        reasonHenirHighEntropy: 'Earn circuits and Force Skills from High Entropy rewards.',
        rewardLabel: 'Reward',
        tierNone: 'Not acquired',
        exodiaRosso: 'Eternal Flame',
        exodiaAbyss: 'Sharp Abyss',
        exodiaAporia: 'Heritage of Aerial Fortress',
        standaloneBerthe: 'Berthe',
        standaloneSerpentium: 'Serpentium',
        standaloneNebulon: 'Nebulon',
        armorElrianode: 'Elrianode',
        armorAmethystine: 'Amethystine Prophecy',
        armorTenebrous: 'Tenebrous',
        armorExascale: 'Exascale',
        weaponApocalypse: 'Apocalypse-Type',
        weaponFlame: 'Flame of Judgment',
        weaponVestige: 'Vestige of Soul',
        weaponSubmergence: 'Submergence of Abyss',
        weaponDragon: "Undead Dragon's Will",
        abyssMysticsComplete: 'Completed Abyss Mystics',
        petPhoru: 'Phoru',
        petEp: 'EP Shop',
        petMellow: 'Mellow',
        petChallenge: 'Challenge pets',
        petPaid: 'Paid',
        challengeRosso: 'Challenge Rosso Raid',
        challengeBerthe: 'Challenge Berthe Raid',
        henirHighEntropy: "Henir's Time and Space - High Entropy",
        forceSkills: 'Force Skills',
        statChange: 'Stat Change',
        armorTop: 'Top',
        armorBottom: 'Bottom',
        armorGloves: 'Gloves',
        armorShoes: 'Shoes',
        superseded: 'Replaced by a higher tier',
        ringFury: 'Ring of Fire',
        ringEredaFury: 'Ereda Ring of Fire',
        ringEnergy: 'Complete Energy Conversion Device',
        ringMirror: 'Fragment of the Mirror World',
        ringTierSkill: 'Ring of Tier Skill',
        ringEredaTierSkill: 'Ereda Ring of Tier Skill',
        coreMaster: 'Master Road',
        coreAtma: "Atma'ram",
        coreNormal: 'Normal',
        coreRare: 'Rare',
        coreElite: 'Elite',
        coreUnique: 'Unique',
        coreLegend: 'Legend',
        faceBaryon: "Baryon's Fur",
        petLarge: 'Large-boss damage',
        petSmall: 'Small-boss damage',
        unowned: 'Not owned'
    },
    es: {
        title: 'Lista de progresión',
        gearTab: 'Equipo',
        contentTab: 'Contenido recomendado',
        gearGroupAccessories: 'Accesorios',
        gearGroupEquipment: 'Equipamiento',
        gearGroupCustomization: 'Personalización',
        combatProfile: 'Perfil de combate',
        progressionSection: 'Última región accesible',
        progressionHint: 'Elige la sección de progresión más avanzada a la que puedes acceder.',
        erp: 'ERP actual',
        save: 'Guardar',
        saveStatus: 'Guarda tu equipo para crear recomendaciones.',
        saved: 'Guardado',
        unsaved: 'Cambios sin guardar',
        accessoryTier: 'Nivel Exodia',
        standaloneTier: 'Nivel independiente',
        faceBottom: 'Accesorio inferior de rostro',
        ringTier: 'Nivel de anillos',
        slotOne: 'Ranura 1',
        slotTwo: 'Ranura 2',
        coreTier: 'Nivel del conjunto central',
        armorTier: 'Nivel de armadura',
        iceBurner: 'Conjuntos Ice Burner',
        weaponTier: 'Nivel de arma',
        customization: 'Skill Cut-In y efecto de despertar',
        petTier: 'Nivel de mascota',
        owned: 'Obtenido',
        setPieces: 'Piezas obtenidas',
        accessory: 'Accesorio',
        atmaQuality: "Calidad de Atma'ram",
        averageReforge: 'Nivel de refinamiento',
        reforgePercent: 'Progreso al siguiente nivel (%)',
        circuits: 'Estadística de circuito (%)',
        chipSuccess: 'Éxito del chip',
        armorPiece: 'Pieza de armadura',
        armorSet: 'Conjunto de armadura',
        saveReforge: 'Guardar esta configuración de refinamiento',
        reforgeName: 'Nombre de configuración',
        saveSetup: 'Guardar configuración',
        loadReforge: 'Cargar una configuración guardada',
        chooseSetup: 'Elige una configuración guardada',
        load: 'Cargar',
        noReforgeSaves: 'Aún no hay configuraciones de refinamiento.',
        savedSetup: 'Configuración de refinamiento guardada.',
        loadedSetup: 'Configuración cargada. Guarda la lista para conservar los cambios.',
        enterSetupName: 'Escribe un nombre antes de guardar.',
        savedWeapon: 'Cargar una tirada de arma guardada',
        chooseWeaponRoll: 'Elige una tirada de arma guardada',
        loadScore: 'Cargar puntuación',
        noWeaponRolls: 'No se encontraron tiradas de arma guardadas.',
        weaponScore: 'Puntuación del arma (pt)',
        scoreRange: 'Puntuación de 0 a 35.',
        noOwnedPets: 'No se registran opciones de pago.',
        frequencyDaily: 'Diario',
        frequencyWeekly: 'Semanal',
        frequencyRepeatable: 'Repetible',
        done: 'Hecho',
        completed: 'Completado en este reinicio',
        reward: 'Recompensas',
        priorityHigh: 'Prioridad alta',
        priorityMedium: 'Prioridad media',
        priorityLow: 'Prioridad baja',
        priorityOptional: 'Opcional',
        none: 'Ninguno',
        notOwned: 'No obtenido',
        accessoryOwnedCount: 'Accesorios',
        petCount: 'Mascotas de desafío obtenidas',
        noteLegacy: 'Esta armadura no tiene refinamiento; se muestra el valor predeterminado 21.',
        noRecommendation: 'Aún no hay contenido recomendado para este perfil guardado.',
        resetCompleted: 'El contenido completado se reinicia según la hora del Pacífico.',
        sectionReforge: 'Refinamiento',
        circuitsAndChips: 'Circuitos y chips',
        iceFive: 'Conjunto 5/5',
        iceThree: 'Conjunto 3/3',
        metaAge: 'Meta',
        competentAge: 'Competente',
        outdatedAge: 'Antiguo',
        notOwnedAge: 'No obtenido',
        iceAgeHint: 'Meta: menos de 9 meses, Competente: menos de 2 años, Antiguo: 2 años o más.',
        weaponStage: 'Etapa de avance del arma',
        skillCutIn: 'Skill Cut-In obtenido',
        awakeningEffect: 'Efecto de despertar obtenido',
        sanctuary: 'Santuario del Alma',
        loadingDock: 'Muelle de Carga de Metano',
        miningSite: 'Sitio de Minería de Metano',
        aquaWhistle: 'Silbido Acuoso',
        heroicDungeon: 'Mazmorra Heroica',
        eventDungeon: 'Mazmorra de Evento',
        masterRoad: 'Mazmorras de Master Road',
        rossoRaid: 'Raid de Rosso',
        abyssRaid: 'Raid del Abismo',
        bertheRaid: 'Raid de Berthe',
        serpentiumRaid: 'Raid de Serpentium',
        aporiaRaid: 'Raid de Doom Aporia',
        nebulonRaid: 'Raid de Nebulon',
        henir: 'Espacio-Tiempo de Henir - Demonio del Caos',
        itemsRosso: 'Accesorios de Rosso',
        itemsAbyss: 'Accesorios del Abismo',
        itemsAporia: 'Accesorios de Doom Aporia',
        itemsBerthe: 'Accesorios de Berthe',
        mysticEnhancement: 'Mejora de Mystics',
        mysticTransfer: 'Transferencia de Mystics',
        imprint: 'Imprint',
        itemsSerpentium: 'Accesorios de Serpentium',
        itemsNebulon: 'Accesorios de Nebulon',
        faceguardReward: 'Protector facial de Glitter Élite',
        atmaStone: 'Piedra Mágica de Atma',
        ed: 'ED',
        circuitsReward: 'Circuitos',
        chipsReward: 'Chips',
        nebulonSuit: 'Traje de Nebulon',
        weaponAdvancement: 'Avance de arma',
        petRecluse: 'Recluse',
        petAnnihilator: 'Annihilator',
        xp: 'EXP',
        ring: 'Mejora de anillo',
        reasonRosso: 'Las incursiones semanales pueden otorgar los accesorios restantes.',
        reasonChallengeRosso: 'El desafío puede otorgar Recluse; este raid no entrega accesorios de Rosso.',
        reasonAbyss: 'Continúa la progresión de accesorios y anillos del Abismo.',
        reasonBerthe: 'Las incursiones semanales pueden otorgar los accesorios restantes.',
        reasonChallengeBerthe: 'El desafío puede otorgar Annihilator; este raid no entrega accesorios de Berthe.',
        reasonSerpentium: 'Las recompensas del raid incluyen accesorios y chips.',
        reasonAporia: 'Las recompensas incluyen accesorios, circuitos y chips.',
        reasonNebulon: 'El raid puede otorgar accesorios y materiales del Traje de Nebulon.',
        reasonFaceguard: 'Consigue el protector facial de Glitter Élite en esta mazmorra.',
        reasonMiningSite: 'Una entrada diaria otorga EXP y la posibilidad de obtener un accesorio.',
        reasonAqua: 'Obtén materiales de Atma y ED en esta mazmorra diaria.',
        reasonHeroic: 'Obtén ED y materiales en Mazmorras Heroicas.',
        reasonEvent: 'Las Mazmorras de Evento ofrecen recompensas de personalización y mascotas.',
        reasonMasterRoad: 'Obtén accesorios en las mazmorras de Master Road.',
        reasonSanctuary: "Completa la mazmorra para obtener la Piel de Baryon.",
        reasonHenir: 'Practica mecánicas de raid y consigue cubos de recompensa.',
        reasonHenirHighEntropy: 'Obtén circuitos y Habilidades de Fuerza en Entropía Alta.',
        rewardLabel: 'Recompensa',
        tierNone: 'No obtenido',
        exodiaRosso: 'Llama Eterna',
        exodiaAbyss: 'Abismo Agudo',
        exodiaAporia: 'Herencia de la Fortaleza Aérea',
        standaloneBerthe: 'Berthe',
        standaloneSerpentium: 'Serpentium',
        standaloneNebulon: 'Nebulon',
        armorElrianode: 'Elrianode',
        armorAmethystine: 'Profecía Amatista',
        armorTenebrous: 'Tenebrous',
        armorExascale: 'Exascale',
        weaponApocalypse: 'Tipo Apocalipsis',
        weaponFlame: 'Llama del Juicio',
        weaponVestige: 'Vestigio del Alma',
        weaponSubmergence: 'Sumersión del Abismo',
        weaponDragon: 'Voluntad del Dragón No Muerto',
        abyssMysticsComplete: 'Mystics del Abismo completados',
        petPhoru: 'Phoru',
        petEp: 'Tienda EP',
        petMellow: 'Mellow',
        petChallenge: 'Mascotas de desafío',
        petPaid: 'De pago',
        challengeRosso: 'Raid de Desafío de Rosso',
        challengeBerthe: 'Raid de Desafío de Berthe',
        henirHighEntropy: 'Espacio-Tiempo de Henir - Entropía Alta',
        forceSkills: 'Habilidades de Fuerza',
        statChange: 'Cambio de Estadísticas',
        armorTop: 'Parte superior',
        armorBottom: 'Parte inferior',
        armorGloves: 'Guantes',
        armorShoes: 'Botas',
        superseded: 'Reemplazado por una tier superior',
        ringFury: 'Anillo de Fuego',
        ringEredaFury: 'Anillo de Fuego de Ereda',
        ringEnergy: 'Dispositivo de Conversión de Energía Completo',
        ringMirror: 'Fragmento del Mundo Espejo',
        ringTierSkill: 'Anillo de habilidad de nivel',
        ringEredaTierSkill: 'Anillo de habilidad de nivel de Ereda',
        coreMaster: 'Master Road',
        coreAtma: "Atma'ram",
        coreNormal: 'Normal',
        coreRare: 'Raro',
        coreElite: 'Élite',
        coreUnique: 'Único',
        coreLegend: 'Legendario',
        faceBaryon: 'Piel de Baryon',
        petLarge: 'Daño a jefes grandes',
        petSmall: 'Daño a jefes pequeños',
        unowned: 'No obtenido'
    }
};

const SECTION_CP_FROM_PAGE = {
    abyss: 270000,
    serpentium: 530000,
    'doom-aporia': 1340000,
    'nebulon-region': 1200000,
    'high-entropy': 4750000,
    'nebulon-raid': 5700000
};

const CONTENT = {
    rosso: {
        name: ['rossoRaid', 'rossoRaid'],
        section: 'varnimyr',
        frequency: 'weekly',
        background: '/images/CrimsonTowerOfHowlingFlamesBanner.png',
        reason: 'reasonRosso',
        erp: null
    },
    challengeRosso: {
        name: ['challengeRosso', 'challengeRosso'],
        section: 'varnimyr',
        frequency: 'weekly',
        background: '/images/CrimsonTowerOfHowlingFlamesBanner.png',
        reason: 'reasonChallengeRosso',
        erp: null
    },
    abyss: {
        name: ['abyssRaid', 'abyssRaid'],
        section: 'abyss',
        frequency: 'weekly',
        background: '/images/BirthOfOriginBanner.png',
        reason: 'reasonAbyss',
        erp: null
    },
    berthe: {
        name: ['bertheRaid', 'bertheRaid'],
        section: 'pruinaum',
        frequency: 'weekly',
        background: '/images/AltarOfInvocationBanner.png',
        reason: 'reasonBerthe',
        erp: null
    },
    challengeBerthe: {
        name: ['challengeBerthe', 'challengeBerthe'],
        section: 'pruinaum',
        frequency: 'weekly',
        background: '/images/AltarOfInvocationBanner.png',
        reason: 'reasonChallengeBerthe',
        erp: null
    },
    serpentium: {
        name: ['serpentiumRaid', 'serpentiumRaid'],
        section: 'serpentium',
        frequency: 'weekly',
        background: '/images/oh1.png',
        reason: 'reasonSerpentium',
        erp: 200
    },
    aporia: {
        name: ['aporiaRaid', 'aporiaRaid'],
        section: 'doom-aporia',
        frequency: 'weekly',
        background: '/images/WiltingTowerBanner.png',
        reason: 'reasonAporia',
        erp: 200
    },
    nebulon: {
        name: ['nebulonRaid', 'nebulonRaid'],
        section: 'nebulon-raid',
        frequency: 'weekly',
        background: '/images/OperationUndertowBanner.png',
        reason: 'reasonNebulon',
        erp: 400
    },
    faceguard: {
        name: ['loadingDock', 'loadingDock'],
        section: 'nebulon-region',
        frequency: 'repeatable',
        background: '/images/MethaneLoadingDockBanner.png',
        reason: 'reasonFaceguard',
        erp: 400
    },
    mining: {
        name: ['miningSite', 'miningSite'],
        section: 'nebulon-region',
        frequency: 'daily',
        background: '/images/MethaneMiningTransportRouteBanner.png',
        reason: 'reasonMiningSite',
        erp: 400
    },
    aqua: {
        name: ['aquaWhistle', 'aquaWhistle'],
        section: 'atmaram',
        frequency: 'daily',
        background: '/images/AquaWhistleBanner.png',
        reason: 'reasonAqua',
        erp: 200
    },
    heroic: {
        name: ['heroicDungeon', 'heroicDungeon'],
        section: 'rigomor',
        frequency: 'repeatable',
        background: '/images/HellModeBanner.png',
        reason: 'reasonHeroic',
        erp: null
    },
    event: {
        name: ['eventDungeon', 'eventDungeon'],
        section: 'elrianode',
        frequency: 'repeatable',
        background: '',
        reason: 'reasonEvent',
        erp: null
    },
    masterRoad: {
        name: ['masterRoad', 'masterRoad'],
        section: 'rigomor',
        frequency: 'repeatable',
        background: '/images/rigomorsdui.png',
        reason: 'reasonMasterRoad',
        erp: null
    },
    sanctuary: {
        name: ['sanctuary', 'sanctuary'],
        section: 'pruinaum',
        frequency: 'repeatable',
        background: '/images/pruinaumsdui.png',
        reason: 'reasonSanctuary',
        erp: null
    },
    henir: {
        name: ['henir', 'henir'],
        section: 'abyss',
        frequency: 'weekly',
        background: '/images/DevilOfChaosBanner.png',
        reason: 'reasonHenir',
        erp: null
    },
    henirHighEntropy: {
        name: ['henirHighEntropy', 'henirHighEntropy'],
        section: 'high-entropy',
        frequency: 'weekly',
        background: '/images/HighEntropyBanner.png',
        reason: 'reasonHenirHighEntropy',
        erp: null
    }
};

const REWARD = {
    ed: { key: 'ed', image: '/images/EDico.png', type: 'coin' },
    mysticEnhancement: { key: 'mysticEnhancement', image: '/images/mysticico.png', type: 'magic' },
    mysticTransfer: { key: 'mysticTransfer', image: '/images/mysticico.png', type: 'magic' },
    imprint: { key: 'imprint', image: '/images/imprintico.png', type: 'magic' },
    faceguard: { key: 'faceguardReward', image: '/images/faceguard.webp', type: 'gear' },
    atma: { key: 'atmaStone', image: '/images/AtmaMagicStone.webp', type: 'magic' },
    circuits: { key: 'circuitsReward', image: '/images/circuit.webp', type: 'circuit' },
    chips: { key: 'chipsReward', image: '/images/circhipico.png', type: 'chip' },
    nebulon: { key: 'nebulonSuit', image: '/images/nebico.webp', type: 'armor' },
    weapon: { key: 'weaponAdvancement', image: '/images/weaponico.png', type: 'weapon' },
    statChange: { key: 'statChange', image: '/images/weaponico.png', type: 'weapon' },
    forceSkills: { key: 'forceSkills', image: '/images/forceupgradeico.webp', type: 'magic' },
    rosso: { key: 'itemsRosso', image:'/images/ef1.webp', type: 'accessory' },
    abyss: { key: 'itemsAbyss', image:'/images/sa1.webp', type: 'accessory' },
    aporia: { key: 'itemsAporia', image:'/images/hoaf1.webp', type: 'accessory' },
    berthe: { key: 'itemsBerthe', image:'/images/sc.webp', type: 'accessory' },
    serpentium: { key: 'itemsSerpentium', image:'/images/maestro.webp', type: 'accessory' },
    nebulonAccessories: { key: 'itemsNebulon', image:'/images/taintedspikehorn.webp', type: 'accessory' },
    recluse: { key: 'petRecluse', image:'/images/recluse.webp', type: 'pet' },
    annihilator: { key: 'petAnnihilator', image:'/images/annihilator.webp', type: 'pet' },
    xp: { key: 'xp', image: '/images/erpico.png', type: 'xp' },
    ring: { key: 'ring', image: '/images/completeenergyconversionring.webp', type: 'ring' }
};

function readSavedValue(key) {
    try {
        const stored = localStorage.getItem(key);
        if (stored !== null) return stored;
    } catch (error) {
        console.warn(`Could not read saved value "${key}" from local storage.`, error);
    }
    const cookie = String(document.cookie || '').split('; ').find(part => part.startsWith(`${key}=`));
    return cookie ? decodeURIComponent(cookie.slice(cookie.indexOf('=') + 1)) : null;
}

function writeSavedValue(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.warn(`Could not save "${key}" to local storage.`, error);
    }
    const consent = String(document.cookie || '').split('; ').find(part => part.startsWith('elhelper-cookie-consent='));
    if (consent && decodeURIComponent(consent.slice(consent.indexOf('=') + 1)) === 'accept') {
        document.cookie = `${key}=${encodeURIComponent(value)}; max-age=31536000; path=/; samesite=lax`;
    }
}

function getLanguage() {
    try {
        const language = window.translationManager?.currentLang || localStorage.getItem('elhelper-lang') || 'en';
        return language === 'es' ? 'es' : 'en';
    } catch (error) {
        console.warn('Could not read the checklist language preference.', error);
        return 'en';
    }
}

function text(key) {
    return COPY[getLanguage()][key] || COPY.en[key] || key;
}

function getSectionName(section) {
    const translationKey = `general.progression_subhref.${section.translationKey}`;
    const manager = window.translationManager;
    const translated = manager?.getTranslation(translationKey);
    if (typeof translated === 'string' && translated) return translated;
    const value = data.translations?.general?.progression_subhref?.[section.translationKey];
    const language = getLanguage();
    const localized = value?.[language] || value?.en;
    return manager?.resolveTerminologyTokens(localized, value) || localized || section.id;
}

function parseSavedProfile(key) {
    const value = readSavedValue(key);
    if (!value) return {};
    try {
        const profile = JSON.parse(value);
        return profile && typeof profile === 'object' && !Array.isArray(profile) ? profile : {};
    } catch (error) {
        console.warn(`Could not parse saved progression profile "${key}".`, error);
        return {};
    }
}

function clampNumber(value, min, max, fallback = min) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
}

function legacySectionFromCombatPower(value) {
    const cp = Number(value) || 0;
    if (cp >= 5700000) return 'nebulon-raid';
    if (cp >= 4750000) return 'high-entropy';
    if (cp >= 1340000) return 'doom-aporia';
    if (cp >= 530000) return 'serpentium';
    if (cp >= 270000) return 'abyss';
    return 'elrianode';
}

function normalizeOwnedPieces(savedValues, previousCount, size, previousOwned = false) {
    if (Array.isArray(savedValues)) {
        return Array.from({ length: size }, (_, index) => savedValues[index] === true);
    }
    const count = previousOwned ? size : clampNumber(previousCount, 0, size, 0);
    return Array.from({ length: size }, (_, index) => index < count);
}

function clearLowerTierPieceOwnership(ownershipByTier, tiers, selectedTier, slotIndex) {
    const selectedIndex = tiers.indexOf(selectedTier);
    tiers.slice(0, selectedIndex).forEach(tier => {
        if (ownershipByTier[tier]) ownershipByTier[tier][slotIndex] = false;
    });
}

function isPieceSuperseded(ownershipByTier, tiers, selectedTier, slotIndex) {
    const selectedIndex = tiers.indexOf(selectedTier);
    return tiers.slice(selectedIndex + 1).some(tier => ownershipByTier[tier]?.[slotIndex] === true);
}

function normalizeTieredPieceOwnership(ownershipByTier, tiers) {
    tiers.forEach((tier, tierIndex) => {
        ownershipByTier[tier]?.forEach((owned, slotIndex) => {
            if (!owned) return;
            tiers.slice(0, tierIndex).forEach(lowerTier => {
                if (ownershipByTier[lowerTier]) ownershipByTier[lowerTier][slotIndex] = false;
            });
        });
    });
}

function defaultArmorPiece(type) {
    const isFixed = type === 'elrianode' || type === 'amethystine';
    return {
        set: type,
        reforgeLevel: isFixed ? '21' : type === 'tenebrous' ? '15' : '',
        reforgePercent: '0',
        circuits: '',
        chipSuccess: '0'
    };
}

function normalizeArmorPiece(piece, fallback) {
    const sets = ['elrianode', 'amethystine', 'tenebrous', 'exascale', 'nebulonsuit'];
    const set = sets.includes(piece?.set) ? piece.set : fallback;
    return {
        set,
        reforgeLevel: piece?.reforgeLevel === '' ? '' : String(clampNumber(piece?.reforgeLevel, 0, 21, Number(defaultArmorPiece(set).reforgeLevel) || 0)),
        reforgePercent: String(clampNumber(piece?.reforgePercent, 0, 100, 0)),
        circuits: piece?.circuits === '' || piece?.circuits === undefined
            ? ''
            : String(clampNumber(piece.circuits, 0, 100, 0)),
        chipSuccess: String(clampNumber(piece?.chipSuccess, 0, 10, 0))
    };
}

function normalizeArmorProfiles(savedGear, savedArmor) {
    const profiles = {};
    const legacyReforge = savedGear.reforge;
    const legacyArmor = savedArmor === 'nebulon' ? 'exascale' : savedArmor;
    for (const type of ARMOR_TYPES) {
        const fallback = type === 'exascale' && (savedArmor === 'nebulon' || savedGear.nebulonPieces)
            ? 'nebulonsuit'
            : type;
        const oldProfile = savedGear.armorProfiles?.[type];
        profiles[type] = Array.from({ length: 4 }, (_, index) => {
            const legacyLevel = legacyReforge !== undefined && type === legacyArmor
                ? String(legacyReforge)
                : undefined;
            const defaultPiece = defaultArmorPiece(
                type === 'exascale' && (savedArmor === 'nebulon' || index < Number(savedGear.nebulonPieces || 0))
                    ? 'nebulonsuit'
                    : type
            );
            const source = oldProfile?.[index] || (legacyLevel !== undefined
                ? { ...defaultPiece, reforgeLevel: legacyLevel, circuits: savedGear.circuits || '' }
                : defaultPiece);
            return normalizeArmorPiece(source, fallback);
        });
    }
    return profiles;
}

function createIconSvg(type = 'accessory') {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 48 48');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('progression-checklist-icon-svg', `is-${type}`);
    const ring = document.createElementNS(svg.namespaceURI, 'circle');
    ring.setAttribute('cx', '24');
    ring.setAttribute('cy', '23');
    ring.setAttribute('r', type === 'pet' ? '15' : '13');
    ring.setAttribute('fill', 'none');
    ring.setAttribute('stroke', 'currentColor');
    ring.setAttribute('stroke-width', '4');
    const gem = document.createElementNS(svg.namespaceURI, 'path');
    gem.setAttribute('d', type === 'pet'
        ? 'M15 30c1-8 5-13 9-13s8 5 9 13l-4 3-5-3-5 3z'
        : 'M24 6 34 19 24 34 14 19z');
    gem.setAttribute('fill', 'currentColor');
    svg.append(ring, gem);
    return svg;
}

function createImageOrIcon(source, type, alt = '') {
    if (!source) return createIconSvg(type);
    const image = document.createElement('img');
    image.src = source;
    image.alt = alt;
    image.loading = 'lazy';
    image.addEventListener('error', () => image.replaceWith(createIconSvg(type)), { once: true });
    return image;
}

function pacificDateParts(date) {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: PACIFIC_TIME_ZONE,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).formatToParts(date);
    return Object.fromEntries(parts.map(part => [part.type, part.value]));
}

function pacificPeriodKey(frequency, date = new Date()) {
    const parts = pacificDateParts(date);
    let year = Number(parts.year);
    let month = Number(parts.month);
    let day = Number(parts.day);
    if (frequency === 'weekly') {
        const dateUtc = new Date(Date.UTC(year, month - 1, day));
        const daysSinceWednesday = (dateUtc.getUTCDay() - 3 + 7) % 7;
        dateUtc.setUTCDate(dateUtc.getUTCDate() - daysSinceWednesday);
        year = dateUtc.getUTCFullYear();
        month = dateUtc.getUTCMonth() + 1;
        day = dateUtc.getUTCDate();
        return `weekly:${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
    return `daily:${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function pacificOffsetAt(date) {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: PACIFIC_TIME_ZONE,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23'
    }).formatToParts(date);
    const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
    const zonedAsUtc = Date.UTC(
        Number(values.year),
        Number(values.month) - 1,
        Number(values.day),
        Number(values.hour),
        Number(values.minute),
        Number(values.second)
    );
    return zonedAsUtc - Math.floor(date.getTime() / 1000) * 1000;
}

function nextPacificMidnight(now = new Date()) {
    const parts = pacificDateParts(now);
    const tomorrow = new Date(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day) + 1));
    const localMidnightAsUtc = Date.UTC(tomorrow.getUTCFullYear(), tomorrow.getUTCMonth(), tomorrow.getUTCDate());
    const firstGuess = localMidnightAsUtc - pacificOffsetAt(new Date(localMidnightAsUtc));
    return localMidnightAsUtc - pacificOffsetAt(new Date(firstGuess));
}

export function setupProgressionChecklist() {
    if (!document.querySelector('.progression-layout')) return;

    const desktopTrigger = document.querySelector('.progression-checklist-desktop');
    if (desktopTrigger) document.body.appendChild(desktopTrigger);

    const oldProfile = parseSavedProfile(PROFILE_KEY);
    const saved = Object.keys(oldProfile).length ? oldProfile : parseSavedProfile(LEGACY_PROFILE_KEY);
    const savedGear = saved.gear && typeof saved.gear === 'object' ? saved.gear : {};
    const savedArmor = ['elrianode', 'amethystine', 'tenebrous', 'exascale', 'nebulon'].includes(savedGear.armor)
        ? savedGear.armor
        : 'elrianode';
    const armorType = savedArmor === 'nebulon' ? 'exascale' : savedArmor;
    const exodiaOwned = {};
    const standaloneOwned = {};
    ['rosso', 'abyss', 'aporia'].forEach(key => {
        exodiaOwned[key] = normalizeOwnedPieces(
            savedGear.exodiaOwned?.[key],
            savedGear.exodiaPieces?.[key],
            3,
            savedGear.exodiaOwned === true || savedGear.exodiaOwned?.[key] === true
        );
    });
    ['berthe', 'serpentium', 'nebulon'].forEach(key => {
        standaloneOwned[key] = normalizeOwnedPieces(
            savedGear.standaloneOwned?.[key],
            savedGear.standalonePieces?.[key],
            2,
            savedGear.standaloneOwned === true || savedGear.standaloneOwned?.[key] === true
        );
    });
    const oldCore = ['none', 'master-road', 'atmaram'].includes(savedGear.core) ? savedGear.core : 'none';
    const coreOwned = {};
    ['master-road', 'atmaram'].forEach(key => {
        const oldOwned = oldCore === key;
        coreOwned[key] = normalizeOwnedPieces(savedGear.coreOwned?.[key], 0, key === 'atmaram' ? 4 : 3, oldOwned);
    });
    normalizeTieredPieceOwnership(exodiaOwned, ['rosso', 'abyss', 'aporia']);
    normalizeTieredPieceOwnership(standaloneOwned, ['berthe', 'serpentium', 'nebulon']);
    normalizeTieredPieceOwnership(coreOwned, ['master-road', 'atmaram']);
    const oldPetTier = ['none', 'phoru', 'ep-shop', 'mellow', 'challenge', 'paid'].includes(savedGear.petTier)
        ? savedGear.petTier
        : savedGear.pets?.recluse || savedGear.pets?.annihilator
            ? 'challenge'
            : savedGear.pets?.mellow
                ? 'mellow'
                : 'none';
    const oldCp = saved.cp;
    const sectionIds = new Set(PROGRESSION_SECTIONS.map(section => section.id));
    const state = {
        section: sectionIds.has(saved.section) ? saved.section : legacySectionFromCombatPower(oldCp),
        erp: saved.erp === undefined ? '' : String(saved.erp),
        hasSavedChecklist: saved.hasSavedChecklist === true,
        gear: {
            faceBottom: ['none', 'baryon', 'faceguard'].includes(savedGear.faceBottom)
                ? savedGear.faceBottom
                : savedGear.faceguard ? 'faceguard' : savedGear.baryonFur ? 'baryon' : 'none',
            exodiaOwned,
            selectedExodia: ['rosso', 'abyss', 'aporia'].includes(savedGear.selectedExodia) ? savedGear.selectedExodia : 'rosso',
            standaloneOwned,
            selectedStandalone: ['berthe', 'serpentium', 'nebulon'].includes(savedGear.selectedStandalone) ? savedGear.selectedStandalone : 'berthe',
            ringOne: savedGear.ringOne || 'none',
            ringTwo: ['strength', 'bravery'].includes(savedGear.ringTwo)
                ? 'tier-skill'
                : ['ereda-strength', 'ereda-bravery'].includes(savedGear.ringTwo)
                    ? 'ereda-tier-skill'
                    : ['none', 'tier-skill', 'ereda-tier-skill'].includes(savedGear.ringTwo) ? savedGear.ringTwo : 'none',
            core: oldCore,
            coreOwned,
            atmaQuality: ['normal', 'rare', 'elite', 'unique', 'legend'].includes(savedGear.atmaQuality) ? savedGear.atmaQuality : 'normal',
            armor: armorType,
            armorProfiles: normalizeArmorProfiles(savedGear, savedArmor),
            iceFive: savedGear.iceFive || 'none',
            iceThree: Array.isArray(savedGear.iceThree)
                ? [...savedGear.iceThree.slice(0, 4), ...Array(4).fill('none').slice(savedGear.iceThree.length)]
                : ['none', 'none', 'none', 'none'],
            weapon: ['apocalypse', 'flame', 'vestige', 'submergence', 'dragon'].includes(savedGear.weapon) ? savedGear.weapon : 'apocalypse',
            weaponStage: String(clampNumber(savedGear.weaponStage, 0, 5, 0)),
            weaponScore: String(clampNumber(savedGear.weaponScore, 0, 35, 0)),
            weaponRollId: savedGear.weaponRollId || '',
            abyssMysticsComplete: savedGear.abyssMysticsComplete === true,
            skillCutIn: savedGear.skillCutIn === true,
            awakeningEffect: savedGear.awakeningEffect === true,
            pets: {
                recluse: savedGear.pets?.recluse === true,
                annihilator: savedGear.pets?.annihilator === true
            },
            petTier: oldPetTier
        },
        completedContent: saved.completedContent && typeof saved.completedContent === 'object'
            ? saved.completedContent
            : {}
    };

    const overlay = document.createElement('div');
    overlay.className = 'progression-checklist-overlay';
    overlay.hidden = true;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'progression-checklist-title');

    const panel = document.createElement('section');
    panel.className = 'progression-checklist-panel';
    const header = document.createElement('header');
    header.className = 'progression-checklist-header';
    const headingGroup = document.createElement('div');
    headingGroup.className = 'progression-checklist-heading';
    const title = document.createElement('h2');
    title.id = 'progression-checklist-title';
    title.textContent = text('title');
    const summary = document.createElement('p');
    summary.className = 'progression-checklist-summary';
    const closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.className = 'progression-checklist-close';
    closeButton.setAttribute('aria-label', 'Close progression checklist');
    closeButton.textContent = '×';
    headingGroup.append(title, summary);
    header.append(headingGroup, closeButton);

    const content = document.createElement('div');
    content.className = 'progression-checklist-content';
    const tabs = document.createElement('div');
    tabs.className = 'progression-checklist-tabs';
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', text('title'));
    const gearTab = document.createElement('button');
    gearTab.type = 'button';
    gearTab.className = 'progression-checklist-tab';
    gearTab.id = 'progression-checklist-gear-tab';
    gearTab.setAttribute('role', 'tab');
    gearTab.setAttribute('aria-controls', 'progression-checklist-gear-panel');
    gearTab.textContent = text('gearTab');
    const contentTab = document.createElement('button');
    contentTab.type = 'button';
    contentTab.className = 'progression-checklist-tab';
    contentTab.id = 'progression-checklist-content-tab';
    contentTab.setAttribute('role', 'tab');
    contentTab.setAttribute('aria-controls', 'progression-checklist-content-panel');
    contentTab.textContent = text('contentTab');
    tabs.append(gearTab, contentTab);

    const gearPanel = document.createElement('section');
    gearPanel.className = 'progression-checklist-panel-content';
    gearPanel.id = 'progression-checklist-gear-panel';
    gearPanel.setAttribute('role', 'tabpanel');
    gearPanel.setAttribute('aria-labelledby', gearTab.id);
    const contentPanel = document.createElement('section');
    contentPanel.className = 'progression-checklist-panel-content';
    contentPanel.id = 'progression-checklist-content-panel';
    contentPanel.setAttribute('role', 'tabpanel');
    contentPanel.setAttribute('aria-labelledby', contentTab.id);

    const profile = document.createElement('section');
    profile.className = 'progression-checklist-profile';
    const profileTitle = document.createElement('h3');
    profileTitle.textContent = text('combatProfile');
    const profileFields = document.createElement('div');
    profileFields.className = 'progression-checklist-profile-fields';
    const gearGrid = document.createElement('div');
    gearGrid.className = 'progression-checklist-gear-grid';
    const saveRow = document.createElement('div');
    saveRow.className = 'progression-checklist-save-row';
    const saveStatus = document.createElement('p');
    saveStatus.className = 'progression-checklist-save-status';
    saveStatus.setAttribute('aria-live', 'polite');
    const saveButton = document.createElement('button');
    saveButton.type = 'button';
    saveButton.className = 'progression-checklist-save';
    saveButton.textContent = text('save');
    saveRow.append(saveStatus, saveButton);

    const recommendations = document.createElement('section');
    recommendations.className = 'progression-checklist-priorities';
    recommendations.setAttribute('aria-live', 'polite');
    const contentList = document.createElement('div');
    contentList.className = 'progression-checklist-content-list';
    recommendations.appendChild(contentList);
    gearPanel.append(profile, gearGrid, saveRow);
    contentPanel.appendChild(recommendations);
    content.append(tabs, gearPanel, contentPanel);
    panel.append(header, content);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);

    let recommendationsGenerated = state.hasSavedChecklist;
    let resetTimer = 0;
    const sectionIndex = new Map(PROGRESSION_SECTIONS.map(section => [section.id, section.index]));
    const getCurrentSectionIndex = () => sectionIndex.get(state.section) ?? 0;
    const getCurrentSectionName = () => getSectionName(PROGRESSION_SECTIONS.find(section => section.id === state.section) || PROGRESSION_SECTIONS[0]);
    const getCurrentErpTarget = () => {
        const index = getCurrentSectionIndex();
        return SECTION_ERP_BENCHMARKS
            .filter(benchmark => (sectionIndex.get(benchmark.section) ?? Infinity) <= index)
            .slice(-1)[0]?.value ?? null;
    };
    const formatNumber = value => value === '' ? '—' : (Number(value) || 0).toLocaleString();
    const persist = () => writeSavedValue(PROFILE_KEY, JSON.stringify(state));
    const showEmptyContent = () => contentList.replaceChildren();
    const markDirty = () => {
        state.hasSavedChecklist = false;
        recommendationsGenerated = false;
        saveStatus.textContent = text('unsaved');
        showEmptyContent();
    };

    const switchTab = selected => {
        const showingGear = selected === 'gear';
        gearTab.classList.toggle('is-active', showingGear);
        contentTab.classList.toggle('is-active', !showingGear);
        gearTab.setAttribute('aria-selected', String(showingGear));
        contentTab.setAttribute('aria-selected', String(!showingGear));
        gearTab.tabIndex = showingGear ? 0 : -1;
        contentTab.tabIndex = showingGear ? -1 : 0;
        gearPanel.hidden = !showingGear;
        contentPanel.hidden = showingGear;
    };

    const addField = (container, labelText, control, hint = '') => {
        const field = document.createElement('label');
        field.className = 'progression-checklist-field';
        const label = document.createElement('span');
        label.textContent = labelText;
        field.append(label, control);
        if (hint) {
            const help = document.createElement('small');
            help.textContent = hint;
            field.appendChild(help);
        }
        container.appendChild(field);
        return control;
    };

    const addNumberField = (container, label, value, onChange, options = {}) => {
        const input = document.createElement('input');
        input.type = 'number';
        input.min = String(options.min ?? 0);
        input.step = String(options.step ?? 1);
        if (options.max !== undefined) input.max = String(options.max);
        input.value = value;
        input.disabled = options.disabled === true;
        input.addEventListener('input', () => {
            onChange(input.value);
            markDirty();
        });
        return addField(container, label, input, options.hint || '');
    };

    const addSelectField = (container, label, value, options, onChange, hint = '') => {
        const select = document.createElement('select');
        options.forEach(([optionValue, optionLabel]) => {
            const option = document.createElement('option');
            option.value = optionValue;
            option.textContent = optionLabel;
            select.appendChild(option);
        });
        select.value = value;
        select.addEventListener('change', () => {
            onChange(select.value);
            markDirty();
        });
        return addField(container, label, select, hint);
    };

    const addGearGroup = titleText => {
        const heading = document.createElement('h3');
        heading.className = 'progression-checklist-group-title';
        heading.textContent = titleText;
        gearGrid.appendChild(heading);
    };

    const addGearSection = titleText => {
        const section = document.createElement('section');
        section.className = 'progression-checklist-gear-section';
        const heading = document.createElement('h4');
        heading.textContent = titleText;
        section.appendChild(heading);
        gearGrid.appendChild(section);
        return section;
    };

    const iconNode = (source, type, alt = '') => createImageOrIcon(source, type, alt);

    const addOwnedIconGrid = (container, labels, values, onToggle, imageFor = () => '', options = {}) => {
        const grid = document.createElement('div');
        grid.className = `progression-checklist-icon-grid${options.inline ? ` is-inline is-count-${labels.length}` : ''}`;
        const buttons = [];
        labels.forEach((label, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `progression-checklist-item-icon-toggle${options.iconOnly ? ' is-icon-only' : ''}`;
            const isSuperseded = options.isSuperseded?.(index) === true;
            button.disabled = isSuperseded;
            button.classList.toggle('is-superseded', isSuperseded);
            button.setAttribute('aria-label', `${label}: ${isSuperseded ? text('superseded') : values[index] ? text('owned') : text('notOwned')}`);
            button.setAttribute('aria-pressed', String(values[index]));
            button.classList.toggle('is-owned', values[index]);
            button.appendChild(iconNode(imageFor(index), options.type || 'accessory', ''));
            if (!options.iconOnly) {
                const caption = document.createElement('span');
                caption.textContent = label;
                button.appendChild(caption);
            }
            button.addEventListener('click', () => {
                const nextValue = !values[index];
                onToggle(index, nextValue);
                button.classList.toggle('is-owned', nextValue);
                button.setAttribute('aria-pressed', String(nextValue));
                button.setAttribute('aria-label', `${label}: ${nextValue ? text('owned') : text('notOwned')}`);
                values[index] = nextValue;
                const counter = options.counter || grid.parentElement.querySelector('.progression-checklist-set-count');
                if (counter) counter.textContent = `${values.filter(Boolean).length}/${values.length}`;
                markDirty();
            });
            buttons.push(button);
            grid.appendChild(button);
        });
        container.appendChild(grid);
        return buttons;
    };

    const addTierCarousel = (
        sectionTitle,
        options,
        getValue,
        setValue,
        renderSelection,
        renderInlineSelection = null,
        parent = gearGrid,
        addHeading = true
    ) => {
        let section;
        if (parent === gearGrid && addHeading) {
            section = addGearSection(sectionTitle);
        } else {
            section = document.createElement('div');
            section.className = 'progression-checklist-tier-container';
            parent.appendChild(section);
        }
        const navigator = document.createElement('div');
        navigator.className = 'progression-checklist-tier-nav';
        const previous = document.createElement('button');
        previous.type = 'button';
        previous.className = 'progression-checklist-tier-arrow';
        previous.setAttribute('aria-label', `Previous ${sectionTitle}`);
        previous.textContent = '‹';
        const selection = document.createElement('div');
        selection.className = 'progression-checklist-tier-selection';
        const subtitle = document.createElement('small');
        subtitle.className = 'progression-checklist-tier-subtitle';
        const icon = document.createElement('span');
        icon.className = 'progression-checklist-tier-icon';
        const name = document.createElement('strong');
        name.className = 'progression-checklist-tier-name';
        selection.append(subtitle, icon, name);
        const next = document.createElement('button');
        next.type = 'button';
        next.className = 'progression-checklist-tier-arrow';
        next.setAttribute('aria-label', `Next ${sectionTitle}`);
        next.textContent = '›';
        navigator.append(previous, selection, next);
        const details = document.createElement('div');
        details.className = 'progression-checklist-tier-details';
        section.append(navigator, details);

        const render = () => {
            let index = options.findIndex(option => option.value === getValue());
            if (index < 0) index = 0;
            const selected = options[index];
            subtitle.textContent = selected.subtitle || '';
            selection.replaceChildren(subtitle, icon, name);
            icon.replaceChildren();
            icon.classList.toggle('is-accessory-strip', Boolean(renderInlineSelection));
            if (renderInlineSelection) {
                renderInlineSelection(selected, icon, selection);
            } else if (!selected.hideIcon) {
                icon.appendChild(iconNode(selected.icon, selected.iconType || 'accessory', selected.name));
            }
            icon.hidden = Boolean(selected.hideIcon);
            name.textContent = selected.name;
            details.replaceChildren();
            renderSelection(selected.value, details);
        };
        const move = delta => {
            let index = options.findIndex(option => option.value === getValue());
            if (index < 0) index = 0;
            index = (index + delta + options.length) % options.length;
            setValue(options[index].value);
            render();
            markDirty();
        };
        previous.addEventListener('click', () => move(-1));
        next.addEventListener('click', () => move(1));
        render();
        return { section, render };
    };

    const sectionOptions = PROGRESSION_SECTIONS.map(section => [section.id, getSectionName(section)]);
    addSelectField(profileFields, text('progressionSection'), state.section, sectionOptions, value => {
        state.section = value;
    }, text('progressionHint'));
    addNumberField(profileFields, text('erp'), state.erp, value => {
        state.erp = value;
    }, { min: 0, max: 9999 });
    profile.append(profileTitle, profileFields);

    const ageOptions = [
        ['none', text('notOwnedAge')],
        ['outdated', text('outdatedAge')],
        ['competent', text('competentAge')],
        ['meta', text('metaAge')]
    ];

    const renderGear = () => {
        gearGrid.replaceChildren();
        addGearGroup(text('gearGroupAccessories'));

        addTierCarousel(text('accessoryTier'), [
            {
                value: 'rosso',
                subtitle: 'Rosso',
                name: text('exodiaRosso'),
                pieceIcons: ['/images/ef1.webp', '/images/ef2.webp', '/images/ef3.webp']
            },
            {
                value: 'abyss',
                subtitle: 'Abyss',
                name: text('exodiaAbyss'),
                pieceIcons: ['/images/sa1.webp', '/images/sa2.webp', '/images/sa3.webp']
            },
            {
                value: 'aporia',
                subtitle: 'Doom Aporia',
                name: text('exodiaAporia'),
                pieceIcons: ['/images/hoaf1.webp', '/images/hoaf2.webp', '/images/hoaf3.webp']
            }
        ], () => state.gear.selectedExodia, value => { state.gear.selectedExodia = value; }, () => {}, (selected, icon, selection) => {
            const owned = state.gear.exodiaOwned[selected.value];
            const count = document.createElement('strong');
            count.className = 'progression-checklist-set-count';
            count.textContent = `${owned.filter(Boolean).length}/3`;
            selection.appendChild(count);
            addOwnedIconGrid(
                icon,
                [0, 1, 2].map(index => `${selected.name} - ${text('accessory')} ${index + 1}`),
                owned,
                (index, value) => {
                    state.gear.exodiaOwned[selected.value][index] = value;
                    if (value) clearLowerTierPieceOwnership(state.gear.exodiaOwned, ['rosso', 'abyss', 'aporia'], selected.value, index);
                },
                index => selected.pieceIcons[index],
                {
                    inline: true,
                    iconOnly: true,
                    counter: count,
                    isSuperseded: index => isPieceSuperseded(state.gear.exodiaOwned, ['rosso', 'abyss', 'aporia'], selected.value, index)
                }
            );
        });

        addTierCarousel(text('standaloneTier'), [
            { value: 'berthe', subtitle: 'Standalone Tier', name: text('standaloneBerthe'), pieceIcons: ['/images/sc.webp', '/images/moe.webp'] },
            { value: 'serpentium', subtitle: 'Standalone Tier', name: text('standaloneSerpentium'), pieceIcons: ['/images/maestro.webp', '/images/antenna.webp'] },
            { value: 'nebulon', subtitle: 'Standalone Tier', name: text('standaloneNebulon'), pieceIcons: ['/images/taintedspikehorn.webp', '/images/glitterinsignia.webp'] }
        ], () => state.gear.selectedStandalone, value => { state.gear.selectedStandalone = value; }, () => {}, (selected, icon, selection) => {
            const owned = state.gear.standaloneOwned[selected.value];
            const count = document.createElement('strong');
            count.className = 'progression-checklist-set-count';
            count.textContent = `${owned.filter(Boolean).length}/2`;
            selection.appendChild(count);
            addOwnedIconGrid(icon, [0, 1].map(index => `${selected.name} - ${text('accessory')} ${index + 1}`), owned, (index, value) => {
                state.gear.standaloneOwned[selected.value][index] = value;
                if (value) clearLowerTierPieceOwnership(state.gear.standaloneOwned, ['berthe', 'serpentium', 'nebulon'], selected.value, index);
            }, index => selected.pieceIcons[index], {
                inline: true,
                iconOnly: true,
                counter: count,
                isSuperseded: index => isPieceSuperseded(state.gear.standaloneOwned, ['berthe', 'serpentium', 'nebulon'], selected.value, index)
            });
        });

        addTierCarousel(text('faceBottom'), [
            { value: 'none', subtitle: text('faceBottom'), name: text('tierNone'), hideIcon: true },
            { value: 'baryon', subtitle: 'Pruinaum', name: text('faceBaryon'), icon: '/images/baryon.webp', iconType: 'accessory' },
            { value: 'faceguard', subtitle: 'Nebulon', name: text('faceguardReward'), icon: '/images/faceguard.webp', iconType: 'accessory' }
        ], () => state.gear.faceBottom, value => { state.gear.faceBottom = value; }, () => {});

        const ringSection = addGearSection(text('ringTier'));
        const ringOptions = [
            [
                ['none', text('tierNone')],
                ['fury', text('ringFury')],
                ['ereda-fury', text('ringEredaFury')],
                ['energy', text('ringEnergy')],
                ['mirror', text('ringMirror')]
            ],
            [
                ['none', text('tierNone')],
                ['tier-skill', text('ringTierSkill')],
                ['ereda-tier-skill', text('ringEredaTierSkill')]
            ]
        ];
        [text('slotOne'), text('slotTwo')].forEach((slotLabel, index) => {
            const key = index === 0 ? 'ringOne' : 'ringTwo';
            const options = ringOptions[index].map(([value, label]) => ({
                value,
                subtitle: slotLabel,
                name: label,
                icon: ({
                    fury: '/images/rof.webp',
                    'ereda-fury': '/images/erof.webp',
                    energy: '/images/completeenergyconversionring.webp',
                    mirror: '/images/fotmw.webp',
                    'tier-skill': '/images/robs.webp',
                    'ereda-tier-skill': '/images/bwsr.webp'
                })[value] || '',
                iconType: 'ring',
                hideIcon: value === 'none'
            }));
            const ringCarousel = addTierCarousel(
                slotLabel,
                options,
                () => state.gear[key],
                value => { state.gear[key] = value; },
                () => {},
                null,
                ringSection,
                false
            );
            ringCarousel.section.classList.add('progression-checklist-ring-slot');
        });

        addTierCarousel(text('coreTier'), [
            { value: 'none', subtitle: text('coreTier'), name: text('tierNone'), hideIcon: true },
            {
                value: 'master-road',
                subtitle: 'Master Road',
                name: text('coreMaster'),
                pieceIcons: ['/images/mr1.webp', '/images/mr2.webp', '/images/mr3.webp']
            },
            {
                value: 'atmaram',
                subtitle: "Atma'ram",
                name: text('coreAtma'),
                pieceIcons: ['/images/atma1.webp', '/images/atma3.webp', '/images/atma4.webp', '/images/atma5.webp']
            }
        ], () => state.gear.core, value => { state.gear.core = value; }, (key, details) => {
            if (key === 'none') return;
            if (key === 'atmaram') {
                const qualityOptions = [
                    ['normal', text('coreNormal')],
                    ['rare', text('coreRare')],
                    ['elite', text('coreElite')],
                    ['unique', text('coreUnique')],
                    ['legend', text('coreLegend')]
                ];
                addSelectField(details, text('atmaQuality'), state.gear.atmaQuality, qualityOptions, value => {
                    state.gear.atmaQuality = value;
                });
            }
        }, (selected, icon, selection) => {
            if (selected.value === 'none') return;
            const owned = state.gear.coreOwned[selected.value];
            const pieceCount = selected.value === 'atmaram' ? 4 : 3;
            const count = document.createElement('strong');
            count.className = 'progression-checklist-set-count';
            count.textContent = `${owned.filter(Boolean).length}/${pieceCount}`;
            selection.appendChild(count);
            addOwnedIconGrid(
                icon,
                Array.from({ length: pieceCount }, (_, index) => `${selected.name} - ${text('accessory')} ${index + 1}`),
                owned,
                (index, value) => {
                    state.gear.coreOwned[selected.value][index] = value;
                    if (value) clearLowerTierPieceOwnership(state.gear.coreOwned, ['master-road', 'atmaram'], selected.value, index);
                },
                index => selected.pieceIcons?.[index] || selected.icon,
                {
                    inline: true,
                    iconOnly: true,
                    counter: count,
                    isSuperseded: index => isPieceSuperseded(state.gear.coreOwned, ['master-road', 'atmaram'], selected.value, index)
                }
            );
        });

        addTierCarousel(text('armorTier'), [
            { value: 'elrianode', subtitle: text('armorTier'), name: text('armorElrianode'), icon: '', iconType: 'armor' },
            { value: 'amethystine', subtitle: text('armorTier'), name: text('armorAmethystine'), icon: '', iconType: 'armor' },
            { value: 'tenebrous', subtitle: text('armorTier'), name: text('armorTenebrous'), icon: '/images/teneico.webp', iconType: 'armor' },
            { value: 'exascale', subtitle: text('armorTier'), name: text('armorExascale'), icon: '/images/exaico.webp', iconType: 'armor' }
        ], () => state.gear.armor, value => {
            state.gear.armor = value;
            state.gear.armorProfiles[value] ||= Array.from({ length: 4 }, () => defaultArmorPiece(value));
        }, (key, details) => {
            const pieces = state.gear.armorProfiles[key];
            const pieceGrid = document.createElement('div');
            pieceGrid.className = 'progression-checklist-armor-pieces';
            pieces.forEach((piece, index) => {
                const card = document.createElement('details');
                card.className = 'progression-checklist-armor-piece';
                card.name = `progression-armor-${key}-${index}`;
                card.dataset.piece = ARMOR_PIECES[index];
                const heading = document.createElement('summary');
                heading.className = 'progression-checklist-armor-piece-title';
                const pieceNames = ['armorTop', 'armorBottom', 'armorGloves', 'armorShoes'];
                const pieceName = text(pieceNames[index]);
                heading.textContent = pieceName;
                heading.setAttribute('aria-label', pieceName);
                heading.addEventListener('click', event => {
                    event.preventDefault();
                    const shouldOpen = !card.open;
                    pieceGrid.querySelectorAll('.progression-checklist-armor-piece[open]').forEach(openCard => {
                        openCard.open = false;
                    });
                    card.open = shouldOpen;
                });
                card.appendChild(heading);
                const fields = document.createElement('div');
                fields.className = 'progression-checklist-armor-piece-fields';
                if (key === 'exascale') {
                    const setSelect = document.createElement('select');
                    setSelect.setAttribute('aria-label', `${text('armorSet')} ${pieceName}`);
                    setSelect.add(new Option(text('armorExascale'), 'exascale'));
                    setSelect.add(new Option(text('nebulonSuit'), 'nebulonsuit'));
                    setSelect.value = piece.set === 'nebulonsuit' ? 'nebulonsuit' : 'exascale';
                    setSelect.addEventListener('change', () => {
                        piece.set = setSelect.value;
                        markDirty();
                        renderGear();
                    });
                    addField(fields, text('armorSet'), setSelect);
                }
                const fixedReforge = key === 'elrianode' || key === 'amethystine';
                addNumberField(fields, text('averageReforge'), piece.reforgeLevel, value => {
                    piece.reforgeLevel = value;
                }, { min: 0, max: 21, step: '0.1', disabled: fixedReforge, hint: fixedReforge ? text('noteLegacy') : '' });
                addNumberField(fields, text('reforgePercent'), piece.reforgePercent, value => {
                    piece.reforgePercent = value;
                }, { min: 0, max: 100, step: '0.1', disabled: fixedReforge });
                if (piece.set === 'exascale' || piece.set === 'nebulonsuit') {
                    addNumberField(fields, text('circuits'), piece.circuits, value => {
                        piece.circuits = value;
                    }, { min: 0, max: 100, step: '0.1' });
                    const chipOptions = Array.from({ length: 11 }, (_, value) => [String(value), `+${value}`]);
                    addSelectField(fields, text('chipSuccess'), piece.chipSuccess, chipOptions, value => {
                        piece.chipSuccess = value;
                    });
                }
                card.appendChild(fields);
                pieceGrid.appendChild(card);
            });
            details.appendChild(pieceGrid);

            const reforgeTools = document.createElement('section');
            reforgeTools.className = 'progression-checklist-reforge-tools';
            const loadLabel = document.createElement('label');
            loadLabel.className = 'progression-checklist-field';
            const loadTitle = document.createElement('span');
            loadTitle.textContent = text('loadReforge');
            const setupSelect = document.createElement('select');
            setupSelect.add(new Option(text('chooseSetup'), ''));
            const availableSetups = readSavedReforgeSetups();
            availableSetups.forEach(entry => setupSelect.add(new Option(entry.name, entry.id)));
            loadLabel.append(loadTitle, setupSelect);
            const loadButton = document.createElement('button');
            loadButton.type = 'button';
            loadButton.className = 'progression-checklist-secondary';
            loadButton.textContent = text('load');
            loadButton.disabled = availableSetups.length === 0;
            loadButton.addEventListener('click', () => {
                const entry = availableSetups.find(savedSetup => savedSetup.id === setupSelect.value);
                if (!entry) return;
                const profile = state.gear.armorProfiles[key];
                (entry.setup.pieces || []).slice(0, 4).forEach((savedPiece, pieceIndex) => {
                    const targetPiece = profile[pieceIndex];
                    if (!targetPiece || !Number.isFinite(Number(savedPiece.level))) return;
                    if (key === 'exascale' && ['exascale', 'nebulonsuit'].includes(savedPiece.armor)) {
                        targetPiece.set = savedPiece.armor;
                    }
                    targetPiece.reforgeLevel = String(clampNumber(savedPiece.level, 0, 21, 0));
                    const pct = Number.isFinite(Number(savedPiece.percent))
                        ? Number(savedPiece.percent)
                        : Number(savedPiece.progress) || 0;
                    targetPiece.reforgePercent = String(clampNumber(pct, 0, 100, 0));
                });
                renderGear();
                markDirty();
                saveStatus.textContent = text('loadedSetup');
            });

            const saveLabel = document.createElement('label');
            saveLabel.className = 'progression-checklist-field';
            const saveTitle = document.createElement('span');
            saveTitle.textContent = text('saveReforge');
            const setupName = document.createElement('input');
            setupName.type = 'text';
            setupName.maxLength = 48;
            setupName.placeholder = text('reforgeName');
            saveLabel.append(saveTitle, setupName);
            const saveReforgeButton = document.createElement('button');
            saveReforgeButton.type = 'button';
            saveReforgeButton.className = 'progression-checklist-secondary';
            saveReforgeButton.textContent = text('saveSetup');
            saveReforgeButton.addEventListener('click', () => {
                if (!setupName.value.trim()) {
                    saveStatus.textContent = text('enterSetupName');
                    setupName.focus();
                    return;
                }
                const snapshotPieces = state.gear.armorProfiles[key].map(piece => ({
                    armor: key === 'exascale' && piece.set === 'nebulonsuit' ? 'nebulonsuit' : key,
                    level: Number(piece.reforgeLevel) || 0,
                    percent: Number(piece.reforgePercent) || 0
                }));
                saveReforgeSetup(setupName.value, {
                    armor: key,
                    mode: 'target',
                    pieceCount: 4,
                    differentLevels: true,
                    pieces: snapshotPieces
                });
                setupName.value = '';
                renderGear();
                saveStatus.textContent = text('savedSetup');
            });
            const loadRow = document.createElement('div');
            loadRow.className = 'progression-checklist-reforge-row';
            loadRow.append(loadLabel, loadButton);
            const saveRow = document.createElement('div');
            saveRow.className = 'progression-checklist-reforge-row';
            saveRow.append(saveLabel, saveReforgeButton);
            reforgeTools.append(loadRow, saveRow);
            details.appendChild(reforgeTools);
        });

        addGearGroup(text('gearGroupEquipment'));
        const iceSection = addGearSection(text('iceBurner'));
        const ageOptions = [
            ['none', text('notOwnedAge')],
            ['outdated', text('outdatedAge')],
            ['competent', text('competentAge')],
            ['meta', text('metaAge')]
        ];
        addSelectField(iceSection, text('iceFive'), state.gear.iceFive, ageOptions, value => {
            state.gear.iceFive = value;
        }, text('iceAgeHint'));
        state.gear.iceThree.forEach((age, index) => {
            addSelectField(iceSection, `${text('iceThree')} #${index + 1}`, age, ageOptions, value => {
                state.gear.iceThree[index] = value;
            });
        });

        addTierCarousel(text('weaponTier'), [
            { value: 'apocalypse', subtitle: text('weaponTier'), name: text('weaponApocalypse'), icon: '/images/apotype.webp', iconType: 'weapon' },
            { value: 'flame', subtitle: text('weaponTier'), name: text('weaponFlame'), icon: '/images/foj.webp', iconType: 'weapon' },
            { value: 'vestige', subtitle: text('weaponTier'), name: text('weaponVestige'), icon: '/images/vos.webp', iconType: 'weapon' },
            { value: 'submergence', subtitle: text('weaponTier'), name: text('weaponSubmergence'), icon: '/images/soa.webp', iconType: 'weapon' },
            { value: 'dragon', subtitle: text('weaponTier'), name: text('weaponDragon'), icon: '/images/udw.webp', iconType: 'weapon' }
        ], () => state.gear.weapon, value => { state.gear.weapon = value; }, (key, details) => {
            const mysticsComplete = document.createElement('input');
            mysticsComplete.type = 'checkbox';
            mysticsComplete.checked = state.gear.abyssMysticsComplete;
            const mysticsCompleteLabel = document.createElement('label');
            mysticsCompleteLabel.className = 'progression-checklist-check-row';
            mysticsCompleteLabel.append(
                mysticsComplete,
                Object.assign(document.createElement('span'), { textContent: text('abyssMysticsComplete') })
            );
            mysticsComplete.addEventListener('change', () => {
                state.gear.abyssMysticsComplete = mysticsComplete.checked;
                markDirty();
            });
            details.appendChild(mysticsCompleteLabel);
            if (key !== 'apocalypse' && key !== 'flame') {
                const stageOptions = [
                    ['0', text('none')],
                    ['1', 'Stage 1'],
                    ['2', 'Stage 2'],
                    ['3', 'Stage 3'],
                    ['4', 'Stage 4'],
                    ['5', 'Stage 5']
                ];
                addSelectField(details, text('weaponStage'), state.gear.weaponStage, stageOptions, value => {
                    state.gear.weaponStage = value;
                });
            }
            if (key === 'dragon') {
                addNumberField(details, text('weaponScore'), state.gear.weaponScore, value => {
                    state.gear.weaponScore = value;
                    state.gear.weaponRollId = '';
                }, { min: 0, max: 35, step: '0.5', hint: text('scoreRange') });
                const rolls = readSavedWeaponRolls();
                const rollLabel = document.createElement('label');
                rollLabel.className = 'progression-checklist-field progression-checklist-weapon-roll-field';
                const rollTitle = document.createElement('span');
                rollTitle.textContent = text('savedWeapon');
                const rollSelect = document.createElement('select');
                rollSelect.setAttribute('aria-label', text('savedWeapon'));
                rollSelect.add(new Option(text('chooseWeaponRoll'), ''));
                rolls.forEach(roll => rollSelect.add(new Option(`${roll.name} - ${roll.score}/35`, roll.id)));
                rollSelect.value = rolls.some(roll => roll.id === state.gear.weaponRollId) ? state.gear.weaponRollId : '';
                rollLabel.append(rollTitle, rollSelect);
                const loadRoll = document.createElement('button');
                loadRoll.type = 'button';
                loadRoll.className = 'progression-checklist-secondary';
                loadRoll.textContent = text('loadScore');
                loadRoll.disabled = rolls.length === 0;
                loadRoll.addEventListener('click', () => {
                    const roll = rolls.find(savedRoll => savedRoll.id === rollSelect.value);
                    if (!roll) return;
                    state.gear.weaponScore = String(clampNumber(roll.score, 0, 35, 0));
                    state.gear.weaponRollId = roll.id;
                    renderGear();
                    markDirty();
                });
                const rollRow = document.createElement('div');
                rollRow.className = 'progression-checklist-reforge-row';
                rollRow.append(rollLabel, loadRoll);
                details.appendChild(rollRow);
                if (rolls.length === 0) {
                    const empty = document.createElement('small');
                    empty.textContent = text('noWeaponRolls');
                    details.appendChild(empty);
                }
            }
        });

        addGearGroup(text('gearGroupCustomization'));
        const customization = addGearSection(text('customization'));
        const cutIn = document.createElement('input');
        cutIn.type = 'checkbox';
        cutIn.checked = state.gear.skillCutIn;
        const cutInLabel = document.createElement('label');
        cutInLabel.className = 'progression-checklist-check-row';
        cutInLabel.append(cutIn, Object.assign(document.createElement('span'), { textContent: text('skillCutIn') }));
        cutIn.addEventListener('change', () => {
            state.gear.skillCutIn = cutIn.checked;
            markDirty();
        });
        const awakening = document.createElement('input');
        awakening.type = 'checkbox';
        awakening.checked = state.gear.awakeningEffect;
        const awakeningLabel = document.createElement('label');
        awakeningLabel.className = 'progression-checklist-check-row';
        awakeningLabel.append(awakening, Object.assign(document.createElement('span'), { textContent: text('awakeningEffect') }));
        awakening.addEventListener('change', () => {
            state.gear.awakeningEffect = awakening.checked;
            markDirty();
        });
        customization.append(cutInLabel, awakeningLabel);

        const petOptions = [
            { value: 'none', subtitle: text('petTier'), name: text('none'), hideIcon: true },
            { value: 'phoru', subtitle: text('petTier'), name: text('petPhoru'), icon: '/images/phoru.png', iconType: 'pet' },
            { value: 'ep-shop', subtitle: text('petTier'), name: text('petEp'), icon: '/images/ieru.webp', iconType: 'pet' },
            { value: 'mellow', subtitle: text('eventDungeon'), name: text('petMellow'), icon: '/images/mellow.webp', iconType: 'pet' },
            { value: 'challenge', subtitle: text('petTier'), name: text('petChallenge'), pieceIcons: ['/images/recluse.webp', '/images/annihilator.webp'] },
            { value: 'paid', subtitle: text('petTier'), name: text('petPaid'), icon: '', iconType: 'pet' }
        ];
        addTierCarousel(text('petTier'), petOptions, () => state.gear.petTier, value => {
            state.gear.petTier = value;
        }, (key, details) => {
            if (key !== 'challenge') return;
        }, (selected, icon, selection) => {
            if (selected.value !== 'challenge') return;
            const owned = [state.gear.pets.recluse, state.gear.pets.annihilator];
            const count = document.createElement('strong');
            count.className = 'progression-checklist-set-count';
            count.textContent = `${owned.filter(Boolean).length}/2`;
            selection.appendChild(count);
            addOwnedIconGrid(icon, [text('petRecluse'), text('petAnnihilator')], owned, (index, value) => {
                if (index === 0) state.gear.pets.recluse = value;
                else state.gear.pets.annihilator = value;
            }, index => selected.pieceIcons[index], { inline: true, iconOnly: true, counter: count, type: 'pet' });
        });
    };

    const getSectionDistance = contentSection => {
        const currentIndex = getCurrentSectionIndex();
        const targetIndex = sectionIndex.get(contentSection) ?? 0;
        if (currentIndex < targetIndex) return -1;
        const currentCp = SECTION_CP_FROM_PAGE[state.section];
        const targetCp = SECTION_CP_FROM_PAGE[contentSection];
        if (currentCp !== undefined && targetCp !== undefined) {
            return Math.max(0, currentCp - targetCp) / 100000;
        }
        return (currentIndex - targetIndex) * 8;
    };

    const getOwnedCount = (map, key) => map[key].filter(Boolean).length;
    const getArmorCircuitAverage = pieces => {
        const values = pieces
            .filter(piece => piece.set === 'exascale' || piece.set === 'nebulonsuit')
            .map(piece => Number(piece.circuits))
            .filter(Number.isFinite);
        return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
    };
    const getArmorChipAverage = pieces => {
        const values = pieces
            .filter(piece => piece.set === 'exascale' || piece.set === 'nebulonsuit')
            .map(piece => Number(piece.chipSuccess) || 0);
        return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
    };

    function buildRecommendedContent() {
        const items = new Map();
        const currentSection = getCurrentSectionIndex();
        const activeArmorPieces = state.gear.armor === 'exascale'
            ? state.gear.armorProfiles.exascale
            : [];
        const circuits = getArmorCircuitAverage(activeArmorPieces);
        const chipSuccess = getArmorChipAverage(activeArmorPieces);
        const erpTarget = getCurrentErpTarget();
        const erpGap = erpTarget === null ? 0 : Math.max(0, erpTarget - (Number(state.erp) || 0));
        const add = (key, need, rewards = [], optional = key === 'heroic' || key === 'transport') => {
            if (need <= 0) return;
            const template = CONTENT[key];
            const distance = getSectionDistance(template.section);
            if (distance < 0) return;
            const existing = items.get(key) || {
                key,
                template,
                rewards: new Set(),
                score: 0,
                optional
            };
            rewards.forEach(reward => existing.rewards.add(reward));
            existing.score += need * 10 + distance + (template.erp !== null && erpGap > 0 ? Math.min(erpGap, template.erp) / 10 : 0);
            existing.optional = existing.optional && optional;
            items.set(key, existing);
        };

        const exodiaTiers = ['rosso', 'abyss', 'aporia'];
        const reachableExodiaIndex = currentSection >= sectionIndex.get('doom-aporia')
            ? 2
            : currentSection >= sectionIndex.get('abyss')
                ? 1
                : 0;
        const ownedExodiaIndex = exodiaTiers.reduce((highest, tier, index) =>
            getOwnedCount(state.gear.exodiaOwned, tier) > 0 ? index : highest, -1);
        const exodiaFocus = exodiaTiers[Math.max(reachableExodiaIndex, ownedExodiaIndex)];
        const exodiaCount = getOwnedCount(state.gear.exodiaOwned, exodiaFocus);
        if (exodiaCount < 3) {
            add(exodiaFocus, 8 + (3 - exodiaCount) * 2, [exodiaFocus]);
        }

        const standaloneTiers = ['berthe', 'serpentium', 'nebulon'];
        const reachableStandaloneIndex = currentSection >= sectionIndex.get('nebulon-raid')
            ? 2
            : currentSection >= sectionIndex.get('serpentium')
                ? 1
                : 0;
        const ownedStandaloneIndex = standaloneTiers.reduce((highest, tier, index) =>
            getOwnedCount(state.gear.standaloneOwned, tier) > 0 ? index : highest, -1);
        const standaloneFocus = standaloneTiers[Math.max(reachableStandaloneIndex, ownedStandaloneIndex)];
        const standaloneCount = getOwnedCount(state.gear.standaloneOwned, standaloneFocus);
        if (standaloneCount < 2) {
            const rewards = standaloneFocus === 'berthe' ? ['berthe', 'imprint'] : [standaloneFocus];
            add(standaloneFocus, 8 + (2 - standaloneCount) * 3, rewards);
        }

        if (state.gear.faceBottom !== 'faceguard') {
            if (currentSection >= sectionIndex.get('nebulon-region')) {
                add('faceguard', 12, ['faceguard', 'xp']);
                add('mining', 7, ['faceguard', 'xp']);
            } else if (currentSection >= sectionIndex.get('pruinaum')) {
                add('sanctuary', 10, ['faceguard']);
            }
        }

        if (state.gear.ringOne !== 'mirror' && currentSection >= sectionIndex.get('abyss')) {
            add('abyss', 7, ['ring']);
        }
        if (currentSection >= sectionIndex.get('abyss')) {
            if (state.gear.abyssMysticsComplete) {
                add('abyss', 2, ['mysticTransfer'], true);
            } else {
                add('abyss', 12, ['mysticEnhancement']);
            }
        }
        const masterRoadCount = getOwnedCount(state.gear.coreOwned, 'master-road');
        const atmaCount = getOwnedCount(state.gear.coreOwned, 'atmaram');
        if (state.gear.core !== 'atmaram' && masterRoadCount < 3 && currentSection >= sectionIndex.get('rigomor')) {
            add('masterRoad', 5 + (3 - masterRoadCount), ['atma']);
        }
        if ((state.gear.core === 'atmaram' && (atmaCount < 4 || state.gear.atmaQuality !== 'legend')) || (erpTarget !== null && erpGap > 0)) {
            add('aqua', 6 + Math.max(0, 4 - atmaCount) + erpGap / 100, ['atma', 'ed']);
        }

        const nebulonPieceCount = activeArmorPieces.filter(piece => piece.set === 'nebulonsuit').length;
        const chipGap = chipSuccess === null ? 0 : Math.max(0, 10 - chipSuccess);
        const circuitGap = circuits === null ? 0 : Math.max(0, 17 - circuits);
        const weaponStages = Number(state.gear.weaponStage) || 0;
        const weaponStageGap = ['apocalypse', 'flame'].includes(state.gear.weapon) ? 0 : Math.max(0, 5 - weaponStages);

        if (currentSection >= sectionIndex.get('high-entropy')) {
            add('henirHighEntropy', 7 + circuitGap, ['circuits', 'forceSkills']);
        }
        if (currentSection >= sectionIndex.get('serpentium') && (chipGap > 0 || circuitGap > 0 || state.gear.armor !== 'exascale' || weaponStageGap > 0)) {
            add('serpentium', 5 + chipGap + circuitGap + weaponStageGap, ['serpentium', 'chips', 'circuits']);
        }
        if (currentSection >= sectionIndex.get('doom-aporia') && (exodiaFocus === 'aporia' && exodiaCount < 3 || chipGap > 0 || circuitGap > 0 || weaponStageGap > 0)) {
            add('aporia', 8 + (exodiaFocus === 'aporia' ? 3 - exodiaCount : 0) + chipGap + circuitGap + weaponStageGap, ['aporia', 'circuits', 'chips', 'weapon']);
        }
        if (currentSection >= sectionIndex.get('nebulon-raid') && nebulonPieceCount < 4) {
            add('nebulon', 10 + (4 - nebulonPieceCount) * 2, ['nebulon', 'nebulonAccessories']);
        }

        const iceAges = [state.gear.iceFive, ...state.gear.iceThree.slice(0, 3)];
        const ageNeed = iceAges.reduce((total, age) => total + (age === 'meta' ? 0 : age === 'competent' ? 1 : 2), 0);
        const iceNeedsEd = ageNeed > 0;
        if (iceNeedsEd && currentSection >= sectionIndex.get('rigomor')) {
            add('heroic', ageNeed, ['ed']);
            if (currentSection >= sectionIndex.get('atmaram')) add('aqua', ageNeed, ['ed', 'atma']);
        }

        if ((!state.gear.skillCutIn || !state.gear.awakeningEffect) && currentSection >= sectionIndex.get('elrianode')) {
            add('event', 8 + Number(!state.gear.skillCutIn) + Number(!state.gear.awakeningEffect), ['xp']);
        }

        const petRanks = { none: 0, phoru: 1, 'ep-shop': 2, mellow: 3, challenge: 4, paid: 5 };
        const petRank = petRanks[state.gear.petTier] || 0;
        if (petRank < petRanks.mellow && currentSection >= sectionIndex.get('elrianode')) {
            add('event', 6 + (petRanks.mellow - petRank), ['xp']);
        } else if (state.gear.petTier === 'challenge') {
            if (!state.gear.pets.recluse) add('challengeRosso', 12, ['recluse']);
            if (!state.gear.pets.annihilator) add('challengeBerthe', 12, ['annihilator']);
        }

        if (state.gear.weapon === 'dragon' && Number(state.gear.weaponScore) < 35 && currentSection >= sectionIndex.get('abyss')) {
            add('henir', 5 + (35 - Number(state.gear.weaponScore)), ['statChange']);
            if (Number(state.gear.weaponScore) <= 15) {
                add('heroic', 8, ['ed']);
                if (currentSection >= sectionIndex.get('atmaram')) add('aqua', 8, ['ed']);
            }
        }

        return [...items.values()].sort((first, second) =>
            Number(first.optional) - Number(second.optional) || second.score - first.score
        );
    }

    function createRewardIcon(rewardKey) {
        const item = REWARD[rewardKey];
        const wrapper = document.createElement('span');
        wrapper.className = `progression-checklist-reward is-${item.type}`;
        const icon = iconNode(item.image || '', item.type, '');
        wrapper.append(icon);
        const label = document.createElement('span');
        label.textContent = text(item.key);
        wrapper.appendChild(label);
        return wrapper;
    }

    function createContentCard(item, completed = false) {
        const card = document.createElement('article');
        card.className = `progression-checklist-content-item${completed ? ' is-complete' : ''}`;
        if (item.template.background) {
            card.style.setProperty('--progression-content-bg', `url("${item.template.background}")`);
        }
        const heading = document.createElement('div');
        heading.className = 'progression-checklist-content-heading';
        const name = document.createElement('h3');
        name.textContent = text(item.template.name[0]);
        const frequency = document.createElement('span');
        frequency.className = `progression-checklist-frequency is-${item.template.frequency}`;
        frequency.textContent = text(`frequency${item.template.frequency[0].toUpperCase()}${item.template.frequency.slice(1)}`);
        const priority = document.createElement('span');
        const priorityKey = item.priority || 'priorityLow';
        priority.className = `progression-checklist-priority is-${priorityKey.replace('priority', '').toLowerCase()}`;
        priority.textContent = text(priorityKey);
        const metadata = document.createElement('div');
        metadata.className = 'progression-checklist-content-meta';
        metadata.append(priority, frequency);
        heading.append(name, metadata);
        const description = document.createElement('p');
        description.textContent = text(item.template.reason);
        card.append(heading, description);
        if (item.rewards.size) {
            const rewards = document.createElement('div');
            rewards.className = 'progression-checklist-rewards';
            [...item.rewards].forEach(reward => rewards.appendChild(createRewardIcon(reward)));
            card.appendChild(rewards);
        }
        if (item.template.frequency !== 'repeatable') {
            if (completed) {
                const done = document.createElement('span');
                done.className = 'progression-checklist-done';
                done.textContent = text('done');
                card.appendChild(done);
            } else {
                const done = document.createElement('button');
                done.type = 'button';
                done.className = 'progression-checklist-mark-done';
                done.textContent = text('done');
                done.addEventListener('click', () => {
                    state.completedContent[item.key] = pacificPeriodKey(item.template.frequency);
                    persist();
                    updateRecommendations();
                });
                card.appendChild(done);
            }
        }
        return card;
    }

    function updateRecommendations() {
        contentList.replaceChildren();
        if (!recommendationsGenerated) return;
        const items = buildRecommendedContent();
        const standardItems = items.filter(item => !item.optional);
        const highCount = Math.ceil(standardItems.length * 0.3);
        const mediumCount = Math.ceil(standardItems.length * 0.35);
        let standardIndex = 0;
        items.forEach(item => {
            if (item.optional) {
                item.priority = 'priorityOptional';
                return;
            }
            item.priority = standardIndex < highCount
                ? 'priorityHigh'
                : standardIndex < highCount + mediumCount ? 'priorityMedium' : 'priorityLow';
            standardIndex += 1;
        });
        const pending = items.filter(item => item.template.frequency === 'repeatable'
            || state.completedContent[item.key] !== pacificPeriodKey(item.template.frequency));
        const completedItems = items.filter(item => item.template.frequency !== 'repeatable'
            && state.completedContent[item.key] === pacificPeriodKey(item.template.frequency));
        pending.forEach(item => contentList.appendChild(createContentCard(item)));
        if (completedItems.length) {
            const completedGroup = document.createElement('details');
            completedGroup.className = 'progression-checklist-completed';
            const completedSummary = document.createElement('summary');
            completedSummary.textContent = text('completed');
            const completedList = document.createElement('div');
            completedList.className = 'progression-checklist-completed-list';
            completedItems.forEach(item => completedList.appendChild(createContentCard(item, true)));
            completedGroup.append(completedSummary, completedList);
            contentList.appendChild(completedGroup);
        }
        if (!pending.length && !completedItems.length) {
            const empty = document.createElement('p');
            empty.className = 'progression-checklist-empty';
            empty.textContent = text('noRecommendation');
            contentList.appendChild(empty);
        }
    }

    function schedulePacificResetRefresh() {
        window.clearTimeout(resetTimer);
        if (!recommendationsGenerated) return;
        const delay = Math.max(1000, nextPacificMidnight() - Date.now() + 100);
        resetTimer = window.setTimeout(() => {
            updateRecommendations();
            schedulePacificResetRefresh();
        }, delay);
    }

    saveButton.addEventListener('click', () => {
        state.hasSavedChecklist = true;
        writeSavedValue(PROFILE_KEY, JSON.stringify(state));
        recommendationsGenerated = true;
        saveStatus.textContent = text('saved');
        updateRecommendations();
        schedulePacificResetRefresh();
    });
    gearTab.addEventListener('click', () => switchTab('gear'));
    contentTab.addEventListener('click', () => switchTab('content'));
    switchTab('gear');
    saveStatus.textContent = state.hasSavedChecklist ? text('saved') : text('saveStatus');
    renderGear();
    updateRecommendations();
    schedulePacificResetRefresh();

    const close = () => {
        overlay.hidden = true;
        document.body.classList.remove('progression-checklist-open');
        lastTrigger?.focus();
    };
    let lastTrigger = null;
    document.addEventListener('click', event => {
        const trigger = event.target.closest('.progression-checklist-trigger');
        if (trigger) {
            lastTrigger = trigger.classList.contains('progression-checklist-mobile')
                ? document.getElementById('menu-icon')
                : trigger;
            overlay.hidden = false;
            document.body.classList.add('progression-checklist-open');
            closeButton.focus();
            return;
        }
        if (event.target === overlay) close();
    });
    closeButton.addEventListener('click', close);
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !overlay.hidden) close();
    });
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && recommendationsGenerated) {
            updateRecommendations();
            schedulePacificResetRefresh();
        }
    });
    window.addEventListener('pagehide', () => window.clearTimeout(resetTimer), { once: true });
}
