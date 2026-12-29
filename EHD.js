export const terminologyLanguageNames = {
    en: "English",
    es: "Spanish",
    it: "Italian",
    br: "Portuguese",
    zh: "Chinese",
    "zh-tw": "Chinese (Traditional)",
    "zh-cn": "Chinese (Simplified)",
    kr: "Korean",
    jp: "Japanese",
    de: "German",
    fr: "French",
    pl: "Polish"
};

export const serverProfiles = {
    "na-int": {
        label: "NA/INT",
        terminologyLanguages: ["en", "br"],
        defaultTerminologyLanguage: "en"
    },
    eu: {
        label: "EU",
        terminologyLanguages: ["en", "es", "it", "de", "fr", "pl"],
        defaultTerminologyLanguage: "en"
    },
    kr: {
        label: "KR",
        terminologyLanguages: ["kr"],
        defaultTerminologyLanguage: "kr"
    },
    tw: {
        label: "TW",
        terminologyLanguages: ["zh-tw"],
        defaultTerminologyLanguage: "zh-tw"
    },
    jp: {
        label: "JP",
        terminologyLanguages: ["jp"],
        defaultTerminologyLanguage: "jp"
    }
};

export const data = {
    translations: {
        // General terms used across all pages
        general: {
            nav: {
                home: { en: "Home", es: "Inicio" },
                progression: { en: "Game Progression", es: "Progresión del Juego" },
                guides: { en: "Guides", es: "Guías" },
                calculators: { en: "Calculators", es: "Calculadoras" }
            },
            settings: {
                preferences: { en: "Preferences", es: "Preferencias" },
                display_data: { en: "Display & data", es: "Visualización y datos" },
                language: { en: "Language", es: "Idioma" },
                server: { en: "Server", es: "Servidor" },
                terminology_language: { en: "Terminology Language", es: "Idioma de terminología" },
                nerd_mode: { en: "Nerd Mode", es: "Modo detallado" },
                nerd_mode_description: { en: "Detailed stat tables and advanced info", es: "Tablas de estadísticas detalladas e información avanzada" }
            },
            terminology_languages: {
                en: { en: "English", es: "Inglés" },
                es: { en: "Spanish", es: "Español" },
                it: { en: "Italian", es: "Italiano" },
                br: { en: "Portuguese", es: "Portugués" },
                zh: { en: "Chinese", es: "Chino" },
                "zh-tw": { en: "Chinese (Traditional)", es: "Chino (tradicional)" },
                "zh-cn": { en: "Chinese (Simplified)", es: "Chino (simplificado)" },
                kr: { en: "Korean", es: "Coreano" },
                jp: { en: "Japanese", es: "Japonés" },
                de: { en: "German", es: "Alemán" },
                fr: { en: "French", es: "Francés" },
                pl: { en: "Polish", es: "Polaco" }
            },
            gp_title: {
                en: "Game Progression"
            },
            progression_intro: {
                en: "Welcome to the Progression Page! Use the contents list to jump to your current region. Entry CP and unlock conditions appear beside section titles.",
                es: "¿Nuevo en la progresión? Empieza en Leveling y avanza por las etapas en orden. CP (Combat Power) es la puntuación general de fuerza, CDR (reducción del tiempo de reutilización) acorta los tiempos de las habilidades y RNG indica que el resultado es aleatorio. Usa la lista para ir a tu región actual. Los requisitos de CP y desbloqueo aparecen junto a los títulos.",
                kr: "진행이 처음이신가요? 레벨링부터 단계를 순서대로 진행하세요. CP(전투력)는 전반적인 전투 능력치, CDR(재사용 대기시간 감소)는 스킬 대기시간을 줄이는 효과이며, RNG는 결과가 무작위임을 뜻합니다. 목차에서 현재 지역을 선택할 수 있습니다. 입장 CP와 해금 조건은 섹션 제목 옆에 표시됩니다.",
                jp: "進行ガイドが初めての方は、Levelingから順番に進めてください。CP（Combat Power／戦闘力）はキャラクターの総合的な強さ、CDR（Cooldown Reduction／クールタイム短縮）はスキルの待ち時間を短くする効果、RNGは結果がランダムであることを表します。目次から現在の地域へ移動できます。入場CPと解放条件は各セクションの見出しに表示されます。",
                br: "Novo na progressão? Comece em Leveling e siga as etapas em ordem. CP (Combat Power) é sua pontuação geral de força, CDR (redução do tempo de recarga) diminui o tempo de espera das habilidades e RNG indica que o resultado é aleatório. Use o índice para ir até sua região atual. Os requisitos de CP e desbloqueio aparecem ao lado dos títulos."
            },
            progression_unlock_label: {
                en: "Unlock condition:",
                es: "Condición de desbloqueo:",
                kr: "해금 조건:",
                jp: "解放条件:",
                br: "Condição de desbloqueio:"
            },
            progression_href: {
                leveling: {
                    en: "Leveling",
                    es: "Nivelación",
                    kr: "레벨링",
                },
                earlygame: {
                    en: "Earlygame",
                    es: "Early",
                    kr: "초기 게임"
                },
                midgame: {
                    en: "Midgame",
                    es: "Midgame",
                    kr: "중기 게임"
                },
                lategame: {
                    en: "Lategame",
                    es: "Lategame",
                    kr: "후기 게임"
                },
                endgame: {
                    en: "Endgame",
                    es: "Endgame",
                    kr: "종료 게임"
                }
            },
            progression_subhref: {
                choose_path: { en: "Choosing a Path", es: "Eligiendo una vía" },
                elrianode: { en: "Elrianode", es: "Elrianode"},
                class_henir: { en: "Class Advancement & Henir", es: "Avance de Clase y Henir" },
                varnimyr: { en: "Varnimyr", es: "Varnimyr" },
                rigomor: { en: "Rigomor & [terminology.0] [terminology.1]", es: "Rigomor y [terminology.0] [terminology.1]", terminology: {"es":["Camino del","Maestro"],"en":["Master","Road"]}},
                pruinaum: { en: "Pruinaum", es: "Pruinaum" },
                pruinaum_outskirts: { en: "Pruinaum Outskirts", es: "Las afueras de Pruinaum" },
                tirnog: { en: "Tirnog", es: "Tirnog" },
                abyss: { en: "Abyss", es: "Abismo" },
                monaterra: { en: "Monaterra", es: "Monaterra" },
                serpentium: { en: "Serpentium", es: "Serpentium" },
                atmaram: { en: "Atma'ram", es: "Atma'ram" },
                mirror_del: { en: "Mirror Del", es: "Mirror Del" },
                doom_aporia: { en: "Doom Aporia", es: "Doom Aporia" },
                nebulon: { en: "Nebulon's 1st Instance", es: "1ra Instancia de Nebulon" },
                high_entropy: { en: "[terminology.0]", es: "[terminology.0]", terminology: {"es":["Espacio-Tiempo de Henir - Entropía Alta"],"en":["Henir's Time and Space - High Entropy"]}},
                nebulon_raid: { en: "Nebulon Raid", es: "Raid de Nebulon" }
            },
            resource_search: {
                guides: {
                    en: "Search guides",
                    es: "Buscar guías",
                    kr: "가이드 검색",
                    jp: "ガイドを検索",
                    br: "Buscar guias"
                },
                calculators: {
                    en: "Search calculators",
                    es: "Buscar calculadoras",
                    kr: "계산기 검색",
                    jp: "計算機を検索",
                    br: "Buscar calculadoras"
                },
                placeholder: {
                    en: "Search by name, system, or raid",
                    es: "Buscar por nombre, sistema o raid",
                    kr: "이름, 시스템 또는 레이드로 검색",
                    jp: "名前、システム、レイドで検索",
                    br: "Buscar por nome, sistema ou raid"
                },
                no_results: {
                    en: "No matching resources.",
                    es: "No se encontraron recursos.",
                    kr: "일치하는 항목이 없습니다.",
                    jp: "一致する項目がありません。",
                    br: "Nenhum recurso correspondente."
                },
                result_count: {
                    en: "Matching resources:",
                    es: "Recursos encontrados:",
                    kr: "검색된 항목:",
                    jp: "一致する項目:",
                    br: "Recursos encontrados:"
                }
            },
            guide_sections: {
                system: {
                    en: "System Explanation",
                    es: "Explicación del Sistema",
                    kr: "시스템 설명",
                    jp: "システム説明",
                    br: "Explicação do Sistema"
                },
                raid: {
                    en: "Raid Guides",
                    es: "Guías de Raid",
                    kr: "레이드 가이드",
                    jp: "レイドガイド",
                    br: "Guias de Raid"
                },
                misc: {
                    en: "Miscellaneous",
                    es: "Misceláneos",
                    kr: "기타",
                    jp: "その他",
                    br: "Diversos"
                },
                tips: {
                    en: "Tips & Tricks",
                    es: "Consejos y trucos",
                    kr: "팁과 요령",
                    jp: "ヒントとコツ",
                    br: "Dicas e truques"
                }
            },
            back: {
                en: "Game Progression",
                es: "Progresión del Juego",
                kr: "게임 진행",
                jp: "ゲーム進行",
                br: "Progressão do Jogo"
            },
            footer: {
                en: "If you have any information that you can contribute, please contact",
                es: "Si tienes información que puedas contribuir, por favor contacta a",
                kr: "기여할 정보가 있으면 다음으로 연락해 주세요",
                jp: "情報提供がありましたら、下記までご連絡ください",
                br: "Se você tiver alguma informação para contribuir, por favor entre em contato com"
            },
            dev: {
                en: "Developed by sinxaegh.",
                es: "Desarrollado por sinxaegh.",
            },
            contribuitors: {
                en: "Authors to some of the info provided: Frenny, Paradoxicide, Arvisna, Lucario82, kalmias, Ashal, Raybuken, Ritsu, GloomyBun and other anonymous fellows.",
                es: "Autores de cierta información proporcionada: Frenny, Paradoxicide, Arvisna, Lucario82, kalmias, Ashal, Raybuken, Ritsu, GloomyBun y otros compañeros anónimos."
            },
            footer_discord: {
                en: "on discord",
                es: "en discord",
                kr: "디스코드에서",
                jp: "Discordで",
                br: "no discord"
            },
            wipguide: {
                en: "Guide sections is under heavy reworking and is unavailable for the moment.",
                es: "La sección de guías está en proceso de reestructuración y no está disponible por el momento."
            },
            open_guide: {
                en: "Open full guide",
                es: "Abrir guía completa",
                kr: "전체 가이드 열기",
                jp: "完全なガイドを開く",
                br: "Abrir guia completo"
            },
            guide_page_description: {
                en: "Browse guides to Elsword systems, raid mechanics, and character progression.",
                es: "Explora guías sobre los sistemas de Elsword, las mecánicas de incursión y la progresión del personaje.",
                kr: "엘소드 시스템, 레이드 패턴 및 캐릭터 성장 가이드를 확인하세요.",
                jp: "エルソードのシステム、レイドギミック、キャラクター育成ガイドを閲覧できます。",
                br: "Consulte guias sobre os sistemas de Elsword, mecânicas de raid e progressão de personagens."
            },
            calculator_page_description: {
                en: "Plan your character’s stats, equipment upgrades, and El Resonance with these calculators.",
                es: "Planifica las estadísticas de tu personaje, las mejoras de equipo y la Resonancia El con estas calculadoras.",
                kr: "계산기를 사용해 캐릭터 능력치, 장비 강화 및 엘 공명을 계획하세요.",
                jp: "キャラクターのステータス、装備強化、エル共鳴の計画に役立つ計算ツールです。",
                br: "Planeje os atributos do personagem, melhorias de equipamento e Ressonância El com estas calculadoras."
            },
            guidedisclaimer: {
                title: {
                    en: "Guides relevant to the section:",
                    es: "Guias relevantes a la sección"
                },
                elrianode: {
                    link1: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Incrustado"],"en":["Socketing"]},
                    }
                },
                varnimyr: {
                    link1: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Torre Carmín de las Llamas Aullantes"],"en":["Crimson Tower of Howling Flames"]},
                    },
                    link2: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Oscuridad Sin Fin"],"en":["Never-Ending Darkness"]},
                    },
                    link3: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Cuna Carmín de las Llamas"],"en":["Crimson Cradle of Flames"]},
                    },
                    link4: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Mejora Mística"],"en":["Mystic Enhancement"]},
                    },
                },
                masterroad: {
                    link1: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Artefacto Maestro"],"en":["Master Artifact"]},
                    }
                },
                pruinaum: {
                    link1: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Estampa"],"en":["Imprint"]},
                    },
                    link2: {
                        en: "Weapon Advancement System",
                        es: "Sistema de Avance de Armas"
                    },
                    link3: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Castillo del Fantasma Blanco Salvaje"],"en":["Savage White-Ghost Castle"]},
                    },
                    link4: {
                        en: "Altar [terminology.0] [terminology.1]",
                        es: "Altar [terminology.0] [terminology.1]",
                        terminology: {"es":["de","Invocación"],"en":["of","Invocation"]},
                    },
                },
                midgame: {
                    link1: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Efecto de Sombra"],"en":["Shadow Effect"]},
                    },
                    link2: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Reforjar"],"en":["Reforge"]},
                    },
                    link3: {
                        en: "How to build my character",
                        es: "Como armar a mi personaje"
                    },
                    link4: {
                        en: "How to DPS",
                        es: "Como hacer DPS"
                    },
                    link5: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Terreno Sagrado Hundido"],"en":["Sunken Holy Ground"]},
                    },
                    link6: {
                        en: "[terminology.0] Mineral [terminology.1]",
                        es: "[terminology.0] Mineral [terminology.1]",
                        terminology: {"es":["Campo","Floreciente"],"en":["Blooming","Field"]},
                    },
                    link7: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Cuna de Pesadilla"],"en":["Nightmare's Crib"]},
                    },
                    link8: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Nacimiento del Origen"],"en":["Birth of Origin"]},
                    },
                    link9: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Sistema de Ajuste de Harconium"],"en":["Harconium Tuning System"]},
                    },
                },
                lategame: {
                    link1: {
                        en: "Circuits and Chips",
                        es: "Circuitos y Chips"
                    },
                    link2: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Artefacto Maestro"],"en":["Master Artifact"]},
                    },
                    link3: {
                        en: "Reforge",
                        es: "Reforja"
                    },
                    link4: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Torre de Serpentium"],"en":["Serpentium Tower"]},
                    },
                    link5: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Sala de la Orquesta"],"en":["Orchestra Hall"]},
                    },
                    link6: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Piedra Angular de la Profecía"],"en":["Cornerstone of Prophecy"]},
                    },
                    link7: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Pesadilla: Sala de Reinicio"],"en":["Nightmare: Reset Room"]},
                    },
                    link8: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Sala del Trono de la Reina"],"en":["Queen's Throne Hall"]},
                    },
                    link9: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Torre Marchita: Vuelo"],"en":["Wilting Tower: Flight"]},
                    },
                    link10: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Torre Marchita: Caída"],"en":["Wilting Tower: Fall"]},
                    },
                    link11: {
                        en: "Weapon Advancement System",
                        es: "Sistema de Avance de Armas"
                    },
                    link12: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Cambio de Estadísticas"],"en":["Stat Change"]},
                    },
                },
                endgame: {
                    link1: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Solución del Árbol T"],"en":["T-Tree Solution"]},
                    },
                    link2: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Refugio de Armamento Biológico"],"en":["Bioweapon Shelter"]},
                    },
                    link3: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Zona Progresiva"],"en":["Progressive Zone"]},
                    },
                    link4: {
                        en: "[terminology.0]: [terminology.1]",
                        es: "[terminology.0]: [terminology.1]",
                        terminology: {"es":["Operación Resaca","Alfa"],"en":["Operation Undertow","Alpha"]},
                    },
                    link5: {
                        en: "[terminology.0]: [terminology.1]",
                        es: "[terminology.0]: [terminology.1]",
                        terminology: {"es":["Operación Resaca","Omega"],"en":["Operation Undertow","Omega"]},
                    },
                    link6: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Sistema de Cartuchos"],"en":["Cartridge System"]},
                    },
                    link7: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Cambio de Estadísticas"],"en":["Stat Change"]},
                    },
                    link8: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {"es":["Reforjar"],"en":["Reforge"]},
                    },
                },
                lower: {
                    en: "Click a link to open the guide, you can always access guides in the <Guides> section.",
                    es: "Haz clic en un enlace para abrir la guía, siempre puedes acceder a las guías en la sección <Guías>."
                }
            },
            wip: {
                en: "This section is still under construction!",
                es: "¡Esta sección aún está en construcción!",
                kr: "이 섹션은 아직 공사 중입니다!",
                jp: "このセクションはまだ工事中です！",
                br: "Esta seção ainda está em construção!"
            },
            contents: { 
                en: "List of Content", es: "Lista de Contenido", kr: "콘텐츠 목록", jp: "コンテンツ一覧", br: "Lista de Conteúdo" 
            },
            guide_sections: {
                system: { en: "System Explanation", es: "Explicación del Sistema", kr: "시스템 설명", jp: "システム説明", br: "Explicação do Sistema" },
                raid: { en: "Raid Guides", es: "Guías de Incursión", kr: "레이드 가이드", jp: "レイドガイド", br: "Guias de Raid" },
                misc: { en: "Miscellaneous", es: "Misceláneo", kr: "기타", jp: "その他", br: "Diversos" },
                tips: { en: "Tips", es: "Consejos", kr: "팁", jp: "ヒント", br: "Dicas" }
            }
        },
        system: {
            simulator: {
                undertow: {
                    title: { en: '[terminology.0]: [terminology.1] - Parry Simulator', es: "[terminology.0]: [terminology.1] - Simulador de Parry", terminology: {"es":["Operación Resaca","Omega"],"en":["Operation Undertow","Omega"]}},
                    sections: {
                        title: { en: 'Practice the Parry System', es: 'Practica el Sistema de Parry' },
                        intro: {
                            en: [
                                'Marcus telegraphs parry windows with colored flashes. The color determines when to parry.',
                                'Use the arrow keys to move. Press F1 to parry.',
                                'Pick a mechanic below to drill its timing.'
                            ],
                            es: [
                                'Marcus indica las ventanas de parry con destellos de colores. El color determina cuándo hacer parry.',
                                'Usa las flechas para moverte. Presiona F1 para hacer parry.',
                                'Elige una mecánica abajo para practicar su temporización.'
                            ]
                        }
                    },
                    mechanics: {
                        marcus_base:      { en: 'Marcus — Base Parry', es: 'Marcus — Parry Base' },
                        methane_orb:      { en: 'Giant Methane Orb', es: 'Orb de Metano Gigante' },
                        parry_discharge:  { en: 'Parry Discharge', es: 'Descarga de Parry' }
                    }
                },
                /*
                radio: {
                    title: { en: 'Operation Undertow: Alpha - Radio Transmission Simulator' },
                    sections: {
                        title: { en: 'Decode the Transmission' },
                        intro: { en: [
                            'Glitter Commander teleports away and leaves 4 numbered zone platforms.',
                            'Whisper fragments appear in the panel below. Reassemble the message and move to the correct zone before the timer runs out.'
                        ]}
                    },
                    ui: {
                        whisper_label: { en: 'Whisper' },
                        timer_label: { en: 'Time Left' },
                        start: { en: 'Start' },
                        stop: { en: 'Stop' },
                        reset: { en: 'Reset' },
                        success: { en: 'Safe!' },
                        fail: { en: 'Caught!' },
                        result_title: { en: 'Result' },
                        result_correct: { en: 'Correct Answer' },
                        result_yours: { en: 'Your Position' },
                        result_zone: { en: 'Zone {n}' },
                        result_ground: { en: 'Ground' },
                        result_none: { en: 'Outside all zones' },
                        result_unit_note: { en: 'Unit allocation: {detail}' },
                        result_retry: { en: 'New message in 4s…' },
                        mobile_disabled: { en: 'This simulator is available on desktop only.' }
                    },
                    // Message fragments are shown without the parenthetical hints
                    messages: {
                        fire_all: {
                            scramble: { en: 'Com... ...ire at all zo...' },
                            correct_text: { en: 'Commence fire at all zones' },
                            explanation: { en: 'All zones are attacked — stand outside every platform.' }
                        },
                        fire_all_except: {
                            scramble: { en: 'Com... ...ire at all zo... ...ept z...e {n}...' },
                            correct_text: { en: 'Commence fire at all zones except Zone {n}' },
                            explanation: { en: 'Only Zone {n} is safe.' }
                        },
                        focus_fire: {
                            scramble: { en: '...men... foc... fi...' },
                            correct_text: { en: 'Commence focus fire' },
                            explanation: { en: 'Focus fire hits all zones — stand outside every platform.' }
                        },
                        evac_to_safe: {
                            scramble: { en: '...vac... to the sa... ...ne' },
                            correct_text: { en: 'Evacuate to the safe zone' },
                            explanation: { en: 'Zone {n} is the current safe zone.' }
                        },
                        evac_to_zone: {
                            scramble: { en: '...vac... to zo... ...ne {n}' },
                            correct_text: { en: 'Evacuate to Zone {n}' },
                            explanation: { en: 'Zone {n} is safe.' }
                        },
                        evac_from_zone: {
                            scramble: { en: 'Eva... fro... the zo...' },
                            correct_text: { en: 'Evacuate from the zone' },
                            explanation: { en: 'You cannot stand on Zone {n}.' }
                        },
                        evac_from_safe: {
                            scramble: { en: '...cua... ...om the ...afe ...ne' },
                            correct_text: { en: 'Evacuate from the safe zone' },
                            explanation: { en: 'You cannot stand on Zone {n}.' }
                        },
                        evac_from_designated: {
                            scramble: { en: '...vac... fr... ...sign... zo...' },
                            correct_text: { en: 'Evacuate from Designated Zone' },
                            explanation: { en: 'You cannot stand on Zone {n}.' }
                        },
                        from_designated: {
                            scramble: { en: 'Fr... th... des... ne,' },
                            correct_text: { en: 'From the designated zone' },
                            explanation: { en: 'You cannot stand on Zone {n}.' }
                        },
                        from_target: {
                            scramble: { en: 'Fr... th... ...arg... ...ne' },
                            correct_text: { en: 'From the Target Zone' },
                            explanation: { en: 'You cannot stand on Zone {n}.' }
                        },
                        evac_immediately: {
                            scramble: { en: '... uat... imm...' },
                            correct_text: { en: 'Evacuate immediately' },
                            explanation: { en: 'Leave Zone {n}. Any other zone or the ground is safe.' }
                        },
                        safe_changed: {
                            scramble: { en: 'Sa... ...ne has ...ang...' },
                            correct_text: { en: 'Safe zone has changed' },
                            explanation: { en: 'The new safe zone is Zone {n}.' }
                        },
                        from_current_to: {
                            scramble: { en: 'Fr... th... ...ren... ...ne, ... z...e fo...' },
                            correct_text: { en: 'From the current zone, to Zone {n}' },
                            explanation: { en: 'Leave your spawn zone and go to Zone {n}.' }
                        },
                        unit_allocation: {
                            scramble: { en: 'zo... ...ne {a} ...wo ...its / ...on... ...hre... ...ou... ...nits' },
                            correct_text: { en: 'Zone {a}: 2 units / Zone {b}: 4 units' },
                            explanation: { en: 'Solo practice — no fail on this message. Party assignment: 2 units in Zone {a}, 4 units in Zone {b}.' }
                        }
                    }
                } DISABLED UNTIL I KNOW HOW THE HELL THE MECH WORKS */
            },
            stat_change: {
                sections: {
                    title: { en: '[terminology.0]', es: "[terminology.0]", terminology: {"es":["Cambio de Estadísticas"],"en":["Stat Change"]}},
                    img: {
                        ico: [
                            {src: "/images/module.png", inline: true}
                        ]
                    },
                    content: {
                        en: ["[terminology.0] [terminology.1]! is an effect added as a replacement to the Bonus effects per Enhancement lv. weapons until ![terminology.2] [terminology.3] [terminology.4]!, this system is introduced along ![terminology.5] [terminology.6] [terminology.7]!. Currently only the forementioned weapon and Nebulon [terminology.9]Armor have Stat Change System.","@@warn:Stat Change System can be accessed through [terminology.10] Haivan at Camp: Steel Wall or [terminology.11] T[terminology.12] [terminology.13]at Camp: [terminology.14] F.@@","Players can consume !20,000,000 ED! to reroll all Stat Change stat options, stat types are unique (cannot appear more than once per roll). When performing Stat Change, using [pic:img.ico.0][terminology.15] [terminology.19] you to choose whether or not to keep your current roll, [terminology.20] [terminology.21] [terminology.22]."],
                        es: ["[terminology.0] [terminology.1]! es un efecto agregado como reemplazo a los efectos de Bonificación por nivel de Mejora de armas hasta ¡[terminology.2] [terminology.3] [terminology.4]!, este sistema se introduce junto con ![terminology.5] [terminology.6] [terminology.7]!. Actualmente, solo el arma mencionada y la Armadura [terminology.8]Nebulon [terminology.9]tienen el Sistema de Cambio de Estadísticas.","@@warn:El Sistema de Cambio de Estadísticas se puede acceder a través del [terminology.10] Haivan en Campamento: Steel Wall o del [terminology.11] T[terminology.12] [terminology.13]en Campamento: [terminology.14] F.@@","Los jugadores pueden consumir !20,000,000 ED! para volver a tirar todas las opciones de estadísticas del Cambio de Estadísticas, los tipos de estadísticas son únicos (no pueden aparecer más de una vez por tirada). Al realizar el Cambio de Estadísticas, usar [pic:img.ico.0][terminology.15] [terminology.19] elegir si mantener o no la tirada actual, [terminology.20] [terminology.21] [terminology.22]."],
                        terminology: {"es":["¡Cambio de","Estadísticas","Las profundidades de Jinete","del","Abismo","Voluntad","del","Draconecrón","del Traje ","","PNJ","PNJ Todopoderoso Arbol","","","Subsectór","Módulos de Respaldo de Datos Principales","de","Datos","Principales","permite","útil cuando ya tienes","una buena","tirada"],"en":["!Stat","Change","Submergence","of","Abyss","Undead","Dragon's","Will","","Suit ","NPC","NPC","-Tree","Almighty ","Subsector","Core Data Backup Modules","Data","Core","Module","allows","useful when you already have","a good","roll"]},
                    },
                    table: {
                        title: {
                            en: "Possible Stats",
                            es: "Estadísticas Posibles"
                        },
                        nerd: true,
                        columns: [
                            { key: 'stat',  labelKey: 'Stat' },
                            { key: 'min',   labelKey: 'Min Value' },
                            { key: 'max',   labelKey: 'Max Value' }
                        ],
                        rows: [
                            { stat: 'Physical/Magical Attack Power per Weapon Enhancement Level', min: '0.8%', max: '1.5%' },
                            { stat: 'Physical/Magical Attack Power Level per Weapon Enhancement Level', min: '0.8', max: '1.5' },
                            { stat: 'Critical Damage per Weapon Enhancement Level', min: '0.8%', max: '1.5%' },
                            { stat: 'All Skill Damage per Weapon Enhancement Level', min: '0.8%', max: '1.5%' },
                            { stat: 'Physical/Magical Defense per Weapon Enhancement Level', min: '0.8%', max: '1.5%' },
                            { stat: 'Additional Continuous Damage for 3 sec (based on % of inflicted damage)', min: '5%', max: '12%' },
                            { stat: 'Ignore Enemy Physical/Magical Defense', min: '4.5%', max: '8%' },
                            { stat: 'Physical/Magical Attack Power', min: '6%', max: '13%' },
                            { stat: 'Polarize', min: '5%', max: '12%' },
                            { stat: 'Critical Damage', min: '6%', max: '13%' },
                            { stat: 'Physical/Magical Attack Power Level', min: '6', max: '13' },
                            { stat: 'Physical/Magical Defense', min: '6%', max: '13%' },
                            { stat: 'Damage Reduction', min: '8%', max: '15%' },
                            { stat: 'Increase Damage to Boss', min: '8%', max: '15%' },
                            { stat: 'Reduced Damage Taken from Boss', min: '8%', max: '15%' },
                            { stat: 'Tenacity Skill Damage Increase', min: '6%', max: '13%' },
                            { stat: 'Strength Skill Damage Increase', min: '6%', max: '13%' },
                            { stat: 'Bravery Skill Damage Increase', min: '6%', max: '13%' },
                            { stat: 'All Skill Damage Increase', min: '6%', max: '13%' },
                            { stat: 'Action Speed', min: '8%', max: '15%' }
                        ]
                    }
                }
            },
            crit: {
                title: {
                    en: "Req. Crit/Maxi"
                }
            },
        },
        homepage: {
            hero_title: {
                en: "Welcome to Hedgyhelper!",
                es: "¡Bienvenido a Hedgyhelper!",
                kr: "Hedgyhelper에 오신 것을 환영합니다!",
                jp: "Hedgyhelperへようこそ!",
                br: "Bem-vindo ao Hedgyhelper!"
            },
            hero_subtitle: {
                en: "Your comprehensive guide hub for Elsword, the 2.5D MMORPG. We compile community guides, strategies, and resources to help both new adventurers and returning veterans navigate the world of Elrios.",
                es: "Tu centro integral de guías para Elsword, el MMORPG 2.5D. Compilamos guías comunitarias, estrategias y recursos para ayudar tanto a nuevos aventureros como a veteranos que regresan a navegar el mundo de Elrios.",
                kr: "2.5D MMORPG인 엘소드를 위한 종합 가이드 허브입니다. 새로운 모험가와 돌아오는 베테랑 모두 엘리오스 세계를 탐색하도록 도와주는 커뮤니티 가이드, 전략 및 리소스를 수집합니다.",
                jp: "2.5D MMORPGのElswordの包括的なガイドハブです。新規冒険者と復帰ベテラン両方がエルリオスの世界を探索するのを支援するコミュニティガイド、戦略、およびリソースをコンパイルします。",
                br: "Seu centro abrangente de guias para Elsword, o MMORPG 2.5D. Compilamos guias da comunidade, estratégias e recursos para ajudar tanto novos aventureiros quanto veteranos que retornam a navegar no mundo de Elrios."
            },
            feature1_title: {
                en: "Comprehensive Guides",
                es: "Guías Completas",
                kr: "포괄적인 가이드",
                jp: "包括的なガイド",
                br: "Guias Abrangentes"
            },
            feature1_desc: {
                en: "Detailed walkthroughs for dungeons, raids, and character progression. Learn optimal strategies for every stage of your journey.",
                es: "Tutoriales detallados para mazmorras, incursiones y progresión de personajes. Aprende estrategias óptimas para cada etapa de tu viaje.",
                kr: "던전, 레이드 및 캐릭터 진행에 대한 자세한 연습. 여정의 모든 단계에 대해 최적의 전략을 배우세요.",
                jp: "ダンジョン、レイド、キャラクター進行の詳細なウォークスルー。旅のすべての段階で最適な戦略を学びます。",
                br: "Passo a passo detalhado para masmorras, incursões e progressão de personagem. Aprenda estratégias ótimas para cada etapa da sua jornada."
            },
            feature1_link: {
                en: "Explore guides",
                es: "Ver las guías",
                kr: "가이드 둘러보기",
                jp: "ガイドを見る",
                br: "Ver guias"
            },
            feature2_title: {
                en: "Progression Path",
                es: "Camino de Progresión",
                kr: "진행 경로",
                jp: "進行経路",
                br: "Caminho de Progressão"
            },
            feature2_desc: {
                en: "Step-by-step progression guide from beginner to endgame. Know exactly what to do at every character level and CP threshold.",
                es: "Guía de progresión paso a paso de principiante a endgame. Sabe exactamente qué hacer en cada nivel de personaje y umbral de PC.",
                kr: "초보자부터 엔드게임까지의 단계별 진행 가이드. 모든 캐릭터 레벨 및 CP 임계값에서 정확히 무엇을 해야 하는지 알아보세요.",
                jp: "初心者からエンドゲームまでのステップバイステップの進行ガイド。すべてのキャラクターレベルとCP閾値で何をすべきかを正確に知っています。",
                br: "Guia de progressão passo a passo do iniciante ao endgame. Saiba exatamente o que fazer em cada nível de personagem e limite de PC."
            },
            feature2_link: {
                en: "View progression",
                es: "Ver la progresión",
                kr: "성장 가이드 보기",
                jp: "進行ガイドを見る",
                br: "Ver progressão"
            },
            feature3_title: {
                en: "Calculators",
                es: "Calculadoras",
                kr: "계산기",
                jp: "計算機",
                br: "Calculadoras"
            },
            feature3_desc: {
                en: "Tools to optimize processes, and plan your character's growth. Make informed decisions with our easy-to-use calculators.",
                es: "Herramientas para optimizar procesos y planificar el crecimiento de tu personaje. Toma decisiones informadas con nuestros sencillos de usar calculadoras.",
                kr: "프로세스를 최적화하고 캐릭터 성장을 계획하는 도구. 사용하기 쉬운 계산기로 정보에 기반한 결정을 내리세요.",
                jp: "プロセスを最適化し、キャラクターの成長を計画するためのツール。使いやすい計算機で情報に基づいた決定をしましょう。",
                br: "Ferramentas para otimizar processos e planejar o crescimento do seu personagem. Tome decisões informadas com nossas fáceis de usar calculadoras."
            },
            feature3_link: {
                en: "Browse calculators",
                es: "Ver calculadoras",
                kr: "계산기 둘러보기",
                jp: "計算機を見る",
                br: "Ver calculadoras"
            },
            update_title: {
                en: "Hedgyhelper v2.0.3",
                es: "Hedgyhelper v2.0.3",
                kr: "Hedgyhelper v2.0.3",
                jp: "Hedgyhelper v2.0.3",
                br: "Hedgyhelper v2.0.3"
            },
            update_date: {
                en: "December 28, 2026",
                es: "28 de diciembre de 2026",
                kr: "2026년 12월 28일",
                jp: "2026年12月28日",
                br: "28 de dezembro de 2026"
            },
            update_changelog: {
                en: "Changelog",
                es: "Cambios",
                kr: "변경 사항",
                jp: "変更履歴",
                br: "Alterações"
            },
            update_content: {
                en: [
                    "Fixed issues with the Game Progression's TOC (List of Content).",
                    "Improved UDW Stat Calculator.",
                    "Added TOC to Raid Guides.",
                    "Dec 29, 2026 Hotfix: Fixed TOC on Raid Guides breaking mobile display, and menu button not working on mobile... (sigh)"
                ],
                es: [
                    "Se mejoró la legibilidad del modo claro en la navegación, la progresión y las misiones.",
                    "Se corrigieron el estilo de enfoque de las calculadoras, el texto de búsqueda y los colores de carga.",
                    "El pie de página ahora queda abajo cuando hay poco contenido.",
                ],
                kr: [
                    "내비게이션, 진행 가이드 및 퀘스트 표시의 라이트 모드 가독성을 개선했습니다.",
                    "계산기 모달의 포커스 스타일, 검색 문구 및 로딩 표시 색상을 수정했습니다.",
                    "내용이 적은 페이지에서도 푸터가 하단에 표시됩니다.",
                ],
                jp: [
                    "ナビゲーション、進行ガイド、クエスト表示のライトモードでの読みやすさを改善しました。",
                    "計算機モーダルのフォーカス表示、検索文言、読み込み表示の色を修正しました。",
                    "コンテンツが少ないページでもフッターが下部に表示されます。",
                ],
                br: [
                    "Melhoramos a legibilidade do modo claro na navegação, progressão e indicadores de missão.",
                    "Corrigimos o foco do modal da calculadora, o texto de busca e as cores de carregamento.",
                    "O rodapé permanece no final da página quando há pouco conteúdo.",
                ]
            },
            disclaimer: {
                en: "Elsword is owned by NEXON, KOG Games, Gameforge and KOG Studios. All materials used are owned by their respective owners and are not used for commercial purposes. This is a fan-made resource hub created to help the Elsword community. All rights reserved.",
                es: "Elsword es propiedad de NEXON, KOG Games, Gameforge y KOG Studios. Todos los materiales utilizados son propiedad de sus respectivos propietarios y no se utilizan con fines comerciales. Este es un centro de recursos hecho por fans creado para ayudar a la comunidad de Elsword. Todos los derechos reservados.",
                kr: "Elsword는 NEXON, KOG Games, Gameforge 및 KOG Studios의 소유입니다. 사용된 모든 자료는 각각의 소유자가 소유하고 있으며 상업적 목적으로 사용되지 않습니다. 이것은 Elsword 커뮤니티를 돕기 위해 만든 팬 제작 리소스 허브입니다. 모든 권리 보유.",
                jp: "Elswordはネクソン、KOGゲーム、Gameforgeおよびコグスタジオが所有しています。使用されているすべての素材は、それぞれの所有者が所有しており、商業目的では使用されていません。これはElswordコミュニティを支援するために作成されたファンメイドリソースハブです。著作権所有。",
                br: "Elsword é de propriedade da NEXON, KOG Games, Gameforge e KOG Studios. Todos os materiais usados são de propriedade de seus respectivos proprietários e não são usados para fins comerciais. Este é um hub de recursos criado por fãs criado para ajudar a comunidade Elsword. Todos os direitos reservados."
            }
        },
        main: {

        },
        charapage: {

        },
        guidepage: {

        },
        nav: {
            home: { en: "Home", es: "Inicio", kr: "홈", jp: "ホーム", br: "Início" },
            progression: { en: "Game Progression", es: "Progresión del Juego", kr: "게임 진행", jp: "ゲーム進行", br: "Progressão do Jogo" },
            characters: { en: "Character Guides", es: "Guías de Personajes", kr: "캐릭터 가이드", jp: "キャラクターガイド", br: "Guias de Personagens" },
            guides: { en: "General Guides", es: "Guías Generales", kr: "일반 가이드", jp: "一般ガイド", br: "Guias Gerais" }
        },
        stage1: {
            title: { en: "Stage 1", es: "Etapa 1", kr: "1단계", jp: "ステージ1", br: "Estágio 1" },
            stage1_title: { en: "Level 1 to Master Class", es: "Nivel 1 a Clase Maestra", kr: "레벨 1에서 마스터 클래스까지", jp: "レベル1からマスタークラスまで", br: "Nível 1 a Classe Mestra" },
            contents: { en: "List of Content", es: "Lista de Contenido", kr: "콘텐츠 목록", jp: "コンテンツ一覧", br: "Lista de Conteúdo" },
            sections: {
                intro: { en: ["This part of the game has a lot of cut content and is a mere shadow of what it was in the early days, so it should be doable in 4-5ish hours."], es: ["Esta parte del juego tiene mucho contenido eliminado y es una mera sombra de lo que era en los primeros días, por lo que debería ser posible en unas 4-5 horas."], kr: ["이 게임 부분에는 많은 컷 콘텐츠가 있으며 초기 시절의 그림자에 불과하므로 약 4~5시간 정도면 완료할 수 있습니다."], jp: ["このゲームの部分には多くのカットコンテンツがあり、初期の頃の影に過ぎないため、約4〜5時間で完了できるはずです。"], br: ["Esta parte do jogo tem muito conteúdo cortado e é apenas uma sombra do que era nos primeiros dias, então deve ser possível em cerca de 4 a 5 horas."] },
                first_dungeon: {
                    title: { en: "Leveling", es: "Nivelado", kr: "", jp: "", br: ""},
                    img: {
                        primary: [
                            { src: "/images/charcui.png", float:"center", alt:"Character Creation Screen prompted when first making an account or creating a new character."}
                        ],
                        ico: [
                            { src: "/images/growingcube.png", inline:true},
                            { src: "/images/phoru.png", inline:true}
                        ]
                    },
                    content: { 
                        en: [
                            "[img:img.primary.0]","Once you finish deciding which character to create and complete the tutorial, you'll notice a couple of buttons. For now, only focus on the '[terminology.0]' button. This will open a list of dungeons divided by region, you can only see the next region once you complete a quest that unlocks it, or after completing the last dungeon of the previous region, and entering the level range required to play in the next region. Click the '[terminology.1]' button to enter the dungeon your [terminology.2] asks you to do.",
                            "After completing the first dungeon 'Tree of El' (The dungeons of the leveling section are different for Kyrim, Lithia, Noah and Laby) you will receive[pic:img.ico.0]'[terminology.3]'.",
                            "This cube gives you a [terminology.4]; The equipment you will use for the entirety of the leveling up section, Which will only revolve around following your [terminology.5], so just do all the dungeons your MQ ask you to do until you're level 99.",
                            "Once you reach the 2nd region, Elder (while you follow your [terminology.6]), you will get a pet called [pic:img.ico.1] 'Phoru', this pet auto collects all drops, which is essential in order to get some headstart money. (Should be around 25M ED by the time you reach level 99)"
                        ],
                        es: [
                            "[img:img.primary.0]",
                            "Una vez que termines de decidir qué personaje crear y completes el tutorial, notarás un par de botones. Por ahora, solo concéntrate en el botón '[terminology.0]'. Esto abrirá una lista de mazmorras divididas por región. Solo podrás ver la siguiente región cuando completes una misión que la desbloquee, o después de completar la última mazmorra de la región anterior y alcanzar el nivel necesario para jugar en la siguiente. Haz clic en el botón '[terminology.1]' para entrar en la mazmorra que te pide tu [terminology.2].",
                            "Después de completar la primera mazmorra, 'Tree of El' (las mazmorras de la sección de nivelación son diferentes para Kyrim, Lithia, Noah y Laby), recibirás [pic:img.ico.0] '[terminology.3]'.",
                            "Este cubo te da una [terminology.4], el equipo que usarás durante toda la etapa de nivelación, que consiste en seguir la [terminology.5]. Completa las mazmorras que te pida tu MQ hasta llegar al nivel 99.",
                            "Al llegar a la segunda región, Elder (mientras sigues tu [terminology.6]), obtendrás una mascota llamada [pic:img.ico.1] 'Phoru'. Esta mascota recoge automáticamente los objetos que caen, lo cual es esencial para conseguir dinero al principio. (Deberías tener alrededor de 25 millones de ED al llegar al nivel 99.)"
                        ],
                        terminology: {"es":["Mazmorra","Iniciar Mazmorra","Misión Principal","Cubo de Equipo de Aventurero en Crecimiento","Pieza Superior, Pieza Inferior, Guantes, Zapatos y Arma","Misión Principal (MQ)","misión principal"],"en":["Dungeon","Start Dungeon","Main Quest","Growing Adventurer's Equipment Cube","Top Piece, Bottom Piece, Gloves, Shoes and Weapon","Main Quest (MQ)","Main Quest"]},
                    },
                },
                choose_path: {
                    title: { en: "Choosing a Path", es: "Elegir una vía", kr: "경로 선택", jp: "道を選ぶ", br: "Escolhendo um Caminho" },
                    content: { 
                        en: [
                        "Reaching level 15 unlocks the '[terminology.0]' where you will be able to choose between 1 of the 4 paths each character has.",
                        "You can complete this just by following the [terminology.1], as you will still enter all the dungeons that the promotion quest asks for.",
                        "This is later repeated; Upon reaching level 40, and even later, level 70 you will get further promotions that will grant new [terminology.2], new [terminology.3] and [terminology.4] for previously obtained [terminology.3]."
                        ],
                        es: [
                            "Al alcanzar el nivel 15, se desbloquea la '[terminology.0]', donde podrás elegir uno de los cuatro caminos de tu personaje.",
                            "Puedes completarla siguiendo la [terminology.1], ya que también entrarás en todas las mazmorras que solicita la misión de promoción.",
                            "Esto se repite más adelante: al alcanzar el nivel 40 y, posteriormente, el nivel 70, obtendrás nuevas promociones que otorgarán nuevas [terminology.2], [terminology.3] y [terminology.4]."
                        ],
                        terminology: {"es":["Misión de Promoción de 1.ª Clase","misión principal","pasivas","habilidades","mejoras de habilidades"],"en":["1st Class Promotion Quest","Main Quest","passives","skills","skill enhancements"]},
                    }
                }
            },
        },
        stage2: {
            title: { en: "Stage 2", es: "Etapa 2", kr: "2단계", jp: "ステージ2", br: "Estágio 2" },
            stage2_title: { en: "Road to 3rd Class & Dr.Pho's Guide", es: "Camino a la 3ª Clase y Guía del Dr. Pho", kr: "3차 직업 및 닥터 포의 가이드로 가는 길", jp: "3次クラスとドクター・ポーのガイドへの道", br: "Caminho para a 3ª Classe e Guia do Dr. Pho" },
            contents: { en: "List of Content", es: "Lista de Contenido", kr: "콘텐츠 목록", jp: "コンテンツ一覧", br: "Lista de Conteúdo" },
            content_elrianode_armor: { en: "Earlygame", es: "", kr: "", jp: "", br: "" },
            sections: {
                elrianode_armor: {
                    title: { en: "Earlygame", es: "Early", kr: "", jp: "", br: ""},
                    img: {
                        primary: [
                            { src:"/images/elrianodesdui.png"}
                        ]
                    },
                    content: { en: [
                        "Once you reach level 99, you will unlock !Elrianode!.[img:img.primary.0]","Upon reaching Level 99 and alongside the unlock of Elrianode, There is a system that is crucial to your growth, called !Dr. Pho's Guide!. This system is basically a set of quests that will teach you the basics of the game and reward you with really good items that will help you in your early game journey.",
                        "Focus on the !Elrianode! Region quests of the !Dr. Pho's Guide! and you will be able to claim the Restored Elrianode Armor, +10 Apocalypse-Type Weapon, and a 30 days Elrios Guardian Knights IB Accessories Set. Those items are really good for early game, since both Armor and Ice Burners, alongside your weapon, are your main source of Combat Power (CP), which indicates a character's overall combat strength, and damage output in general"
                    ],
                    es: [
                        "En la 2ª Guía del Dr. Pho, Lección 1, notarás que la primera misión es Limpiar 3 Mazmorras de la Región de Elrianode.",
                        "Una vez que termines eso, podrás reclamar la Armadura de Elrianode Restaurada y un conjunto de accesorios IB de 30 días de los Guardianes Caballeros de Elrios.",
                        "Tanto la armadura como los IB son realmente buenos para el juego temprano, ya que junto con tu arma, son una fuente principal de Poder de Combate."
                    ],
                    }
                },
                socketing: {
                    title: { 
                        en: "[terminology.0]", es: "[terminology.0]", kr: "[terminology.0]", jp: "[terminology.0]", br: "[terminology.0]",
                        terminology: {"es":["Encrustado"],"en":["Socketing"]},
                    },
                    img: {
                        primary: [ 
                            {src: "/images/socketing.png", alt: "Socketing UI in-game." }
                        ],
                        ico: [
                            { src: "/images/items/MSI.png", inline: true},
                            { src: "/images/items/AMSI.png", inline: true},
                            { src: "/images/items/RMSI.png", inline: true},
                            { src: "/images/items/SMSI.png", inline: true},
                        ]
                    },
                    content: { 
                        en: [
                            "Armor, Weapon and Armor Costumes (Shoes, Bottom, Gloves, Top, Hair, Suit) have Socket Slots. !Dr. Pho's Guide! provides weapons that are already socketed, but the stat is not perfect, so you might need to switch the Sockets to get better stat percentages, or to switch the stats, in order to match the {{https://docs.google.com/spreadsheets/d/e/2PACX-1vQkHyGXROrJ0TUrax6T5h2Sc0dta9p3xCh-Jwl_z_4l22bEEB44k03xZ9tSfvnpZWyTHTgYYqN-tFIV/pubhtml#gid=1679907376|recommended stats of your path|external}}.",
                            "Socketing is performed by infusing Magic Stones into your Armor or Weapons by pressing the Inventory Key (I) -> Magic Stone Enchant. (PD: If you get a good stat, you can click the Square Icon on the Socket UI to lock the stat, otherwise you will spend a lot of Stones trying to get the stat you want.)",
                            "The stats you should socket are Maximize and Critical until your character reaches the recommended %, then Damage to Boss (Requires a Special Magic Stone called !Dual Magic Stone of Pursuit! which is obtainable via purchase on Board, or by doing the Special Dungeon 'Heroic Dungeon' and crafting the stones via NPC Glave)",
                            "Magic Stones (Normal ones, Special ones like Dual Magic Stone of Pursuit are different) are divided in 4 Tiers: [pic:img.ico.0] Magic Stone, [pic:img.ico.2] Refined Magic Stone, [pic:img.ico.1] Advanced Magic Stone and [pic:img.ico.3] Sage's Magic Stone. each tier has a different minimum and maximum stat value, T4 having the highest, it being 12% on weapon and 6% on Armor, since Armor socket values are divided by half, as said by the item tooltip."
                        ],
                        es: [
                            "La Armadura, el Arma y los Disfraces de Armadura (Zapatos, Parte Inferior, Guantes, Parte Superior, Cabello, Traje) tienen Ranuras de [terminology.2]. !La Guía del Dr. Pho! proporciona armas que ya están enchufadas, pero la estadística no es perfecta, por lo que es posible que necesites cambiar los [terminology.0] para obtener mejores porcentajes de estadísticas o para cambiar las estadísticas, con el fin de coincidir con las {{https://docs.google.com/spreadsheets/d/e/2PACX-1vQkHyGXROrJ0TUrax6T5h2Sc0dta9p3xCh-Jwl_z_4l22bEEB44k03xZ9tSfvnpZWyTHTgYYqN-tFIV/pubhtml#gid=1679907376|estadísticas recomendadas de tu camino|external}}.",
                            "El [terminology.0] se realiza infundiendo Piedras Mágicas en tu Armadura o Armas presionando la tecla de Inventario (I) -> [terminology.1]. (PD: Si obtienes una buena estadística, puedes hacer clic en el ícono cuadrado en la interfaz de usuario del [terminology.2] para bloquear la estadística, de lo contrario gastarás muchas Piedras tratando de obtener la estadística que deseas.)",
                            "Las estadísticas que debes incrustar son [terminology.3] y [terminology.4] hasta que tu personaje alcance el % recomendado, luego Daño a Jefes (Requiere una Piedra Mágica Especial llamada ![terminology.5]! que se puede obtener mediante compra en Board, o haciendo la Mazmorra Especial '[terminology.6]' y fabricando las piedras a través del PNJ Glave)",
                        ],
                        terminology: {"es":["Enchufe","Encantamiento de Piedra Mágica","Enchufes","Maximizar","Crítico","Piedra Mágica Doble de Persecución","Mazmorra Heroica"],"en":["Socket","Magic Stone Enchant","Sockets","Maximize","Critical","Shining Dual Magic Stone of Pursuit","Heroic Dungeon"]},
                    },
                },
                el_resonance: {
                    title: { en: "El Resonance", es: "Resonancia El", kr: "엘 공명", jp: "エルレゾナンス", br: "El Resonance" },
                    content: { en: [
                        "El Resonance is a leveling system that is shared account-wide, increasing its level will give you points, Also known as ERP, which you can exchange for various perks.",
                        "This is a system unlocked via quest, after you complete 7 dungeons from elrianode and onwards. Quest requirement after unlock is to complete 100 dungeons in your current level range, which is a lot honestly but it's worth it for the passive stats it gives over time."
                    ], es: [
                        "El Resonance es un sistema de nivelación que se comparte en toda la cuenta, aumentar su nivel te dará puntos, también conocidos como ERP, que puedes intercambiar por varias ventajas.",
                        "Este es un sistema desbloqueado a través de una misión, después de completar 7 mazmorras de elrianode en adelante. El requisito de la misión después del desbloqueo es completar 100 mazmorras en tu rango de nivel actual, lo cual es mucho, pero vale la pena por las estadísticas pasivas que ofrece con el tiempo."
                    ], kr: [
                        "엘 레조넌스는 계정 전체에서 공유되는 레벨링 시스템으로, 레벨을 올리면 ERP라고도 하는 포인트를 얻을 수 있으며, 이를 다양한 특전으로 교환할 수 있습니다.",
                        "엘리아노드 이후의 7개 던전을 완료한 후 퀘스트를 통해 잠금 해제되는 시스템입니다. 잠금 해제 후 퀘스트 요구 사항은 현재 레벨 범위에서 100개의 던전을 완료하는 것이며, 솔직히 말하면 꽤 많지만 시간이 지남에 따라 제공되는 패시브 스탯 때문에 그만한 가치가 있습니다."
                    ], jp: [
                        "エルレゾナンスはアカウント全体で共有されるレベリングシステムで、そのレベルを上げると、ERPとも呼ばれるポイントが得られ、さまざまな特典と交換できます。",
                        "これは、エルリアノード以降の7つのダンジョンをクリアした後、クエストを通じてアンロックされるシステムです。アンロック後のクエスト要件は、現在のレベル範囲で100のダンジョンをクリアすることで、正直なところかなり多いですが、時間の経過とともに提供されるパッシブステータスのためにその価値があります。"
                    ], br: [
                        "El Resonance é um sistema de nivelamento compartilhado em toda a conta, aumentar seu nível lhe dará pontos, também conhecidos como ERP, que você pode trocar por várias vantagens.",
                        "Este é um sistema desbloqueado por meio de uma missão, após completar 7 masmorras de elrianode em diante. O requisito da missão após o desbloqueio é completar 100 masmorras em sua faixa de nível atual, o que é muito, mas vale a pena pelas estatísticas passivas que oferece ao longo do tempo."
                    ]},
                    table: {
                        title: 'El Resonance Effects',
                        columns: [
                            { key: 'effect',    label: 'Effect' },
                            { key: 'perPoint',  label: 'Increase per point' },
                            { key: 'max',       label: 'Max' }
                        ],
                        rows: [
                            { effect: 'All Attack Power', perPoint: '+10', max: 'N/A' },
                            { effect: 'All Defense', perPoint: '+10', max: 'N/A' },
                            { effect: 'All Elemental Resistance', perPoint: '+10', max: '500' },
                            { effect: 'Max HP', perPoint: '+0.5%', max: '25%' },
                            { effect: 'Max MP', perPoint: '+2', max: '100' },
                            { effect: 'Active, Tenacity, Strength, Bravery Skill Damage (All Skill Damage Increase)', perPoint: '+0.35%', max: '35%' },
                            { effect: 'Damage Dealt / Received Increase (Polarize)', perPoint: '+0.15%', max: '7.5%' },
                            { effect: 'Damage Increase to Boss Monsters', perPoint: '+0.3%', max: '15%' },
                            { effect: 'Damage Decrease from Boss Monsters', perPoint: '-0.4%', max: '20%' },
                            { effect: 'Adaptation', perPoint: '+0.07%', max: '7%' },
                            { effect: 'Skill MP Cost Decrease', perPoint: '+0.2%', max: '20%' },
                            { effect: 'Skill Cooldown Decrease', perPoint: '+0.2%', max: '20%' },
                            { effect: 'EXP Gain', perPoint: '+2%', max: '200%' },
                            { effect: 'ED Gain', perPoint: '+2%', max: '200%' },
                            { effect: 'Item Drop Rate', perPoint: '+2%', max: '200%' }
                        ]
                    }
                },
                third_class: {
                    content: { 
                        en: [
                            "After everything you got, you should be able to easily advance to {{https://elwiki.net/w/3rd_Jobs|3rd Job|external}}, which is unlocked after completing 5 quests (Information on the quest requirements is refered to in the link provided). Upon job advancement, the last batch of passives are unlocked, along {{https://elwiki.net/w/Force_Skills|Force Skills|external}}."
                        ],
                        es: [
                            "Después de todo lo que obtuviste, deberías poder avanzar fácilmente al {{https://elwiki.net/w/3rd_Jobs|3er Trabajo|external}}, que se desbloquea después de completar 5 misiones (la información sobre los requisitos de las misiones se encuentran en el enlace proporcionado). Al avanzar en el trabajo, se desbloquea el último lote de pasivas, junto con las {{https://elwiki.net/w/Force_Skills|[terminology.0]|external}}."
                        ],
                        terminology: {"es":["Habilidades de Potencia"],"en":["Force Skills"]},
                    }
                },
                henir: {
                    img: {
                        primary: [
                            { src:"/images/henirsdui1.png"}
                        ],
                        ico: [
                            { src: "/images/tasfrag.webp", inline: true},
                            { src: "/images/forceupgradeico.webp", inline: true},
                            { src: "/images/forceupgradeico2.webp", inline: true}
                        ]
                    },
                    content: { 
                        en: [
                            "![Henir's Time and Space]!","[img:img.primary.0]You can find this dungeon on: Dungeon List → Henir, Henir's Time and Space is a Boss Rush-like dungeon with 2 difficulties, Normal Mode (20 Bosses) and Challenge Mode (6 Bosses, Higher HP than Normal Mode).",
                            "Clearing up to Stage 20 (Normal Mode) will let you complete the quests from Dr. Pho's Guide Henir Tab, rewarding you the Force Skills Eroding Energy and Head Hunter, those are very useful, since Eroding Energy provides Max MP, and Head Hunter provides Damage to Bosses. you will also be given materials [pic:img.ico.0] to upgrade those Force Skills up to Elite (2nd Tier) with higher stats. Along with Illipia's Aura, which was given after 3rd class quest completion on Rare Tier, are the 3 most important Force Skills for early game.",
                            "Table below shows the stats of these 3 Force Skills at each Tier."
                        ],
                        es: [
                            "![terminology.0]!","[img:img.primary.0]Puedes encontrar esta mazmorra en: Lista de Mazmorras → Henir, [terminology.0] es una mazmorra tipo Boss Rush con 2 dificultades, Modo Normal (20 Jefes) y Modo Desafío (6 Jefes, con más HP que el Modo Normal).",
                            "Completar hasta la Etapa 20 (Modo Normal) te permitirá completar las misiones de la Guía del Dr. Pho en la pestaña de Henir, recompensándote con las [terminology.1] [terminology.2] y [terminology.3], que son muy útiles, ya que [terminology.2] proporciona MP Maximo y [terminology.3] proporciona Daño a Jefes. También se te darán materiales [pic:img.ico.0] para mejorar esas [terminology.1] hasta Élite (2º Nivel) con estadísticas más altas. Junto con [terminology.4], que se otorgó después de completar la misión de 3ª clase en Nivel Raro, son las 3 [terminology.1] más importantes para el juego temprano.",
                            "La tabla a continuación muestra las estadísticas de estas 3 [terminology.1] en cada Nivel."
                        ],
                        terminology: {"es":["Espacio y Tiempo de Henir","Habilidades de Fuerza","Energía Erosiva","Cazador de Cabezas","Aura de Illipia"],"en":["Henir's Time and Space","Force Skills","Eroding Energy","Head Hunter","Illipia's Aura"]},
                    }
                },
                henirfollowup: {
                    img: {
                        ico: [
                            { src: "/images/tasfrag.webp", inline: true},
                            { src: "/images/forceupgradeico.webp", inline: true},
                            { src: "/images/forceupgradeico2.webp", inline: true}
                        ]
                    },
                    content: { 
                        en: ["Material Shards [pic:img.ico.0] are used to upgrade all [terminology.0].","Upgrading a [terminology.1] from Rare to Elite costs 250 of those shards, while Elite to Unique costs 750 (so 1000 per Force Skill). You can't just exchange the shards to upgrade the skill, you have to talk to NPC Glave, go to Exchange Section, and exchange the shards for the tier of [terminology.2] you want [pic:img.ico.1] for Rare to Elite, [pic:img.ico.2] for Elite to Unique, then you can upgrade the [terminology.1] by going to the Upgrade section and choosing the one you want to upgrade."],
                        es: ["Los Fragmentos de Material [pic:img.ico.0] se utilizan para mejorar todas las [terminology.0].","Mejorar una [terminology.1] de Raro a Élite cuesta 250 de esos fragmentos, mientras que de Élite a Única cuesta 750 (así que 1000 por Habilidad de Fuerza). No puedes simplemente intercambiar los fragmentos para mejorar la habilidad, debes hablar con el PNJ Glave, ir a la Sección de Intercambio e intercambiar los fragmentos por el nivel de [terminology.2] que deseas [pic:img.ico.1] para Raro a Élite, [pic:img.ico.2] para Élite a Única, luego puedes mejorar la [terminology.1] al ir a la sección de Mejora y escogiendo la que quieres mejorar."],
                        terminology: {"es":["Habilidades de Potencia","Habilidad de Potencia","Piedra de Mejora de Habilidad de Potencia"],"en":["Force Skills","Force Skill","Force Skill Upgrade Stone"]},
                    },
                }
            },
            tables: {
                forces: {
                    title: {en: "Force Skills", es: "Habilidades de Fuerza", kr: "포스 스킬", jp: "フォーススキル", br: "Habilidades de Força"},
                    headers: {
                        h1: {en: "Skill", es: "Habilidad", kr: "스킬", jp: "スキル", br: "Habilidade"},
                        h2: {en: "Rare", es: "Raro", kr: "레어", jp: "レア", br: "Raro"},
                        h3: {en: "Elite", es: "Élite", kr: "엘리트", jp: "エリート", br: "Elite"},
                        h4: {en: "Unique", es: "Única", kr: "유니크", jp: "ユニーク", br: "Única"}
                    },
                    forcename: {
                        ee: {en: "[terminology.0]", es: "[terminology.0]", kr: "[terminology.0]", jp: "[terminology.0]", br: "[terminology.0]"},
                        hh: {en: "[terminology.1]", es: "[terminology.1]", kr: "[terminology.1]", jp: "[terminology.1]", br: "[terminology.1]"},
                        ia: {en: "[terminology.2]", es: "[terminology.2]", kr: "[terminology.2]", jp: "[terminology.2]", br: "[terminology.2]"},
                        terminology: {"es":["Energía Erosiva","Cazador de Cabezas","Aura de Illipia"],"en":["Eroding Energy","Head Hunter","Illipia's Aura"]},
                    },
                    tiers: {
                        t1effects: {
                            hh: {en:["<ul><li>Damage to Bosses +40%</li><li>Physical/Magical Attack Power -18%</li></ul>"], es:["<ul><li>Daño a Jefes +40%</li><li>Poder de Ataque Físico/Mágico -18%</li></ul>"], kr:["<ul><li>보스에 대한 피해 +40%","물리/마법 공격력 -18%"], jp:["ボスへのダメージ +40%","物理/魔法攻撃力 -18%"], br:["Dano a Chefes +40%","Poder de Ataque Físico/Mágico -18%"]},
                            ee: {en:["<ul><li>Max MP +50</li><li>MP Recovery +10/s after 3s out of combat</li><li>HP Decrease -3% after 3s out of combat</li></ul>"], es:["<ul><li>Max MP +50</li><li>Recuperación de MP +10/s después de 3s fuera de combate</li><li>Disminución de HP -3% después de 3s fuera de combate</li></ul>"], kr:["最大MP +50","戦闘から3秒後にMP回復 +10/s","戦闘から3秒後にHP減少 -3%"], jp:["最大MP +50","戦闘から3秒後にMP回復 +10/s","戦闘から3秒後にHP減少 -3%"], br:["Max MP +50","Recuperação de MP +10/s após 3s fora de combate","Diminuição de HP -3% após 3s fora de combate"]},
                            ia: {en:["<ul><li>Max HP +40,000</li><li>HP Recovery +1.2%/s after 3s out of combat</li></ul>"], es:["<ul><li>Max HP +40,000</li><li>Recuperación de HP +1.2%/s después de 3s fuera de combate</li></ul>"], kr:[], jp:["<ul><li>最大HP +40,000</li><li>戦闘から3秒後にHP回復 +1.2%/s</li>"], br:["<ul><li>Max HP +40,000</li><li>Recuperação de HP +1.2%/s após 3s fora de combate</li></ul>"]}
                        },
                        t2effects: {
                            hh: {en:["<ul><li>Damage to Bosses +60%</li><li>Physical/Magical Attack Power -20%</li></ul>"], es:["<ul><li>Daño a Jefes +60%</li><li>Poder de Ataque Físico/Mágico -20%</li></ul>"], kr:["<ul><li>보스에 대한 피해 +60%","물리/마법 공격력 -20%"], jp:["ボスへのダメージ +60%","物理/魔法攻撃力 -20%"], br:["Dano a Chefes +60%","Poder de Ataque Físico/Mágico -20%"]},
                            ee: {en:["<ul><li>Max MP +80</li><li>MP Recovery +15/s after 3s out of combat</li><li>HP Decrease -3% after 3s out of combat</li></ul>"], es:["<ul><li>Max MP +80</li><li>Recuperación de MP +15/s después de 3s fuera de combate</li><li>Disminución de HP -3% después de 3s fuera de combate</li></ul>"], kr:["最大MP +80","戦闘から3秒後にMP回復 +15/s","戦闘から3秒後にHP減少 -3%"], jp:["最大MP +80","戦闘から3秒後にMP回復 +15/s","戦闘から3秒後にHP減少 -3%"], br:["Max MP +80","Recuperação de MP +15/s após 3s fora de combate","Diminuição de HP -3% após 3s fora de combate"]},
                            ia: {en:["<ul><li>Max HP +70,000</li><li>HP Recovery +2%/s after 3s out of combat</li></ul>"], es:["<ul><li>Max HP +70,000</li><li>Recuperación de HP +2%/s después de 3s fuera de combate</li></ul>"], kr:["最大HP +70,000","戦闘から3秒後にHP回復 +2%/s"], jp:["最大HP +70,000","戦闘から3秒後にHP回復 +2%/s"], br:["<ul><li>Max HP +70,000</li><li>Recuperação de HP +2%/s após 3s fora de combate</li></ul>"]}
                        },
                        t3effects: {
                            hh: {en:["<ul><li>Damage to Bosses +80%</li><li>Physical/Magical Attack Power -24%</li></ul>"], es:["<ul><li>Daño a Jefes +80%","Poder de Ataque Físico/Mágico -24%"], kr:["보스에 대한 피해 +80%","물리/마법 공격력 -24%"], jp:["ボスへのダメージ +80%","物理/魔法攻撃力 -24%"], br:["Dano a Chefes +80%","Poder de Ataque Físico/Mágico -24%"]},
                            ee: {en:["<ul><li>Max MP +100</li><li>MP Recovery +25/s after 3s out of combat</li><li>HP Decrease -3% after 3s out of combat</li></ul>"], es:["<ul><li>Max MP +100</li><li>Recuperación de MP +25/s después de 3s fuera de combate</li><li>Disminución de HP -3% después de 3s fuera de combate</li></ul>"], kr:["最大MP +100","戦闘から3秒後にMP回復 +25/s","戦闘から3秒後にHP減少 -3%"], jp:["最大MP +100","戦闘から3秒後にMP回復 +25/s","戦闘から3秒後にHP減少 -3%"], br:["Max MP +100","Recuperação de MP +25/s após 3s fora de combate","Diminuição de HP -3% após 3s fora de combate"]},
                            ia: {en:["<ul><li>Max HP +100,000</li><li>HP Recovery +3%/s after 3s out of combat</li></ul>"], es:["<ul><li>Max HP +100,000</li><li>Recuperación de HP +3%/s después de 3s fuera de combate</li></ul>"], kr:["最大HP +100,000","戦闘から3秒後にHP回復 +3%/s"], jp:["最大HP +100,000","戦闘から3秒後にHP回復 +3%/s"], br:["<ul><li>Max HP +100,000</li><li>Recuperação de HP +3%/s após 3s fora de combate</li></ul>"]}
                        }
                    }
                },
            },
        },
        stage3: {
            sections: {
                varnimyr: {
                    img: {
                        primary: [
                            { src: "/images/varnimyrsdui.png"},
                        ]
                    },
                    content: {
                        en: [
                            "!Varnimyr!","[img:img.primary.0]Varnimyr is a region consisting of 5 Dungeons, and 3 Raid Dungeons (Formerly known as the Rosso raid). The only mandatory task of this region is to clear !Crimson Cradle of Flames! to complete the 5th quest of !Dr. Pho's Varnimyr guide!, which gives you a cube with the !Flame of Judgement! Weapon. To access !Crimson Cradle of Flames! you have to clear the previous 2 dungeons first (Crimson Tower of Flames and Never-Ending Darkness)."
                        ],
                        es: [],
                        kr: [],
                        jp: [],
                        br: []
                    }
                },
                foj: {
                    img: {
                        primary: [
                            { src: "/images/rossorui.png", float: "left"}
                        ]
                    },
                    content: {
                        en: [
                            "[pic:img.primary.0]","Clearing each phase of the Rosso Raid will make you able to get pity percentage to get a new weapon, the clear information is refreshed on week reset (Wednesday at 00:00 PST), or via Reset Tickets, exchangable for marks (given for helping people who haven't cleared the raid in this week, while being 100%).",
                            "The higher your pity bar, the higher the chances you have to drop the weapon. Every time a player in the party drops weapon, every member will be rewarded with 1 crystal (can only get 1 even if 2 people drop), accumulate them, since you can exchange them for Raid Accessories (5 crystals each), or Weapon (20 crystals).",
                            "You could farm this raid until you get all 3 accessories, but if you're fast enough, the 30d temporary set Dr. Pho's Guide gives you should be enough, since a later raid gives replacements for these.",
                            "Flame of Judgement Weapon is also given at +10 enhancement level in the Dr. Pho's guide, which also comes pre-socketed on both Sockets and Mystic Enhancement, although the stats pre-socketed aren't perfect, they are good enough to get you through the next raid, and you can always farm varnimyr dungeons for better rolls."
                        ],
                        es: [
                            "Pasar cada fase de la incursión de Rosso te permitirá obtener un porcentaje de pena para obtener una nueva arma, la información de limpieza se actualiza en el reinicio semanal (miércoles a las 00:00 PST), o a través de Tickets de Reinicio, intercambiables por marcas (dadas por ayudar a personas que no han limpiado la incursión esta semana, mientras estás al 100%).",
                            "Cuanto mayor sea tu barra de garantizado, mayores serán las posibilidades de que te caiga el arma. Cada vez que un jugador en el grupo suelta el arma, cada miembro será recompensado con 1 cristal (puedes obtener solo 1 incluso si 2 personas sueltan), acumúlalos, ya que puedes intercambiarlos por Accesorios de Incursión (5 cristales cada uno) o Arma (20 cristales).",
                            "Podrías farmear esta incursión hasta obtener los 3 accesorios, pero si eres lo suficientemente rápido, el set temporal de 30 días que te da la Guía del Dr. Pho debería ser suficiente, ya que una incursión posterior da reemplazos para estos.",
                            "El arma Llama del Juicio también se da en el nivel de mejora +10 en la guía del Dr. Pho, que también viene pre-socketed en ambos sockets y mejora mística (sistema que se explicará ahora), aunque las estadísticas pre-socketed no son perfectas, son lo suficientemente buenas para ayudarte a pasar la próxima incursión, y siempre puedes farmear las mazmorras de varnimyr para obtener mejores tiradas en la mejora mística."
                        ],
                        kr: [
                            
                        ],
                        jp: [
                            
                        ],
                        br: [
                            
                        ]
                    }
                },
                // MYSTIC ENHANCEMENT SYSTEM EXPLANATION START
                mystic: {
                    title: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            "es":["Mejora Mística"],
                            "en":["Mystic Enhancement"],
                            "kr":["신비한 강화"],
                            "jp":["神秘の強化"],
                            "br":["Aprimoramento Místico"]}
                    },
                    content: {
                        intro: {
                            en: [
                                "Each time you clear Varnimyr dungeons for the first time on a day, clear rosso raid while being below 100%, or exchange with crystals, you can get Shining Colored Mystical Stones, divided into Red, Blue, Yellow and Giant.",
                                "Weapons starting from the Flame of Judgement have 9 red mystic slots, 9 blue mystic slots, 9 yellow mystic slots and 3 giant mystic slots with different RNG values."
                            ],
                            es: [],
                            kr: [],
                            jp: [],
                            br: []
                        },
                        table_intro: {
                            en: "These are the possible stats you can get from Mystic Enhancement:",
                            es: "Estas são as estatísticas possíveis que você pode obter de la Mejora Mística:",
                            kr: "신비한 강화로 얻을 수 있는 가능한 스탯은 다음과 같습니다:",
                            jp: "神秘の強化で得られる可能性のあるステータスは以下の通りです:",
                            br: "Estes são os status possíveis que você pode obter com o Aprimoramento Místico:"
                        },
                        table: {
                            titleKey: 'stage3.table_headers.mystictitle',
                            labelColumnKey: 'stat',
                            columns: [
                                { key: 'stat',    labelKey: 'stage3.table_headers.stat' },
                                { key: 'red',     labelKey: 'stage3.table_headers.red' },
                                { key: 'blue',    labelKey: 'stage3.table_headers.blue' },
                                { key: 'yellow',  labelKey: 'stage3.table_headers.yellow' },
                                { key: 'giant',   labelKey: 'stage3.table_headers.giant' }
                            ],
                            rows: [
                                { labelKey: 'stage3.stats.physical_attack_percent', red: '+1%', blue: '+1.5%', yellow: '+1%', giant: '+5%', goodStat: true },
                                { labelKey: 'stage3.stats.physical_attack_level', red: '+1.5', blue: '+1', yellow: '+1', giant: '+6', goodStat: true },
                                { labelKey: 'stage3.stats.physical_attack', red: '+105 ~ 150', blue: '+35 ~ 50', yellow: '+35 ~ 50', giant: '+500' },
                                { labelKey: 'stage3.stats.physical_defense_percent', red: '+1%', blue: '+1.5%', yellow: '+1%', giant: '+5%' },
                                { labelKey: 'stage3.stats.physical_defense_level', red: '+1.5', blue: '+1', yellow: '+1', giant: '+6' },
                                { labelKey: 'stage3.stats.physical_defense', red: '+35 ~ 50', blue: '+35 ~ 50', yellow: '+35 ~ 50', giant: '+500' },
                                { labelKey: 'stage3.stats.mag_atk_perc', red: '+1%', blue: '+1.5%', yellow: '+1%', giant: '+5%', goodStat: true },
                                { labelKey: 'stage3.stats.mag_atk_lv', red: '+1.5', blue: '+1', yellow: '+1', giant: '+6', goodStat: true },
                                { labelKey: 'stage3.stats.mag_atk', red: '+105 ~ 150', blue: '+35 ~ 50', yellow: '+35 ~ 50', giant: '+500' },
                                { labelKey: 'stage3.stats.mag_def_perc', red: '+1.5%', blue: '+1%', yellow: '+1%', giant: '+5%' },
                                { labelKey: 'stage3.stats.mag_def_lv', red: '+1.5', blue: '+1', yellow: '+1', giant: '+6' },
                                { labelKey: 'stage3.stats.mag_def', red: '+35 ~ 50', blue: '+35 ~ 50', yellow: '+35 ~ 50', giant: '+500' },
                                { labelKey: 'stage3.stats.hp_increase', red: '+5.1% ~ 6%', blue: '+1.7% ~ 2%', yellow: '+1.7% ~ 2%', giant: '+15%' },
                                { labelKey: 'stage3.stats.awk_charge', red: '+1.7 ~ 2%', blue: '+1.7 ~ 2%', yellow: '+2.7 ~ 3%', giant: '+10%' },
                                { labelKey: 'stage3.stats.awk_duration', red: '+1.7 ~ 2%', blue: '+1.7 ~ 2%', yellow: '+2.7 ~ 3%', giant: '+10%' },
                                { labelKey: 'stage3.stats.skill_cdr', red: '-1%', blue: '-1.5%', yellow: '-1%', giant: '-5%' },
                                { labelKey: 'stage3.stats.critical', red: '+1.7 ~ 2%', blue: '+1.7 ~ 2%', yellow: '+2.7 ~ 3%', giant: '+10%' },
                                { labelKey: 'stage3.stats.maximize', red: '+1.7 ~ 2%', blue: '+1.7 ~ 2%', yellow: '+2.7 ~ 3%', giant: '+10%' },
                                { labelKey: 'stage3.stats.crit_dmg', red: '+1%', blue: '+1%', yellow: '+1.5%', giant: '+5%', hidden: true },
                                { labelKey: 'stage3.stats.dmg_boss', red: '+1%', blue: '+1.5%', yellow: '+1%', giant: '+5%' },
                                { labelKey: 'stage3.stats.idr', red: '+1.7 ~ 2%', blue: '+2.7 ~ 3%', yellow: '+1.7 ~ 2%', giant: '+10%', hidden: true },
                                { labelKey: 'stage3.stats.exp_gain', red: '+2.4 ~ 3%', blue: '+8.5 ~ 10%', yellow: '+2.4 ~ 3%', giant: '+30%', hidden: true },
                                { labelKey: 'stage3.stats.add_dmg', red: '+1.7 ~ 2%', blue: '+1.7 ~ 2%', yellow: '+2.7 ~ 3%', giant: '+10%' },
                                { labelKey: 'stage3.stats.dmg_red', red: '+1.7 ~ 2%', blue: '+1.7 ~ 2%', yellow: '+2.7 ~ 3%', giant: '+10%', hidden: true },
                                { labelKey: 'stage3.stats.elemental_act_chance', red: '+1%', blue: '+1.5%', yellow: '+1%', giant: '+5%' },
                                { labelKey: 'stage3.stats.double_attack', red: '+1.7 ~ 2%', blue: '+2.7 ~ 3%', yellow: '+1.7 ~ 2%', giant: '+5%' },
                                { labelKey: 'stage3.stats.all_skill_dmg', red: '+1%', blue: '+1.5%', yellow: '+1%', giant: '+5%', hidden: true },
                                { labelKey: 'stage3.stats.max_mp', red: '+3', blue: '+3', yellow: '+6', giant: '+20' },
                                { labelKey: 'stage3.stats.action_speed', red: '+1.7 ~ 2%', blue: '+1.7 ~ 2%', yellow: '+2.7 ~ 3%', giant: '+10%' }
                            ]
                        },
                        conclusion: {
                            en: [
                                "Essentially, you want to socket Physical / Magical Attack Power, since it straight up increases your weapon's attack power, LV+ increases the item scalling (raw stat), and % increases percentually your final damage.",
                                "For Farm, you can build a different weapon fully socketed with EXP, it's gonna come handy whenever you farm ERP.",
                                "And, in case of being a support, since you're usually not asked to do damage, even if its little, you can use a HP weapon to boost your survivability.",
                                "Your weapon should end up having Attack Level on Red slots, Attack % on Blue and Yellow Slots, and 2 Attack % and 1 Attack Lv, or 2 Attack Lv and 1 Attack % on Giant Slot."
                            ],
                            es: [
                                "Esencialmente, deseas enchufar Poder de Ataque Físico / Mágico, ya que aumenta directamente el poder de ataque de tu arma, LV+ aumenta la escala del objeto (estadística bruta) y % aumenta porcentualmente tu daño final.",
                                "Para Farmear, puedes construir un arma diferente completamente incrustada con EXP, será útil cada vez que farmees ERP.",
                                "Y, en caso de ser soporte, como generalmente no se te pide que hagas daño, incluso si es poco, puedes usar un arma de HP para aumentar tu supervivencia.",
                                "Tu arma debería terminar teniendo Nivel de Ataque en las ranuras Rojas, % de Ataque en las ranuras Azules y Amarillas, y 2 % de Ataque y 1 Lv de Ataque, o 2 Lv de Ataque y 1 % de Ataque en la Ranura Gigante."
                            ],
                            kr: [
                                "근본적으로, 물리/마법 공격력을 소켓에 장착하고 싶을 것입니다. 이는 무기의 공격력을 직접적으로 증가시키기 때문입니다. LV+는 아이템 스케일링(원시 스탯)을 증가시키고, %는 최종 데미지를 백분율로 증가시킵니다. 이것이 DPS 관점에서 최선의 선택인 이유입니다. 이들은 많은 양의 CP를 제공하지만, 노랑 라인에서는 치명타 피해가 더 많은 CP를 제공할 수 있습니다. 그러나 DPS에는 권장되지 않습니다. 더 많은 CP를 제공하더라도 데미지를 감소시키기 때문입니다.",
                                "파밍을 위해서는 EXP나 아이템 드롭률로 완전히 소켓 장착된 다른 무기를 제작할 수 있습니다. 액세서리나 아이템 등을 파밍할 때 유용할 것입니다.",
                                "그리고 지원 역할의 경우, 일반적으로 데미지를 입히도록 요청받지 않으므로, 작은 양이라도 생존력을 높이기 위해 HP 무기를 사용할 수 있습니다.",
                                "무기는 빨강 슬롯에 공격력 레벨, 파랑과 노랑 슬롯에 공격력 %, 거대 슬롯에 공격력 % 2개와 공격력 레벨 1개, 또는 공격력 레벨 2개와 공격력 % 1개로 끝나야 합니다."
                            ],
                            jp: [
                                "基本的に、物理/魔法攻撃力をソケットに装着したいと考えています。これにより武器の攻撃力が直接向上するためです。LV+はアイテムのスケーリング（生のステータス）を増加させ、%は最終ダメージを百分率で増加させます。これらがDPSの観点で最良の選択肢である理由です。これらは大量のCPを提供しますが、黄ラインではクリティカルダメージがより多くのCPを提供できます。ただし、DPSには推奨されません。より多くのCPを提供してもダメージが減少するためです。",
                                "ファーミングのためには、EXPやアイテムドロップ率で完全にソケット装着された別の武器を作成できます。アクセサリーやアイテムなどをファームする際に役立つでしょう。",
                                "また、サポート役の場合、通常ダメージを与えるよう要求されないため、たとえ少量でもHP武器を使用して生存力を高めることができます。",
                                "武器は最終的に、赤スロットに攻撃力レベル、青と黄スロットに攻撃力％、巨大スロットに攻撃力％2つと攻撃力レベル1つ、または攻撃力レベル2つと攻撃力％1つで終わるはずです。"
                            ],
                            br: [
                                "Essencialmente, você deseja encaixar Poder de Ataque Físico / Mágico, pois aumenta diretamente o poder de ataque de sua arma, LV+ aumenta a escala do item (status bruto) e % aumenta percentualmente seu dano final, é por isso que eles são a melhor opção em termos de DPS, eles dão uma grande quantidade de CP, mas na Linha Amarela, Dano Crítico consegue dar mais, embora não seja recomendado para DPS, pois mesmo dando mais CP, diminui seu dano.",
                                "Para Farm, você pode construir uma arma diferente totalmente encaixada com EXP ou Taxa de Drop de Itens, pois será útil sempre que você farmear algo, acessório, item, etc.",
                                "E, no caso de ser suporte, como você geralmente não é solicitado a causar dano, mesmo que seja pouco, você pode usar uma arma de HP para aumentar sua sobrevivência.",
                                "Sua arma deve acabar tendo Nível de Ataque nos slots Vermelhos, % de Ataque nos slots Azuis e Amarelos, e 2 % de Ataque e 1 Lv de Ataque, ou 2 Lv de Ataque e 1 % de Ataque no Slot Gigante."
                            ]
                        }
                    }
                },
                // MYSTIC ENHANCEMENT SYSTEM EXPLANATION END
                rigomor: {
                    img: {
                        primary: [
                            { src: "/images/rigomorsdui.png"},
                        ],
                        ico: [
                            { src: "/images/amethystineprophecycube.webp", inline: true},
                            { src: "/images/completeenergyconversionring.webp", inline: true}
                        ]
                    },
                    title: {
                        en: "Master Class (Rigomor + Master Road)",
                        es: "",
                        kr: "",
                        jp: "",
                        br: ""
                    },
                    intro: {
                        en: [
                            "", "!Rigomor!","[img:img.primary.0]There are a couple of things you can do on !Rigomor!, first of all is to get the [pic:img.ico.0]!Amethystine Prophecy! Armor Cube, which should be given to you once you clear !Sea of Ruin! 1 time, on !Dr. Pho's Rigomor Lesson!, 2nd is trying to get [pic:img.ico.1]!Complete Energy Conversion Device! by farming on Abandoned Deep-Sea Tunnel. (Optional and not recommended due to drop rate being low)","The hard part about the progression of this region is the fact that you'll have to do {{https://elwiki.net/w/Master_Class|Master Class|external}} Advancement Quests. (Quest requirements are refered to in the link provided)","So the actual task would be to spam dungeons until you complete your Master Class Rigomor Quests. If you manage to find a party to go through those dungeons, or if you have enough damage by yourself to oneshot enemies, the fastest rigomor dungeon would be Trosh's Nest, otherwise your second option would be Abandoned Icerite Plant, and your third option would be Sea of Ruin."
                        ],
                        es: [
                            ""
                        ],
                        kr: [
                            ""
                        ],
                        jp: [
                            ""
                        ],
                        br: [
                            ""
                        ]
                    }
                },
                master_road: {
                    img: {
                        primary: [
                            { src: "/images/mrsdui.png"},
                        ],
                    },
                    title: {
                        en: "Master Road",
                        es: "",
                        kr: "",
                        jp: "",
                        br: ""
                    },
                    intro: {
                        en: [
                            "!Master Road!","[img:img.primary.0]!Master Road! consists of multiple boss spars, divided by normal and hell difficulties; you won't stay long in this region, as you'll only need it to complete Master Class Quests. All enemies are boss type, so use of Head Hunter is recommended. The fastest dungeon of the region would be Shrine of the Two-Headed Serpent, since its adapted for solo play, you'll need to do this 16 times on normal mode, although it's recommended to do 1 hell mode to complete the !Dr. Pho's Master Road Guide! Assignments, but you can do that later since it's harder when you lack gear.","After finishing all quests and advancing to Master Class, you will unlock the !Master Artifact! System and the 1st stage of you !Master Skill!."
                        ],
                        es: [
                            ""
                        ],
                        kr: [
                            ""
                        ],
                        jp: [
                            ""
                        ],
                        br: [
                            ""
                        ]
                    }
                },
                // MASTER ARTIFACT SYSTEM EXPLANATION START
                artifact_system: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            "es":["Artefacto Maestro"],
                            "en":["Master Artifact"],
                            "kr":["마스터 아티팩트"],
                            "jp":["マスターアーティファクト"],
                            "br":["Artefato Mestre"]
                        }
                    },
                    intro: {
                        en: [
                            "Master Artifact is another really important system that can highly improve your Damage Output, it consists of 3 Elements:"
                        ],
                        es: [
                            ""
                        ],
                        kr: [
                            ""
                        ],
                        jp: [
                            ""
                        ],
                        br: [
                            ""
                        ]
                    },
                    artifact_leveling: {
                        title: {
                            en: [
                            "Artifact Leveling"
                            ],
                            es: [
                                ""
                            ],
                            kr: [
                                ""
                            ],
                            jp: [
                                ""
                            ],
                            br: [
                                ""
                            ]
                        },
                        content: {
                            en: [
                                "Artifact has 4 stages, each with 9 levels; whenever artifact surpasses level 9, it will go up a stage and reset to level 1, up to Stage 4 Level 1", "After reaching Stage 3 unlock Hidden Power", "After reaching Stage 4 unlock an Extra Passive Force Skill Slot."
                            ],
                            es: [
                                ""
                            ],
                            kr: [
                                ""
                            ],
                            jp: [
                                ""
                            ],
                            br: [
                                ""
                            ]
                        }
                    },
                    artifact_equipment: {
                        title: {
                            en: [
                                "Artifact Equipment"
                            ],
                            es: [
                                ""
                            ],
                            kr: [
                                ""
                            ],
                            jp: [
                                ""
                            ],
                            br: [
                                ""
                            ]
                        },
                        contentp1: {
                            en: [
                                "Consists of 5 parts, Circlet, Armor, Necklace, and 2 Rings; each part has different and really powerful stats, Additional Effects are different from the ones that items often have, so they're quite special, and important for Combat Power increase, equipment also has 1 effect line per piece under the name of 'Spirit Stones' including a set effect for 2/4/5 spirit stones assembled, down below will lay all the possible stats for each thing."
                            ],
                            es: [
                                ""
                            ],
                            kr: [
                                ""
                            ],
                            jp: [
                                ""
                            ],
                            br: [
                                ""
                            ]
                        },
                        table: {
                            titleKey: 'stage3.table_headers.arti_equip_headers.add_effect',
                            labelColumnKey: 'stat',
                            columns: [
                                { key: 'stat',    labelKey: 'stage3.table_headers.arti_equip_headers.piece' },
                                { key: 'value',   labelKey: 'Value' }
                            ],
                            rowHeaders: [
                                { rowKey: 'circlet', labelKey: 'stage3.table_headers.arti_equip_headers.circlet', rowspan: 7 },
                                { rowKey: 'armor', labelKey: 'stage3.table_headers.arti_equip_headers.armor', rowspan: 7 },
                                { rowKey: 'necklace', labelKey: 'stage3.table_headers.arti_equip_headers.necklace', rowspan: 7 },
                                { rowKey: 'ring', labelKey: 'stage3.table_headers.arti_equip_headers.ring', rowspan: 9 }
                            ],
                            rows: [
                                { labelKey: 'stage3.stats.artifact_s1ms', value: '3% - 8%' },
                                { labelKey: 'stage3.stats.artifact_s2ms', value: '3% - 8%' },
                                { labelKey: 'stage3.stats.artifact_amsd', value: '[2 x Growth Stage]%' },
                                { labelKey: 'stage3.stats.artifact_hasd', value: '5% - 10%' },
                                { labelKey: 'stage3.stats.artifact_crit', value: '8% - 12%', goodStat: true },
                                { labelKey: 'stage3.stats.artifact_maxi', value: '8% - 12%', goodStat: true },
                                { labelKey: 'stage3.stats.artifact_s2ms', value: '3% - 8%' },
                                { labelKey: 'stage3.stats.artifact_s3ms', value: '3% - 8%' },
                                { labelKey: 'stage3.stats.artifact_amsd', value: '[2 x Growth Stage]%' },
                                { labelKey: 'stage3.stats.artifact_hasd', value: '5% - 10%' },
                                { labelKey: 'stage3.stats.artifact_maxhp', value: '8% - 12%', goodStat: true },
                                { labelKey: 'stage3.stats.dmg_red', value: '8% - 12%', goodStat: true },
                                { labelKey: 'stage3.stats.artifact_s3ms', value: '3% - 8%' },
                                { labelKey: 'stage3.stats.artifact_s4ms', value: '3% - 8%' },
                                { labelKey: 'stage3.stats.artifact_amsd', value: '[2 x Growth Stage]%' },
                                { labelKey: 'stage3.stats.artifact_hasd', value: '5% - 10%' },
                                { labelKey: 'stage3.stats.artifact_cmscdr', value: '3% - 8%' },
                                { labelKey: 'stage3.stats.artifact_cmsmpr', value: '3% - 8%' },
                                { labelKey: 'stage3.stats.artifact_s1ms', value: '1% - 4%' },
                                { labelKey: 'stage3.stats.artifact_s2ms', value: '1% - 4%' },
                                { labelKey: 'stage3.stats.artifact_s3ms', value: '1% - 4%' },
                                { labelKey: 'stage3.stats.artifact_s4ms', value: '1% - 4%' },
                                { labelKey: 'stage3.stats.artifact_amsdefign', value: '2% - 5%' },
                                { labelKey: 'stage3.stats.artifact_cdmg', value: '2% - 5%', goodStat: true },
                                { labelKey: 'stage3.stats.artifact_elementres', value: '30 / 35 / 40 / 45 / 50' },
                                { labelKey: 'stage3.stats.artifact_adapt', value: '1%', hidden: true }
                            ]
                        }
                    },
                    hiddenpower: {
                        title: {
                            en: [
                                "Hidden Power"
                            ],
                            es: [
                                "Poder Oculto"
                            ],
                            kr: [
                                ""
                            ],
                            jp: [
                                ""
                            ],
                            br: [
                                ""
                            ]
                        },
                        content: {
                            en: [
                                "Hidden Power is a set of 3 lines with different stats, serving as an 'Extra' reward for leveling up your Artifact, you are given a free chance to roll stats, after identifying them for the first time you'll need an artifact something scroll (will change later) to change your stats","All possible stats for each line are listed down below:"
                            ],
                            es: [
                                ""
                            ],
                            kr: [
                                ""
                            ],
                            jp: [
                                ""
                            ],
                            br: [
                                ""
                            ]
                        },
                        table: {
                            titleKey: 'stage3.table_headers.hp_headers.hptitle',
                            labelColumnKey: 'stat',
                            columns: [
                                { key: 'stat',    labelKey: 'stage3.table_headers.hp_headers.rows' },
                                { key: 'value',   labelKey: 'Value' }
                            ],
                            rowHeaders: [
                                { rowKey: 'row1', labelKey: 'stage3.table_headers.hp_headers.row1', rowspan: 3 },
                                { rowKey: 'row2', labelKey: 'stage3.table_headers.hp_headers.row2', rowspan: 5 },
                                { rowKey: 'row3', labelKey: 'stage3.table_headers.hp_headers.row3', rowspan: 9 }
                            ],
                            rows: [
                                { labelKey: 'stage3.stats.artifact_amsd', value: '5% - 15%', goodStat: true },
                                { labelKey: 'stage3.stats.artifact_cmsd', value: '5% - 15%' },
                                { labelKey: 'stage3.stats.artifact_amscdr', value: '6% / 8% / 10% / 12% / 14% / 16% / 18% / 20%', goodStat: true },
                                { labelKey: 'stage3.stats.artifact_cmscdr', value: '6% / 8% / 10% / 12% / 14% / 16% / 18% / 20%' },
                                { labelKey: 'stage3.stats.artifact_ams_size', value: '6% / 8% / 10% / 12% / 14% / 16% / 18% / 20%' },
                                { labelKey: 'stage3.stats.artifact_cms_size', value: '6% / 8% / 10% / 12% / 14% / 16% / 18% / 20%' },
                                { labelKey: 'stage3.stats.artifact_phys', value: '100 / 200 / 300 / 400 / 500 / 600' },
                                { labelKey: 'stage3.stats.artifact_mag', value: '100 / 200 / 300 / 400 / 500 / 600' },
                                { labelKey: 'stage3.stats.artifact_cdmg', value: '1% - 5%' },
                                { labelKey: 'stage3.stats.artifact_bdmg', value: '1% - 15%', goodStat: true },
                                { labelKey: 'stage3.stats.artifact_adapt', value: '1% - 3%' },
                                { labelKey: 'stage3.stats.artifact_aspd', value: '1% - 8%' },
                                { labelKey: 'stage3.stats.artifact_mspd', value: '1% - 12%' },
                                { labelKey: 'stage3.stats.artifact_ma_exp', value: '10% / 12% / 14% / 16% / 18% / 20% / 22% / 24% / 26% / 28% / 30%' }
                            ]
                        }
                    },
                    spiritstones: {
                        content: {
                            en: [
                                "Artifact Spirit Stone Wedges can be used once per Artifact equipment piece, this will unlock a slot to Assemble 1 Spirit Stone, with 100 Spirit Stone Fragments, obtainable via Pruinaum Outskirts Daily Reward. you can also select 5 Spirit stones of a specific value via Dr. Pho's Guide.","When spending 100 Fragments to roll a random value, a random stat will appear, with certain color, each possible value has 5 colors: Yellow, Green, Blue, Orange and Red.","Each Spirit Stone needs to be of the same color to account for the Set Effect."
                            ],
                            es: [
                                ""
                            ],
                            kr: [
                                ""
                            ],
                            jp: [
                                ""
                            ],
                            br: [
                                ""
                            ]
                        }
                    },
                    spirittable: {
                        intro: {
                            en: "These are the possible stats you can get from Spirit Stone Assembly:",
                            es: "",
                            kr: "",
                            jp: "",
                            br: ""
                        },
                        table: {
                            titleKey: 'stage3.table_headers.arti_equip_headers.spiritstoneassembly',
                            labelColumnKey: 'stat',
                            columns: [
                                { key: 'stat',    labelKey: 'stage3.table_headers.arti_equip_headers.piece' },
                                { key: 'value',   labelKey: 'Value' }
                            ],
                            rowHeaders: [
                                { rowKey: 'circlet', labelKey: 'stage3.table_headers.arti_equip_headers.circlet', rowspan: 6 },
                                { rowKey: 'armor', labelKey: 'stage3.table_headers.arti_equip_headers.armor', rowspan: 6 },
                                { rowKey: 'necklace', labelKey: 'stage3.table_headers.arti_equip_headers.necklace', rowspan: 6 },
                                { rowKey: 'ring', labelKey: 'stage3.table_headers.arti_equip_headers.ring', rowspan: 6 }
                            ],
                            rows: [
                                { labelKey: 'stage3.stats.artifact_ascdr', value: '0.5% / 1% / 1.5% / 2% / 2.5% / 3% / 3.5% / 4% / 4.5% / 5%', goodStat: true },
                                { labelKey: 'stage3.stats.artifact_smpcost', value: '0.5% / 1% / 1.5% / 2% / 2.5% / 3% / 3.5% / 4% / 4.5% / 5%' },
                                { labelKey: 'stage3.stats.artifact_aspd', value: '3.5% / 4% / 4.5% / 5% / 5.5% / 6% / 6.5% / 7% / 7.5% / 8%' },
                                { labelKey: 'stage3.stats.artifact_maxi', value: '3.5% / 4% / 4.5% / 5% / 5.5% / 6% / 6.5% / 7% / 7.5% / 8%' },
                                { labelKey: 'stage3.stats.artifact_crit', value: '3.5% / 4% / 4.5% / 5% / 5.5% / 6% / 6.5% / 7% / 7.5% / 8%' },
                                { labelKey: 'stage3.stats.artifact_maxhp', value: '3.5% / 4% / 4.5% / 5% / 5.5% / 6% / 6.5% / 7% / 7.5% / 8%' },
                                { labelKey: 'stage3.stats.dmg_red', value: '3.5% / 4% / 4.5% / 5% / 5.5% / 6% / 6.5% / 7% / 7.5% / 8%', goodStat: true },
                                { labelKey: 'stage3.stats.artifact_phys_mag_def', value: '3.5% / 4% / 4.5% / 5% / 5.5% / 6% / 6.5% / 7% / 7.5% / 8%' },
                                { labelKey: 'stage3.stats.artifact_dfb', value: '3.5% / 4% / 4.5% / 5% / 5.5% / 6% / 6.5% / 7% / 7.5% / 8%', hidden: true },
                                { labelKey: 'stage3.stats.artifact_elementres', value: '5 / 10 / 15 / 20 / 25 / 30 / 35 / 40 / 45 / 50' },
                                { labelKey: 'stage3.stats.artifact_cmd_act_sd', value: '0.5% / 1% / 1.5% / 2% / 2.5% / 3% / 3.5% / 4% / 4.5% / 5%' },
                                { labelKey: 'stage3.stats.artifact_tsd', value: '0.5% / 1% / 1.5% / 2% / 2.5% / 3% / 3.5% / 4% / 4.5% / 5%' },
                                { labelKey: 'stage3.stats.artifact_ssd', value: '0.5% / 1% / 1.5% / 2% / 2.5% / 3% / 3.5% / 4% / 4.5% / 5%', hidden: true },
                                { labelKey: 'stage3.stats.artifact_bsd', value: '0.5% / 1% / 1.5% / 2% / 2.5% / 3% / 3.5% / 4% / 4.5% / 5%', goodStat: true },
                                { labelKey: 'stage3.stats.artifact_ha_ms_sd', value: '0.5% / 1% / 1.5% / 2% / 2.5% / 3% / 3.5% / 4% / 4.5% / 5%' },
                                { labelKey: 'stage3.stats.artifact_phys_mag_atk', value: '0.2% / 0.4% / 0.6% / 0.8% / 1% / 1.2% / 1.4% / 1.6% / 1.8% / 2%', hidden: true },
                                { labelKey: 'stage3.stats.artifact_igndef', value: '0.2% / 0.4% / 0.6% / 0.8% / 1% / 1.2% / 1.4% / 1.6% / 1.8% / 2%', hidden: true },
                                { labelKey: 'stage3.stats.artifact_cdmg', value: '0.2% / 0.4% / 0.6% / 0.8% / 1% / 1.2% / 1.4% / 1.6% / 1.8% / 2%' },
                                { labelKey: 'stage3.stats.artifact_asd', value: '0.2% / 0.4% / 0.6% / 0.8% / 1% / 1.2% / 1.4% / 1.6% / 1.8% / 2%' },
                                { labelKey: 'stage3.stats.artifact_pola', value: '0.2% / 0.4% / 0.6% / 0.8% / 1% / 1.2% / 1.4% / 1.6% / 1.8% / 2%', goodStat: true }
                            ]
                        }
                    },
                    artifact_seteffect: {
                        content: {
                            en: [
                                "After your Artifact reaches Stage 4, and you assemble 2, 4 or 5 Spirit Stones of the same color, Artifact Set Effect will be activated.","Each Spirit Stone color has a different Set Effect, which give different useful traits;"
                            ],
                            es: [
                                ""
                            ],
                            kr: [
                                ""
                            ],
                            jp: [
                                ""
                            ],
                            br: [
                                ""
                            ]
                        },
                        table: {
                            titleKey: 'stage3.table_headers.arti_seteffect_headers.ase',
                            labelColumnKey: 'pieces',
                            columns: [
                                { key: 'pieces', labelKey: 'stage3.table_headers.arti_seteffect_headers.empty' },
                                { key: 'blue',   labelKey: 'stage3.table_headers.arti_seteffect_headers.blue' },
                                { key: 'yellow', labelKey: 'stage3.table_headers.arti_seteffect_headers.yellow' },
                                { key: 'green',  labelKey: 'stage3.table_headers.arti_seteffect_headers.green' },
                                { key: 'orange', labelKey: 'stage3.table_headers.arti_seteffect_headers.orange' },
                                { key: 'red',    labelKey: 'stage3.table_headers.arti_seteffect_headers.red' }
                            ],
                            rows: [
                                { labelKey: 'stage3.table_headers.arti_seteffect_headers.pc2', blue: 'stage3.stats.artifact_seteffect_2pcvalues.blue', yellow: 'stage3.stats.artifact_seteffect_2pcvalues.yellow', green: 'stage3.stats.artifact_seteffect_2pcvalues.green', orange: 'stage3.stats.artifact_seteffect_2pcvalues.orange', red: 'stage3.stats.artifact_seteffect_2pcvalues.red' },
                                { labelKey: 'stage3.table_headers.arti_seteffect_headers.pc4', blue: 'stage3.stats.artifact_seteffect_4pcvalues.blue', yellow: 'stage3.stats.artifact_seteffect_4pcvalues.yellow', green: 'stage3.stats.artifact_seteffect_4pcvalues.green', orange: 'stage3.stats.artifact_seteffect_4pcvalues.orange', red: 'stage3.stats.artifact_seteffect_4pcvalues.red' },
                                { labelKey: 'stage3.table_headers.arti_seteffect_headers.pc5', blue: 'stage3.stats.artifact_seteffect_5pcvalues.blue', yellow: 'stage3.stats.artifact_seteffect_5pcvalues.yellow', green: 'stage3.stats.artifact_seteffect_5pcvalues.green', orange: 'stage3.stats.artifact_seteffect_5pcvalues.orange', red: 'stage3.stats.artifact_seteffect_5pcvalues.red' }
                            ]
                        },
                        conclusion: {
                            en: [
                                "Usage of Yellow Set Effect is recommended for DPS, and Green for Supports, others don't grant as much benefits as those two, so theyre either not popular or unused."
                            ],
                            es: [
                                ""
                            ],
                            kr: [
                                ""
                            ],
                            jp: [
                                ""
                            ],
                            br: [
                                ""
                            ]
                        }
                    }
                },
                // MASTER ARTIFACT SYSTEM EXPLANATION END
                // ROSSO RAID START
                rosso_raid_intro: {
                    title: {
                        en: "Introduction to Rosso Raid",
                        es: "Introducción a la Incursión Rosso",
                        kr: "로소 레이드 소개",
                        jp: "ロッソレイド紹介",
                        br: "Introdução à Raide Rosso"
                    },
                    content: {
                        en: [
                            "This is the first raid of the game, raid parties consist of a maximum amount of 6 Players, and, contrary to normal dungeons, you require a party to enter.",
                            "All Raids have Mechanics (or Mechs for short), that are essential for clearing, even though this raid is old and all mechs can be neglected if you have a dps that deals enough damage, its still important to know the mechs if you ever find yourself in a party where you can't neglect them."
                        ],
                        es: [
                            "Esta es la primera incursión del juego, los grupos de incursión constan de un máximo de 6 jugadores, y, a diferencia de las mazmorras normales, necesitas un grupo para entrar.",
                            "Todas las incursiones tienen mecánicas (o 'mechs' para abreviar), que son esenciales para completarlas, aunque esta incursión es antigua y todas las mecánicas pueden ignorarse si tienes un dps que haga suficiente daño, todavía es importante conocer las mecánicas si alguna vez te encuentras en un grupo donde no puedes ignorarlas."
                        ],
                        kr: [
                            "이것은 게임의 첫 번째 레이드입니다. 레이드 파티는 최대 6명의 플레이어로 구성되며 일반 던전과 달리 입장하려면 파티가 필요합니다.",
                            "모든 레이드에는 클리어에 필수적인 메커니즘(줄여서 메크)이 있습니다. 이 레이드는 오래되었고 충분한 데미지를 주는 DPS가 있다면 모든 메크를 무시할 수 있지만, 메크를 무시할 수 없는 파티에 속하게 될 경우를 대비해 메크를 아는 것이 중요합니다."
                        ],
                        jp: [
                            "これはゲーム最初のレイドです。レイドパーティーは最大6人のプレイヤーで構成され、通常のダンジョンとは異なり、入場するにはパーティーが必要です。",
                            "すべてのレイドにはクリアに不可欠なメカニズム(略してメック)があります。このレイドは古く、十分なダメージを与えるDPSがいればすべてのメックを無視できますが、メックを無視できないパーティーに参加した場合に備えてメックを知っておくことは重要です。"
                        ],
                        br: [
                            "Esta é a primeira raide do jogo, os grupos de raide consistem em um máximo de 6 jogadores, e, ao contrário das masmorras normais, você precisa de um grupo para entrar.",
                            "Todas as raides têm mecânicas (ou 'mechs' para abreviar), que são essenciais para limpar, embora esta raide seja antiga e todas as mecânicas possam ser negligenciadas se você tiver um dps que cause dano suficiente, ainda é importante conhecer as mecânicas se você estiver em um grupo onde não pode negligenciá-las."
                        ]
                    }
                },
                ctohf: {
                    titlekey: {
                        en: "[terminology.0]", es: "[terminology.0]", kr: "[terminology.0]", jp: "[terminology.0]", br: "[terminology.0]",
                        terminology: {
                            en: ["Crimson Tower of Howling Flames"],
                            es: ["Torre Carmín de las Llamas Aullantes"],
                            kr: ["울부짖는 불꽃의 붉은 탑"],
                            jp: ["叫ぶ炎の紅い塔"],
                            br: ["Torre Carmim dos Uivos"]
                        }
                    },
                    num: { en: "1st Dungeon", es: "1ra Mazmorra", kr: "첫 번째 던전", jp: "最初のダンジョン", br: "1ª Masmorra" },
                    name: { en: "- [terminology.0] -", es: "- [terminology.0] -", kr: "- [terminology.0] -", jp: "- [terminology.0] -", br: "- [terminology.0] -"},
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Fragments of Prominence", es: "Fragmentos de Prominencia", kr: "", jp: "", br: "" },
                            np: {
                                headbutt: {
                                    name: { en: "Headbutt", es: "Topetazo", kr: "박치기", jp: "ヘッドバット", br: "Cabeçada" },
                                    description: { en: ["Fragment of Prominence pulls its head back and rushes forward at high speed. The damage is not high and the range is small, so it is very easy to dodge."], es: "El Fragmento de Prominencia echa la cabeza hacia atrás y se lanza hacia adelante a alta velocidad. El daño no es alto y el alcance es pequeño, por lo que es muy fácil de esquivar.", kr: "돌출의 조각은 머리를 뒤로 젖히고 고속으로 앞으로 돌진합니다. 피해는 높지 않고 범위도 작아서 피하기 매우 쉽습니다.", jp: "突出の断片は頭を後ろに引いて高速で前方に突進します。ダメージは高くなく、範囲も小さいため、非常に回避しやすいです。", br: "O Fragmento de Proeminência puxa a cabeça para trás e avança em alta velocidade. O dano não é alto e o alcance é pequeno, então é muito fácil de desviar."}
                                 },
                                headsweep: {
                                    name: { en: "Head Sweep", es: "Varredura de Cabeça", kr: "헤드 스윕", jp: "ヘッドスイープ", br: "Varredura de Cabeça" },
                                    description: { en: ["Fragment of Prominence sweeps its head horizontally in the direction they're facing at. Dodgeable with i-frames."], es: "El Fragmento de Prominencia barre su cabeza horizontalmente en la dirección que están mirando. Esquivable con i-frames.", kr: "돌출의 조각은向いている方向に頭を水平に掃きます。iフレームで回避可能です。", jp: "突出の断片は向いている方向に頭を水平に掃きます。iフレームで回避可能です。", br: "O Fragmento de Proeminência varre sua cabeça horizontalmente na direção que estão olhando. Desviável com i-frames."}
                                },
                                firethrow: {
                                    name: { en: "Fireball Throw", es: "Lanzallamas", kr: "화염 투척", jp: "ファイヤースロー", br: "Lança-chamas" },
                                    description: { en: ["Fragment of Prominence raises its head and shoots 3 fireballs into the sky. Then, the fireballs will fall at the player's location, creating a burning floor that stays for a period of time, standing in it burns HP per second, but the damage is neglible."], es: "El Fragmento de Prominencia levanta su cabeza y lanza 3 bolas de fuego al cielo. Luego, las bolas de fuego caerán en la ubicación del jugador, creando un suelo ardiente que permanece durante un período de tiempo, y al estar parado en él se quema HP por segundo, pero el daño es despreciable.", kr: "돌출의 조각은 머리를 떠올리고 하늘로 3개의 화염구를 발사합니다. 그런 다음, 화염구는 플레이어의 위치에 떨어져서 불타는 바닥을 생성합니다. 이 바닥은 일정 시간 동안 유지되며, 그 위에 서 있으면 초당 HP가 소모되지만 피해는 거의 없습니다.", jp: "突出の断片は頭を上げて空に3つのファイヤーボールを投げます。その後、ファイヤーボールはプレイヤーの位置に落下し、燃える床を作成します。この床は一定時間維持され、その上に立っていると1秒ごとにHPが減りますが、ダメージは無視できます。", br: "O Fragmento de Proeminência levanta sua cabeça e lança 3 bolas de fogo para o céu. Em seguida, as bolas de fogo cairão na localização do jogador, criando um chão em chamas que permanece por um período de tempo, ficar em cima dele faz com que o HP seja consumido a cada segundo, mas o dano é desprezível." }
                                },
                                flamefloor: {
                                    name: { en: "Flame Floor", es: "Piso de Llamas", kr: "화염 바닥", jp: "炎の床", br: "Chão de Chamas" },
                                    description: { en: ["Fragment of Prominence points their head to the ground and throws fire downwards. A long fire pit is laid on the bottom flor. Similarely to Fireball Throw, standing on the fire pit burns HP per second, but the damage is neglible."], es: "El Fragmento de Prominencia apunta su cabeza hacia el suelo y lanza fuego hacia abajo. Un largo pozo de fuego se coloca en el suelo. Similarmente al Lanzallamas, al estar de pie en el pozo de fuego se quema HP por segundo, pero el daño es despreciable.", kr: "돌출의 조각은 머리를 땅으로 향하게 하고 불을 아래로 발사합니다. 긴 화염 구덩이가 바닥에 놓입니다. 화염구를 발사하는 것과 유사하게, 화염 구덩이 위에 서 있으면 초당 HP가 소모되지만 피해는 거의 없습니다.", jp: "突出の断片は頭を地面に向けて火を下に投げます。長い火の穴が床に設置されます。ファイヤーボールを投げるのと似ています。火の穴の上に立っていると1秒ごとにHPが減りますが、ダメージは無視できます。", br: "O Fragmento de Proeminência aponta sua cabeça para o chão e lança fogo para baixo. Um longo poço de fogo é colocado no chão. Similarmente ao Lança-chamas, ficar em cima do poço de fogo faz com que o HP seja consumido a cada segundo, mas o dano é desprezível." }
                                }
                            },
                            mechs: {
                                pof: {
                                    name: { en: "Pillar of Flame", es: "Pilar de Llamas", kr: "화염의 기둥", jp: "炎の柱", br: "Pilar de Chamas" },
                                    description: { en: ["All Fragments of Prominence will retreat to the hole in the middle of the arena, and target the player to create a pillar of flame at the player's location, it ignores iframes and resurrection effects and if you touch it, it will insta kill you, before the attack, the game will give you a warning zone where the pillar will appear, so just stay away from it."], es: "Todos los Fragmentos de Prominencia se retirarán al agujero en el centro del arena, y apuntarán al jugador para crear un pilar de llama en la ubicación del jugador, ignora los efectos de invulnerabilidad y resurrección y si tocas, te matará instantáneamente, antes del ataque, el juego te dará una zona de advertencia donde aparecerá el pilar, así que simplemente mantente alejado de él.", kr: "모든 돌출의 조각은 경기장 중앙의 구멍으로 후퇴하고 플레이어를 표적으로 삼아 플레이어의 위치에 화염 기둥을 생성합니다. 무적과 부활 효과를 무시하며 만지면 즉시 죽습니다. 공격 전 게임은 기둥이 나타날 경고 영역을 제공합니다. 따라서 그냥 그 영역에서 멀리 떠나세요.", jp: "すべての突出の断片はアリーナ中央の穴に後退り、プレイヤーを標的にしてプレイヤーの位置に炎の柱を作成します。無敵と復活効果を無視し、触れると即座に死にます。攻撃前、ゲームは柱が現れる警告ゾーンを提供します。したがって、ただそのゾーンから離れてください。", br: "Todos os Fragmentos de Proeminência se retirarão ao buraco no centro da arena e apontarão para o jogador para criar um pilar de chamas na localização do jogador, ignorando os efeitos de invulnerabilidade e ressurreição e se você tocar, irá morrer instantaneamente, antes do ataque, o jogo lhe dará uma zona de aviso onde o pilar aparecerá, então apenas fique longe dele." }
                                }
                            },
                            forcedmechs: {
                                revive: {
                                    name: { en: "Revive", es: "Revivir", kr: "", jp: "", br: "" },
                                    forcedat: { en: "After 1 Fragment of Prominence is defeated" },
                                    description: { en: ["If a Fragment of Prominence is defeated, it will revive with full HP after 30 seconds if at least one other Fragment is still alive."] }
                                }
                            }
                        },
                        phase2: {
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            concepts: {
                                
                            },
                            phasebname: { en: "Soul of Crimson Flame", es: "Alma de la Llama Carmín", kr: "", jp: "", br: "" },
                            np: {
                                widecut: {
                                    name: { en: "Wide Cut",},
                                    description: { en: ["Soul of Crimson Flame performs a horizontal cut that releases flames, which burns HP per second and reduces your MP by 5% for 5s when in contact with the flames."], }
                                },
                                verticalcut: {
                                    name: { en: "Vertical Cut",},
                                    description: { en: ["Soul of Crimson Flame performs a vertical cut that releases flames, which burns HP per second and reduces your MP by 5% for 5s when in contact with the flames. (Basically the same as the Wide Cut, but vertical)"], }
                                },
                                scythepull: {
                                    name: { en: "Scythe Pull",},
                                    description: { en: ["Soul of Crimson Flame performs a scythe pull that deals damage and pulls the player towards it."], }
                                },
                            },
                            forcedmechs: {
                                flameexplosion: {
                                    name: { en: "Flame Explosion",},
                                    forcedat: { en: "Enabled @ 55 bars"},
                                    description: { en: ["Soul of Crimson Flame teleports to the middle of the arena and casts a slash into the player, which will leave a vortex, the player should use this vortex to avoid the damage of the explosion that will follow. If the player is hit by the explosion, they will take lethal damage."], }
                                },
                                redflamememory:{
                                    name: { en: "Red Flame Memory",},
                                    forcedat: { en: "Enabled @ 35 bars"},
                                    inv: true,
                                    description: { en: ["Soul of Crimson Flame summons 5 Marbles of Flames, the player needs to break the marbles within a timer, or the boss will heal 4 bars of HP per marble not destroyed."], }
                                },
                                strengthen:{
                                    name: { en: "Strengthen",},
                                    forcedat: { en: "Enabled @ 12 bars"},
                                    description: { en: ["Soul of Crimson Flame adds a debuff to Vertical Cut and Wide Cut that decreases your Damage until you attack the boss."], }
                                },
                                continuouscut:{
                                    name: { en: "Continuous Cut",},
                                    forcedat: { en: "Enabled @ 12 bars"},
                                    description: { en: ["Soul of Crimson Flame will spam Vertical Cut and Wide Cut, Making it harder to avoid the strengthened debuff of Vertical Cut and Wide Cut."], }
                                }
                                
                            }
                        },
                        phase3: {
                            phasenum: { en: "Phase 3", es: "Fase 3", kr: "3단계", jp: "フェーズ3", br: "Fase 3" },
                            concepts: {
                                
                            },
                            phasebname: { en: "Calamity Flare", es: "Llama de la Calamidad", kr: "", jp: "", br: "" },
                            mechs: {
                                crimsonsoul: {
                                    name: { en: "Crimson Soul",},
                                    description: { en: ["Calamity Flare will summon Crimson Soul, a clone of Soul of Crimson Flame, which will use Vertical Cut and Wide Cut."], }
                                },
                            },
                            repeatedmechs: {
                                description: { en: ["This Phase has the same attacks as Phase 1, but with more HP, and Fireball Throw casts 4 fireballs instead of 3, in addition with the Crimson Soul mech."]}
                            },
                        }
                    }
                },
                // ROSSO RAID 2nd DUNGEON
                ned: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Never-Ending Darkness"],
                            es: ["Oscuridad Infinita"],
                            kr: ["끝없는 어둠"],
                            jp: ["終わらない闇"],
                            br: ["Escuridão Infinita"],
                        }
                    },
                    num: { en: "2nd Dungeon", es: "2da Mazmorra", kr: "두 번째 던전", jp: "2番目のダンジョン", br: "2ª Masmorra" },
                    name: { en:"- [terminology.0] -", es:"- [terminology.0] -", kr:"- [terminology.0] -", jp:"- [terminology.0] -", br:"- [terminology.0] -"},
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "-", es: "-", kr: "-", jp: "-", br: "-" },
                            description: { en: ["Since Summer 2025 Update, This phase is completed on phase start.","Although, it still gives you a debuff that decreases your attack power by 5% for the entirety of the dungeon, be for real kog..."]}
                        },
                        phase2: {
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            concepts: {
                                
                            },
                            phasebname: { en: "Dark Watcher", es: "Vigía Oscuro", kr: "다크 워처", jp: "ダークウォッチャー", br: "Vigia Sombrio" },
                            np: {
                                silentwatcher: {
                                    name: { en: "Silent Watcher", es: "Vigía Silencioso", kr: "조용한 감시자", jp: "静かな監視者", br: "Vigia Silencioso" },
                                    description: { en: ["There are 4 Silent Watchers around the Dark Watcher (top left, top right, bottom left and bottom right), and they'll perform their own version of Dark Watcher's mechs (explained later)"]}
                                },
                                shield: {
                                    name: { en: "Shield", es: "Escudo", kr: "방패", jp: "シールド", br: "Escudo" },
                                    description: { en: ["On phase start, Dark Watcher will form a protective shield which effectively makes him immortal. killing 1 of the 4 silent watchers will dispel this shield."]}
                                },
                                thorns: {
                                    name: { en: "Thorns", es: "Espinas", kr: "가시", jp: "トゲ", br: "Espinhos" },
                                    description: { en: ["Dark Watcher covers his body with thorns, which will retract after a couple seconds, the damage is not high."]},
                                    alt: {
                                        silentwatcher: {
                                            ctitle: { en: "<Silent Watcher's Version>"},
                                            description: { en: ["Silent Watcher puts a thorn around his body inflicting wounds debuff for 5 seconds."]}
                                        }   
                                    }
                                },
                                laser: {
                                    name: { en: "Laser", es: "Láser", kr: "레이저", jp: "レーザー", br: "Laser" },
                                    description: { en: ["After charging energy for a while, Dark Watcher fires a laser upward and moving 360 degrees, the damage is not high but does a lot of hits, so it can be dangerous without super armor."]}
                                }
                            },
                            mechs: {
                                gbte: {
                                    name: { en: "Gazed by the Eye", es: "Mirada del Ojo", kr: "눈의 시선", jp: "目の視線", br: "O Olhar do Olho" },
                                    description: { en: ["Dark Watcher gazes upon a player and fires a laser after a delay, this ignores i-frames and can be lethal if not dodged quick. Almost guaranteed death without super armor."] },
                                    alt: {
                                        silentwatcher: {
                                            ctitle: { en: "<Silent Watcher's Version>"},
                                            description: { en: ["All the Silent Watchers gaze upon players and fire lasers after a delay, these also ignore i-frames, but are thiner, they still are lethal if not dodged quick."]}
                                        }
                                    }
                                },
                                recovery: {
                                    name: { en: "Recovery", es: "Recuperación", kr: "회복", jp: "回復", br: "Recuperação" },
                                    description: { en: ["Random Silent Watchers will gain a pink aura, if they're not killed after a certain amount of time, they'll recover part of Dark Watcher's HP."]}
                                }
                            },
                            forcedmechs: {
                                annihilate: {
                                    name: { en: "Annihilate", es: "Aniquilar", kr: "전멸", jp: "全滅", br: "Aniquilar" },
                                    description: { en: ["Dark Watcher and all Silent Watchers are surrounded by a red aura. Silent Watchers HP will halve, and all dead Silent Watchers will be resurrected, if all Silent Watchers are not killed in 40 seconds after the red aura appears, Dark Watcher will unleash a powerful attack that oneshots the player and negates resurrection effects.","Once all 4 Silent Watchers are killed they will resurrect and Dark Watcher will enter groggy state for a short period of time."]}
                                }
                            }
                        },
                        phase3: {
                            phasenum: { en: "Phase 3", es: "Fase 3", kr: "3단계", jp: "フェーズ3", br: "Fase 3" },
                            concepts: {
                                recovery: {
                                    name: { en: "<Recovery>", es: "<Recuperación>", kr: "<회복>", jp: "<回復>", br: "<Recuperação>" },
                                    description: { en: ["Different from Dark Watcher's Recovery in Phase 2, Red Eyes will instead regain 2% of their max HP whenever a player dies."]}
                                }
                            },
                            phasebname: { en: "Red Eyes", es: "Ojos Rojos", kr: "빨간 눈", jp: "赤い目", br: "Olhos Vermelhos" },
                            np: {
                                thorns: {
                                    name: { en: "Thorns", es: "Espinas", kr: "가시", jp: "トゲ", br: "Espinhos" },
                                    description: { en: ["Same as the Dark Watcher's Thorns in Phase 2, but with more damage and a bigger hitbox."]},
                                }
                            },
                            mechs: {
                                gbte: {
                                    name: { en: "Gazed by the Eye", es: "Mirada del Ojo", kr: "눈의 시선", jp: "目の視線", br: "O Olhar do Olho" },
                                    description: { en: ["Same as the Dark Watcher's mechanism in phase 2, except the hitting speed and damage is higher. In compensation, the turning speed of Red Eye is slower."] },
                                },
                                windmillofthorns: {
                                    name: { en: "Windmill of Thorns", es: "Molino de Espinas", kr: "가시의 풍차", jp: "トゲの風車", br: "Moinho de Espinhos" },
                                    description: { en: ["Red Eye teleports to the middle of the arena, and increase 3 of it's body thorns length, then it will spin around. Thorns ignore i-frames and deal lethal damage on contact.","If Red Eye is below 70 bars, it will gain the capacity to reverse the direction it spins in mid-rotation."]}
                                }
                            },
                            forcedmechs: {
                                pillarofthorns:{
                                    name: { en: "Pillar of Thorns", es: "Pilar de Espinas", kr: "가시의 기둥", jp: "トゲの柱", br: "Pilar de Espinhos" },
                                    forcedat: { en: "Enabled @ 60 bars"},
                                    description: {en: ["Red Eye gains a shield and summons a Pillar of Thorns in the player position, when the thorns begin eroding, they will be indicated by a red danger zone and will start growing vertically insanely fast after a short period of time, these thorns does lethal damage. Players need to use these thorns to hit Red Eye's shield 3 times in order to break it. Thorns will appear infinitely until the shield is broken. After it breaks, Red Eye will go groggy for 10 seconds."]}
                                }
                            }
                        }
                    }
                },
                // ROSSO RAID 3rd DUNGEON
                ccof: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Crimson Cradle of Flames"],
                            es: ["Cuna Carmín de Llamas"],
                            kr: ["진홍빛 불꽃의 요람"],
                            jp: ["紅い炎の芽"],
                            br: ["Berço Escarlate de Chamas"],
                        }
                    },
                    num: { en: "3rd Dungeon", es: "3ra Mazmorra", kr: "세 번째 던전", jp: "3番目のダンジョン", br: "3ª Masmorra" },
                    name: { en:"- [terminology.0] -", es:"- [terminology.0] -", kr:"- [terminology.0] -", jp:"- [terminology.0] -", br:"- [terminology.0] -"},
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Malice", es: "Malicia", kr: "증오", jp: "憎悪", br: "Ódio" },
                            np: {
                                bloodyfury:{
                                    name: { en: "Bloody Fury", es: "Furia Sangrienta", kr: "피의 분노", jp: "血の怒り", br: "Fúria Sangrenta" },
                                    description: { en: ["Malice summons 2 Bloody Furies which will stand near the arms of Malice, those can do 2 attacks:"]},
                                    bfattacks: {
                                        takedown: {
                                            ctitle: { en: "<Takedown>", es: "<Derribo>", kr: "<테이크다운>", jp: "<テイクダウン>", br: "<Derrubar>" },
                                            description: { en: ["Bloody Fury will strike the ground and make a circular shockwave, which will deal moderate damage and knock the player down. It's i-frameable."]}
                                        },
                                        roll: {
                                            ctitle: { en: "<Roll>", es: "<Rodar>", kr: "<롤링>", jp: "<ローリング>", br: "<Rolagem>" },
                                            description: { en: ["Bloody Fury will lie on the ground and roll, dealing damage with the thorns in it's body. it's hard to get hit by it but if you get hit too much it can be lethal."]}
                                        }
                                    }
                                },
                                petrificationlaser:{
                                    name: { en: "Petrification Laser", es: "Láser de Petrificación", kr: "석화 레이저", jp: "石化レーザー", br: "Laser de Petrificação" },
                                    description: { en: ["Malice raises it's head and fires a laser in a downwards arc from left to right or viceversa. If a player is hit by the laser, they will be petrified for 8 seconds."]}
                                }
                            },
                            mechs: {
                                energyvolley:{
                                    name: { en: "Energy Volley", es: "Descarga de Energía", kr: "에너지 연발", jp: "エネルギーボレー", br: "Rajada de Energia" },
                                    inv: true,
                                    description: { en: ["Malice will laugh, and after a short period of time, balls of energy will start spawning from the bottom of the arena, and slowly make their way up, getting hit by the balls will deal lethal damage. After a certain time balls will start to dissapear."]}
                                },
                                pillarofthorns:{
                                    name: { en: "Pillar of Thorns", es: "Pilar de Espinas", kr: "가시의 기둥", jp: "トゲの柱", br: "Pilar de Espinhos" },
                                    description: { en: ["Similar to Red Eye's Pillar of thorns, but Malice will only summon 1 pillar, and it will erode faster the lower the HP of Malice is."]}
                                }
                            }
                        },
                        phase2: {
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            phasebname: { en: "Recluse", es: "Recluso", kr: "은둔자", jp: "隠者", br: "Recluso" },
                            np: {
                                spawnthorns: {
                                    name: { en: "Spawn Thorns", es: "Generar Espinas", kr: "가시 생성", jp: "トゲの生成", br: "Gerar Espinhos" },
                                    description: { en: ["Recluse will spawn thorns below the player, which don't deal much damage but they will knock up the player."]}
                                },
                                transversecut: {
                                    name: { en: "Transverse Cut", es: "Corte Transversal", kr: "횡단 절단", jp: "横断カット", br: "Corte Transversal" },
                                    description: { en: ["It's the same attack as Soul of Crimson Flame's Horizontal Cut, there is no difference in the damage, but it inflicts no debuff."]}
                                },
                                verticalcut: {
                                    name: { en: "Vertical Cut", es: "Corte Vertical", kr: "수직 절단", jp: "垂直カット", br: "Corte Vertical" },
                                    description: { en: ["It's the same attack as Soul of Crimson Flame's Vertical Cut, there is no difference in the damage, but it inflicts no debuff."]}
                                },
                                consecutivestrike: {
                                    name: { en: "Consecutive Strike", es: "Golpe Consecutivo", kr: "연속 타격", jp: "連続攻撃", br: "Golpe Consecutivo" },
                                    description: { en: ["Recluse will perform 3 normal attacks, these don't do much damage but knock up the player, which can fling you out of the arena if you're too near the edges."] }
                                },
                                scythepull: {
                                    name: { en: "Scythe Pull", es: "Tirar de la Guadaña", kr: "낫 당기기", jp: "鎌の引き寄せ", br: "Puxar a Foice" },
                                    description: { en: ["Same as Soul of Crimson Flame's Scythe Pull, but it has a bigger hitbox."] }
                                }
                            },
                            forcedmechs: {
                                pillaroffire: {
                                    name: { en: "Pillar of Fire", es: "Pilar de Fuego", kr: "불의 기둥", jp: "炎の柱", br: "Pilar de Fogo" },
                                    forcedat: { en: "When Recluse is on Fire Mode After dealing 80 bars of HP"},
                                    description: { en: ["A cutscene will play where Recluse goes to the middle of the arena, after it ends, Recluse will be surrounded by a pink aura, after a while, the pink aura erodes, knocking up players nearby, afterwards the aura will return in the form of a pillar of fire, which will fall in the players position. This means that if you get knocked up by the erosion you will die to the pillar, since there's not enough time for you to recover before it falls. To deal with this, just stay away from Recluse (likely in the edge of the arena), and once the pillar of fire begins to fall, go back to the middle.","Once mech ends, Recluse will change to Demon Mode."]}
                                },
                                horizontallaser: { 
                                    name: { en: "Horizontal laser"},
                                    forcedat: {en: "When Recluse is on Demon Mode After dealing 80 bars of HP"},
                                    description: {en: ["A cutscene will play, after it ends, Recluse will spawn Silent Watchers at the edges of the arena, which will cast horizontal lasers on all platforms except one, the Player needs to position itself on the single platform not targeted by Silent Watchers for a total of 4 times.","After the mech ends, Recluse will change to Fire Mode."]},
                                }
                            }
                        },
                        phase3: {
                            phasenum: { en: "Phase 3", es: "Fase 3", kr: "3단계", jp: "フェーズ3", br: "Fase 3" },
                            concepts: {
                                recovery: {
                                    name: {en: "<Recovery>"},
                                    description: {en: ["Similar to Red Eye's recovery, except Dark Recluse recovery will increase the lower it's HP is."]}
                                }
                            },
                            phasebname: { en: "Dark Recluse", es: "Recluso Oscuro", kr: "다크 은둔자", jp: "ダーク隠者", br: "Recluso Sombrio" },
                            np: {
                                same: {
                                    description: {en: ["Transverse Cut, Vertical Cut, Consecutive Strike and Scythe Pull still happen on this phase and are the exact same as before."]}
                                }
                            },
                            mechs: {
                                pillarofthorns: {
                                    name: { en: "Pillar of Thorns"},
                                    description: { en: ["Same as Malice's Pillar of Thorns, except the thorns are capable of breaking the floor, Once Dark Recluse teleports to the upper middle part of the arena, position below it, since the very middle of the arena is immune to being broke by the pillar of thorns."]}
                                },
                                fireballs: {
                                    name: { en: "Fireballs"},
                                    description: { en: ["Dark Recluse spreads it's arms forward and shoots fireballs into the sky, they will later fall down 5 times and explode once they contact with a platform (which means they wont touch you if you're in the middle of the arena), being hit by fireballs burn hp fast, so they should be avoided."]}
                                }
                            },
                        }
                    }
                },
                // ROSSO RAID END
            },
            notices: {
                raid_party: {
                    en: "Raid Parties can't get Party Assemble buff, meaning queue is pointless, just press \"Start Now\" button *",
                    es: "Los grupos de incursión no pueden obtener el beneficio de Reunión de Grupo, lo que significa que hacer cola no tiene sentido, simplemente presiona el botón \"Comenzar ahora\" *",
                    kr: "레이드 파티는 파티 모집 버프를 받을 수 없으므로 대기열은 의미가 없습니다. \"지금 시작\" 버튼을 누르세요 *",
                    jp: "レイドパーティーはパーティー募集バフを受け取れないため、待機列は無意味です。\"今すぐ開始\"ボタンを押してください *",
                    br: "Grupos de raide não podem receber o bônus de Reunião de Grupo, o que significa que a fila é inútil, basta pressionar o botão \"Começar Agora\" *"
                },
                boss_freezing: {
                    en: "Bosses are freezable 3 times each 60 seconds (refreshed on phase clear) *",
                    es: "Los jefes se pueden congelar 3 veces cada 60 segundos (se reinicia al limpiar la fase) *",
                    kr: "보스는 60초마다 3번 얼릴 수 있습니다(페이즈 클리어 시 재설정) *",
                    jp: "ボスは60秒ごとに3回凍結可能です(フェーズクリアでリセット) *",
                    br: "Chefes podem ser congelados 3 vezes a cada 60 segundos (reinicia ao limpar a fase) *"
                },
                mystic_access: {
                    en: "To access this system, go to Blacksmith → [terminology.0], Each change costs 200,000 ED but even if you roll, as long as you dont apply it, you can keep your previous values. *",
                    es: "Para acceder a este sistema, ve al Herrero → [terminology.0], Cada cambio cuesta 200,000 ED pero incluso si tiras, siempre que no lo apliques, puedes mantener tus valores anteriores. *",
                    kr: "이 시스템에 접근하려면 대장장이 → [terminology.0]. 각 변경에는 200,000 ED가 들지만 롤을 해도 적용하지 않으면 이전 값을 유지할 수 있습니다. *",
                    jp: "このシステムにアクセスするには、鍛冶屋 → [terminology.0].各変更には200,000 EDかかりますが、ロールしても適用しなければ以前の値を保持できます。 *",
                    br: "Para acessar este sistema, vá ao Ferreiro → [terminology.0], Cada alteração custa 200.000 ED, mas mesmo se você rolar, desde que não aplique, pode manter seus valores anteriores. *",
                    terminology: {
                        en: ["Mystic Enhancement"],
                        es: ["Mejora Mística"],
                        kr: ["신비한 강화"],
                        jp: ["神秘的な強化"],
                        br: ["Aprimoramento Místico"],
                    }
                },
                spiritstoneassembly_access: {
                    en: "To access this system, go to Denif in Elrianode or Vasili / Chief Betty in Magmelia → Spirit Stone Assembly, Each change costs 200,000 ED. similarly to previous systems, even if you roll, as long as you dont apply it, you can keep your previous values. *",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                mode:{
                    en: "The following guide is based on Solo mode, if you're in a party, some things might change. *",
                    es: "La siguiente guía se basa en el modo Solo, si estás en un grupo, algunas cosas podrían cambiar. *",
                    kr: "다음 가이드는 솔로 모드를 기반으로 합니다. 파티에 있는 경우 일부 사항이 변경될 수 있습니다. *",
                    jp: "次のガイドはソロモードに基づいています。パーティーにいる場合、一部の事項が変更される可能性があります。*",
                    br: "O seguinte guia é baseado no modo Solo, se você estiver em um grupo, algumas coisas podem mudar. *"
                }
            },
            table_headers: {
                // MYSTIC ENHANCEMENT SYSTEM EXPLANATION TABLE HEADERS
                mystictitle: {
                    en: "Mystic Enhancement",
                    es: "",
                    kr: "", 
                    jp: "",
                    br: ""
                },
                stat: {
                    en: "Stat",
                    es: "Estadística",
                    kr: "스탯",
                    jp: "ステータス",
                    br: "Status"
                },
                red: {
                    en: "Red Value",
                    es: "Valor Rojo",
                    kr: "빨강 값",
                    jp: "赤の値",
                    br: "Valor Vermelho"
                },
                blue: {
                    en: "Blue Value",
                    es: "Valor Azul",
                    kr: "파랑 값",
                    jp: "青の値",
                    br: "Valor Azul"
                },
                yellow: {
                    en: "Yellow Value",
                    es: "Valor Amarillo",
                    kr: "노랑 값",
                    jp: "黄の値",
                    br: "Valor Amarelo"
                },
                giant: {
                    en: "Giant Value",
                    es: "Valor Gigante",
                    kr: "거대 값",
                    jp: "巨大の値",
                    br: "Valor Gigante"
                },
                // MASTER ARTIFACT SYSTEM EXPLANATION TABLE HEADERS
                hp_headers: {
                    hptitle: {
                        en: "Hidden Power",
                        es: "Poder Oculto",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    rows: {
                        en: "Lines",
                        es: "Lineas",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    row1: {
                        en: "Line 1",
                        es: "1ra Linea",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    row2: {
                        en: "Line 2",
                        es: "2da Linea",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    row3: {
                        en: "Line 3",
                        es: "3ra Linea",
                        kr: "", 
                        jp: "",
                        br: ""
                    }
                },
                arti_equip_headers: {
                    add_effect: {
                        en: "Additional Effects",
                        es: "Efectos Adicionales",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    spiritstoneassembly: {
                        en: "Spirit Stone Assembly",
                        es: "",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    value: {
                        en: "Value",
                        es: "Valor",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    piece: {
                        en: "Piece",
                        es: "Pieza",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    circlet: {
                        en: "Circlet",
                        es: "",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    armor: {
                        en: "Armor",
                        es: "Armadura",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    necklace: {
                        en: "Necklace",
                        es: "Collar",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    ring: {
                        en: "Ring",
                        es: "Anillo",
                        kr: "", 
                        jp: "",
                        br: ""
                    }
                },
                arti_seteffect_headers: {
                    ase: {
                        en: "Artifact Set Effect",
                        es: "",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    empty: {
                        en: " ",
                        es: " ",
                        kr: " ", 
                        jp: " ",
                        br: " "
                    },
                    yellow: {
                        en: "Yellow",
                        es: "Amarillo",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    green: {
                        en: "Green",
                        es: "Verde",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    blue: {
                        en: "Blue",
                        es: "Azul",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    orange: {
                        en: "Orange",
                        es: "Naranja",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    red: {
                        en: "Red",
                        es: "Rojo",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    color: {
                        en: "Color",
                        es: "Color",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    pc2: {
                        en: "2pc Effect",
                        es: "Efecto de 2 Piezas",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    pc4: {
                        en: "4pc Effect",
                        es: "Efecto de 4 Piezas",
                        kr: "", 
                        jp: "",
                        br: ""
                    },
                    pc5: {
                        en: "5pc Effect",
                        es: "Efecto de 5 Piezas",
                        kr: "", 
                        jp: "",
                        br: ""
                    }
                }
            },
            stats: {
                physical_attack_percent: {
                    en: "Physical Attack %",
                    es: "% de Ataque Físico",
                    kr: "물리 공격력 %",
                    jp: "物理攻撃力%",
                    br: "% do Ataque Físico"
                },
                physical_attack_level: {
                    en: "Physical Attack Level",
                    es: "Nivel de Ataque Físico",
                    kr: "물리 공격력 레벨",
                    jp: "物理攻撃力レベル",
                    br: "Nível de Ataque Físico"
                },
                physical_attack: {
                    en: "Physical Attack",
                    es: "Ataque Físico",
                    kr: "물리 공격력",
                    jp: "物理攻撃力",
                    br: "Ataque Físico"
                },
                physical_defense_percent: {
                    en: "Physical Defense %",
                    es: "% de Defensa Física",
                    kr: "물리 방어력 %",
                    jp: "物理防御力%",
                    br: "% da Defesa Física"
                },
                physical_defense_level: {
                    en: "Physical Defense Level",
                    es: "Nivel de Defensa Fisica",
                    kr: "물리 방어력 레벨",
                    jp: "物理防御力レベル",
                    br: "Nível de Defesa Física"
                },
                physical_defense: {
                    en: "Physical Defense",
                    es: "Defensa Física",
                    kr: "물리 방어력",
                    jp: "物理防御力",
                    br: "Defesa Física"
                },
                action_speed: {
                    en: "Action Speed",
                    es: "Velocidad de Acción",
                    kr: "행동 속도",
                    jp: "アクション速度",
                    br: "Velocidade de Ação"
                },
                max_mp: {
                    en: "Max MP Increase",
                    es: "Incremento de MP Máximo",
                    kr: "최대 MP 증가",
                    jp: "最大MP増加",
                    br: "Aumento de MP Máximo"
                },
                all_skill_dmg: {
                    en: "All Skill Damage",
                    es: "Daño de todas las Habilidades",
                    kr: "모든 스킬 데미지",
                    jp: "全スキルダメージ",
                    br: "Dano de Todas as Habilidades"
                },
                double_attack: {
                    en: "Double Attack Chance",
                    es: "Probabilidad de Ataque Doble",
                    kr: "더블 어택 확률",
                    jp: "ダブルアタック確率",
                    br: "Chance de Ataque Duplo"
                },
                elemental_act_chance: {
                    en: "Elemental Activation Chance",
                    es: "Probabilidad de Activación Elemental",
                    kr: "속성 발동 확률",
                    jp: "属性発動確率",
                    br: "Chance de Ativação Elemental"
                },
                dmg_red: {
                    en: "Damage Reduction",
                    es: "Reducción de Daño",
                    kr: "피해 감소",
                    jp: "ダメージ軽減",
                    br: "Redução de Dano"
                },
                add_dmg: {
                    en: "Additional Damage",
                    es: "Daño Adicional",
                    kr: "추가 피해",
                    jp: "追加ダメージ",
                    br: "Dano Adicional"
                },
                exp_gain: {
                    en: "EXP Gain",
                    es: "Ganancia de EXP",
                    kr: "경험치 획득",
                    jp: "EXP獲得",
                    br: "Ganho de EXP"
                },
                idr: {
                    en: "Item Drop Rate",
                    es: "Tasa de Obtención de Objetos",
                    kr: "아이템 드롭률",
                    jp: "アイテムドロップ率",
                    br: "Taxa de Drop de Itens"
                },
                dmg_boss: {
                    en: "Damage Dealt to Boss Monsters",
                    es: "Daño a Monstruos Jefe",
                    kr: "보스 몬스터에게 주는 피해",
                    jp: "ボスモンスターへのダメージ",
                    br: "Dano Causado a Monstros Chefes"
                },
                crit_dmg: {
                    en: "Critical Damage",
                    es: "Daño Crítico",
                    kr: "크리티컬 데미지",
                    jp: "クリティカルダメージ",
                    br: "Dano Crítico"
                },
                maximize: {
                    en: "Maximize",
                    es: "Maximizar",
                    kr: "극대화",
                    jp: "最大化",
                    br: "Maximizar"
                },
                critical: {
                    en: "Critical",
                    es: "Crítico",
                    kr: "크리티컬",
                    jp: "クリティカル",
                    br: "Crítico"
                },
                skill_cdr: {
                    en: "Skill Cooldown Decrease",
                    es: "Reducción de Enfriamiento de Habilidad",
                    kr: "스킬 재사용 대기시간 감소",
                    jp: "スキルクールダウン減少",
                    br: "Redução de Recarga de Habilidade"
                },
                awk_duration: {
                    en: "Awakening Duration",
                    es: "Duración del Despertar",
                    kr: "각성 지속 시간",
                    jp: "覚醒持続時間",
                    br: "Duração do Despertar"
                },
                awk_charge: {
                    en: "Awakening Charge Speed",
                    es: "Velocidad de carga del Despertar",
                    kr: "각성 충전 속도",
                    jp: "覚醒チャージ速度",
                    br: "Velocidade de Carga do Despertar"
                },
                hp_increase: {
                    en: "HP Increase",
                    es: "Incremento de PV",
                    kr: "HP 증가",
                    jp: "HP増加",
                    br: "Aumento de HP"
                },
                mag_def: {
                    en: "Magical Defense",
                    es: "Defensa Mágica",
                    kr: "마법 방어력",
                    jp: "魔法防御力",
                    br: "Defesa Mágica"
                },
                mag_def_lv: {
                    en: "Magical Defense Level",
                    es: "Nivel de Defensa Mágica",
                    kr: "마법 방어력 레벨",
                    jp: "魔法防御力レベル",
                    br: "Nível de Defesa Mágica"
                },
                mag_def_perc: {
                    en: "Magical Defense %",
                    es: "% de Defensa Mágica",
                    kr: "마법 방어력 %",
                    jp: "魔法防御力%",
                    br: "% da Defesa Mágica"
                },
                mag_atk: {
                    en: "Magical Attack",
                    es: "Ataque Mágico",
                    kr: "마법 공격력",
                    jp: "魔法攻撃力",
                    br: "Ataque Mágico"
                },
                mag_atk_lv: {
                    en: "Magical Attack Level",
                    es: "Nivel de Ataque Mágico",
                    kr: "마법 공격력 레벨",
                    jp: "魔法攻撃力レベル",
                    br: "Nível de Ataque Mágico"
                },
                mag_atk_perc: {
                    en: "Magical Attack %",
                    es: "% de Ataque Mágico",
                    kr: "마법 공격력 %",
                    jp: "魔法攻撃力%",
                    br: "% do Ataque Mágico"
                },
                artifact_amsd: {
                    en: "All Master Skill Damage Increase",
                    es: "Incremento de Daño de todas las habilidades maestras",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_cmsd: {
                    en: "Stage 1/2/3/4 Master Skill Damage Increase",
                    es: "Incremento de Daño de la habilidad maestra de etapa 1/2/3/4",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_amscdr: {
                    en: "All Master Skill Cooldown Decrease",
                    es: "Reduccion de enfriamiento de todas las habilidades maestras",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_cmscdr: {
                    en: "Stage 1/2/3/4 Master Skill Cooldown Decrease",
                    es: "Reduccion de enfriamiento de la habilidad maestra de etapa 1/2/3/4",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_ams_size: {
                    en: "All Master Skill Size Increase",
                    es: "Incremento de tamaño de todas las habilidades maestras",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_cmsmpr: {
                    en: "Stage 1/2/3/4 Master Skill MP Cost Decrease",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_ams_mpr: { // likely unexistant
                    en: "All Master Skill Size MP Cost Decrease",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_cms_size: {
                    en: "Stage 1/2/3/4 Master Skill Size Increase",
                    es: "Incremento de tamaño de la habilidad maestra de etapa 1/2/3/4",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_phys: {
                    en: "Physical Damage Increase",
                    es: "Incremento de Daño Físico",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_mag: {
                    en: "Magical Damage Increase",
                    es: "Incremento de Daño Magico",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_cdmg: {
                    en: "Critical Damage Increase",
                    es: "Incremento de Daño Critico",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_bdmg: {
                    en: "Damage Dealt to Bosses",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_adapt: {
                    en: "Adaptation Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_aspd: {
                    en: "Action Speed Increase",
                    es: "Incremento de Velocidad de Acción",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_mspd: {
                    en: "Movement Speed Increase",
                    es: "Incremento de Velocidade de Movimento",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_ma_exp: {
                    en: "Master Artifact EXP Increase",
                    es: "Incremento de EXP del Artefacto Maestro",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_s1ms: {
                    en: "Stage 1 Master Skill Damage Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_s2ms: {
                    en: "Stage 2 Master Skill Damage Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_s3ms: {
                    en: "Stage 3 Master Skill Damage Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_s4ms: {
                    en: "Stage 4 Master Skill Damage Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_hasd: {
                    en: "Hyperactive Skill Damage Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_crit: {
                    en: "Critical Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_maxi: {
                    en: "Maximize Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_maxhp: {
                    en: "Max HP Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_elementres: {
                    en: "All Element Resistance Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_amsdefign: {
                    en: "All Master Skill Defense Ignore",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_ascdr: {
                    en: "All Skill Cooldown Decrease",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_smpcost: {
                    en: "Skill MP Cost Decrease",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_phys_mag_def: {
                    en: "Physical / Magical Defense Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_dfb: {
                    en: "Damage Decrease from Boss Monsters",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_cmd_act_sd: {
                    en: "Command / Active Skill Damage Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_tsd: {
                    en: "Tenacity Skill Damage Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_ssd: {
                    en: "Strength Skill Damage Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_bsd: {
                    en: "Bravery Skill Damage Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_ha_ms_sd: {
                    en: "Hyperactive / Master Skill Damage Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_asd: {
                    en: "All Skill Damage Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_phys_mag_atk: {
                    en: "Physical / Magical Attack Power Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_igndef: {
                    en: "Ignore Enemy Physical / Magical Defense",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_pola: {
                    en: "Polarize: Attack / Attacked Damage Increase",
                    es: "",
                    kr: "",
                    jp: "",
                    br: ""
                },
                artifact_seteffect_2pcvalues: {
                    yellow: {
                        en: [
                            "Upon Awakening, All Skill Cooldown -10% (20s Cooldown)","Upon Awakening, Increase Critical/Maximize by 8%. (Multiplicative)"
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    },
                    green: {
                        en: [
                            "Upon using Special Active Skill, Recover Party's HP/MP +4% per 500K Combat Power (Max 24%, 20s Cooldown)"
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    },
                    blue: {
                        en: [
                            "When total All Resistance exceeds 1000, increase All Skill Damage by 4%."
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    },
                    orange: {
                        en: [
                            "HP Increase by 5% when entering dungeon with a Environment Debuff."
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    },
                    red: {
                        en: [
                            "Damage Reduction -2%","Deals additional continuous damage by 1% of the damage dealt in 3s."
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    },
                },
                artifact_seteffect_4pcvalues: {
                    yellow: {
                        en: [
                            "Awk. Charge Speed +25%"
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    },
                    green: {
                        en: [
                            "MP Cost -5%","Skill Cooldown -5%"
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    },
                    blue: {
                        en: [
                            "+50 points of resistance added to all attributes.","Damage Reduction +10%"
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    },
                    orange: {
                        en: [
                            "Adaptation +2%"
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    },
                    red: {
                        en: [
                            "Polarize: Attack/Attacked Damage +3%"
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    }
                },
                artifact_seteffect_5pcvalues: {
                    yellow: {
                        en: [
                            "Upon Awakening, Increase Physical/Magical Attack Power by 4%","Upon Awakening, MP Cost -10%"
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    },
                    green: {
                        en: [
                            "Buff - Nearby Party's Physical/Magical Attack Power +0.5% per 500K Combat Power (Max 4%)"
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    },
                    blue: {
                        en: [
                            "Every 8% of Damage Reduction increase Physical/Magical Attack Power by 1% (Max 4%)"
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    },
                    orange: {
                        en: [
                            "Damage to Boss Monsters Increase by 10% / Damage from Boss Monsters Decrease by 10% when entering a dungeon with Environment Debuff."
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    },
                    red: {
                        en: [
                            "Damage Reduction -4%","Deals additional continuous damage by 2% of the damage dealt in 3s."
                        ],
                        es: [
                            ""
                        ],                       
                        kr: [
                            ""
                        ],
                        jp: [
                        ""
                        ],
                        br: [
                            ""
                        ]
                    }
                }
            },
        },
        concepts: {
            SuperArmor: {
                en: "State granted to the player via Items, Buffs or other sources, that prevent the player from getting stunned in any way.",
                es: "Estado concedido al jugador mediante objetos, beneficios u otras fuentes, que evita que el jugador sea aturdido de cualquier manera.",
                kr: "아이템, 버프 또는 기타 소스를 통해 플레이어에게 부여되는 상태로, 어떤 식으로든 플레이어가 기절하는 것을 방지합니다.",
                jp: "アイテム、バフ、その他のソースを通じてプレイヤーに付与される状態で、どのような方法でもプレイヤーが気絶するのを防ぎます。",
                br: "Estado concedido ao jogador através de itens, buffs ou outras fontes, que impede o jogador de ser atordoado de qualquer forma."
            },
            IFrames: {
                en: "Using certain skills grants you temporal invincibility to avoid or pass through damage until the skill cast time ends.",
                es: "",
                kr: "",
                jp: "",
                br: ""
            },
            LastHope: {
                en: "Increases attack power by 50% and cooldown acceleration by 1.5x",
            },
            LightOfFanaticism: {
                en: "Increases damage taken by 2% each stack. Lasts 2 seconds.",
            },
            Ravage: {
                en: "Defense decreased by 30% for 30s. Cannot be cleansed."
            },
            Groggy: {
                en: "State where a boss/enemy is completely stopped in place and takes increased damage."
            },
            resurrection: {
                en: ["Effect featured in certain type of titles/buffs that, whenever applied, allow the player to survive an attack that would kill.","Resurrection buffs such as Seal of Time will only protect you from 1 attack, meaning multi-hit attacks that ignore iframes will still kill you.","Resurrection titles give you total immunity to damage for 3 seconds after protecting you from dying."]
            }
        },
        tableNotes: {
            NotRecommended: {
                en: "This stat is not recommended for optimal DPS",
                es: "Esta estadística no se recomienda para un DPS óptimo",
                kr: "이 스탯은 최적의 DPS를 위해 권장되지 않습니다",
                jp: "このステータスは最適なDPSには推奨されません",
                br: "Este status não é recomendado para DPS ideal"
            },
            SurvNiche: {
                en: "This stat is usable over the niche of survivability",
                es: "Esta estadística es utilizable para el nicho de supervivencia",
                kr: "이 스탯은 생존성 틈새 시장에 사용할 수 있습니다",
                jp: "このステータスは生存率のニッチで使用可能です",
                br: "Este status é utilizável para o nicho de sobrevivência"
            },
            InflationNiche: {
                en: "This stat is usable over the niche of CP inflation, not recommended for DPS purposes",
                es: "Esta estadística es utilizable para el nicho de inflación de CP, no recomendada para fines de DPS",
                kr: "이 스탯은 전투력 인플레이션 틈새 시장에 사용할 수 있지만 DPS 목적으로는 권장되지 않습니다",
                jp: "このステータスはCPインフレのニッチで使用可能ですが、DPS目的には推奨されません",
                br: "Este status é utilizável para o nicho de inflação de CP, não recomendado para fins de DPS"
            },
            IDRNiche: {
                en: "Stat used for specific item farming purposes, keep this stat away from the dps weapon, instead build a new one",
                es: "Estadística utilizada para fines específicos de obtención de objetos, mantén esta estadística alejada del arma de dps, en su lugar construye una nueva",
                kr: "특정 아이템 파밍 목적으로 사용되는 스탯, 이 스탯을 DPS 무기에서 멀리하고 대신 새 것을 제작하세요",
                jp: "特定のアイテム収集目的で使用されるステータス、このステータスをDPS武器から遠ざけ、代わりに新しいものを作成してください",
                br: "Status usado para fins específicos de coleta de itens, mantenha este status longe da arma de dps, em vez disso, construa uma nova"
            },
            EXPNiche: {
                en: "Stat used for the purpose of increasing Account ERP level, keep this stat away from the dps weapon, instead build a new one",
                es: "Estadística utilizada para aumentar el nivel de ERP de la cuenta, mantén esta estadística alejada del arma de dps, en su lugar construye uma nova",
                kr: "계정 ERP 레벨을 높이기 위해 사용되는 스탯, 이 스탯을 DPS 무기에서 멀리하고 대신 새 것을 제작하세요",
                jp: "アカウントERPレベルを上げる目的で使用されるステータス、このステータスをDPS武器から遠ざけ、代わりに新しいものを作成してください",
                br: "Status usado para aumentar o nível de ERP da conta, mantenha este status longe da arma de dps, em vez disso, construa uma nova"
            },
            PVPNiche: {
                en: "This stat is usable, due to being useful in PvP",
                es: "Esta estadística es utilizable, debido a que es útil en PvP",
                kr: "이 스탯은 PvP에서 유용하기 때문에 사용할 수 있습니다",
                jp: "このステータスはPvPで有用であるため使用可能です",
                br: "Este status é utilizável, por ser útil no PvP"
            },
            PHNiche: {
                en: "This stat is not recommended for optimal DPS, but can be kept as a good placeholder when you don't have enough resources to perfect your rolls",
                es: "Esta estadística no se recomienda para un DPS óptimo, pero se puede mantener como un buen marcador de posición cuando no tienes suficientes recursos para perfeccionar tus tiradas",
                kr: "이 스탯은 최적의 DPS를 위해 권장되지 않지만, 롤을 완벽하게 만들 자원이 충분하지 않을 때 좋은 임시 자리 표시자로 유지할 수 있습니다",
                jp: "このステータスは最適なDPSには推奨されませんが、ロールを完璧にするのに十分なリソースがない場合、良いプレースホルダーとして保持できます",
                br: "Este status não é recomendado para DPS ideal, mas pode ser mantido como um bom espaço reservado quando você não tiver recursos suficientes para aperfeiçoar seus rolls"
            }
        },
        stage4: {
            sections: {
                swgc: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Savage White-Ghost Castle"],
                            es: ["Castillo del Fantasma Blanco Salvaje"],
                        }
                    },
                    num: {
                        en: "",
                        es: "",
                        kr: "",
                        jp: "",
                        br: ""
                    },
                    name: {
                        en:"- [terminology.0] -",
                        es:"- [terminology.0] -",
                        kr:"- [terminology.0] -",
                        jp:"- [terminology.0] -",
                        br:"- [terminology.0] -"},
                    content: {
                        phase1: {
                            phasenum: {
                                en: "Phase 1",
                                es: "Fase 1",
                                kr: "1단계",
                                jp: "フェーズ1",
                                br: "Fase 1"
                            },
                            phasebname: {
                                en: "Hadron's Copies",
                                es: "",
                                kr: "",
                                jp: "",
                                br: ""
                            },
                            concepts: {
                                leftrightarenas: {
                                    name: {
                                        en: "Split Arenas (Left & Right)",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Phase is divided into 2 different arenas, left and right. Each one has a Copy of Hadron: the left copy (red) is called Hadron (Warrior), and the right copy (blue) is called Hadron (Magician). Bosses cannot perform Normal Patterns when the player isn't on their arena, but they can still do mechanics."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            np: {
                                manabomb: {
                                    name: {
                                        en: "Mana Bomb",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Hadron (Magician) will cast mana bombs at the player's location. Where they will explode is indicated by the glow it produces on the floor. Bombs will explode after a short period."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                manaexplosion: {
                                    name: {
                                        en: "Mana Explosion",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Hadron (Magician) will start charging, and after a short period, will release the energy."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                shockwavecutter: {
                                    name: {
                                        en: "Shock Wave - Cutter",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Hadron (Warrior) fires a huge red sword forward. This attack gives strong knockback and multiple hits of high damage, so if you can't avoid it, you have a high chance of melting. Fortunately, it can be evaded with skill invincibility. It is also the only pattern that can be evaded without skill invincibility among the 1st phase patterns."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            mechs: {
                                soullink: {
                                    name: {
                                        en: "Soul Link",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Hadron (Magician) highlights the player with an orange aura. Quickly roam around the magician's arena to find an orange floating orb and get close to it; when close enough, it will turn blue and link to the player. Once it disappears, you're safe. Otherwise, if the player is not near after the orb timer expires, an explosion that wipes will be triggered (resurrection effects can survive this)."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                huntersmark: {
                                    name: {
                                        en: "Hunter's Mark",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Red Text will appear as a warning when Hadron (Warrior) teleports the player to his arena. Afterwards, he will thrust towards the player. To avoid this, just use the teleport pad on the right side to go back to the magician's arena before the thrust reaches the player, as it deals lethal damage. It can also be avoided by jumping over the boss."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                shadowlessslash: {
                                    name: {
                                        en: "Shadowless Slash",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Red Text will appear as a warning when Hadron (Warrior) starts charging. Get in front of him quickly. After he finishes charging, he will perform an invisible slash that kills the player in any location if not in front of him."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                concentratedmanaexplosion: {
                                    name: {
                                        en: "Concentrated Mana Explosion",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Red text will appear as a warning when Hadron (Magician) teleports and starts charging an explosion. A safe zone will appear on a random platform. Rush to the safe spot quickly. After some seconds, an explosion will trigger and kill the player in any location if not in the safe zone."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            }
                        },
                        phase2: {
                            phasenum: {
                                en: "Phase 2",
                                es: "Fase 2",
                                kr: "2단계",
                                jp: "フェーズ2",
                                br: "Fase 2"
                            },
                            phasebname: {
                                en: "Hadron",
                                es: "",
                                kr: "",
                                jp: "",
                                br: ""
                            },
                            np: {
                                fistvortex: {
                                    name: {
                                        en: "Fist Vortex",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Hadron's punch creates a bubble-like attack that prevents players from casting skills whenever they're inside it."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                knockbackfist: {
                                    name: {
                                        en: "Knockback Fist (Enabled @ 240x)",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Hadron will do a coil-like attack that pushes people instead of Fist Vortex."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                takedown: {
                                    name: {
                                        en: "Takedown",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Hadron will jump up at random times, and after some seconds drops to the ground violently, causing damage if the player stays near the attack range."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                spherethrow: {
                                    name: {
                                        en: "Sphere Throw (After 151x)",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Hadron will periodically cast an orb-like attack that will push the player off the arena if not in i-frame / Super Armor."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            mechs: {
                                afterimagedash: {
                                    name: {
                                        en: "Afterimage Dash",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Hadron will jump upwards, and after a short period, certain parts of the map will be marked, indicating the boss will dash through that zone briefly. If hit by any of the dashes, the player will become unable to run for some time; this inflicts moderate damage."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                aircombat: {
                                    name: {
                                        en: "Air Combat (Forced @ 151x)",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Hadron jumps upward and after a period of time, will dash across the entire arena. Before that, orange orbs appear in random parts of the arena. Touch one in order to get pushed upwards and avoid dying. If Super Armor effect is on, the orb won't be able to push you upwards."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                windfeathers: {
                                    name: {
                                        en: "Wind Feathers",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Hadron teleports to a random edge of the upper arena several times and starts casting multiple slashes towards the middle of the arena. The player can dodge them or tank them."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                whirlwind: {
                                    name: {
                                        en: "Whirlwind",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Following Wind Barrage, after a long period of time, Hadron will teleport to the middle of the arena, covering himself in a tornado that pushes the player away slowly while also casting wind slashes towards the edges of the arena. Getting too close to the tornado will inflict knock up and inflict moderate damage."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            }
                        },
                        phase3: {
                            phasenum: {
                                en: "Phase 3",
                                es: "Fase 3",
                                kr: "3단계",
                                jp: "フェーズ3",
                                br: "Fase 3"
                            },
                            phasebname: {
                                en: "Haivan",
                                es: "",
                                kr: "",
                                jp: "",
                                br: ""
                            },
                            concepts: {
                                demonmachinery: {
                                    name: {
                                        en: "Demonic Machinery",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Haivan summons drones that follow the player and will constantly drop landmines near, fire a laser, or set a bomb that sets consumables on cooldown after exploding. All these will knock up or stun the player if it doesn't have Super Armor."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            np: {
                                missilebarrage: {
                                    name: {
                                        en: "Missile Barrage",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Haivan will periodically target and mark the player. After some time, his machine will launch a barrage of missiles in the direction of the player. The missiles can't point higher than Haivan's machine height. So, to avoid this pattern the easiest way is to play on the ground all the time, and after being marked, go upwards so that the missiles can't hit."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            mechs: {
                                laser: {
                                    name: {
                                        en: "Laser",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Haivan will go slightly off bounds of the left edge of the arena. Afterwards, he will cast lasers at each platform from bottom to top, 1 at a time. (Can be tanked and Haivan can be hit during this pattern.) Haivan will repeat this another time, this time going to the right edge and will go from top to bottom."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                saturationbombing: {
                                    name: {
                                        en: "Saturation Bombing",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Immediately after the Laser pattern, Haivan will fly off and mark zones covering all the map except 1 platform multiple times. After some time, missiles will explode in the marked zones, one shotting if the player is outside of the safe platform."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            }
                        }
                    }
                },
                aoi: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        terminology: {
                            en: ["Altar of Invocation"],
                            es: ["Altar de Invocación"],
                        }
                    },
                    name: {
                        en:"- [terminology.0] -",
                        es:"- [terminology.0] -"},
                    content: {
                        phase1:{
                            phasenum: {
                                en: "Phase 1",
                                es: "",
                                kr: "",
                                jp: "",
                                br: ""
                            },
                            phasebname: {
                            en: "Berthe",
                            es: "",
                            kr: "",
                            jp: "",
                            br: ""
                            },
                            mechs: {
                                coloredhowling: {
                                    name: {
                                        en: "Colored Howling",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Berthe bans tiers of skills indicated by the beads that appear on top of him: Blue = Tenacity, Purple = Strength, Orange = Bravery. Using a sealed skill triggers the Howling, inflicting lethal damage and also applies a 5-second Silence debuff. Ban expires after 20 seconds, indicated by Berthe losing the blue aura that surrounds him."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            np: {
                                doubleswipe: {
                                    name: {
                                        en: "Double Swipe",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Berthe swipes twice in front. It ignores invincibility frames and deals higher damage compared to the basic attack. No change other than increased damage. This pattern often chains into the Ice Pillar pattern but can also appear alone."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                icepillar: {
                                    name: {
                                        en: "Ice Pillar",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Berthe slams the ground, creating ice pillars below the player. These knock up without Super Armor effect."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                iceblast: {
                                    name: {
                                        en: "Ice Blast",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Berd charges energy in its mouth and fires a powerful freezing beam forward. The beam deals multi-hit damage, inflicts a 5-second Freeze, and sweeps from low to high angle."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                fastchainswipe: {
                                    name: {
                                        en: "Fast Chain Swipe",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "An infrequently used pattern where Berd quickly swipes twice and then slams the ground to summon 1 ice pillar. Being hit by the pillar inflicts Frostbite. Damage is like the basic swipe and ice pillar, ignores iframes."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                rollingswipe: {
                                    name: {
                                        en: "Rolling Swipe",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "An infrequently used pattern where Berd quickly dashes, rolls once, and swipes. Ignores iframes; damage is not high."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            }
                        },
                        phase2: {
                            phasenum: {
                                en: "Phase 2",
                                es: "",
                                kr: "",
                                jp: "",
                                br: ""
                            },
                            phasebname: {
                                en: "Berserk Berthe",
                                es: "",
                                kr: "",
                                jp: "",
                                br: ""
                            },
                            mechs: {
                                coloredhowling: {
                                    name: {
                                        en: "Colored Howling",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "The colored Howling from first phase is carried over to this phase. This time, the ban is indicated by a howling, and the banned tiers will be shown on the UI on the top of the screen."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                orblaser: {
                                    name: {
                                        en: "Orb Laser",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Berthe charges energy in the orbs around its head and fires a laser. By watching which orb charges up, you can move to the opposite side to avoid it."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                blackwhiteboundary: {
                                    name: {
                                        en: "Black/White Boundary",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "This pattern always follows the Orb Laser pattern. Based on the center of the map, two different debuffs are applied to each side. If either debuff reaches 10x, it inflicts lethal damage that ignores invincibility (this damage also affects nearby party members). The strategy is to switch sides when one debuff reaches 4-5 stacks. Debuffs accumulate continuously (ignoring iframes); standing in the center stacks both debuffs simultaneously. Movement speed and jump power decrease as stacks increase."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            np: {
                                doubleswipe: {
                                    name: {
                                        en: "Double Swipe",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Berthe swipes inward from outside, then swipes outward again. Avoid by moving to the opposite side of the swiping hand. This pattern ignores iframes."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                largeswipe: {
                                    name: {
                                        en: "Large Swipe",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Berthe shows a trajectory line, then quickly swipes once along that line. Ignores iframes and deals significant damage."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                icepillar: {
                                    name: {
                                        en: "Ice Pillar",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Same as the previous phase, but the pillar is bigger."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            }
                        },
                        phase3: {
                            phasenum: {
                                en: "Phase 3",
                                es: "",
                                kr: "",
                                jp: "",
                                br: ""
                            },
                            phasebname: {
                                en: "Annihilator",
                                es: "",
                                kr: "",
                                jp: "",
                                br: ""
                            },
                            np: {
                                homingsoulorbs: {
                                    name: {
                                        en: "Homing Soul Orbs",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "The Annihilating One extends its hand forward and summons 3 small yellow homing orbs. Being hit applies the [Suppressing Flame] debuff. These homing orbs do not disappear, so someone will inevitably get hit. Typically, a party member with lower DPS should take the hits. No significant changes besides increased damage and percentage-based damage."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                instantlaser: {
                                    name: {
                                        en: "Instant Laser",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "The Annihilating One raises both arms, and a horizontal or vertical trajectory line for a laser appears on the map. Shortly after, a laser fires twice along that trajectory. The laser is single-hit but deals very high damage and ignores invincibility. There are small safe spots between the laser lines. There are single-line (horizontal or vertical) and double-line (simultaneous cross) versions. The damage is low, so just DPS."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                icepillar: {
                                    name: {
                                        en: "Ice Pillar",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "The exact same as phase 1 Ice Pillar."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                orbsofressentment: {
                                    name: {
                                        en: "Orbs of Resentment / Orb of Suppressing Flame",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Annihilator crouches then stretches its body, summoning white and black orbs. These orbs deal low damage but when attacked by multiple, they can do lethal damage; they also ignore iframes."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            mechs: {
                                blackorbfall: {
                                    name: {
                                        en: "Black Orb Fall",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Annihilator raises both hands, causing yellow sigils to appear, followed by a black zone appearing at a random location on the map. A black orb falls in the black zone. Getting hit by the black orb inflicts Entangle. If at least one player is entangled, it prevents the boss from healing."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                blackandwhiteshield: {
                                    name: {
                                        en: "Black and White - Shield",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Annihilator does Black Orb Fall simultaneously with this pattern, and moves to the back of the map, charging wailing flames. During this, receiving Entangle..."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            }               
                        }
                    }
                },
                intro: { en: ["After succesfully getting Master Class (even if below stage 4), your next goal lays here:"], es: ["Después de obtener con éxito la Clase Maestra (incluso si estás por debajo de la etapa 4), tu próximo objetivo se encuentra aquí:"], kr: ["마스터 클래스를 성공적으로 획득한 후(4단계 이하인 경우에도) 다음 목표는 여기 있습니다:"], jp: ["マスタークラスを無事に取得した後（ステージ4以下でも）、次の目標はここにあります:"], br: ["Após conseguir com sucesso a Classe Mestre (mesmo que abaixo do estágio 4), seu próximo objetivo está aqui:"] },
                pruinaum: {
                    img: {
                        primary: [
                            { src: "/images/pruinaumsdui.png"}
                        ]
                    },
                    content: { en: ["!Pruinaum!","[img:img.primary.0]Pruinaum is the next major region after Rigomor, house to the 2nd raid in the game (Formerly known as the Berthe raid), and useful rewards that can increase your power by quite a bit; you won't really do too much here, you'll only need to do 3 things: Sanctuary of the Soul 1 time per day until you get Baryon's Ornament Fur, Capital-Bound Train 1 time per day until you get Engine Cooling System and Berthe raid 1 time per week for Accessories and Crystals planned for future usage. Although you can work on those objectives while you progress, no need for you to stay on the region until you get those.","While working on those 3 objectives you will also get Imprint Stones, which are new materials that allow you to socket imprints into your weapons. All weapons come imprinted when received, but their stats are not perfect so you want to get Imprint Stones to perfect the values sooner or later.","The only mandatory task of this region is to get the 7th Reward of !Dr. Pho's Pruinaum Guide! by Clearing Savage White-Ghost Castle and Altar of Invocation to get the !Vestige of Soul! weapon."],
                        es: [],
                        kr: [],
                        jp: [],
                        br: []
                     }
                },
                vos: {
                    content: { en: ["The !Vestige of Soul! is the next weapon in progression after !Flame of Judgement!, this weapon features a new system called Weapon Advancement (Refer to the Weapon Advancement System Guide for more information)."], es: [""], kr: [""], jp: [""], br: [""] }
                },
                imprint: {
                    title: { en: "Imprint" },
                    content: { en: ["Imprint allows you to further customize your equipment with powerful stats. Access it via Asella (Camp: Aurora) or Vasili/Chief Betty (Magmelia). Each change costs ED and materials. You can preview rolls before applying.","The system utilizes a new type of item, the Imprint Stones. These items can drop randomly from Pruinaum dungeons. These stones can come in three different types: red, indigo and gold; and two different grades: Refined (elite), and Shining (unique). Crimson determines the action that will cause the effect to trigger, Indigo determine the probability of the effect activating. Gold determine the actual effect."] },
                    table_intro: { en: "These are the possible stats you can get from Imprint:" },
                    table1: {
                        title: 'Crimson Imprint Stone',
                        labelColumnKey: 'condition',
                        columns: [
                            { key: 'condition', labelKey: 'Condition' },
                            { key: 'elite',     labelKey: 'Elite' },
                            { key: 'unique',    labelKey: 'Unique' }
                        ],
                        rows: [
                            { label: 'After attacking with commands/actives 𝑥 times', elite: '10', unique: 'x' },
                            { label: 'When attacking with commands/actives', elite: 'Unavailable', unique: '' },
                            { label: 'When using a Flexibility Skill', elite: '', unique: 'Unavailable' },
                            { label: 'When using a Tenacity skill', elite: '', unique: 'Unavailable' },
                            { label: 'When using a Strength skill', elite: '', unique: 'Unavailable' },
                            { label: 'When using a Bravery skill', elite: '', unique: 'Unavailable' },
                            { label: 'When using a Special Active skill', elite: 'Unavailable', unique: '' },
                            { label: 'When using a Hyper Active skill', elite: '', unique: '' },
                            { label: 'When using 3rd Stage Master skill', elite: '', unique: 'Unavailable' },
                            { label: 'When using 4th Stage Master skill', elite: '', unique: 'Unavailable' },
                            { label: 'When using 1st, 2nd Stage Master skill', elite: 'Unavailable', unique: '' },
                            { label: 'When using 3rd, 4th Stage Master skill', elite: '', unique: '' },
                            { label: 'When using Master skill', elite: '', unique: '' },
                            { label: 'When attacking a target with over x% HP', elite: '60% / 50% / 40%', unique: '30% / 20% / 10%' },
                            { label: 'When defeating a monster', elite: '', unique: '' },
                            { label: 'When attacked', elite: '', unique: '' },
                            { label: 'When attacked by a boss', elite: '', unique: 'Unavailable' },
                            { label: 'Every 𝑥 seconds outside of combat', elite: '10', unique: '5' },
                            { label: 'Every 𝑥 seconds', elite: '20 / 15', unique: '15 / 10' },
                            { label: 'When dashing', elite: 'Unavailable', unique: '' },
                            { label: 'When jumping', elite: '', unique: '' },
                            { label: 'When pressing the awakening key', elite: 'Unavailable', unique: '' },
                            { label: 'When Transcendence buff activates', elite: '', unique: '' },
                            { label: 'When HP drops below 𝑥%', elite: '30% / 40%', unique: '50% / 60%' },
                            { label: 'When MP drops below 𝑥%', elite: '30% / 40%', unique: '50% / 60%' },
                            { label: 'When recovering 𝑥% HP', elite: '70% / 60%', unique: '50% / 40%' },
                            { label: 'When recovering 𝑥% MP', elite: '70% / 60%', unique: '50% / 40%' },
                            { label: 'When using a consumable', elite: 'Unavailable', unique: '' },
                            { label: 'When gaining ED', elite: 'Unavailable', unique: '' }
                        ]
                    },
                    table2: {
                        title: 'Indigo Imprint Stone',
                        labelColumnKey: 'probability',
                        columns: [
                            { key: 'probability', labelKey: 'Stone Rarity' },
                            { key: 'value',       labelKey: 'Value' }
                        ],
                        rows: [
                            { label: 'Elite',  value: '11~20%' },
                            { label: 'Unique', value: '21~30% / [3*Enhancement Stats]%' }
                        ]
                    },
                    table3: {
                        title: 'Gold Imprint Stone',
                        labelColumnKey: 'effect',
                        columns: [
                            { key: 'effect',      labelKey: 'Effect' },
                            { key: 'elite',       labelKey: 'Elite' },
                            { key: 'unique',      labelKey: 'Unique' }
                        ],
                        rows: [
                            { label: 'Increase Physical Attack by 𝑥%', elite: '2.5% / 3% / 3.5%', unique: '4% / 5% / [0.5*Enhancement Stats]%' },
                            { label: 'Increase Magical Attack by 𝑥%', elite: '2.5% / 3% / 3.5%', unique: '4% / 5% / [0.5*Enhancement Stats]%' },
                            { label: 'Increase Critical by 𝑥%', elite: '6% / 7% / 8%', unique: '9% / 10%' },
                            { label: 'Increase Critical Damage by 𝑥% (Only 40% as effective in PvP)', elite: '2.5% / 3% / 3.5%', unique: '4% / 5% / [0.5*Enhancement Stats]%' },
                            { label: 'Increase Maximize by 𝑥%', elite: '6% / 7% / 8%', unique: '9% / 10%' },
                            { label: 'Increase Additional Damage by 𝑥%', elite: '6% / 7% / 8%', unique: '9% / 10%' },
                            { label: 'Increase Defense Ignore by 𝑥%', elite: '2.5% / 3% / 3.5%', unique: '4% / 5%' },
                            { label: 'Increase Damage to Bosses by 𝑥%', elite: '2.5% / 3% / 3.5%', unique: '4% / 5%' },
                            { label: 'Increase Skill Damage by 𝑥% (Only 40% as effective in PvP)', elite: '2.5% / 3% / 3.5%', unique: '4% / 5% / [0.5*Enhancement Stats]%' },
                            { label: 'Increase Action Speed by 𝑥%', elite: '6% / 7% / 8%', unique: '9% / 10%' },
                            { label: 'Increase Movement Speed by 𝑥%', elite: '6% / 7% / 8%', unique: '9% / 10%' },
                            { label: 'Increase Jump Speed by 𝑥%', elite: '6% / 7% / 8%', unique: '9% / 10%' },
                            { label: 'Increase All Speeds by 𝑥%', elite: '2.5% / 3% / 3.5%', unique: '4% / 5% / [0.5*Enhancement Stats]%' },
                            { label: 'Decrease MP Cost by 𝑥% (Only 40% as effective in PvP)', elite: '4% / 5% / 6%', unique: '7% / 8%' },
                            { label: 'Decrease Skill Cooldown by 𝑥% (Only 40% as effective in PvP)', elite: '2.5% / 3% / 3.5%', unique: '4% / 5% / [0.5*Enhancement Stats]%' },
                            { label: 'Increase HP by 𝑥%', elite: '6% / 7% / 8%', unique: '9% / 10%' },
                            { label: 'Increase Physical Defense by 𝑥%', elite: '2.5% / 3% / 3.5%', unique: '4% / 5% / [0.5*Enhancement Stats]%' },
                            { label: 'Increase Magical Defense by 𝑥%', elite: '2.5% / 3% / 3.5%', unique: '4% / 5% / [0.5*Enhancement Stats]%' },
                            { label: 'Decrease Damage from Bosses by 𝑥%', elite: '2.5% / 3% / 3.5%', unique: '4% / 5%' },
                            { label: 'Increase Recovery Item Effectiveness by 𝑥%', elite: '7% / 9% / 11%', unique: '13% / 15%' },
                            { label: 'Decrease Recovery Item Cooldown by 𝑥% (Max 30%)', elite: '6% / 7% / 8%', unique: '9% / 10%' },
                            { label: 'Increase party\'s Damage Reduction by 𝑥%', elite: '6% / 7% / 8%', unique: '9% / 10% / [1*Enhancement Stats]%' },
                            { label: 'Recover party\'s HP by 𝑥% per second (Dungeon Only)', elite: '6% / 7% / 8%', unique: '9% / 10%' },
                            { label: 'Recover party\'s MP by 𝑥% per second (Dungeon Only)', elite: '2.5% / 3% / 3.5%', unique: '4% / 5%' },
                            { label: 'Decrease nearby enemy\'s element resistance by 𝑥', elite: '30 / 35 / 40', unique: '45 / 55 / [5*Enhancement Stats]' }
                        ]
                    }
                },
                pruiout: {
                    img: {
                        primary: [
                            { src: "/images/posdui.png"}
                        ]
                    },
                    content: { en: ["!Pruinaum Outskirts!","[img:img.primary.0]Small filler region that offers new daily quests: Completing Plegas' Gaze / Plegas' Reflection (limited to 1 time per day) gives a material called Artifact Spirit Stone Fragment that serves to further upgrade the Master Artifact by wedging a special socket into it. Plegas' Reflection also serves as an EXP farming dungeon, a better alternative to Trosh's Nest if you have enough power. Theres 2 mandatory tasks in this region: Clear Plegas' Gaze and Plegas' Reflection to clear Quests 1 and 2 of Dr. Pho's Pruinaum Outskirts guide, rewarding you wedges and free stones to socket into your Master Artifact, the stats are near perfect. It's still recommended to do these daily to perfect the socket values."] }
                },
                weaponadvancement: {
                    title: { en: "Weapon Advancement", es: "Avance de Arma", kr: "무기 강화", jp: "武器強化", br: "Aprimoramento de Arma" },
                    content: { en: "For raid weapons starting from Vestige of Soul - Weapon of Requiem, a small icon will appear above the weapon in the character UI, which grants access to the Weapon Advancement quest. This will task you with certain quests to complete in order to enhance the weapon even further."},
                    table: {
                        title: 'Quest List',
                        tabs: [
                            {
                                label: 'Vestige of Soul',
                                columns: [
                                    { key: 'stage',   label: 'Evolution Stage' },
                                    { key: 'quest',   label: 'Quest' },
                                    { key: 'effects', label: 'Advancement Effect(s)' }
                                ],
                                rows: [
                                    { stage: 'Stage 1', quest: 'Clear Pruinaum dungeons 1 times (Raid excluded)', effects: 'Upon successful attack with Special Active skill, 30% chance to activate Light of the Dead (Cooldown: 50 secs) (Dungeon)' },
                                    { stage: 'Stage 2', quest: 'Clear Pruinaum dungeons 2 times (Raid excluded)', effects: 'MP Cost Decrease 5%' },
                                    { stage: 'Stage 3', quest: 'Clear Pruinaum Raid 2 times (Excludes Story Mode)', effects: 'MP Cost Decrease 5% ⟶ 8%\nPhysical/Magical Attack Power +Lv.5' },
                                    { stage: 'Stage 4', quest: 'Clear Pruinaum Raid 3 times (Excludes Story Mode)', effects: 'Physical/Magical Attack Power +Lv.5 ⟶ +Lv.10' },
                                    { stage: 'Stage 5', quest: 'Clear Pruinaum Raid 5 times (Excludes Story Mode)', effects: 'Light of the Dead ⟶ Enhanced Light of the Dead\nAll Skill Damage +10%' }
                                ]
                            },
                            {
                                label: 'Submergence of Abyss',
                                columns: [
                                    { key: 'stage',   label: 'Evolution Stage' },
                                    { key: 'quest',   label: 'Quest' },
                                    { key: 'effects', label: 'Advancement Effect(s)' }
                                ],
                                rows: [
                                    { stage: 'Stage 1', quest: 'Clear Tirnog dungeons 5 times', effects: 'All Skill Damage +10%\nUpon successful attack, 30% chance to activate Abyssal Grasp (Cooldown: 50 secs) (Dungeon)' },
                                    { stage: 'Stage 2', quest: 'Clear Shadow Earl\'s Castle 10 times', effects: 'Physical/Magical Attack Power +Lv.10' },
                                    { stage: 'Stage 3', quest: 'Clear Abyss Raid 5 times (Excludes Story Mode)', effects: 'All Skill Damage +10% ⟶ 15%' },
                                    { stage: 'Stage 4', quest: 'Collect Heart Core Shard 9 times', effects: 'Physical/Magical Attack Power +Lv.10 ⟶ +Lv.15' },
                                    { stage: 'Stage 5', quest: 'Collect Heart Core 4 times', effects: 'Abyssal Grasp ⟶ Merciless Abyssal Grasp\nAll Skill Damage +15% ⟶ +20%\nPhysical/Magical Attack Power +Lv.15 ⟶ +Lv.20' }
                                ]
                            },
                            {
                                label: "Undead Dragon's Will",
                                columns: [
                                    { key: 'stage',   label: 'Evolution Stage' },
                                    { key: 'quest',   label: 'Quest' },
                                    { key: 'effects', label: 'Advancement Effect(s)' }
                                ],
                                rows: [
                                    { stage: 'Stage 1', quest: 'Clear Cornerstone of Prophecy at Difficulty 2 or higher 10 times', effects: 'All Skill Damage +15%\nUpon successful attack, 30% chance to activate Undead Dragon\'s Breath (Cooldown: 50 secs) (Dungeon)' },
                                    { stage: 'Stage 2', quest: 'Clear Nightmare: Reset Room at Difficulty 2 or higher 20 times', effects: 'Physical/Magical Attack Power +Lv.15' },
                                    { stage: 'Stage 3', quest: 'Clear Queen\'s Throne Hall at Difficulty 2 or higher 20 times', effects: 'Physical/Magical Attack Power +Lv.15 ⟶ +Lv.20' },
                                    { stage: 'Stage 4', quest: 'Clear Wilting Tower: Fall at Difficulty 2 or higher 20 times\nCollect 120 Undead Dragon\'s Heart Fragments', effects: 'All Skill Damage +15% ⟶ 20%' },
                                    { stage: 'Stage 5', quest: 'Clear Wilting Tower: Fall at Difficulty 3 10 times\nCollect 240 Undead Dragon\'s Heart Fragments', effects: 'Physical/Magical Attack Power +Lv.20 ⟶ +Lv.25' },
                                    { stage: 'Stage 6', quest: 'Clear Wilting Tower: Flight at Difficulty 3 2 times without any party members dying\nClear Wilting Tower: Fall at Difficulty 3 2 times without any party members dying', effects: 'Undead Dragon\'s Breath ⟶ Undead Dragon\'s Roar' }
                                ]
                            }
                        ]
                    }
                },
                tirnog: {
                    title: { en: "Midgame (Tirnog - Monaterra)" },
                    img: {
                        primary: [
                            { src: "/images/tirnogsdui.png"}
                        ],
                        ico: [
                            { src: "/images/tasma.png", inline: true},
                            { src: "/images/teneaura.png", inline: true},
                            { src: "/images/tenecube.png", inline: true},
                            { src: "/images/teneidscroll.png", inline: true},
                            { src: "/images/teneticket.png", inline: true},
                        ]
                    },
                    content: { en: ["[img:img.primary.0]This region introduces the next armor progression set, Tenebrous Armor, along with its dedicated upgrade materials, [pic:img.ico.1]Tenebrous Aura and [pic:img.ico.0]Tasma Aura.","!Dr. Pho's Guide Rewards!","Clearing quests 1 through 3 of Dr. Pho's Tirnog Guide rewards you with:","-[pic:img.ico.2] Full +10 r18 Tenebrous Armor","-[pic:img.ico.3] 4 Shadow Identification Scrolls","-[pic:img.ico.4] 12 Shadow Effect Stat Choice Tickets","Tenebrous pieces !are unequipable by default! and can only be equipped after using a !Shadow Identification Scroll! on them. After identifying, use the stat choice tickets to set the desired set effects. The stats these tickets provide are fixed to 80% of their maximum possible value, so to max out your stats, you must complete tirnog dungeons once daily to drop additional Tenebrous pieces, then identify them, and extract their useful effects to improve your main armor's rolls. (Refer to Shadow Effect Guide for details)."] }
                },
                shadoweffect: {
                    title: { 
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: "Shadow Effect"
                        }
                    },
                    content: { en: ["Tenebrous Armor can be identified using the Shadow Effect Identification Scroll to grant special Shadow effects. There are 3 lines that can be identified, and once identified, that piece can no longer be identified. Identified Shadow effects can be extracted and stored for later use via Magmelia > Vasili > Effect Storage, allowing you to apply them to the corresponding piece and identification line when desired.","The Following table shows all possible effects.","Note: ◆◇◇, ◆◆◇ and ◆◆◆ refers to the slot the effect uses in each piece of the armor, they're alternatively called line 1, 2 and 3, each armor piece is limited to 1 stat per line."]},
                    table: {
                        nerd: true,
                        title: 'Shadow Effect Stats',
                        labelColumnKey: 'stat',
                        columns: [
                            { key: 'type',  labelKey: 'Type' },
                            { key: 'part',  labelKey: 'Part' },
                            { key: 'stat',  labelKey: 'Stat' },
                            { key: 'values', labelKey: 'Possible Values' }
                        ],
                        rows: [
                            { type: '◆◇◇', part: 'Shared', label: 'All Skill Damage Increase +n%', values: '0.15% / 0.3% / 0.45% / 0.6% / 0.75% / 0.9% / 1.05% / 1.2% / 1.35% / 1.5%' },
                            { type: '◆◇◇', part: 'Shared', label: 'Critical Damage Increase +n%', values: '0.15% / 0.3% / 0.45% / 0.6% / 0.75% / 0.9% / 1.05% / 1.2% / 1.35% / 1.5%' },
                            { type: '◆◇◇', part: 'Shared', label: 'Critical Chance Increase +n%', values: '0.4% / 0.8% / 1.2% / 1.6% / 2% / 2.4% / 2.8% / 3.2% / 3.6% / 4%' },
                            { type: '◆◇◇', part: 'Shared', label: 'Maximize Increase +n%', values: '0.4% / 0.8% / 1.2% / 1.6% / 2% / 2.4% / 2.8% / 3.2% / 3.6% / 4%' },
                            { type: '◆◇◇', part: 'Shared', label: 'All Resistances Increase +n', values: '2 / 4 / 6 / 8 / 10 / 12 / 14 / 16 / 18 / 20' },
                            { type: '◆◇◇', part: 'Shared', label: 'Damage Reduction Increase +n%', values: '0.4% / 0.8% / 1.2% / 1.6% / 2% / 2.4% / 2.8% / 3.2% / 3.6% / 4%' },
                            { type: '◆◇◇', part: 'Shared', label: 'Jump Speed Increase +n%', values: '0.4% / 0.8% / 1.2% / 1.6% / 2% / 2.4% / 2.8% / 3.2% / 3.6% / 4%' },
                            { type: '◆◇◇', part: 'Shared', label: 'Action Speed Increase +n%', values: '0.4% / 0.8% / 1.2% / 1.6% / 2% / 2.4% / 2.8% / 3.2% / 3.6% / 4%' },
                            { type: '◆◇◇', part: 'Shared', label: 'Max MP Increase +n', values: '2 / 4 / 6 / 8 / 10 / 12 / 14 / 16 / 18 / 20' },
                            { type: '◆◆◇', part: 'Top Piece', label: 'Ignore Enemy Physical Defense Increase +n% (Max +20%) (Dungeon)', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Top Piece', label: 'Ignore Enemy Magical Defense Increase +n% (Max +20%) (Dungeon)', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Top Piece', label: 'Damage Increase to Boss Monsters +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Top Piece', label: 'Deal n% of Damage as Continuous Damage for 3 sec. (Dungeon)', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Top Piece', label: 'Damage increase in proportion to HP lost +n% (Dungeon)', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Top Piece', label: 'Adaptation +n% (Dungeon)', values: '0.5% / 1% / 1.5% / 2% / 2.5% / 3% / 3.5% / 4% / 4.5% / 5%' },
                            { type: '◆◆◇', part: 'Top Piece', label: 'Buff - Party Critical Damage Increase +n% (Dungeon)', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Top Piece', label: 'Buff - Party Physical Attack Power Increased by n% per 500K CP (Max 10%) (Dungeon)', values: '0.1% / 0.2% / 0.3% / 0.4% / 0.5% / 0.6% / 0.7% / 0.8% / 0.9% / 1%' },
                            { type: '◆◆◇', part: 'Top Piece', label: 'Buff - Party Magical Attack Power Increased by n% per 500K CP (Max 10%) (Dungeon)', values: '0.1% / 0.2% / 0.3% / 0.4% / 0.5% / 0.6% / 0.7% / 0.8% / 0.9% / 1%' },
                            { type: '◆◆◇', part: 'Bottom Piece', label: 'Physical Defense Increase +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Bottom Piece', label: 'Magical Defense Increase +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Bottom Piece', label: 'Damage Reduction Increase +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Bottom Piece', label: 'HP Increased +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Bottom Piece', label: 'Damage Decrease from Boss Monsters -n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Bottom Piece', label: 'Damage received when 30% HP or less -n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Bottom Piece', label: 'Buff - Party HP Increased by n% per 500K CP (Max 10%) (Dungeon)', values: '0.1% / 0.2% / 0.3% / 0.4% / 0.5% / 0.6% / 0.7% / 0.8% / 0.9% / 1%' },
                            { type: '◆◆◇', part: 'Bottom Piece', label: 'Buff - Party Physical/Magical Defense Increased by n% per 500K CP (Max 10%) (Dungeon)', values: '0.1% / 0.2% / 0.3% / 0.4% / 0.5% / 0.6% / 0.7% / 0.8% / 0.9% / 1%' },
                            { type: '◆◆◇', part: 'Bottom Piece', label: 'Buff - Party Damage Reduction Increase +n% (Dungeon)', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Gloves', label: 'Command Attack Damage Increase +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Gloves', label: 'Active Skill Damage Increase +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Gloves', label: 'Tenacity Skill Damage Increase +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Gloves', label: 'Strength Skill Damage Increase +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Gloves', label: 'Bravery Skill Damage Increase +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Gloves', label: 'Hyperactive Skill Damage Increase +n%', values: '2% / 4% / 6% / 8% / 10% / 12% / 14% / 16% / 18% / 20%' },
                            { type: '◆◆◇', part: 'Gloves', label: 'All Master Skill Damage Increase +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Gloves', label: 'Damage upon attacking an enemy with 50% HP or higher +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Gloves', label: 'Damage upon attacking an enemy with 50% HP or less +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Gloves', label: 'Buff - Party All Skill Damage Increased by n% (Dungeon)', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Shoes', label: 'Skill MP Cost Decrease -n% (Dungeon)', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Shoes', label: 'Awakening Charge Speed Increase / DP Gain +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Shoes', label: 'Action Speed Increased +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Shoes', label: 'Recovery Item Cooldown Decrease -n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Shoes', label: 'Debuff Effect Duration Decrease -n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Shoes', label: 'All Master Skill Cooldown Decrease -n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Shoes', label: 'Critical Chance Increase +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Shoes', label: 'Maximize Increase +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Shoes', label: 'Buff - Party Action Speed Increased by n% (Dungeon)', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◇', part: 'Shoes', label: 'Buff - Party Movement Speed Increased by n% (Dungeon)', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◆', part: 'Shared', label: 'Damage Increased by n% when attacking enemies with HP n% or lower (When same socket is applied, HP condition and Damage Increase stat stacks)', values: '0.2% / 0.4% / 0.6% / 0.8% / 1% / 1.2% / 1.4% / 1.6% / 1.8% / 2%\n2% / 4% / 6% / 8% / 10% / 12% / 14% / 16% / 18% / 20%' },
                            { type: '◆◆◆', part: 'Shared', label: 'When using force skills n% chance of resetting the force skill\'s cooldown (Chance increases when applying the same effects)', values: '0.3% / 0.6% / 0.9% / 1.2% / 1.5% / 1.8% / 2.1% / 2.4% / 2.7% / 3%' },
                            { type: '◆◆◆', part: 'Shared', label: 'Upon using Skill, n% chance to reset cooldown for the Skill used [Excluding Extreme Heavenly Love, Hyperactives, Active Force Skill] (When same socket is applied, chance stacks)', values: '0.3% / 0.6% / 0.9% / 1.2% / 1.5% / 1.8% / 2.1% / 2.4% / 2.7% / 3%' },
                            { type: '◆◆◆', part: 'Shared', label: 'Apply n% All Skill Damage Buff that lasts n sec. every 30 sec. (When same socket is applied, buff duration and increase stat stacks)', values: '0.2% / 0.4% / 0.6% / 0.8% / 1% / 1.2% / 1.4% / 1.6% / 1.8% / 2%\n1 / 1 / 2 / 2 / 3 / 3 / 4 / 4 / 5 / 5' },
                            { type: '◆◆◆', part: 'Shared', label: 'All Skill Damage n% when all resistance combined is more than 1000', values: '0.2% / 0.4% / 0.6% / 0.8% / 1% / 1.2% / 1.4% / 1.6% / 1.8% / 2%' },
                            { type: '◆◆◆', part: 'Shared', label: 'Upon using Master Skill, Allies\' specific resources (NF/Cannon Ball/Energy/Mutation Point/Combination Gauge/Power Gauge/Sentimental Point/Obsidian) is recovered by n% (Cooldown: 30 sec.) (When same socket is applied, recovery stat stacks)', values: '2.5% / 5% / 7.5% / 10% / 12.5% / 15% / 17.5% / 20% / 22.5% / 25%' },
                            { type: '◆◆◆', part: 'Shared', label: 'Upon using Force Active Skill, create an Area that reduces damage received by n% for a very short duration (Cooldown: 5 sec.) (When same socket is applied, damage reduction stat stacks)', values: '2% / 4% / 6% / 8% / 10% / 12% / 14% / 16% / 18% / 20%' },
                            { type: '◆◆◆', part: 'Shared', label: 'Upon awakening, create a barrier with n% of Max HP. Recover HP/MP by n% every 3 sec. when the barrier is up (Cooldown: 20 sec.) (When same socket is applied, barrier HP and recovery stat stacks)', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%\n1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                            { type: '◆◆◆', part: 'Shared', label: 'Transcendence Skill Slot Enhance effect increase by n% and buff duration increase by n sec. (When same socket is applied, duration and damage stacks)', values: '0.2% / 0.4% / 0.6% / 0.8% / 1% / 1.2% / 1.4% / 1.6% / 1.8% / 2%\n0.3 / 0.6 / 0.9 / 1.2 / 1.5 / 1.8 / 2.1 / 2.4 / 2.7 / 3' },
                            { type: '◆◆◆', part: 'Shared', label: 'Upon using Hyperactive skill, gain buff that increases skill cooldown acceleration by n times for n sec. (When same socket is applied, buff duration and skill acceleration stat stacks)', values: '1.5 / 3 / 4.5 / 6 / 7.5 / 9 / 10.5 / 12 / 13.5 / 15\n1.005 / 1.01 / 1.015 / 1.02 / 1.025 / 1.03 / 1.035 / 1.04 / 1.045 / 1.05' }
                        ],
                        simpleTable: {
                            title: {en: "Desired Shadow Effect Stats"},
                            labelColumnKey: 'stat',
                            columns: [
                                { key: 'type',  labelKey: 'Type' },
                                { key: 'part',  labelKey: 'Part' },
                                { key: 'stat',  labelKey: 'Stat' },
                                { key: 'values', labelKey: 'Possible Values' }
                            ],
                            rows: [
                                { type: '◆◇◇', part: 'Shared', label: 'All Skill Damage Increase +n%', values: '0.15% / 0.3% / 0.45% / 0.6% / 0.75% / 0.9% / 1.05% / 1.2% / 1.35% / 1.5%' },
                                { type: '◆◆◇', part: 'Top Piece', label: 'Deal n% of Damage as Continuous Damage for 3 sec. (Dungeon)', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                                { type: '◆◆◇', part: 'Bottom Piece', label: 'Any (Not important)', values: '-' },    
                                { type: '◆◆◇', part: 'Gloves', label: 'Strength or Bravery Skill Damage Increase +n%', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                                { type: '◆◆◇', part: 'Shoes', label: 'Skill MP Cost Decrease -n% (Dungeon)', values: '1% / 2% / 3% / 4% / 5% / 6% / 7% / 8% / 9% / 10%' },
                                { type: '◆◆◆', part: 'Shared', label: 'Damage Increased by n% when attacking enemies with HP n% or lower (When same socket is applied, HP condition and Damage Increase stat stacks)', values: 'DMG: 0.2% / 0.4% / 0.6% / 0.8% / 1% / 1.2% / 1.4% / 1.6% / 1.8% / 2%\n HP: 2% / 4% / 6% / 8% / 10% / 12% / 14% / 16% / 18% / 20%' },
                                {label: 'Alternatively (If your character benefits out of reset stat):'},
                                { type: '◆◆◆', part: 'Shared', label: 'Upon using Skill, n% chance to reset cooldown for the Skill used [Excluding Extreme Heavenly Love, Hyperactives, Active Force Skill] (When same socket is applied, chance stacks)', values: '0.3% / 0.6% / 0.9% / 1.2% / 1.5% / 1.8% / 2.1% / 2.4% / 2.7% / 3%' },
                            ],
                        },
                    },
                    content2 :{
                        en: ["There are 3 Set Effect, when all ◆◆◆ (Line 3) Shadow Effects are set, if they're all stats that share set effect, the tenebrous armor set effect will be activated, otherwise if 1 or more line 3 stats have a different set effect bonus, the set effect won't activate."]
                    },
                    table2: {
                        title: 'Set Effects',
                        columns: [
                            { key: 'category', label: 'Set Category' },
                            { key: 'socket',   label: 'Set Effect' },
                            { key: 'effect',   label: 'Effect' }
                        ],
                        rowGroups: [
                            {
                                label: 'Attack',
                                range: '-4 ea\n+5% Physical Attack Power\n+5% Magical Attack Power\nAdaptation +2%',
                                rows: [
                                    { label: 'Damage Increase by n% when attacking enemies with HP n% or lower (When same socket is applied, HP condition and Damage Increase stat stacks)' },
                                    { label: 'Apply +n% All Skill Damage Buff that lasts n sec. every 30 sec. (When same socket is applied, buff duration and increase stat stacks)' },
                                    { label: 'All Skill Damage +n% when all resistance combined is more than 1000' },
                                    { label: 'Transcendence Skill Slot Enhance effect increase by n% and buff duration increase by n sec. (When same socket is applied, duration and damage stacks)' }
                                ]
                            },
                            {
                                label: 'Cooldown',
                                range: '-4 ea\nAdaptation +2%\nSkill Cooldown Reset Chance +8%',
                                rows: [
                                    { label: 'Upon using Force Active Skill, n% chance to reset cooldown for the Force Active Skill used (When same socket is applied, chance stacks)' },
                                    { label: 'Upon using skill, 8% chance to reset cooldown for the skill used [Bond Skill, Hyperactive, Common Force Excluded] (When same socket is applied, chance stacks)' },
                                    { label: 'Upon using Skill, n% chance to reset cooldown for the Skill used [Exclude Bond Skill, Hyperactives, Active Force Skill] (When same socket is applied, chance stacks)' },
                                    { label: 'Upon using Hyperactive skill, gain buff that increases skill cooldown acceleration by n times for n sec. (When same socket is applied, buff duration and skill acceleration stat stacks)' }
                                ]
                            },
                            {
                                label: 'Protect',
                                range: '-4 ea\nAll Skill Damage +7%\nAdaptation +2%',
                                rows: [
                                    { label: 'Upon awakening, create a barrier with n% of Max HP. Recover HP/MP by n% every 3 sec. when the barrier is up (Cooldown: 20 sec.) (When same socket is applied, barrier HP and recovery stat stacks)' },
                                    { label: 'Upon using Force Active Skill, create an area that reduces damage received by n% for a very short duration (Cooldown: 5 sec.) (When same socket is applied, damage reduction stat stacks)' },
                                    { label: 'Upon using Master Skill, Allies\' specific resources (NF/Cannon Ball/Energy/Mutation Point/Combination Gauge/Power Gauge/Sentimental Point/Obsidian) is recovered by n% (Cooldown: 30 sec.) (When same socket is applied, recovery stat stacks)' }
                                ]
                            }
                        ]
                    },
                    extraction: {
                        title: {
                            en: "Extraction"
                        },
                        content: {
                            en: ["While extracting Tenebrous Armor effects, you may use additional materials to modify the chance of the desired effects being extracted.","You cannot extract Tenebrous Armor effects, if the equipment is +9 or higher enhancement level or has a reforge stage 12 or higher.","The equipment piece after extraction is deleted and cannot be restored.","When selecting the chance of your desired effect, the total sum of the chances must be 100% before you are able to extract anything.","Only the extracted effect without its value will be stored."]
                        },
                        table: {
                            title: 'Operation Cost',
                            labelColumnKey: 'operation',
                            columns: [
                                { key: 'operation',   label: 'Operation' },
                                { key: 'ed',          label: 'ED' },
                                { key: 'magicCrystal', label: 'Magic Crystal' },
                                { key: 'tenebrousAura', label: 'Tenebrous Aura' },
                                { key: 'tasmaAura',   label: 'Tasma Aura' }
                            ],
                            rows: [
                                { label: 'Base',        ed: '200,000', magicCrystal: '100', tenebrousAura: '10', tasmaAura: '200' },
                                { label: '-1% or +1%',  ed: '20,000',  magicCrystal: '100', tenebrousAura: '1',  tasmaAura: '20' }
                            ]
                        }
                    },
                    application: {
                        title: {
                            en: "Application"
                        },
                        content: {
                            en: ["The stored Shadow Effects can be applied to Tenebrous Armor pieces. Once the effect is applied to the equipment piece, the effect from the storage will be deleted. When applying the same Shadow Effect, the value will be overwritten by new one."]
                        }
                    }
                },
                reforge: {
                    title: {
                        en: "Reforge"
                    },
                    content: {
                        en: ["Reforge is a System available for Amethystine Prophecy and following armors, it can be done by talking to the Blacksmith in Elrianode or later towns. In this system, you are able to reforge each armor piece for additional effects, including various stats (see below) for a total of up to 21 times. Only specific stages will grant special benefits, while other stages merely raise the equipment piece's base stats slightly, similar to regular enhancement.","The reforge success rate naturally goes down after every stage reached. However, unlike regular equipment enhancing, reforging cannot downgrade nor reset from your current stage, and every time you fail to reforge, a progress bar will fill up that guarantees success once it is filled to 100%, should you not yet have succeeded by that point.","Freshly obtained pieces have 100% reforge durability and the durability decreases by 1% each time you attempt to reforge (Reforge durability can be seen in the item tooltip below item durability). When an armor piece reaches 0% reforge durability, it cannot be reforged anymore. However, you can recover reforge durability by using Chlorite Seed (5%) which can be obtained from dungeon drops, or by using Blessed Chlorite Seed (10%) which can be purchased from Cash Shop."],
                    },
                    table: {
                        title: 'Refinement Stages',
                        tabs: [
                            {
                                label: 'Amethystine Prophecy',
                                columns: [
                                    { key: 'stage',        label: 'Stage' },
                                    { key: 'glaciem',      label: 'Glaciem' },
                                    { key: 'amethyst',     label: 'Spectral Amethyst' },
                                    { key: 'crystals',     label: 'Magic Crystals' },
                                    { key: 'ed',           label: 'ED' },
                                    { key: 'effects',      label: 'Effects' },
                                    { key: 'successRate',  label: 'Success Rate' }
                                ],
                                rows: [
                                    { stage: '0 → 1',  glaciem: '2,000', amethyst: '3', crystals: '100', ed: '300,000', effects: '-', successRate: '50%' },
                                    { stage: '1 → 2',  glaciem: '2,000', amethyst: '3', crystals: '100', ed: '300,000', effects: '-', successRate: '50%' },
                                    { stage: '2 → 3',  glaciem: '2,000', amethyst: '3', crystals: '100', ed: '300,000', effects: 'Critical Damage +3%', successRate: '50%' },
                                    { stage: '3 → 4',  glaciem: '2,000', amethyst: '3', crystals: '100', ed: '300,000', effects: '-', successRate: '50%' },
                                    { stage: '4 → 5',  glaciem: '2,000', amethyst: '3', crystals: '100', ed: '300,000', effects: '-', successRate: '50%' },
                                    { stage: '5 → 6',  glaciem: '2,000', amethyst: '3', crystals: '100', ed: '300,000', effects: 'Active/Tenacity/Strength/Bravery\nSkill Damage Increase +3%', gauge: '-', successRate: '50%' },
                                    { stage: '6 → 7',  glaciem: '2,000', amethyst: '3', crystals: '100', ed: '300,000', effects: '-', successRate: '50%' },
                                    { stage: '7 → 8',  glaciem: '2,000', amethyst: '3', crystals: '100', ed: '300,000', effects: '-', successRate: '50%' },
                                    { stage: '8 → 9',  glaciem: '2,000', amethyst: '3', crystals: '100', ed: '300,000', effects: 'Critical Damage +3%', successRate: '50%' },
                                    { stage: '9 → 10', glaciem: '4,000', amethyst: '6', crystals: '200', ed: '900,000', effects: '-', successRate: '50%' },
                                    { stage: '10 → 11', glaciem: '4,000', amethyst: '6', crystals: '200', ed: '900,000', effects: '-', successRate: '50%' },
                                    { stage: '11 → 12', glaciem: '4,000', amethyst: '6', crystals: '200', ed: '900,000', effects: 'Active/Tenacity/Strength/Bravery\nSkill Damage Increase +4%', successRate: '50%' },
                                    { stage: '12 → 13', glaciem: '4,000', amethyst: '6', crystals: '200', ed: '900,000', effects: '-', successRate: '50%' },
                                    { stage: '13 → 14', glaciem: '4,000', amethyst: '6', crystals: '200', ed: '900,000', effects: '-', gauge: '-', successRate: '50%' },
                                    { stage: '14 → 15', glaciem: '4,000', amethyst: '6', crystals: '200', ed: '900,000', effects: 'Adaptation +1%', gauge: '-', successRate: '50%' },
                                    { stage: '15 → 16', glaciem: '6,000', amethyst: '9', crystals: '300', ed: '1,800,000', effects: '-', gauge: '-', successRate: '50%' },
                                    { stage: '16 → 17', glaciem: '6,000', amethyst: '9', crystals: '300', ed: '1,800,000', effects: '-', gauge: '-', successRate: '14.286%' },
                                    { stage: '17 → 18', glaciem: '6,000', amethyst: '9', crystals: '300', ed: '1,800,000', effects: 'Critical Damage +3%', gauge: '-', successRate: '11.111%' },
                                    { stage: '18 → 19', glaciem: '6,000', amethyst: '9', crystals: '300', ed: '1,800,000', effects: '-', gauge: '-', successRate: '9.091%' },
                                    { stage: '19 → 20', glaciem: '6,000', amethyst: '9', crystals: '300', ed: '1,800,000', effects: '-', gauge: '-', successRate: '7.691%' },
                                    { stage: '20 → 21', glaciem: '6,000', amethyst: '9', crystals: '300', ed: '1,800,000', effects: '+3% Physical Attack Power\n+3% Magical Attack Power', gauge: '-', successRate: '4%' }
                                ]
                            },
                            {
                                label: 'Tenebrous',
                                columns: [
                                    { key: 'stage',        label: 'Stage' },
                                    { key: 'tasma',        label: 'Tasma Aura' },
                                    { key: 'tenebrous',    label: 'Tenebrous Aura' },
                                    { key: 'crystals',     label: 'Magic Crystals' },
                                    { key: 'ed',           label: 'ED' },
                                    { key: 'effects',      label: 'Effects' },
                                    { key: 'successRate',  label: 'Success Rate' }
                                ],
                                rows: [
                                    { stage: '0 → 1',  tasma: '2,000', tenebrous: '15', crystals: '100', ed: '300,000', effects: '-', gauge: '-', successRate: '50%' },
                                    { stage: '1 → 2',  tasma: '2,000', tenebrous: '15', crystals: '100', ed: '300,000', effects: '-', gauge: '-', successRate: '33.333%' },
                                    { stage: '2 → 3',  tasma: '2,000', tenebrous: '15', crystals: '100', ed: '300,000', effects: 'Critical Damage +3%', gauge: '-', successRate: '20%' },
                                    { stage: '3 → 4',  tasma: '2,000', tenebrous: '15', crystals: '100', ed: '300,000', effects: '-', gauge: '-', successRate: '50%' },
                                    { stage: '4 → 5',  tasma: '2,000', tenebrous: '15', crystals: '100', ed: '300,000', effects: '-', gauge: '-', successRate: '33.333%' },
                                    { stage: '5 → 6',  tasma: '2,000', tenebrous: '15', crystals: '100', ed: '300,000', effects: 'Active/Tenacity/Strength/Bravery\nSkill Damage Increase +3%', gauge: '-', successRate: '20%' },
                                    { stage: '6 → 7',  tasma: '2,000', tenebrous: '15', crystals: '100', ed: '300,000', effects: '-', gauge: '-', successRate: '50%' },
                                    { stage: '7 → 8',  tasma: '2,000', tenebrous: '15', crystals: '100', ed: '300,000', effects: '-', gauge: '-', successRate: '20%' },
                                    { stage: '8 → 9',  tasma: '4,000', tenebrous: '15', crystals: '100', ed: '300,000', effects: 'Critical Damage +3%', gauge: '-', successRate: '14.286%' },
                                    { stage: '9 → 10', tasma: '4,000', tenebrous: '30', crystals: '200', ed: '900,000', effects: '-', gauge: '-', successRate: '33.333%' },
                                    { stage: '10 → 11', tasma: '4,000', tenebrous: '30', crystals: '200', ed: '900,000', effects: '-', gauge: '-', successRate: '20%' },
                                    { stage: '11 → 12', tasma: '4,000', tenebrous: '30', crystals: '200', ed: '900,000', effects: 'Active/Tenacity/Strength/Bravery\nSkill Damage Increase +3%', gauge: '-', successRate: '14.286%' },
                                    { stage: '12 → 13', tasma: '4,000', tenebrous: '30', crystals: '200', ed: '900,000', effects: '-', gauge: '-', successRate: '14.286%' },
                                    { stage: '13 → 14', tasma: '4,000', tenebrous: '30', crystals: '200', ed: '900,000', effects: '-', gauge: '-', successRate: '10%' },
                                    { stage: '14 → 15', tasma: '4,000', tenebrous: '30', crystals: '200', ed: '900,000', effects: '+2% Physical Attack Power\n+2% Magical Attack Power', gauge: '-', successRate: '7.692%' },
                                    { stage: '15 → 16', tasma: '6,000', tenebrous: '45', crystals: '300', ed: '1,800,000', effects: '-', gauge: '-', successRate: '7.692%' },
                                    { stage: '16 → 17', tasma: '6,000', tenebrous: '45', crystals: '300', ed: '1,800,000', effects: '-', gauge: '-', successRate: '3.704%' },
                                    { stage: '17 → 18', tasma: '6,000', tenebrous: '45', crystals: '300', ed: '1,800,000', effects: 'Active/Tenacity/Strength/Bravery\nSkill Damage Increase +4%', gauge: '-', successRate: '1.887%' },
                                    { stage: '18 → 19', tasma: '6,000', tenebrous: '45', crystals: '300', ed: '1,800,000', effects: '-', gauge: '-', successRate: '7.692%' },
                                    { stage: '19 → 20', tasma: '6,000', tenebrous: '45', crystals: '300', ed: '1,800,000', effects: '-', gauge: '-', successRate: '2.941%' },
                                    { stage: '20 → 21', tasma: '6,000', tenebrous: '45', crystals: '300', ed: '1,800,000', effects: 'Adaptation +2% (Dungeon)', gauge: '-', successRate: '1.667%' }
                                ]
                            },
                            {
                                label: 'Exascale',
                                columns: [
                                    { key: 'stage',        label: 'Stage' },
                                    { key: 'zetrium',      label: 'Zetrium Steel' },
                                    { key: 'exikel',       label: 'Refined Exikel' },
                                    { key: 'crystals',     label: 'Magic Crystals' },
                                    { key: 'ed',           label: 'ED' },
                                    { key: 'effects',      label: 'Effects' },
                                    { key: 'successRate',  label: 'Success Rate' }
                                ],
                                rows: [
                                    { stage: '0 → 1',  zetrium: '2,000', exikel: '20', crystals: '100', ed: '300,000', effects: '-', gauge: '-', successRate: '20%' },
                                    { stage: '1 → 2',  zetrium: '2,000', exikel: '20', crystals: '100', ed: '300,000', effects: '-', gauge: '-', successRate: '10%' },
                                    { stage: '2 → 3',  zetrium: '2,000', exikel: '20', crystals: '100', ed: '300,000', effects: 'Critical Damage +3%', gauge: '-', successRate: '6.667%' },
                                    { stage: '3 → 4',  zetrium: '2,000', exikel: '20', crystals: '100', ed: '300,000', effects: '-', gauge: '-', successRate: '20%' },
                                    { stage: '4 → 5',  zetrium: '2,000', exikel: '20', crystals: '100', ed: '300,000', effects: '-', gauge: '-', successRate: '10%' },
                                    { stage: '5 → 6',  zetrium: '2,000', exikel: '20', crystals: '100', ed: '300,000', effects: 'Active/Tenacity/Strength/Bravery\nSkill Damage Increase +3%', gauge: '-', successRate: '6.667%' },
                                    { stage: '6 → 7',  zetrium: '2,000', exikel: '20', crystals: '100', ed: '300,000', effects: '-', gauge: '-', successRate: '20%' },
                                    { stage: '7 → 8',  zetrium: '2,000', exikel: '20', crystals: '100', ed: '300,000', effects: '-', gauge: '-', successRate: '6.667%' },
                                    { stage: '8 → 9',  zetrium: '2,000', exikel: '20', crystals: '100', ed: '300,000', effects: 'Critical Damage +3%', gauge: '-', successRate: '5%' },
                                    { stage: '9 → 10', zetrium: '4,000', exikel: '40', crystals: '200', ed: '900,000', effects: '-', gauge: '-', successRate: '10%' },
                                    { stage: '10 → 11', zetrium: '4,000', exikel: '40', crystals: '200', ed: '900,000', effects: '-', gauge: '-', successRate: '6.667%' },
                                    { stage: '11 → 12', zetrium: '4,000', exikel: '40', crystals: '200', ed: '900,000', effects: 'Active/Tenacity/Strength/Bravery\nSkill Damage Increase +3%', gauge: '-', successRate: '5%' },
                                    { stage: '12 → 13', zetrium: '4,000', exikel: '40', crystals: '200', ed: '900,000', effects: '-', gauge: '-', successRate: '5%' },
                                    { stage: '13 → 14', zetrium: '4,000', exikel: '40', crystals: '200', ed: '900,000', effects: '-', gauge: '-', successRate: '3.333%' },
                                    { stage: '14 → 15', zetrium: '4,000', exikel: '40', crystals: '200', ed: '900,000', effects: 'Physical Attack Power +2%\nMagical Attack Power +2%', gauge: '-', successRate: '2.5%' },
                                    { stage: '15 → 16', zetrium: '6,000', exikel: '60', crystals: '300', ed: '1,800,000', effects: '-', gauge: '-', successRate: '2.5%' },
                                    { stage: '16 → 17', zetrium: '6,000', exikel: '60', crystals: '300', ed: '1,800,000', effects: '-', gauge: '-', successRate: '1.25%' },
                                    { stage: '17 → 18', zetrium: '6,000', exikel: '60', crystals: '300', ed: '1,800,000', effects: 'Active/Tenacity/Strength/Bravery\nSkill Damage Increase +4%', gauge: '-', successRate: '0.625%' },
                                    { stage: '18 → 19', zetrium: '6,000', exikel: '60', crystals: '300', ed: '1,800,000', effects: '-', gauge: '-', successRate: '2.5%' },
                                    { stage: '19 → 20', zetrium: '6,000', exikel: '60', crystals: '300', ed: '1,800,000', effects: '-', gauge: '-', successRate: '0.833%' },
                                    { stage: '20 → 21', zetrium: '6,000', exikel: '60', crystals: '300', ed: '1,800,000', effects: 'Adaptation +2% (Dungeon)', gauge: '-', successRate: '0.416%' }
                                ]
                            },
                            {
                                label: 'Nebulonsuit',
                                columns: [
                                    { key: 'stage',        label: 'Stage' },
                                    { key: 'methane',      label: 'Methane Ampoule' },
                                    { key: 'metholone',       label: 'Metholone' },
                                    { key: 'crystals',     label: 'Magic Crystals' },
                                    { key: 'ed',           label: 'ED' },
                                    { key: 'effects',      label: 'Effects' },
                                    { key: 'successRate',  label: 'Success Rate' },
                                ],
                                rows: [
                                    { stage: '0 → 1',  metholone: '2,000', methane: '20', crystals: '100', ed: '300,000', effects: '',  successRate: '20%' },
                                    { stage: '1 → 2',  metholone: '2,000', methane: '20', crystals: '100', ed: '300,000', effects: '',  successRate: '10%' },
                                    { stage: '2 → 3',  metholone: '2,000', methane: '20', crystals: '100', ed: '300,000', effects: 'Critical Damage +3%', successRate: '6.667%' },
                                    { stage: '3 → 4',  metholone: '2,000', methane: '20', crystals: '100', ed: '300,000', effects: '', successRate: '20%' },
                                    { stage: '4 → 5',  metholone: '2,000', methane: '20', crystals: '100', ed: '300,000', effects: '', successRate: '10%' },
                                    { stage: '5 → 6',  metholone: '2,000', methane: '20', crystals: '100', ed: '300,000', effects: 'Active/Tenacity/Strength/Bravery\nSkill Damage Increase +3%', successRate: '6.667%' },
                                    { stage: '6 → 7',  metholone: '2,000', methane: '20', crystals: '100', ed: '300,000', effects: '', successRate: '20%' },
                                    { stage: '7 → 8',  metholone: '2,000', methane: '20', crystals: '100', ed: '300,000', effects: '', successRate: '6.667%' },
                                    { stage: '8 → 9',  metholone: '2,000', methane: '20', crystals: '100', ed: '300,000', effects: 'Physical Attack Power +3%\nMagical Attack Power +3%', successRate: '5%' },
                                    { stage: '9 → 10', metholone: '4,000', methane: '40', crystals: '200', ed: '900,000', effects: '', successRate: '10%' },
                                    { stage: '10 → 11', metholone: '4,000', methane: '40', crystals: '200', ed: '900,000', effects: '', successRate: '6.667%' },
                                    { stage: '11 → 12', metholone: '4,000', methane: '40', crystals: '200', ed: '900,000', effects: 'Active/Tenacity/Strength/Bravery\nSkill Damage Increase +3%', successRate: '5%' },
                                    { stage: '12 → 13', metholone: '4,000', methane: '40', crystals: '200', ed: '900,000', effects: '', successRate: '5%' },
                                    { stage: '13 → 14', metholone: '4,000', methane: '40', crystals: '200', ed: '900,000', effects: '', successRate: '3.333%' },
                                    { stage: '14 → 15', metholone: '4,000', methane: '40', crystals: '200', ed: '900,000', effects: 'Adaptation +2%', successRate: '2.5%' },
                                    { stage: '15 → 16', metholone: '6,000', methane: '60', crystals: '300', ed: '1,800,000', effects: '', successRate: '2.5%' },
                                    { stage: '16 → 17', metholone: '6,000', methane: '60', crystals: '300', ed: '1,800,000', effects: '', successRate: '1.25%' },
                                    { stage: '17 → 18', metholone: '6,000', methane: '60', crystals: '300', ed: '1,800,000', effects: 'Active/Tenacity/Strength/Bravery\nSkill Damage Increase +4%', successRate: '0.625%' },
                                    { stage: '18 → 19', metholone: '6,000', methane: '60', crystals: '300', ed: '1,800,000', effects: '', gauge: '-', successRate: '2.5%' },
                                    { stage: '19 → 20', metholone: '6,000', methane: '60', crystals: '300', ed: '1,800,000', effects: '', gauge: '-', successRate: '0.833%' },
                                    { stage: '20 → 21', metholone: '6,000', methane: '60', crystals: '300', ed: '1,800,000', effects: 'Hyper Adaptation +0.5%', gauge: '-', successRate: '0.416%' },
                                    { stage: 'Cumulative'},
                                    { stage: '', metholone: '5,840,000', methane: '58,400', crystals: '292,000', ed: '1,681,500,000\n1,513,350,000 with Blacksmith Lv.10', effects: '', gauge: '', successRate: '' }
                                ]
                            }
                        ]
                    },
                    transfer: {
                        title: {
                            en: "Transfer System"
                        },
                        content: {
                            en: ["You are able to transfer the reforge progress for selected armor via Magmelia > Vasili > Reforge Transfer or Camp: Steel Wall > Haivan > Reforge Transfer, to transfer, the base armor piece needs to be at least reforge 18 stage or higher to be eligible for transfer and can only be done on the same armor pieces, but you have to keep some things in mind:","Reforge progress can only be transfered by using either Normal or Special transfer, Reforge progress will be reset on the Armor piece used for the transfer, Enhancement Level of Armor piece used for transfer will not reset and lastly: After using the transfer, Transferred Reforge armor piece reforge stage will decrease by 6 stages. (Example: Tenebrous Reforge level 21 will go down to Exascale Reforge level 15)","The elegible options for transfer are:","Amethystine Prophecy Armor → Tenebrous Armor","Tenebrous Armor → Exascale Armor","Exascale Armor → Metholon Armor"]
                        },
                        table: {
                            title: 'Details',
                            tabs: [
                                {
                                    label: 'All',
                                    columns: [
                                        { key: 'stage',          label: 'Reforge Stage' },
                                        { key: 'ed',             label: 'ED' },
                                        { key: 'crystals',       label: 'Magic Crystal' },
                                        { key: 'tenebrous',      label: 'Normal Transfer' },
                                        { key: 'tasma',          label: 'Normal Transfer' },
                                        { key: 'specialTransfer', label: 'Special Transfer\nRefinement Level Transfer Coupon' }
                                    ],
                                    rows: [
                                        { stage: '18', ed: '10,000,000', crystals: '1250', tenebrous: '1000', tasma: '8000', normalTransfer: '-', specialTransfer: '1' },
                                        { stage: '19', ed: '12,500,000', crystals: '1250', tenebrous: '1250',   tasma: '16000', normalTransfer: '-', specialTransfer: '2' },
                                        { stage: '20', ed: '12,500,000', crystals: '1250', tenebrous: '1250',   tasma: '16000', normalTransfer: '-', specialTransfer: '3' },
                                        { stage: '21', ed: '30,000,000', crystals: '3000', tenebrous: '3000',   tasma: '20000', normalTransfer: '-', specialTransfer: '4' }
                                    ]
                                },
                                /*
                                {
                                    label: 'Tenebrous to Exascale',
                                    columns: [
                                        { key: 'stage',          label: 'Reforge Stage' },
                                        { key: 'ed',             label: 'ED' },
                                        { key: 'crystals',       label: 'Magic Crystal' },
                                        { key: 'exikel',         label: 'Normal Transfer\nRefined Exikel' },
                                        { key: 'zetrium',        label: 'Normal Transfer\nZetrium Steel' },
                                        { key: 'specialTransfer', label: 'Special Transfer\nRefinement Level Transfer Coupon' }
                                    ],
                                    rows: [
                                        { stage: '18', ed: '10,000,000', crystals: '1250', exikel: '1000', zetrium: '8000', normalTransfer: '-', specialTransfer: '1' },
                                        { stage: '19', ed: '12,500,000', crystals: '1250', exikel: '1250', zetrium: '16000', normalTransfer: '-', specialTransfer: '2' },
                                        { stage: '20', ed: '12,500,000', crystals: '1250', exikel: '1250', zetrium: '16000', normalTransfer: '-', specialTransfer: '3' },
                                        { stage: '21', ed: '30,000,000', crystals: '3000', exikel: '3000',    zetrium: '20000', normalTransfer: '-', specialTransfer: '4' }
                                    ]
                                },
                                {
                                    label: 'Exascale to Nebulonsuit',
                                    columns: [
                                        { key: 'stage',          label: 'Reforge Stage' },
                                        { key: 'ed',             label: 'ED' },
                                        { key: 'crystals',       label: 'Magic Crystal' },
                                        { key: 'methane',         label: 'Normal Transfer\nMethane Ampoule' },
                                        { key: 'metholone',        label: 'Normal Transfer\nMetholone' },
                                        { key: 'specialTransfer', label: 'Special Transfer\nRefinement Level Transfer Coupon' }
                                    ],
                                    rows: [
                                        { stage: '18', ed: '10,000,000', crystals: '1250', methane: '1000', metholone: '8000', normalTransfer: '-', specialTransfer: '1' },
                                        { stage: '19', ed: '12,500,000', crystals: '1250', methane: '1250', metholone: '16000', normalTransfer: '-', specialTransfer: '2' },
                                        { stage: '20', ed: '12,500,000', crystals: '1250', methane: '1250', metholone: '16000', normalTransfer: '-', specialTransfer: '3' },
                                        { stage: '21', ed: '30,000,000', crystals: '3000', methane: '3000', metholone: '20000', normalTransfer: '-', specialTransfer: '4' }
                                    ]
                                }*/
                            ]
                        }
                    }
                }
            },
            notices: {
                boss_freezing: { en: "Bosses are freezable 1 time each 60 seconds (refreshed on phase clear) *", es: "Los jefes se pueden congelar 1 vez cada 60 segundos (se refresca al limpiar la fase) *", kr: "보스는 60초마다 1회 얼릴 수 있습니다(페이즈 클리어 시 갱신) *", jp: "ボスは60秒ごとに1回凍結可能（フェーズクリアでリフレッシュ）*", br: "Chefes podem ser congelados 1 vez a cada 60 segundos (recarregado ao limpar a fase) *" },
                imprint_access: { en: "To access this system, go to Asella (Camp: Aurora) or Vasili/Chief Betty (Magmelia) → Imprint, Each change costs 200,000 ED for Refined Stones, and 1,600,000 for Shining Stones, as other systems, if you roll, as long as you dont apply it, you can keep your previous values. *", es: "Para acceder a este sistema, ve a Asella (Campamento: Aurora) o Vasili/Jefa Betty (Magmelia) → Impronta, cada cambio cuesta 200,000 ED por Piedras Refinadas y 1,600,000 por Piedras Brillantes, como otros sistemas, si tiras, mientras no lo apliques, puedes mantener tus valores anteriores. *", kr: "이 시스템에 액세스하려면 Asella(Camp: Aurora) 또는 Vasili/Chief Betty(Magmelia) → Imprint로 이동하세요. 변경할 때마다 정제된 돌은 200,000 ED, 빛나는 돌은 1,600,000 ED가 필요합니다. 다른 시스템과 마찬가지로 롤을 하면 적용하지 않는 한 이전 값을 유지할 수 있습니다. *", jp: "このシステムにアクセスするには、Asella（キャンプ：オーロラ）またはVasili/Chief Betty（Magmelia）→ Imprintに移動します。変更ごとに、精製石には200,000ED、輝く石には1,600,000EDが必要です。他のシステムと同様に、ロールすると、適用しない限り、以前の値を保持できます。*", br: "Para acessar este sistema, vá para Asella (Acampamento: Aurora) ou Vasili/Chefe Betty (Magmelia) → Impressão, Cada mudança custa 200.000 ED por Pedras Refinadas e 1.600.000 por Pedras Brilhantes, como outros sistemas, se você rolar, desde que não aplique, você pode manter seus valores anteriores. *" }
            }
        },
        stage5: {
            title: { en: "Stage 5", es: "Etapa 5", kr: "5단계", jp: "ステージ5", br: "Estágio 5" },
            stage5_title: { en: "Abyss and Monaterra", es: "El Abismo y Monaterra", kr: "", jp: "", br: "" },
            contents: { en: "List of Content", es: "Lista de Contenido", kr: "콘텐츠 목록", jp: "コンテンツ一覧", br: "Lista de Conteúdo" },
            content_sunken: { en: "Sunken Holy Ground", es: "Terreno Sagrado Hundido", kr: "가라앉은 성스러운 땅", jp: "沈んだ聖地", br: "Terreno Sagrado Afundado" },
            sections: {
                // ABYSS RAID
                abyss_intro: {
                    content: {
                        en: ["!Unlocking Abyss Raid!","[img:img.primary.0]","","The raid consists of 4 different dungeons that offer the following key rewards:[pic:img.primary.1]<ul><li>!Accessories!: The 3 new accessories Phantom Crest, Abyssal Incense and Swirling Phantasma serve as official replacements for the Rosso Raid accessory set. These accessories can be obtained either via drop when completing Sunken Holy Ground / Blooming Mineral Field, or exchanging them for 83 Purifiers in Blacksmith NPC.</li>","<li>!Weapon!: Clearing Abyss raid dungeons increases the cube drop gauge. Upon clearing Birth of Origin with 100% drop gauge you will obtain a cube that lets you obtain either Phantom Crest accessory or Submergence of Abyss weapon. Just like previous raids, !Dr. Pho's Abyss Guide! will provide you with a !+10 Submergence of Abyss! upon clearing Birth of Origin 5 times.</li><li>^Submergence of Abyss also has stages, refer to the !Weapon Advancement System! Guide for details.^</li></ul>","This raid also lets you obtain a title that replaces Black and White, called {{https://cobodex.eu/en/title/2210|Natural Flow|external}}."],
                    },
                    img: {
                            primary: [
                                { src: "/images/abysssdui.png"},
                                { src: "/images/abyssrui.png", float: "left"}
                            ]
                        },
                },
                shg: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Sunken Holy Ground"],
                            es: ["Tierra Santa Hundida"],
                            kr: ["가라앉은 성지"],
                            jp: ["沈んだ聖地"],
                            br: ["Terra Santa Afundada"],
                        }
                    },
                    num: { en: "1st Dungeon", es: "1ra Mazmorra", kr: "", jp: "1番目のダンジョン", br: "1ª Masmorra" },
                    name: { en:"- [terminology.0] -", es:"- [terminology.0] -", kr:"- [terminology.0] -", jp:"- [terminology.0] -", br:"- [terminology.0] -"},
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Abyss Worshipper", es: "Adorador del Abismo", kr: "", jp: "", br: "" },
                            concepts: {
                                altars: {
                                    name: { en: "Altars", es: "Altares", kr: "제단", jp: "祭壇", br: "Altares" },
                                    description: { en: ["As the gimmick for Phase 1, a total of 4 altars are installed: one each at the top-left, bottom-left, top-right, and bottom-right. When an altar is activated, its corresponding mark on the screen lights up, and it begins casting various disruptive spells. Hitting an inactive/active altar with a normal attack will activate/deactivate it. Periodically, the gauge of an inactive altar fills up by 2%. When the gauge reaches 100%, a message appears saying, \"[Direction]'s altar is going berserk,\" and the altar goes berserk, increasing the frequency of its disruptions. When an altar is activated or goes berserk, its gauge decreases by 4% periodically. The berserk state is canceled when the jump rope pattern is executed or when the altar's gauge reaches 0%. The debuffs applied by each altar are undispellable."], es: "", kr: "", jp: "", br: "" },
                                    altaroffear: {
                                        name: { en: "Altar of Fear", es: "Altar del Miedo", kr: "공포의 제단", jp: "恐怖の祭壇", br: "Altar do Medo" },
                                        description: { en: ["Located at the top-left. Periodically applies a debuff that reduces Physical/Magical Attack Power. This is the most important altar because if its debuff stacks up high, the damage dealt to the boss decreases significantly. As it directly affects DPS, managing this altar well is key to clear the phase. Debuff duration is 30 seconds."], es: "", kr: "", jp: "", br: "" }
                                    },
                                    altarofdespair: {
                                        name: { en: "Altar of Despair", es: "Altar de la Desesperación", kr: "절망의 제단", jp: "絶望の祭壇", br: "Altar do Desespero" },
                                        description: { en: ["Located at the bottom-left. Applies a debuff that reduces Max HP and creates fan-shaped projectiles that deal damage on contact. This is the next most important altar after the Altar of Fear, and similarly, it must never be allowed to go berserk. Generally, the safe limit is around 20-25 stacks. Debuff duration is 30 seconds."], es: "", kr: "", jp: "", br: "" }
                                    },
                                    altarofdestruction: {
                                        name: { en: "Altar of Destruction", es: "Altar de la Destrucción", kr: "파괴의 제단", jp: "破壊の祭壇", br: "Altar da Destruição" },
                                        description: { en: ["Located at the top-right. Applies debuffs that reduce damage dealt and lower Physical/Magical Defense. Debuff duration is 30 seconds."], es: "", kr: "", jp: "", br: "" }
                                    },
                                    altarofoblivion: {
                                        name: { en: "Altar of Oblivion", es: "Altar del Olvido", kr: "망각의 제단", jp: "忘却の祭壇", br: "Altar do Oblívio" },
                                        description: { en: ["Located at the bottom-right. Applies a debuff that reduces Max MP and creates fan-shaped projectiles that deal damage on contact. Debuff duration is 5 seconds. At low stacks, it's hardly noticeable, but if it goes berserk and stacks become high, it can prevent the use of certain skills, making it one of the main culprits that causes trouble for learning parties."], es: "", kr: "", jp: "", br: "" }
                                    }
                                }
                            },
                            np: {
                                swingincenseburner: {
                                    name: { en: "Swing Incense Burner", es: "Balanceo del Incensario", kr: "향로 휘두르기", jp: "香炉振り回し", br: "Balançar o Incensário" },
                                    iframe: true,
                                    superarmor: true,
                                    description: { en: ["The Abyss Worshipper swings the incense burner it's holding twice. Doesn't deal significant damage."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            mechs: {
                                altarconnection: {
                                    name: { en: "Altar Connection", es: "Conexión del Altar", kr: "제단 연결", jp: "祭壇接続", br: "Conexão do Altar" },
                                    iframe: true,
                                    description: { en: ["The Abyss Worshipper randomly targets one altar and fires a laser at it. If the laser hits the altar, the altar's gauge fills up rapidly. Players can block the laser by taking the hit instead. The laser deals moderate damage. If one person blocks the laser for too long, the stacks of the Light of Fanaticism debuff will accumulate. When the boss's HP gets low, it will target two altars simultaneously."], es: "", kr: "", jp: "", br: "" }
                                },
                                placeincenseburner: {
                                    name: { en: "Place Incense Burner", es: "Colocar Incensario", kr: "향로 설치", jp: "香炉設置", br: "Colocar Incensário" },
                                    iframe: true,
                                    description: { en: ["The Abyss Worshipper places an incense burner near the player. If you attack the boss while facing the burner, your HP and MP will decrease rapidly. You are not affected if your back is turned to the burner."], es: "", kr: "", jp: "", br: "" }
                                },
                                createvortex: {
                                    name: { en: "Create Vortex", es: "Crear Vórtice", kr: "소용돌이 생성", jp: "渦生成", br: "Criar Vórtice" },
                                    iframe: true,
                                    description: { en: ["The Abyss Worshipper shoots something into the air, and a dark purple vortex appears on the ground at a random location. If the Abyss Worshipper stands in the vortex, it recovers HP. Touching the vortex doesn't deal high damage. If a player stands in the vortex, it gradually shrinks and disappears; otherwise, it continues to grow. If you have any skills on cooldown while inside the vortex, their cooldown time increases. This can overlap with patterns like the laser; other synergy dealers might step on it as needed. However, the higher the DPS, the more likely it is to ignore it unless it's summoned directly next to the boss. Additionally, if it spawns near an altar, it will rapidly fill the altar's gauge, so it's best to step on and remove it quickly."], es: "", kr: "", jp: "", br: "" }
                                },
                                jumprope: {
                                    name: { en: "Jump Rope", es: "Saltar la Cuerda", kr: "줄넘기", jp: "縄跳び", br: "Pular Corda" },
                                    unavoidable: true,
                                    iframe: true,
                                    description: { en: ["MP is fixed to 0 during this mechanic.","The Abyss Worshipper forcibly moves all players to the center and makes them jump rope. The damage is proportional to HP. To prevent players from using tricks like staying in the air for too long, jumping too high or going down will result in being forcibly summoned back to the center and stunned for some seconds. However, HP recovery itself is not blocked, so using effects like Honey Honey Waffles, Light Orbs, or Fever Effect to recover HP can make it a bit easier. Without such means, a player with 100% HP can survive up to 2 hits and will die on the 3rd hit."], es: "", kr: "", jp: "", br: "" }
                                }
                            }
                        },
                        phase2: {
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            phasebname: { en: "Abyss Follower", es: "Seguidor del Abismo", kr: "", jp: "", br: "" },
                            mechs: {
                                spiderwebmark: {
                                    name: { en: "Spider Web Mark", es: "Marca de Telaraña", kr: "거미줄 표식", jp: "蜘蛛の巣マーク", br: "Marca de Teia de Aranha" },
                                    description: { en: ["The Abyss Follower marks the player with a sword-shaped mark. After a certain time, a spider web spreads around that character. If the Abyss Follower touches the spread web, it recovers HP and gains significant damage reduction for a certain period. If a player touches it, they receive a debuff for 7 seconds that reduces all movement speed and increases the MP cost of skills."], es: "", kr: "", jp: "", br: "" }
                                },
                                markofsilence: {
                                    name: { en: "Mark of Silence", es: "Marca del Silencio", kr: "침묵의 표식", jp: "沈黙のマーク", br: "Marca do Silêncio" },
                                    iframe: true,
                                    description: { en: ["The Abyss Follower marks the player with a diamond-shaped mark and creates a diamond-shaped projectile that tracks down his position. Its size is similar to the Spider Web Mark, which can be confusing, but the mark itself is larger, so it becomes easier to distinguish with practice. Getting hit deals lethal damage to the marked target and if they survive, they are silenced. If the marked target looks in the direction of projectile for about 4-5 seconds, it disappears."], es: "", kr: "", jp: "", br: "" }
                                },
                                abyssgate: {
                                    name: { en: "Abyss Gate", es: "Puerta del Abismo", kr: "심연의 문", jp: "深淵の門", br: "Portão do Abismo" },
                                    description: { en: ["A message appears: \"The Abyss Gate has opened. (or something like that)\" A portal is created on the map that leads to another space. There are two types: blue and purple."], es: "", kr: "", jp: "", br: "" },
                                    bluegate: {
                                        name: { en: "Blue Gate", es: "Puerta Azul", kr: "푸른 문", jp: "青い門", br: "Portão Azul" },
                                        description: { en: ["Requires using HP recovery skills to fully restore the health of an altar."], es: "", kr: "", jp: "", br: "" }
                                    },
                                    purplegate: {
                                        name: { en: "Purple Gate", es: "Puerta Púrpura", kr: "보라색 문", jp: "紫の門", br: "Portão Roxo" },
                                        description: { en: ["Requires destroying 3 altars that fire projectiles applying an HP reduction debuff."], es: "", kr: "", jp: "", br: "" }
                                    },
                                    additionalinfo: { en: ["After a certain time or upon completing the altar gimmick, a message appears saying, \"The Abyss Gate will collapse in 5 seconds.\" (or something like that) Players who fail to exit the gate within the time limit will die. If the altar gimmick is not performed correctly, a message appears saying, \"The Abyss Follower accepts the abyssal energy and recovers its strength,\" (something like that) and the Abyss Follower recovers about 16 lines of HP. If the player successes, the Purple Gate success prevents the +2 explosions increase effect in the next Spider Web Explosion pattern (explained afterwards). When the boss's HP drops below 150 lines, two portals are created simultaneously. In this case, only one needs to be solved to prevent the boss from recovering, depending on the class, just pick the fastest one to deal with."] }
                                },
                                blackout: {
                                    name: { en: "Blackout", es: "Oscurecimiento", kr: "암전", jp: "暗転", br: "Blecaute" },
                                    unavoidable: true,
                                    iframe: true,
                                    deathtimed: true,
                                    description: { en: ["The boss room turns dark, 1 incense burner is placed around the area and it must be destroyed using command attacks or active skills. Using any other skill results in a stun, after which the Abyss Follower approaches and instantly kills the player. Usually, normal attacks or active skills are used, but the instant kill condition only applies to special active skills used during the blackout; the ones cast before it are safe. Therefore, using long duration skills before the blackout can instantly destroy the burner when it spawns."], es: "", kr: "", jp: "", br: "" }
                                },
                                spiderwebexplosion: {
                                    name: { en: "Spider Web Explosion", es: "Explosión de Telaraña", kr: "거미줄 폭발", jp: "蜘蛛の巣爆発", br: "Explosão de Teia de Aranha" },
                                    iframe: true,
                                    description: { en: ["The Abyss Follower moves to the center of the room and deploys a massive spider web. It shows several warnings where one of the four directions (up (w), down(s), left(a), right(d)) lights up sequentially. After the warnings, explosions occur in that order. Touching an explosion deals lethal damage. Areas that did not light up are safe, so players must move there. The pattern starts with 4 explosions, but the number increases by 2 each time it's cast, up to a maximum of 8. Type the safe directions in chat (e.g., wasd (up then left then down then right))."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            np: {
                                slamdown: {
                                    name: { en: "Slam Down", es: "Azote", kr: "내려찍기", jp: "叩きつけ", br: "Esmagar" },
                                    iframe: true,
                                    superarmor: true,
                                    description: { en: ["The Abyss Follower raises its front legs, slams them down, and then lifts and pushes players away. It deals surprisingly high damage. The action of raising the front legs and the slam are separate and occasionally it might turn around and slam, so don't be careless just because you're behind the boss."], es: "", kr: "", jp: "", br: "" }
                                },
                                jumpanddrop: {
                                    name: { en: "Jump and Drop", es: "Salto y Caída", kr: "점프 후 낙하", jp: "ジャンプ＆ドロップ", br: "Pular e Cair" },
                                    iframe: true,
                                    description: { en: ["The Abyss Follower jumps very high and then drops down onto a random party member. The damage is high for a basic attack, so if your HP is low or you've just returned from the purple room of the Abyss Gate, you might die. This pattern triggers when the player is far from the Abyss Follower for an extended period and has almost no internal cooldown, so sticking close to the boss while DPS-ing will prevent it."], es: "", kr: "", jp: "", br: "" }
                                }
                            }
                        }
                    }
                },
                // ABYSS RAID 2nd DUNGEON
                bmf: {
                    titlekey:{
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Blooming Mineral Field"],
                            es: ["Campo Mineral Floreciente"],
                            kr: ["개화하는 광물 지대"],
                            jp: ["開花する鉱物地帯"],
                            br: ["Campo Mineral Florescente"],
                        }
                    },
                    num: { en: "2nd Dungeon", es: "2da Mazmorra", kr: "", jp: "2番目のダンジョン", br: "2ª Masmorra" },
                    name: { en:"- [terminology.0] -", es:"- [terminology.0] -", kr:"- [terminology.0] -", jp:"- [terminology.0] -", br:"- [terminology.0] -"},
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Dreaming Hatchling", es: "Cría Soñadora", kr: "", jp: "", br: "" },
                            concepts: {
                                shield: {
                                    name: { en: "Shield", es: "Escudo", kr: "실드", jp: "シールド", br: "Escudo" },
                                    inv: true,
                                    description: { en: ["This is the gimmick for Phase 1. It's a pink gauge displayed below the Dreaming Hatchling's HP. Reducing this gauge to zero disables its shield for a certain period, allowing attacks. The gauge is reduced by destroying minerals that spawn randomly throughout the map. Once fully depleted, the gauge starts recovering, and upon full recovery, the Dreaming Hatchling re-enters its invincible state along with its ultimate pattern (Explained Afterwards). Additionally, getting hit by the Dreaming Hatchling's laser patterns recovers the shield gauge."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            np: {
                                directionallaser: {
                                    name: { en: "Directional Laser", es: "Láser Direccional", kr: "방향성 레이저", jp: "方向性レーザー", br: "Laser Direcional" },
                                    description: { en: ["This laser pattern is similar to Dark Watcher's Laser. It fires a laser that sweeps either the left or right side and rotates 180 degrees slowly, centered on the Dreaming Hatchling. It ignores iframes and deals high damage, but with enough adaptation and damage reduction, you can survive. However, it's best to keep your finger on the potion button if you can't avoid it immediately. Sticking close to the boss usually avoids it, but depending on the skill animation, you might get hit even while close, so stay alert even during DPS time."], es: "", kr: "", jp: "", br: "" }
                                },
                                targetedlaser: {
                                    name: { en: "Targeted Laser", es: "Láser Dirigido", kr: "지정 레이저", jp: "指定レーザー", br: "Laser Direcionado" },
                                    description: { en: ["Targets a location near a party member and fires a continuous laser at that spot for an extended time. The damage is similar to the left/right laser, but due to its focused nature, it's easier to get hit for longer, so moving away quickly is advisable."], es: "", kr: "", jp: "", br: "" }
                                },
                                smokeexplosion: {
                                    name: { en: "Smoke Explosion", es: "Explosión de Humo", kr: "연기 폭발", jp: "煙爆発", br: "Explosão de Fumaça" },
                                    description: { en: ["Smoke, resembling a mix of blue and purple, appears at random locations on the map, followed by small explosions in those areas. It ignores iframes but is a basic attack pattern, so the damage isn't high and it's not very threatening."], es: "", kr: "", jp: "", br: "" }
                                },
                                targetedsmokeexplosion: {
                                    name: { en: "Targeted Smoke Explosion", es: "Explosión de Humo Dirigida", kr: "지정 연기 폭발", jp: "指定煙爆発", br: "Explosão de Fumaça Direcionada" },
                                    description: { en: ["Causes small smoke explosions under the player. An effect appears, and it explodes after a short delay. It ignores iframes but, like the regular smoke explosion, the damage isn't very high."], es: "", kr: "", jp: "", br: "" }
                                },
                                auraemission: {
                                    name: { en: "Aura Emission", es: "Emisión de Aura", kr: "오라 방출", jp: "オーラ放出", br: "Emissão de Aura" },
                                    description: { en: ["Emits an aura in a small circular area centered on the Dreaming Hatchling. The damage is significant, and getting hit applies a removable debuff that reduces attack power by 10% for 5 seconds. There's no tell, making it a bit hard to react to."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            mechs: {
                                targeting: {
                                    name: { en: "Targeting", es: "Marcado", kr: "타게팅", jp: "ターゲティング", br: "Marcação" },
                                    description: { en: ["The player is targeted and marked with a circle. If the player doesn't stay within the circle it results in lethal damage, ignoring iframes."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            forcedmechs: {
                                widearealaser: {
                                    name: { en: "Wide Area Laser", es: "Láser de Área Amplia", kr: "광역 레이저", jp: "広域レーザー", br: "Laser de Área Ampla" },
                                    forcedat: { en: "When 5+ minerals are not destroyed upon a period of time" },
                                    description: { en: ["Fires a laser that attacks the entire left or right half of the map, centered on the Dreaming Hatchling. This pattern is dangerous because its range covers the entire map, ignores iframes, and deals high damage. Just destroy minerals while DPSing to avoid this."], es: "", kr: "", jp: "", br: "" }
                                },
                                instantkilllaser: {
                                    name: { en: "Instant Kill Laser", es: "Láser de Muerte Instantánea", kr: "즉사 레이저", jp: "即死レーザー", br: "Laser de Morte Instantânea" },
                                    forcedat: { en: "When the shield gauge refills" },
                                    description: { en: ["After it triggers, it shows the trajectories of lasers that will sweep the entire map before firing. A safe zone always exists symmetrically on one side. Players can resolve it by quickly moving to that safe zone. The lasers ignore resurrection effects, so they must be avoided cleanly. The hitbox detection is very strict, so moving around can cause a hand or foot to touch the hitbox and result in instant death. It's best to stay still once in the safe zone."], es: "", kr: "", jp: "", br: "" }
                                }
                            }
                        },
                        phase2: {
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            phasebname: { en: "Awakened Myuriconus", es: "Myuriconus Despertado", kr: "", jp: "", br: "" },
                            concepts: {
                                currentadaptation: {
                                    name: { en: "Current Adaptation", es: "Adaptación Actual", kr: "커런트 적응", jp: "カレント適応", br: "Adaptação Atual" },
                                    description: { en: ["This is the gimmick for Phase 2. Water droplet flowers that grant the 'Current Adaptation' buff spawn randomly across the map. Obtaining one grants 5 stacks of 'Current Adaptation', increasing attack power for a short period. A maximum of 5 stacks can be accumulated. When the buff duration expires, stacks decrease by one at a time. Without this buff, damage dealt is significantly reduced, so it's best to make sure to always have 5 stacks."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            np: {
                                smokeexplosion: {
                                    name: { en: "Smoke Explosion", es: "Explosión de Humo", kr: "연기 폭발", jp: "煙爆発", br: "Explosão de Fumaça" },
                                    description: { en: ["Identical to Phase 1's Dreaming Hatchling pattern. Small explosions occur at random locations across the map. Ignores iframes but damage is not high."], es: "", kr: "", jp: "", br: "" }
                                },
                                targetedsmokeexplosion: {
                                    name: { en: "Targeted Smoke Explosion", es: "Explosión de Humo Dirigida", kr: "지정 연기 폭발", jp: "指定煙爆発", br: "Explosão de Fumaça Direcionada" },
                                    description: { en: ["Identical to Phase 1's pattern. Causes small explosions under the player. Damage is not high."], es: "", kr: "", jp: "", br: "" }
                                },
                                spray: {
                                    name: { en: "Spray", es: "Rociado", kr: "분사", jp: "噴射", br: "Spray" },
                                    description: { en: ["Awakened Myuriconus sprays purple smoke in a diagonal downward direction in front of itself. The smoke travels a bit and then explodes. Although a basic pattern, it ignores iframes and deals surprisingly high damage. Getting hit directly can be fatal. To avoid it, either stick very close to Awakened Myuriconus to take less damage or move completely behind it."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            mechs: {
                                targetedlaser: {
                                    name: { en: "Targeted Laser", es: "Láser Dirigido", kr: "지정 레이저", jp: "指定レーザー", br: "Laser Direcionado" },
                                    description: { en: ["This pattern fires lasers targeting all the Water Droplet Flowers. The laser firing directions are \"Up-Left,\" \"Up-Right,\" \"Down-Left,\" or \"Down-Right.\" Players must move to a location where they can't get hit by the lasers. They can deal lethal damage if damaged by 2 or more."], es: "", kr: "", jp: "", br: "" }
                                },
                                redtarget: {
                                    name: { en: "Red Target", es: "Objetivo Rojo", kr: "빨간 표적", jp: "赤い標的", br: "Alvo Vermelho" },
                                    description: { en: ["Identical to the Targeting pattern from Phase 1's Dreaming Hatchling. Resolved when the player is within the target circle. Being outside the circle when it explodes results in lethal damage ignoring iframes."], es: "", kr: "", jp: "", br: "" }
                                },
                                bluetarget: {
                                    name: { en: "Blue Target", es: "Objetivo Azul", kr: "파란 표적", jp: "青い標的", br: "Alvo Azul" },
                                    description: { en: ["The opposite of the Red Target. Resolved when the player stays away from the target circle. Getting hit by it results in lethal damage ignoring iframes."], es: "", kr: "", jp: "", br: "" }
                                },
                                createcurrent: {
                                    name: { en: "Create Current", es: "Crear Corriente", kr: "커런트 생성", jp: "カレント生成", br: "Criar Corrente" },
                                    description: { en: ["Awakened Myuriconus moves to the bottom left or bottom right of the map and starts gathering energy. It then rapidly rises upward and quickly drops down to the opposite side of the map. The rising and falling actions ignore iframes but don't deal high damage. However, after the pattern ends, a current that increases jump power appears where it rose, and a current that decreases jump power appears where it landed. If left unattended, this altered jump physics can cause problems with movement and lead to deaths when performing other patterns. The resolution is to use 'Command' attacks while it's gathering energy. Successfully dealing enough hits (damage doesn't matter, only hit counts) will prevent the rise and fall, leaving Myuriconus in a groggy state for a while."], es: "", kr: "", jp: "", br: "" }
                                },
                                starlightexplosion: {
                                    name: { en: "Starlight Explosion", es: "Explosión de Luz Estelar", kr: "별빛 폭발", jp: "星明かり爆発", br: "Explosão de Luz Estelar" },
                                    description: { en: ["Awakened Myuriconus moves to the center of the map, scatters starlight everywhere, and then detonates it. Being caught in the explosion results in instant death, ignoring all resurrection effects and iframes. Resolving this pattern requires the 'Current Adaptation' buff. The safe zone becomes visible to the player only if it has Current Adaptation stacks. The player must move to the revealed safe spot to avoid getting caught in the explosion."], es: "", kr: "", jp: "", br: "" }
                                }
                            }
                        }
                    }
                },
                // ABYSS RAID 3rd DUNGEON
                nc: {
                    titlekey:{
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Nightmare's Crib"],
                            es: ["Cuna de la Pesadilla"],
                            kr: ["악몽의 요람"],
                            jp: ["悪夢の揺り籠"],
                            br: ["Berço do Pesadelo"],
                        }
                    },
                    num: { en: "3rd Dungeon (Optional)", es: "3ra Mazmorra (Opcional)", kr: "", jp: "", br: "" },
                    name: { en:"- [terminology.0] -", es:"- [terminology.0] -", kr:"- [terminology.0] -", jp:"- [terminology.0] -", br:"- [terminology.0] -"},
                    description: { en: "This dungeon is optional, since it's not required to clear it in order to enter Birth of Origin, you can choose to do this instead of Blooming Mineral Field since clearing any of those 2 grants access to the next dungeon." },
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Dream Eater", es: "Devorador de Sueños", kr: "", jp: "", br: "" },
                            concepts: {
                                confusion: {
                                    name: { en: "Confusion", es: "Confusión", kr: "혼란", jp: "混乱", br: "Confusão" },
                                    description: { en: ["This is the gimmick of the Nightmare's Nest, lasting from Phase 1 through Phase 2. Each time you are hit by an attack from Phase 1 boss Dream Eater or Phase 2 boss Nightmare Keeper, you gain 1 stack of a debuff. Upon reaching 10 stacks, it transforms into the 'Confusion' debuff for 15 seconds, which causes your attacks to heal the bosses'. The Confusion debuff itself cannot be removed by any means. However, during the stacking phase before Confusion (1-9 stacks), using a consumable item reduces the stack by 1. Stacks can still accumulate while Confusion is active, so focus on dodging."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            np: {
                                threehitcombocharge: {
                                    name: { en: "3-Hit Combo Charge", es: "Carga de Combo de 3 Golpes", kr: "3타 콤보 차지", jp: "3ヒットコンボチャージ", br: "Carga de Combo de 3 Golpes" },
                                    description: { en: ["Dream Eater charges forward and then performs a 3-hit claw attack. It ignores iframes. Getting hit by the final claw attack applies the 'Ankle Break' debuff for 5 seconds. The Ankle Break debuff can be removed with debuff removal skills. Sometimes it only does a 2-hit combo."], es: "", kr: "", jp: "", br: "" }
                                },
                                chargingswipe: {
                                    name: { en: "Charging Swipe", es: "Carga con Zarpazo", kr: "돌진 스와이프", jp: "突進スワイプ", br: "Investida com Golpe" },
                                    description: { en: ["Dream Eater charges forward while swiping. This attack is like a flash step, leaving multiple hit instances in its wake. It ignores iframes, each hit deals high damage, and the execution is very fast, making it a pattern that can easily kill when low HP. Due to the high hit count, getting caught in it can instantly take you from 0 Confusion stacks to 10 stacks."], es: "", kr: "", jp: "", br: "" }
                                },
                                teleport: {
                                    name: { en: "Teleport", es: "Teleportación", kr: "텔레포트", jp: "テレポート", br: "Teleporte" },
                                    description: { en: ["Dream Eater teleports and then swipes in front of itself. This is a simple teleport often linked with other basic patterns. It deals minor damage (ignoring iframes) in the area it teleports from and to. Teleports alternate between targeting near the player and teleporting to the center for specific patterns."], es: "", kr: "", jp: "", br: "" }
                                },
                                upperlowerswipe: {
                                    name: { en: "Upper/Lower Swipe", es: "Zarpazo Superior/Inferior", kr: "상/하단 스와이프", jp: "上下スワイプ", br: "Golpe Superior/Inferior" },
                                    description: { en: ["Dream Eater swipes a large area, either the upper platform or the lower ground. The hitbox is in three lines, matching the visual effect. Getting hit by all three swipes can be fatal, so quick evasion is necessary."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            mechs: {
                                shadowclones: {
                                    name: { en: "Shadow Clones", es: "Clones de Sombra", kr: "그림자 분신", jp: "影分身", br: "Clones das Sombras" },
                                    description: { en: ["Dream Eater summons shadow clones on either the left or right side of the map. Each clone targets the player and charges towards them. If a player successfully lures their clone into the boss's position, the boss becomes groggy for a short time. The clones ignore iframes. Getting hit by multiple clones simultaneously can deal very high damage and potentially kill you. Standing too close to the boss might result in getting hit by the exploding clones, so keep some distance if possible."], es: "", kr: "", jp: "", br: "" }
                                },
                                darkvortex: {
                                    name: { en: "Dark Vortex", es: "Vórtice Oscuro", kr: "어둠의 소용돌이", jp: "闇の渦", br: "Vórtice Escuro" },
                                    description: { en: ["Dream Eater moves to the center of the map, shows a warning for vortices on the outskirts and center, and then generates vortices in the order of outskirts -> center. The best approach is to wait in the center, then move outwards after the outskirts vortices have finished. Getting hit directly by a vortex deals extremely high damage (near certain death) that ignores iframes, so clean avoidance is best. If it's too difficult, try to only get hit by one outskirts vortex or have a resurrection title ready."], es: "", kr: "", jp: "", br: "" }
                                },
                                darknessswipe: {
                                    name: { en: "Darkness Swipe", es: "Zarpazo de Oscuridad", kr: "어둠의 스와이프", jp: "闇のスワイプ", br: "Golpe das Trevas" },
                                    description: { en: ["Dream Eater disappears, shows a warning for where it will swipe, and then swipes that area. The damage per individual swipe zone is not high, but they ignore iframes, and getting hit by overlapping zones deals significant damage. Being hit also drastically reduces your field of vision for a short time, hindering subsequent dodges, so clean avoidance is best. If unavoidable, try to position so you only get hit by one swipe zone. By default, it swipes once, but when its HP drops below 150 lines, it swipes twice."], es: "", kr: "", jp: "", br: "" }
                                },
                                shapelink: {
                                    name: { en: "Shape Link", es: "Enlace de Forma", kr: "모양 링크", jp: "形状リンク", br: "Link de Forma" },
                                    description: { en: ["Similar to Hadron's Copy (Magician), Dream Eater marks the player with either a square or a circle and links them to a random part of the map. If marked with a square the player must stay apart from the mark, while if marked with a circle the player must stay close to the mark. A visible line appears between the player and the mark when the condition is met. After a certain time with the line active, the link automatically disappears. Failure to maintain the correct distance results in lethal damage, ignoring iframes."], es: "", kr: "", jp: "", br: "" }
                                }
                            }
                        },
                        phase2: {
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            phasebname: { en: "Nightmare Keeper", es: "Guardián de la Pesadilla", kr: "", jp: "", br: "" },
                            concepts: {
                                confusion: {
                                    name: { en: "Confusion", es: "Confusión", kr: "혼란", jp: "混乱", br: "Confusão" },
                                    description: { en: ["(Same as Phase 1) This is the gimmick of the Nightmare's Nest, lasting from Phase 1 through Phase 2. Each time you are hit by an attack from Phase 1 boss Dream Eater or Phase 2 boss Nightmare Keeper, you gain 1 stack of a debuff. Upon reaching 10 stacks, it transforms into the 'Confusion' debuff for 15 seconds, which causes your attacks to heal the bosses'. The Confusion debuff itself cannot be removed by any means. However, during the stacking phase before Confusion (1-9 stacks), using a consumable item reduces the stack by 1. Stacks can still accumulate while Confusion is active, so focus on dodging."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            np: {
                                fallingorbs: {
                                    name: { en: "Falling Orbs", es: "Caída de Orbes", kr: "오브 낙하", jp: "オーブ落下", br: "Queda de Orbes" },
                                    description: { en: ["Nightmare Keeper scatters orbs into the air, which then fall down. Ignores iframes. The damage per orb isn't extremely high, but because so many are scattered, they can significantly build up Confusion debuff stacks."], es: "", kr: "", jp: "", br: "" }
                                },
                                spikegeneration: {
                                    name: { en: "Spike Generation", es: "Generación de Púas", kr: "가시 생성", jp: "スパイク生成", br: "Geração de Espinhos" },
                                    description: { en: ["Nightmare Keeper surrounds its body with spikes, dealing damage to nearby players. Ignores iframes, but the damage is low, so it's not a major concern. Getting hit applies a Bleed debuff, dealing minor damage over time for 5 seconds."], es: "", kr: "", jp: "", br: "" }
                                },
                                tentaclegeneration: {
                                    name: { en: "Tentacle Generation", es: "Generación de Tentáculos", kr: "촉수 생성", jp: "触手生成", br: "Geração de Tentáculos" },
                                    description: { en: ["When Nightmare Keeper's tentacles pierce the ground, a warning appears under the player, and after a short delay, small tentacles emerge. Ignores iframes. The damage is surprisingly high. Getting hit applies a debuff that significantly reduces all speed for 3 seconds, so avoidance is recommended."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            forcedmechs: {
                                lifestealingblackhole: {
                                    name: { en: "Life-Stealing Black Hole", es: "Agujero Negro Roba-Vida", kr: "생명력 흡수 블랙홀", jp: "生命吸収ブラックホール", br: "Buraco Negro Sugador de Vida" },
                                    forcedat: { en: "Every 45 seconds" },
                                    description: { en: ["This pattern shows a warning for a giant circular black hole and then sucks in all targets within the range. Nightmare Keeper recovers 5 lines of HP if the player is sucked in. The black hole itself deals significant damage and ignores iframes, so be careful not to get pulled in. The synergy with the slow debuff from Tentacle Generation or the Ankle Break debuff from Dream Eater is particularly dangerous."], es: "", kr: "", jp: "", br: "" }
                                },
                                nightmareprison: {
                                    name: { en: "Nightmare Prison", es: "Prisión de Pesadilla", kr: "악몽의 감옥", jp: "悪夢の牢獄", br: "Prisão do Pesadelo" },
                                    forcedat: { en: "@ 150x" },
                                    description: { en: ["When activated, Nightmare Keeper becomes immune to all damage, and the Confusion debuff is cleansed. However, players' actions are also restricted; they can only walk and use potions. Players are imprisoned in the Nightmare Prison, and to break the prison, the player needs to use a consumable."], es: "", kr: "", jp: "", br: "" }
                                },
                                nightmareorb: {
                                    name: { en: "Nightmare Orb", es: "Orbe de Pesadilla", kr: "악몽의 오브", jp: "悪夢のオーブ", br: "Orbe do Pesadelo" },
                                    forcedat: { en: "Enabled @ 150x" },
                                    description: { en: ["A maximum of 2 orbs spawn simultaneously. The orbs themselves don't do much, but touching them deals multi-hit damage (ignoring iframes) and builds up the Confusion debuff. So, it's best to avoid touching them. The orbs take damage from players but become invincible for 0.5 seconds when hit. They can be destroyed, but they respawn after a certain time, so focusing on destruction isn't necessary. However, since they flinch and knock back when hit, their position can be manipulated."], es: "", kr: "", jp: "", br: "" }
                                },
                                dreameater: {
                                    name: { en: "Dream Eater", es: "Devorador de Sueños", kr: "드림 이터", jp: "ドリームイーター", br: "Devorador de Sonhos" },
                                    forcedat: { en: "Enabled @ 150x" },
                                    description: { en: ["The Nightmare Keeper awakens Dream Eater from his slumber, to fight alongside it. Dream Eater uses almost the same patterns as in Phase 1, but it cannot climb onto the upper platforms, and its durability is significantly lower. If Dream Eater dies, it will go back inside Nightmare Keeper and eventually regenerate after some time, recovering all its HP. Furthermore, while Dream Eater is alive, Nightmare Keeper recovers 1.5 lines of HP every 3 seconds and cannot be killed. Also, the areas for Dream Eater and Nightmare Keeper are separated by abyssal mist: players on the upper platform can only damage Nightmare Keeper, and players on the lower ground can only damage Dream Eater. Attempting to go down before Dream Eater appears deals heavy damage. To clear the dungeon, players must defeat Dream Eater first, then defeat Nightmare Keeper. Since Dream Eater cannot go to the upper platforms, unlike Phase 1, it does not use the Upper Swipe or Shadow Clone patterns, and its Darkness Swipe pattern is limited to a maximum of one swipe."], es: "", kr: "", jp: "", br: "" }
                                }
                            }
                        }
                    }
                },
                // ABYSS RAID 4th DUNGEON
                boo: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Birth of Origin"],
                            es: ["Nacimiento del Origen"],
                            kr: ["기원의 탄생"],
                            jp: ["起源の誕生"],
                            br: ["Nascimento da Origem"],
                        }
                    },
                    num: { en: "4th Dungeon", es: "4ta Mazmorra", kr: "", jp: "4番目のダンジョン", br: "4ª Masmorra" },
                    name: { en:"- [terminology.0] -", es:"- [terminology.0] -", kr:"- [terminology.0] -", jp:"- [terminology.0] -", br:"- [terminology.0] -"},
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Ran, the Count of Abyss", es: "Ran, el Conde del Abismo", kr: "", jp: "", br: "" },
                            concepts: {
                                redgem: {
                                    name: { en: "Red Gem", es: "Gema Roja", kr: "붉은 보석", jp: "赤い宝石", br: "Gema Vermelha" },
                                    description: { en: ["Red gems spawn at random locations on the map during the fight. Being near them causes minor damage (ignoring iframes) and a black hole effect. They are indestructible normally but can be destroyed using the 'Connection of Strong Power'. (explained later)"], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            np: {
                                continuousattack: {
                                    name: { en: "Continuous Attack", es: "Ataque Continuo", kr: "연속 공격", jp: "連続攻撃", br: "Ataque Contínuo" },
                                    description: { en: ["Ran slashes forward once, then charges with his shoulder, slams the ground, summons a magic gauntlet to launch the player high into the air, and finally summons spikes from the ground to launch them far away. Sometimes parts of this sequence are skipped. However, if you lack Super Armor, getting launched can disrupt pattern resolution. The launching attack ignores Super Armor."], es: "", kr: "", jp: "", br: "" }
                                },
                                teleport: {
                                    name: { en: "Teleport", es: "Teleportación", kr: "텔레포트", jp: "テレポート", br: "Teleporte" },
                                    description: { en: ["Ran teleports near a player. If a player is near his landing spot, it creates a minor black hole effect, pulling them in and dealing minor damage."], es: "", kr: "", jp: "", br: "" }
                                },
                                reversegravity: {
                                    name: { en: "Reverse Gravity", es: "Gravedad Inversa", kr: "역중력", jp: "逆重力", br: "Gravidade Reversa" },
                                    description: { en: ["Ran creates random red zones on the map. If a party member approaches one, Ran's clone appears, pulls nearby players in, levitates them, and then explodes."], es: "", kr: "", jp: "", br: "" }
                                },
                                charge: {
                                    name: { en: "Charge", es: "Carga", kr: "돌진", jp: "突進", br: "Investida" },
                                    description: { en: ["Ran, the Count of Abyss charges quickly once or twice. Flames of Abyss remain in his path. Getting hit by these flames apply the 'Inferno' debuff for 5 seconds, which cause damage absorption. The debuff can be removed with debuff removal skills. The charge itself ignores iframes. Taking a direct hit deals high damage, potentially causing unexplained death in parties without damage reduction."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            mechs: {
                                infusionofstrongpower: {
                                    name: { en: "Infusion of Strong Power", es: "Infusión de Poder Fuerte", kr: "강력한 힘의 주입", jp: "強力な力の注入", br: "Infusão de Poder Forte" },
                                    description: { en: ["Ran infuses strong power into the player. After a short delay, a spherical black hole zone forms at the player's location, continuously dealing damage. Getting hit by this black hole zone causes a holding effect and applies a Silence debuff. If the black hole zone spawns overlapping a Red Gem, an additional permanent black hole is created at the gem's location, lasting indefinitely until the gem is destroyed. The infusing is indicated by a debuff icon and a small sphere effect above the player. Place the black hole in a space away from Red Gems or Ran, if too many permanent black holes stack, it can make the run way more tedious."], es: "", kr: "", jp: "", br: "" }
                                },
                                connectionofstrongpower: {
                                    name: { en: "Connection of Strong Power", es: "Conexión de Poder Fuerte", kr: "강력한 힘의 연결", jp: "強力な力の接続", br: "Conexão de Poder Forte" },
                                    description: { en: ["Ran infuses strong power into the player. Ran and the infused player become connected by a red line. If a Red Gem is touched by the line, it will drain the gem's HP, eventually destroying it. The connected players themselves are unaffected by the line, so you can either stick in a corner to DPS, or can move around to break gems using the line."], es: "", kr: "", jp: "", br: "" }
                                },
                                findthespace: {
                                    name: { en: "Find the Space", es: "Encontrar el Espacio", kr: "공간 찾기", jp: "空間探し", br: "Encontre o Espaço" },
                                    description: { en: ["Ran moves to the top of the map and creates 16 spaces. Only 4 of these spaces are real and safe. There are three variations of this pattern."], es: "", kr: "", jp: "", br: "" },
                                    firstvariation: {
                                        name: { en: "First Variation", es: "Primera Variación", kr: "첫 번째 변형", jp: "第一変化", br: "Primeira Variação" },
                                        description: { en: ["After a certain time, all safe spaces are marked, and players simply need to move into them. Initially, safe spaces are not indicated, so all party members must scatter and wait until the markers appear, then move."], es: "", kr: "", jp: "", br: "" }
                                    },
                                    secondvariation: {
                                        name: { en: "Second Variation", es: "Segunda Variación", kr: "두 번째 변형", jp: "第二変化", br: "Segunda Variação" },
                                        forcedat: { en: "Enabled @ 175x" },
                                        description: { en: ["Players can determine if a space is real by partially entering it. If the space turns white upon contact, it is safe. Players must enter and wait inside."], es: "", kr: "", jp: "", br: "" }
                                    },
                                    thirdvariation: {
                                        name: { en: "Third Variation", es: "Tercera Variación", kr: "세 번째 변형", jp: "第三変化", br: "Terceira Variação" },
                                        forcedat: { en: "Enabled @ 75x" },
                                        description: { en: ["Like the second, but upon contacting a space, it reveals the status of its symmetrical counterpart (ej. Top 2nd Space reveals Top 7th Space), not itself."], es: "", kr: "", jp: "", br: "" }
                                    }
                                }
                            }
                        },
                        phase2: {
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            phasebname: { en: "Shadow of Greed", es: "Sombra de la Codicia", kr: "", jp: "", br: "" },
                            np: {
                                continuousattack: {
                                    name: { en: "Continuous Attack", es: "Ataque Continuo", kr: "연속 공격", jp: "連続攻撃", br: "Ataque Contínuo" },
                                    description: { en: ["The pattern is very similar to Phase 1's Ran, but the part where he slams the ground and launches with a magic gauntlet is removed. Instead, the final knockback attack has significantly more hits and a wider range. All attacks ignore iframes. The final knockback attack deals surprisingly high damage, so be careful of unexpected deaths. Since both ends of the map are instant-death pits, getting hit by the final knockback can send you flying very far, potentially to your death. Maintain Super Armor carefully."], es: "", kr: "", jp: "", br: "" }
                                },
                                flamesofabyss: {
                                    name: { en: "Flames of Abyss", es: "Llamas del Abismo", kr: "심연의 불꽃", jp: "深淵の炎", br: "Chamas do Abismo" },
                                    description: { en: ["Shadow of Greed slams the ground, creating very long flame zones horizontally to the left and right. They ignore iframes but deal very low damage. Getting hit applies an undispellable 'Inferno' debuff for 3 seconds, plus a separate dispellable 'Inferno' debuff for 5 seconds, those burn MP per second."], es: "", kr: "", jp: "", br: "" }
                                },
                                gravityfield: {
                                    name: { en: "Gravity Field", es: "Campo de Gravedad", kr: "중력장", jp: "重力場", br: "Campo Gravitacional" },
                                    description: { en: ["Shadow of Greed deploys a massive rectangular gravity field centered on itself. While inside the field, players take minor damage and accumulate a debuff that significantly reduces all speed. Maximum 4 stacks. Upon reaching the 5th stack, you enter a 'Press' state, and the stacks reset. Usually, when the gravity field appears, players exit it, move to the opposite side, and then lure the Shadow of Greed to a location without the field to DPS. Note that exiting the field with 5 stacks (entering the Press state) removes the speed reduction debuff, allowing you to move freely afterward."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            mechs: {
                                abyssalenergy: {
                                    name: { en: "Abyssal Energy", es: "Energía Abisal", kr: "심연의 에너지", jp: "深淵のエネルギー", br: "Energia Abissal" },
                                    description: { en: ["Shadow of Greed creates orbs of Abyssal Energy at random locations on the map. After a certain time, these orbs explode with immense range. If a player is caught in the explosion, it suffers massive knockback. If Shadow of Greed is caught in the explosion, it recovers 60 lines of HP and increases its attack power, Players can grab the Abyssal Energy orb and move it far from the boss, as it will still explode after a set time. The explosion's Y-axis range is unlimited, and its X-axis range is slightly less than one screen width."], es: "", kr: "", jp: "", br: "" }
                                },
                                spaceconnection: {
                                    name: { en: "Space Connection", es: "Conexión Espacial", kr: "공간 연결", jp: "空間接続", br: "Conexão Espacial" },
                                    description: { en: ["A message appears, saying that a space connection is forming (or something like that) giving the player a mark debuff, when the debuff expires 1 portal appears at a random location and a 2nd one appears below the player. The two installed portals become linked, allowing instant teleportation between them."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            forcedmechs: {
                                pierce: {
                                    name: { en: "Pierce", es: "Perforar", kr: "꿰뚫기", jp: "貫通", br: "Perfurar" },
                                    forcedat: { en: "After <Space Connection> happens 3 times" },
                                    description: { en: ["Shadow of Greed moves to either the far left or far right end of the map and begins gathering energy. After some time, it will pierce across the center of the map. While it's gathering energy, 1 crystal is summoned at random locations, and the player should look for the crystal, this will create a link between them as long as they're close enough. The goal is for the player to position the line connecting them to the crystal so that it passes through the center of the map. If Shadow of Greed goes through the link line, the mech is cleared successfully. Failure bans consumables for 45 seconds, silences players for 10s (makes them unable to cast skills) and deals 33% of their max HP."], es: "", kr: "", jp: "", br: "" }
                                },
                                energyconcentration: {
                                    name: { en: "Energy Concentration", es: "Concentración de Energía", kr: "에너지 집중", jp: "エネルギー集中", br: "Concentração de Energia" },
                                    forcedat: { en: "After <Space Connection> happens 5 times (First time), Afterwards, every 4 times." },
                                    description: { en: ["A message appears, warning of the concentration of energy, then Shadow of Greed teleports near the player to cast a massive explosion (explosion range is shown as a pink warning zone), the explosion occurs a few moments after. Normal mobility is usually insufficient to escape the blast radius, so players must use the portals created via <Space Connection> to move to the other side of the arena, worry not, because the portals positions themselves in a helpful manner during this mech. Shadow of Greed will repeat this various times, making the mech essentially Explosion Warn -> Teleport -> Explosion Warn -> Teleport -> Explosion Warn, and so on."], es: "", kr: "", jp: "", br: "" }
                                }
                            }
                        },
                        phase3: {
                            phasenum: { en: "Phase 3", es: "Fase 3", kr: "3단계", jp: "フェーズ3", br: "Fase 3" },
                            phasebname: { en: "King of Abyss", es: "Rey del Abismo", kr: "", jp: "", br: "" },
                            concepts: {
                                shadowabyssattribute: {
                                    name: { en: "Shadow/Abyss Attribute", es: "Atributo Sombra/Abismo", kr: "그림자/심연 속성", jp: "影/深淵属性", br: "Atributo Sombra/Abismo" },
                                    description: { en: ["This is a concept used for King of Abyss. Players must choose one of two attributes: Shadow (blue) or Abyss (red). They can toggle their attribute by pressing the F1 key. The King of Abyss also possesses one of these two attributes at any given time, and his attribute changes when he moves. If a player has the same attribute as the King of Abyss, they won't damage him. Other patterns are also affected by attributes. Players should switch attributes as needed."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            np: {
                                armsweep: {
                                    name: { en: "Arm Sweep", es: "Barrido de Brazo", kr: "팔 휘두르기", jp: "腕振り回し", br: "Varredura de Braço" },
                                    description: { en: ["The King of Abyss sweeps his arms across either the upper or lower part of the map, dealing area damage. Ignores iframes, but damage is manageable with damage reduction."], es: "", kr: "", jp: "", br: "" }
                                },
                                orbbarrage: {
                                    name: { en: "Orb Barrage", es: "Aluvión de Orbes", kr: "오브 탄막", jp: "オーブ弾幕", br: "Barragem de Orbes" },
                                    description: { en: ["The King of Abyss extends his arms forward, and from that point, Shadow orbs and Abyss orbs scatter in all directions. This pattern deals significant damage (ignoring iframes), You can avoid being hit by orbs matching your current <attribute> with the orbs you come into contact with. Furthermore, the Orb Barrage follows a fixed pattern, so there are safe spots where, by being in a specific location with a specific <attribute>, you take no damage at all. During this pattern, the boss's arms are extended forward, widening the hitbox, so it's best to treat it as a DPS window."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            mechs: {
                                absorb: {
                                    name: { en: "Absorb", es: "Absorber", kr: "오브", jp: "", br: "Absorver" },
                                    description: { en: ["A message appears: \"The King of Abyss begins to absorb the surrounding power.\" (or something like that) The King of Abyss raises his head and spreads his arms. Then, an Abyss-<attribute> orb is generated from the opposite end and moves towards the King of Abyss. If a player with the same <attribute> as an orb touches it, they take minor damage and the orb disappears following with an orb of the opposite <attribute> reappearing near its place. The next orb will always be of the opposite trait and each time a new orb is generated, its movement speed increases. If players successfully process up to the final blue orb, the orb transforms into an Orb of Light. If the Orb of Light reaches the King of Abyss, the damage he takes increases by 10%. However, if the pattern fails and a Shadow/Abyss orb reaches the King of Abyss, he recovers HP and gains damage reduction. The Orb of Light's effect can stack up to 10 times."], es: "", kr: "", jp: "", br: "" }
                                },
                                releaseofunstablepower: {
                                    name: { en: "Release of Unstable Power", es: "Liberación de Poder Inestable", kr: "불안정한 힘의 해방", jp: "不安定な力の解放", br: "Liberação de Poder Instável" },
                                    description: { en: ["The King of Abyss performs a motion of lowering both arms. Then, 3 platforms appear at random locations on the map, marked with either a red circle, red triangle, blue circle, or blue triangle symbol, along them 3 symbols that match the platforms shape appear in random parts of the arena. Player must match both the color and shape of the symbol they pick with the corresponding platform. For example, if you pick up a red circle symbol, you must step on the red circle platform. If the player fails to match correctly, the pattern deals massive damage (ignoring iframes) to almost the entire map. Once the symbols timer expire, they will explode. It can occur alone but often overlaps with the <Meteor> pattern and/or the <Orb Barrage> pattern. It can be neglected if you have resurrection title."], es: "", kr: "", jp: "", br: "" }
                                },
                                meteor: {
                                    name: { en: "Meteor", es: "Meteoro", kr: "메테오", jp: "メテオ", br: "Meteoro" },
                                    description: { en: ["King of Abyss drops a massive meteor from the sky. This meteor can be destroyed. If not destroyed by the time it lands, it explodes, dealing fatal damage (ignoring iframes) to party members, applying a debuff that drastically reduces potion effectiveness, and recovering a part of boss's HP. Fortunately, the meteor is susceptible to debuffs and has no immunity to freezing, so it can be frozen indefinitely and pummeled to destruction. It's considered a normal monster. High duration skills with a lot of multi-hits can also slow its descent speed. The meteor shrinks in size as its HP decreases. This pattern very frequently overlaps with the Orb pattern and the 'Release of Unstable Power' pattern. The Meteor has collision, so it can significantly interfere with the <Absorb> pattern. An important point about the Meteor pattern is that while it's active, <Space Shift> and <Devour> patterns do not occur. (Meaning if you freeze a meteor infinitely, you won't need to deal with those 2 mechs)"], es: "", kr: "", jp: "", br: "" }
                                },
                                devour: {
                                    name: { en: "Devour", es: "Devorar", kr: "삼키기", jp: "貪る", br: "Devorar" },
                                    description: { en: ["The King of Abyss crouches and stands repeatedly, the screen gradually darkens, and then an explosion occurs. Red or blue platforms spawn randomly on the map. Players can only see platforms matching their current <attribute>, so they must use F1 to switch <attribute>s and check the platforms for a glow matching their color. Standing on a glowing platform creates a shield effect, allowing survival within it. Player must remain inside the shield until the pattern completely ends. Failing to enter a shield results in instant death, ignoring all resurrection effects and iframes. Both colors of platforms always spawn, so the distribution will be either 1 Red / 3 Blue, 2 Red / 2 Blue, or 3 Red / 1 Blue."], es: "", kr: "", jp: "", br: "" }
                                }
                            },
                            forcedmechs: {
                                spaceshift: {
                                    name: { en: "Space Shift", es: "Cambio Espacial", kr: "공간 전환", jp: "空間転移", br: "Mudança Espacial" },
                                    forcedat: { en: "After all <Meteor>s are destroyed" },
                                    description: { en: ["The King of Abyss acts as if letting out a huge roar. After a moment, the screen darkens, and the area shifts to the back part of the map. Then, it randomly uses one of the ultimate patterns seen from previous raid bosses (Dungeons 1~3). All these patterns ignore iframes and all resurrection effects."], es: "", kr: "", jp: "", br: "" },
                                    jumprope: {
                                        name: { en: "Abyss Worshipper's Jump Rope", es: "Saltar la Cuerda del Adorador del Abismo", kr: "심연 숭배자의 줄넘기", jp: "深淵崇拝者の縄跳び", br: "Pular Corda do Adorador do Abismo" },
                                        unavoidable: true,
                                        iframe: true,
                                        description: { en: ["The jump rope pattern from Sunken Holy Ground Phase 1. The speed and timing are somewhat different, and there's a hole in the center."], es: "", kr: "", jp: "", br: "" }
                                    },
                                    spiderwebexplosion: {
                                        name: { en: "Abyss Follower's Spider Web Explosion", es: "Explosión de Telaraña del Seguidor del Abismo", kr: "심연 추종자의 거미줄 폭발", jp: "深淵の追従者の蜘蛛の巣爆発", br: "Explosão de Teia de Aranha do Seguidor do Abismo" },
                                        unavoidable: true,
                                        iframe: true,
                                        description: { en: ["The spider web explosion pattern from Sunken Holy Ground Phase 2. It shows a total of 8 positions before the explosion pattern occurs. The safe zones are narrower than the original, and the upper platform is particularly difficult, making it hard for low-mobility characters."], es: "", kr: "", jp: "", br: "" }
                                    },
                                    instantkilllaser: {
                                        name: { en: "Dreaming Hatchling's Instant Kill Laser", es: "Láser de Muerte Instantánea de la Cría Soñadora", kr: "꿈꾸는 새끼의 즉사 레이저", jp: "夢見る幼生の即死レーザー", br: "Laser de Morte Instantânea do Filhote Sonhador" },
                                        unavoidable: true,
                                        iframe: true,
                                        description: { en: ["The laser pattern from Blooming Mineral Field Phase 1. Used once. As in the original, it first shows the laser trajectories, then fires, so quickly move to the safe zone."], es: "", kr: "", jp: "", br: "" }
                                    },
                                    starlightexplosion: {
                                        name: { en: "Awakened Myuriconus' Starlight Explosion", es: "Explosión de Luz Estelar de Myuriconus Despertado", kr: "각성한 뮤리코누스의 별빛 폭발", jp: "覚醒したミュリコヌスの星明かり爆発", br: "Explosão de Luz Estelar do Myuriconus Despertado" },
                                        unavoidable: true,
                                        iframe: true,
                                        deathtimed: true,
                                        description: { en: ["The starlight explosion pattern from Blooming Mineral Field Phase 2."], es: "", kr: "", jp: "", br: "" }
                                    },
                                    darknessswipe: {
                                        name: { en: "Dream Eater's Darkness Swipe", es: "Zarpazo de Oscuridad del Devorador de Sueños", kr: "드림 이터의 어둠의 스와이프", jp: "ドリームイーターの闇のスワイプ", br: "Golpe das Trevas do Devorador de Sonhos" },
                                        unavoidable: true,
                                        iframe: true,
                                        description: { en: ["The darkness swipe pattern from Nightmare's Crib Phase 1. As in the original, it shows the trajectory of the swipes before executing. The number of swipes increases from 1-2 to 4."], es: "", kr: "", jp: "", br: "" }
                                    },
                                    fallingorbs: {
                                        name: { en: "Nightmare Keeper's Falling Orbs", es: "Caída de Orbes del Guardián de la Pesadilla", kr: "악몽의 수호자의 낙하 오브", jp: "悪夢の守護者の落下オーブ", br: "Queda de Orbes do Guardião do Pesadelo" },
                                        unavoidable: true,
                                        iframe: true,
                                        description: { en: ["The pattern from Nightmare's Crib Phase 2. It drops orbs as in the original. The number of orbs is significantly increased; it occurs 3 times, each dropping 5 lines of orbs."], es: "", kr: "", jp: "", br: "" }
                                    }
                                },
                                berserk: {
                                    name: { en: "Berserk", es: "Berserker", kr: "광폭화", jp: "ベルセルク", br: "Berserk" },
                                    forcedat: { en: "At 5 lines" },
                                    description: { en: ["A message appears: \"The King of Abyss destroys everything.\" (or something like that)","King of Abyss recovers 115 lines of HP, and the player receives the Last Hope buff. Upon entering Berserk, King of Abyss becomes immune to debuffs and casts <Meteor>, <Orb Barrage> and <Dark Vortex> on random parts of the arena. Successfully landing the <Absorb> pattern (regardless of whether it results in Orb of Shadow or Orb of Light) cancels the Berserk state and returns King of Abyss to his normal state, making him go groggy for a short period."], es: "", kr: "", jp: "", br: "" }
                                }
                            }
                        }
                    }
                },
                // -- ABYSS RAID END
                doc: {
                    img: {
                        primary: [
                            { src: "/images/henirsdui2.png"}
                        ]
                    },
                    content: {
                        en: ["!Henir's Time and Space - Devil of Chaos!","Devil of Chaos is a new instance of Henir dungeon, where instead of fighting bosses from Bethma - Elrianode, you have to survive mechanics from Abyss, and the later Serpentium and Doom Aporia Raids, this serves as a good introduction to practice some of the mechs for later raids, the entry requirement is the same as the Abyss Raid.","On Devil of Chaos, losing will only repeat the stage instead of repeating the whole thing like regular Henir used to do. Clearing each stage has a change to upgrade a reward cube by 1 or 2 qualities at fixed chances (qualities are: Normal, Rare, Elite, Unique, Legendary). After clearing Stage 10, you will be able to choose between 4 reward types based on region content, you can choose between useful materials from Abyss to Doom Aporia. (CP Requirements per region and the rewards per quality are listed on {{https://elwiki.net/w/Henir%27s_Time_and_Space_-_Devil_of_Chaos|this link|external}})"]
                    }
                },
                monaterra: {
                    title: {
                        en: "Monaterra"
                    },
                    img: {
                        primary: [
                            { src: "/images/monaterrasdui.png"}
                        ],
                        ico: [
                            { src: "/images/harcoico.png", inline: true}
                        ]
                    },
                    content: {
                        en: [ "!Monaterra!","[img:img.primary.0]Monaterra is somewhat of a filler region. You only do this region's content for 2 reasons: Clearing any of the first 3 dungeons gives you [pic:img.ico.0]Harconium Pieces, which can be socketed into the Tenebrous Armor to gain more stats. !Dr. Pho's Monaterra Guide! gives you a full set of harconium pieces with +5% Damage to Boss stat. You should still periodically spam one of the 3 dungeons as there is a better stat to socket your tenebrous rather than damage to boss, which is Polarize. The best dungeon to spam (as its the fastest, would be !Palace of Gold Queen Medovine!).","The second (and most important thing about the region, would be to do 19-4 (The Great Steel Wall), as it grants the best up-to-date supporting title, {{https://cobodex.eu/en/title/2250|Attack of Steel Machines|external}}."]
                    }
                },
                harconiumtuning: {
                    title: {
                        en: "Harconium Tuning"
                    },
                    content: {
                        en: ["Clearing Monaterra dungons drop Harconium Tuning Reactors, which are divided into pieces, top, bottom, gloves and shoes. These are used to imbue additional effects into the Tenebrous Armor, into the Modification Slot via Magmelia > Vasili > Equipment Modification.","For the modification effect to be active, all 4 modification slots need to be socketed, similar to Tenebrous Armor Set Effect, except the effects can be different this time.","The table below shows all the possible effects a Reactor can have:","Note: Condition and Effect values are rolled independently."]
                    },
                    table: {
                        title: 'Effect Combinations',
                        labelColumn: 'effect1',
                        columns: [
                            { key: 'effect1',        label: 'Effect 1' },
                            { key: 'effect1Range',   label: 'Worst / Best' },
                            { key: 'effect2',        label: 'Effect 2' },
                            { key: 'effect2Range',   label: 'Worst / Best' }
                        ],
                        rowGroups: [
                            {
                                label: 'If the sum of Physical and Magical Defense exceeds "n"',
                                range: '40.000 / 24.000',
                                rows: [
                                    { label: 'Increase Attack/Magical Attack by +n%', range: '1% / 3%' },
                                    { label: 'Increase All Skill Damage by +n%', range: '1% / 3%' },
                                    { label: 'Increase EXP gain by +n%', range: '1% / 5%' },
                                    { label: 'Increase Critical Damage by +n%', range: '1% / 3%' },
                                    { label: 'Critical Chance by +n%', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'If Hyperactive Skill damage exceeds n%',
                                range: '80% / 20%',
                                rows: [
                                    { label: 'Increase Attack/Magical Attack by +n%', range: '1% / 3%' },
                                    { label: 'Increase All Skill Damage by +n%', range: '1% / 3%' },
                                    { label: 'Increase EXP gain by +n%', range: '1% / 5%' },
                                    { label: 'Increase Critical Damage by +n%', range: '1% / 3%' },
                                    { label: 'Critical Chance by +n%', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'If the Additional Damage stat exceeds n%',
                                range: '20% / 4%',
                                rows: [
                                    { label: 'Increase Attack/Magical Attack by +n%', range: '1% / 3%' },
                                    { label: 'Increase All Skill Damage by +n%', range: '1% / 3%' },
                                    { label: 'Increase EXP gain by +n%', range: '1% / 5%' },
                                    { label: 'Increase Critical Damage by +n%', range: '1% / 3%' },
                                    { label: 'Critical Chance by +n%', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'If the sum of All Resistences exceeds "n"',
                                range: '3000 / 1000',
                                rows: [
                                    { label: 'Increase Attack/Magical Attack by +n%', range: '1% / 3%' },
                                    { label: 'Increase All Skill Damage by +n%', range: '1% / 3%' },
                                    { label: 'Increase EXP gain by +n%', range: '1% / 5%' },
                                    { label: 'Increase Critical Damage by +n%', range: '1% / 3%' },
                                    { label: 'Critical Chance by +n%', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'If the EXP gain stat exceeds n%',
                                range: '100% / 10%',
                                rows: [
                                    { label: 'Increase Attack/Magical Attack by +n%', range: '1% / 3%' },
                                    { label: 'Increase All Skill Damage by +n%', range: '1% / 3%' },
                                    { label: 'Increase Critical Damage by +n%', range: '1% / 3%' },
                                    { label: 'Critical Chance by +n%', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'HP Decreased n%',
                                range: '-5% / -1%',
                                rows: [
                                    { label: 'Tenacity Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Tenacity Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Damage Increase to Boss Monsters +n%', range: '1% / 5%' },
                                    { label: 'Damage Decrease from Boss Monsters -n%', range: '1% / 5%' },
                                    { label: 'Action Speed Increase +n%', range: '1% / 5%' },
                                    { label: 'Movement Speed Increase +n%', range: '2% / 6%' },
                                    { label: 'Polarize: Attack/Attacked Increase +n% (Dungeon)', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'Tenacity Skill Damage Decrease n%',
                                range: '-5% / -1%',
                                rows: [
                                    { label: 'HP Increased n%', range: '2% / 6%' },
                                    { label: 'Strength Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Tenacity Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Damage Increase to Boss Monsters +n%', range: '1% / 5%' },
                                    { label: 'Damage Decrease from Boss Monsters -n%', range: '1% / 5%' },
                                    { label: 'Action Speed Increase +n%', range: '1% / 5%' },
                                    { label: 'Movement Speed Increase +n%', range: '2% / 6%' },
                                    { label: 'Polarize: Attack/Attacked Increase +n% (Dungeon)', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'Strength Skill Damage Decrease n%',
                                range: '-5% / -1%',
                                rows: [
                                    { label: 'HP Increased n%', range: '2% / 6%' },
                                    { label: 'Tenacity Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Tenacity Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Damage Increase to Boss Monsters +n%', range: '1% / 5%' },
                                    { label: 'Damage Decrease from Boss Monsters -n%', range: '1% / 5%' },
                                    { label: 'Action Speed Increase +n%', range: '1% / 5%' },
                                    { label: 'Movement Speed Increase +n%', range: '2% / 6%' },
                                    { label: 'Polarize: Attack/Attacked Increase +n% (Dungeon)', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'Bravery Skill Damage Decrease n%',
                                range: '-5% / -1%',
                                rows: [
                                    { label: 'HP Increased n%', range: '2% / 6%' },
                                    { label: 'Tenacity Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Tenacity Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Damage Increase to Boss Monsters +n%', range: '1% / 5%' },
                                    { label: 'Damage Decrease from Boss Monsters -n%', range: '1% / 5%' },
                                    { label: 'Action Speed Increase +n%', range: '1% / 5%' },
                                    { label: 'Movement Speed Increase +n%', range: '2% / 6%' },
                                    { label: 'Polarize: Attack/Attacked Increase +n% (Dungeon)', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'Tenacity Skill Cooldown Increase n%',
                                range: '+5% / +1%',
                                rows: [
                                    { label: 'HP Increased n%', range: '2% / 6%' },
                                    { label: 'Tenacity Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Damage Increase to Boss Monsters +n%', range: '1% / 5%' },
                                    { label: 'Damage Decrease from Boss Monsters -n%', range: '1% / 5%' },
                                    { label: 'Action Speed Increase +n%', range: '1% / 5%' },
                                    { label: 'Movement Speed Increase +n%', range: '2% / 6%' },
                                    { label: 'Polarize: Attack/Attacked Increase +n% (Dungeon)', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'Strength Skill Cooldown Increase n%',
                                range: '+5% / +1%',
                                rows: [
                                    { label: 'HP Increased n%', range: '2% / 6%' },
                                    { label: 'Tenacity Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Tenacity Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Damage Increase to Boss Monsters +n%', range: '1% / 5%' },
                                    { label: 'Damage Decrease from Boss Monsters -n%', range: '1% / 5%' },
                                    { label: 'Action Speed Increase +n%', range: '1% / 5%' },
                                    { label: 'Movement Speed Increase +n%', range: '2% / 6%' },
                                    { label: 'Polarize: Attack/Attacked Increase +n% (Dungeon)', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'Bravery Skill Cooldown Increase n%',
                                range: '+5% / +1%',
                                rows: [
                                    { label: 'HP Increased n%', range: '2% / 6%' },
                                    { label: 'Tenacity Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Tenacity Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Damage Increase to Boss Monsters +n%', range: '1% / 5%' },
                                    { label: 'Damage Decrease from Boss Monsters -n%', range: '1% / 5%' },
                                    { label: 'Action Speed Increase +n%', range: '1% / 5%' },
                                    { label: 'Movement Speed Increase +n%', range: '2% / 6%' },
                                    { label: 'Polarize: Attack/Attacked Increase +n% (Dungeon)', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'Damage received from Boss monsters n%',
                                range: '+5% / +1%',
                                rows: [
                                    { label: 'HP Increased n%', range: '2% / 6%' },
                                    { label: 'Tenacity Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Tenacity Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Damage Increase to Boss Monsters +n%', range: '1% / 5%' },
                                    { label: 'Action Speed Increase +n%', range: '1% / 5%' },
                                    { label: 'Movement Speed Increase +n%', range: '2% / 6%' },
                                    { label: 'Polarize: Attack/Attacked Increase +n% (Dungeon)', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'Damage dealt to Bossmonster Decreased n%',
                                range: '-5% / -1%',
                                rows: [
                                    { label: 'HP Increased n%', range: '2% / 6%' },
                                    { label: 'Tenacity Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Tenacity Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Damage Decrease from Boss Monsters -n%', range: '1% / 5%' },
                                    { label: 'Action Speed Increase +n%', range: '1% / 5%' },
                                    { label: 'Movement Speed Increase +n%', range: '2% / 6%' },
                                    { label: 'Polarize: Attack/Attacked Increase +n% (Dungeon)', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'Action Speed Decrease n%',
                                range: '-5% / -1%',
                                rows: [
                                    { label: 'HP Increased n%', range: '2% / 6%' },
                                    { label: 'Tenacity Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Tenacity Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Damage Increase to Boss Monsters +n%', range: '1% / 5%' },
                                    { label: 'Damage Decrease from Boss Monsters -n%', range: '1% / 5%' },
                                    { label: 'Movement Speed Increase +n%', range: '2% / 6%' },
                                    { label: 'Polarize: Attack/Attacked Increase +n% (Dungeon)', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'Movement Speed Decrease n%',
                                range: '-5% / -1%',
                                rows: [
                                    { label: 'HP Increased n%', range: '2% / 6%' },
                                    { label: 'Tenacity Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Tenacity Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Damage Increase to Boss Monsters +n%', range: '1% / 5%' },
                                    { label: 'Damage Decrease from Boss Monsters -n%', range: '1% / 5%' },
                                    { label: 'Action Speed Increase +n%', range: '1% / 5%' },
                                    { label: 'Polarize: Attack/Attacked Increase +n% (Dungeon)', range: '1% / 3%' }
                                ]
                            },
                            {
                                label: 'Polarize: Attack/Attacked Decrease n% (Dungeon)',
                                range: '-5% / -1%',
                                rows: [
                                    { label: 'HP Increased n%', range: '2% / 6%' },
                                    { label: 'Tenacity Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Damage Increase +n%', range: '1% / 5%' },
                                    { label: 'Tenacity Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Strength Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Bravery Skill Cooldown Decrease -n%', range: '1% / 5%' },
                                    { label: 'Damage Increase to Boss Monsters +n%', range: '1% / 5%' },
                                    { label: 'Damage Decrease from Boss Monsters -n%', range: '1% / 5%' },
                                    { label: 'Action Speed Increase +n%', range: '1% / 5%' },
                                    { label: 'Movement Speed Increase +n%', range: '2% / 6%' }
                                ]
                            }
                        ]
                    }
                }
            }
        },
        stage6: {
            title: { en: "Stage 6", es: "Etapa 6", kr: "6단계", jp: "ステージ6", br: "Estágio 6" },
            stage6_title: { en: "Serpentium", es: "Serpentium", kr: "서펜티움", jp: "", br: "" },
            sections: {
                serpentium: {
                    img: {
                        primary: [
                            { src: "/images/serpentiumsdui.png"},
                            { src: "/images/serpentiumrui.png", float: "left"}
                        ],
                        ico: [
                            { src: "/images/exikel.png", inline: true},
                            { src: "/images/zetrium.png", inline: true},
                            { src: "/images/glowing.webp", inline: true},
                            { src: "/images/antenna.webp", inline: true},
                            { src: "/images/maestro.webp", inline: true},
                        ]
                    },
                    title: {
                        en: "Lategame"
                    },
                    content: {
                        en: ["!Serpentium!","[img:img.primary.0]From here onwards, !Dr. Pho no longer helps you!. Here in Serpentium lies the next armor tier in progression: The Exascale Armor.","Exascale consists of 2 different systems: Circuits, and Chips. Chip System is like Harconium with extra steps, while Circuit system is entirely new. (Refer to the Circuits and Chips Guide for details)","Circuits are obtained by clearing any of the first 3 serpentium dungeons, of which !Madame Corae's Garden! drops the most, while also dropping a good alternative accessory for the Bottom slot called [pic:img.ico.2]{{https://cobodex.eu/en/item/30684|Glowing Flower|external}}. With enough damage this is also the fastest dungeon, so you should do it at least 15x a week to get the dedicated reforge materials for the Exascale Armor, them being [pic:img.ico.0]Exikel and [pic:img.ico.1]Zetrium.","Contrary to Circuits, Chips cannot be obtained by normal dungeons, they're !exclusive to Serpentium Raid and Doom Aporia!.","[heading:Serpentium Raid] [cp:530,000|Required Combat Power to enter.]","Filler raid (does not mean it is easy though). It consists of 2 dungeons: !Serpentium Tower! and !Orchestra Hall!.","!Raid Rewards!","[pic:img.primary.1]Serpentium Raid rewards with the previously mentioned chips, and 2 new accessories, [pic:img.ico.3]{{https://cobodex.eu/en/item/30685|Antenna Earring|external}} and [pic:img.ico.4]{{https://cobodex.eu/en/item/30686|Maestro Halo|external}}, which serve as official replacements for the Berthe Raid accessory set. Additionally, Players can receive a cube upon filling a pity gauge, this cube allows players to recieve any of the 2 raid accessories of their choose.","^Clearing a raid dungeon for the first time in a week increases the pity gauge by 6.25% (12.5% per full run, 8 weeks to pity).^","This raid also lets you obtain {{https://cobodex.eu/en/title/2320|Concerto|external}}, which is the 2nd best !awakening title! in the game as of now. As always, there's no need to rush the obtainment of the title, as the difference is only 5% from the previous awakening title."]
                    }
                },
                atmaram: {
                    img: {
                        primary: [
                            { src: "/images/atmaramsdui.png"}
                        ],
                        ico: [
                            { src: ""}
                        ]
                    },
                    content: {
                        en: ["!Atma'ram!","[img:img.primary.0]Atma'ram consists of 3 dungeons, each having a different purpose: !Magma's Breath! is the direct replacement of Plegas' Reflection. !Aqua Whistle! is the successor of Heroic Dungeon, but with random outcomes (often called random number generation, or RNG), and the 3rd dungeon is a giant boss dungeon, similar to Plegas' Labyrinth / The Great Steel Wall, called !Spirit Lord's Temple!. This dungeon gives 5 accessories, them using the Top, Face (Bottom), Face (Middle), Necklace and Arm accessory slots. Those accessories serve as the official replacement of the master road accessory set.","Atma set is divided by 6 types and 4 qualities (Note: Accessories are guaranteed to drop on run, but the quality and type are determined randomly, and its limited to 10 rewards per week), except for Mandala (Top Piece), the types are: Flow, Grove, Wind, Flame, Darkness, Earth, and the qualities are Normal, Rare, Elite and Unique. but honestly only Flow, Grove and Wind are worth using. Each type has a different set effect, for flow: the set effect is @@info:10% - 20%@@ Attack Power for 60s upon using 3 consumables (unique), @@info:20% - 60%@@ Cooldown Reduction (CDR) upon using consumable @@mute:(15s CD)@@. For grove: @@info:20% - 30%@@ Critical Damage, Critical@@danger: -6%@@. for wind: @@success:20% - 50%@@ EXP Gain.","Flow and Grove are for DPS, while Wind for EXP farm.","Atma accessories also have special additional effect stats, similar to those in weapons/armor, the amount of additional effects range from 0 (normal) to 3 (unique). {{https://elwiki.net/w/Atma%27Ram_Accessories#Set_List|Accessories List|external}} | {{https://elwiki.net/w/Atma%27Ram_Accessories#Identifiable_Stats|Possible Effects|external}}"]
                    }
                },
                md: {
                    img: {
                        primary: [
                            { src: "/images/mdsdui.png"}
                        ]
                    },
                    content: {
                        en: ["!Mirror Del!","[img:img.primary.0]This region is some sort of mini rogue-lite, giving you 3 random shuffled dungeons (remix versions of older content) each week, Upon unlocking the region, players will unlock the [quest:Resonating Artifact|Completing this quest advances the Master Artifact to Stage 5.] Epic Quest; Completing it will advance the Master Artifact to Stage 5, unlocking a 4th line on Hidden Power that allows you to unlock both traits for one unique skill of your liking.","When clearing mirror del dungeons you will recieve buffs that stay until you clear the 3rd stage (dungeon). Upon clearing the 3rd stage, all buffs vanish and you recieve a Mirror Del Artifact, which are a upgraded version of the normal Artifact pieces. (Refer to the Master Artifact Guide for more info)","Once <Memory Restoration> reaches 4/5, the 3rd stage will change to be a brand new dungeon. These have higher HP versus normal stage 3 dungeons. Mirror Del Artifact Ring are exclusive to the special stage 3 dungeons."]
                    },
                },
                apo: {
                    img: {
                        primary: [
                            { src: "/images/dasdui.png"},
                            { src: "/images/darui.png", float: "left"}
                        ]
                    },
                    content: {
                        en: ["!Doom Aporia Raid!","[img:img.primary.0]Doom Aporia is a major raid composed of 5 dungeons, !Cornerstore of Prophecy!, !Nightmare: Reset Room!, !Queen's Throne Hall!, !Wilting Tower: Flight!, and !Wilting Tower: Fall!.","!Raid Rewards!","[pic:img.primary.1]Clearing Doom Aporia Raid dungeons for the first time in a week will drop 3 Heart Fragments (Except Wilting Tower: Flight), T-Type Circuits and Chips.","!Accessories:! First 3 dungeons can drop Raid Accessories at a fixed chance. Repeated clear can also drop accessories, but its highly unlikely. These accessories are: {{https://cobodex.eu/en/item/30687|Book of Fate|external}}, {{https://cobodex.eu/en/item/30689|Type-Q Queen's Medal|external}} and {{https://cobodex.eu/en/item/30688|Shackles of Soul|external}}, which serve as an official replacement for Abyss Raid accessory set.","Additionally, This raid also has a pity gauge, Weekly clear will increase gauge by 1.65%, up to 8.25% per Full run.","!Weapon!: Alongside the Accessory pity gauge, there's also a pity bar dedicated to weapon, the max level of this bar is 15, each level up will increase the chance of dropping the new weapon: !Undead Dragon's Will!, when clearing Wilting Tower: Fall. {{/images/UDWlvtable.png|Weapon Drop Rate per Level|external}}","Same as the previous two weapons, Undead Dragon's Will has stages. (Refer to the Weapon Advancement System Guide for info)"]
                    }
                },
                neb: {
                    img: {
                        primary: [
                            { src: "/images/nebulonsdui.png"},
                        ],
                        ico: [
                            { src: "/images/faceguard.webp", inline: true},
                            { src: "/images/methane.png", inline: true},
                            { src: "/images/metholone.png", inline: true}
                        ]
                    },
                    content: {
                        en: ["!Early Nebulon!","[img:img.primary.0]","[heading:Methane Loading Dock] [cp:1,200,000|Also requires Exascale Armor; Tenebrous or lower armor cannot enter.]","At this point in progression, this is the EXP dungeon to run. It replaces Magma's Breath and can drop a new face-bottom accessory: [pic:img.ico.0]{{https://cobodex.eu/en/item/30871|Elite Glitter's Faceguard|external}}, which serves as a direct replacement for Baryon's Fur, the dungeon also counts towards Nebulon's reforge material weekly quest, so it's the way to go to get the dedicated materials [pic:img.ico.1]Methane and [pic:img.ico.2]Metholone for the endgame Nebulon Suit Armor obtainable via Nebulon Raid. Alongside this dungeon theres also !Methane Mining Site! which is a one entry per day dungeon. It gives a high fixed amount of EXP on clear, while also giving a chance to get dock's accessory. Since you can enter to this dungeon with Tenebrous, its a good alternative to farm for those who don't have EXP gear or those who still cannot enter with Exascale."]
                    }
                },
                st: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Serpentium Tower"],
                            es: ["Torre Serpentium"],
                        }
                    },
                    num: {
                        en: "",
                        es: "",
                        kr: "",
                        jp: "",
                        br: ""
                    },
                    name: {
                        en:"- [terminology.0] -",
                        es:"- [terminology.0] -",
                        kr:"- [terminology.0] -",
                        jp:"- [terminology.0] -",
                        br:"- [terminology.0] -"},
                    content: {
                        phase1: {
                            phasenum: {
                                en: "Phase 1",
                                es: "Fase 1",
                                kr: "1단계",
                                jp: "フェーズ1",
                                br: "Fase 1"
                            },
                            phasebname: {
                                en: "Security System Core",
                                es: "Núcleo del Sistema de Seguridad",
                                kr: "",
                                jp: "",
                                br: ""
                            },
                            concepts: {
                                chargingrod: {
                                    name: {
                                        en: "Phase Gimmick",
                                        es: "Truco de Fase",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "When a player gets hit by any of the boss' attacks, they will receive one stack of Surveillance that lasts for 15 seconds. When any player in the party reaches 30 stacks, that player's stacks will be removed and the boss will instantly cast Activate Annihilation Mode.",
                                            "Additionally, multiple charging rods will be set up across the arena (4 on the left side, 4 on the right side). These charging rods are initially inactive, but will be activated for certain attacks."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            np: {
                                activateannihilationmode: {
                                    name: {
                                        en: "Activate Annihilation Mode",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "The boss erratically fires off lasers coming from all directions. The location of these lasers is indicated by red warning lines briefly before they are fired.",
                                            "- The lasers appear to fire randomly with no consistency or pattern.",
                                            "- The hitbox of the lasers is significantly larger than what the warning lines suggest (reaching about 3 players wide), meaning the safe spots are smaller than one might initially expect.",
                                            "It is possible to avoid these lasers by using special active skills with long invincibility frames.",
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        diff3: {
                                            name: {
                                                en: "Difficulty 3 Variation:",
                                            },
                                            description: {
                                                en: "- Cannot be avoided with invincibility frames.",
                                            }
                                        }
                                    }
                                },
                                electromagneticenergyrelease: {
                                    name: {
                                        en: "Electromagnetic Energy Release",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "The boss releases a stream of electric energy around itself, dealing minor damage and inflicting a random debuff on any players hit.",
                                            "- Amongst the debuffs this attack can inflict, the most common appear to be Confusion, Move Slowdown, and Aging.",
                                            "All the debuffs can be removed with skills that cleanse debuffs or provides debuff immunity."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        diff3: {
                                            name: {
                                                en: "Difficulty 3 Variation:",
                                            },
                                            description: {
                                                en: "- This attack deals multiple hits.",
                                            }
                                        }
                                    }
                                },
                                electromagneticenergyring: {
                                    name: {
                                        en: "Electromagnetic Energy Ring",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "The boss releases a ring of electricity around itself, dealing minor continuous damage, and inflicting Stiff Body, decreasing physical and magical attack for 10 seconds.",
                                            "Unlike Electromagnetic Energy Release, only the ring of electricity has a hitbox. Players can avoid this attack by either standing close to the boss (within the red colored zone), or by standing away from the boss, beyond the reach of the electricity.",
                                            "The Stiff Body debuff can be removed with skills that cleanse debuffs or provides debuff immunity."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                directionalcharge: {
                                    name: {
                                        en: "Directional Charge",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Charges a short distance in one cardinal direction, leaving behind a pulsing trail of electricity. Players hit by either the charge or the electric trail will be inflicted with Leg Injury for 5 seconds.",
                                            "Neither parts of this attack deal significant damage. However, due to the multi-hit nature of this attack, it can be easy for a player to unintentionally accumulate Surveillance stacks.",
                                            "The Stiff Body can be removed with skills that cleanse debuffs or provides debuff immunity."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                chargingrodlaser: {
                                    name: {
                                        en: "Charging Rod Laser",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Activates three pairs of charging rods, which then fire a horizontal laser between each set. Any players hit will be inflicted with Confusion for 7 seconds.",
                                            "The lasers do not last for long and deal minor damage.",
                                            "The lasers are capable of very slightly hitting players one platform above, depending on a multitude of factors. This should be kept in mind for Lu/Ciel players in particular, as to avoid unintentionally being hit by a laser."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                electricterrain: {
                                    name: {
                                        en: "Electric Terrain",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Fires a beam of electricity which descends and covers the ground for a short period of time. If a red beam is fired, the electricity will cover the bottom-most platform (ie. the ground floor). If a yellow beam is fired, the electricity will cover the middle platform above the ground.",
                                            "While the attack does not inflict too much damage due to its multi-hit nature, it can be easy for a player to unintentionally accumulate Surveillance stacks."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                designatedbombardment: {
                                    name: {
                                        en: "Designated Bombardment",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Targets a random player with a golden crosshair, the crosshair will follow that player for a period of time before locking into place. Fires a large missile at the targeted location that detonates into a large explosion, inflicts heavy damage.",
                                            "- The explosion radius is roughly half of the screen. It is strongly recommended that the targeted player baits the missile far away from the rest of the party.",
                                            "- The explosion deals significant damage, enough to kill players without heavy mitigation.",
                                            "Targeted player is marked with the Target Set debuff."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        diff3: {
                                            name: {
                                                en: "Difficulty 3 Variation:",
                                            },
                                            description: {
                                                en: "- The boss will target 2 players.",
                                            }
                                        }
                                    }
                                },
                                totalelectricaldischarge: {
                                    name: {
                                        en: "Total Electrical Discharge",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Releases a large stream of lightning from high above. The lightning will either fire in a single vertical line, a spread of 3 lines, or a spread of 5 lines.",
                                            "The angle of which the lasers are fired are not only indicated by a brief warning light, but also the Core will call out which lasers it will fire indicated by mention the numbers 1-5."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            mechs: {
                                generalinfo: {
                                    name: {
                                        en: "Mechanics General Info",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "The boss will perform one of these moves approximately every minute, or forcibly at 151x HP bars if one has not been performed already."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                chargingoverload: {
                                    name: {
                                        en: "Charging Overload",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "The boss will tether itself to one of the Charging Rods, healing 1% of its max HP every 5 seconds. After 60 seconds, the boss will finish charging and unleash a powerful electric discharge, instantly killing all players. Players must charge it by attacking it, completely charging it after dealing 10% of its total HP in damage. After the core is fully charged, the Charging Rod the boss was tethered to will need to be cooled down via the Dungeon Special Function key (default: F1). Failure to do so will cause the boss to overheat and explode, instantly killing all players.",
                                            "- Players are able to tether to one of the remaining Charging Rods using the Dungeon Special Function key (default: F1), and are granted the Charging buff that increases their physical/magical attack by 30% for 10 seconds.",
                                            "The boss is capable of performing other attacks while charging."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        solo: {
                                            name: {
                                                en: "Solo Mode Variation:",
                                            },
                                            description: {
                                                en: ["- The boss will not heal, instead automatically entering its fully charged state leading into overheat.","- Players only need to disconnect the boss from its charging rod."]
                                            }
                                        }
                                    }
                                },
                                corecharging: {
                                    name: {
                                        en: "Core Charging",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    unavoidable: true,
                                    groggy: true,
                                    description: {
                                        en: [
                                            "The boss moves to the center of the map and becomes untargetable. It will activate all the charging rods and begin generating blue energy cores that periodically fall from the top of the screen. If the boss obtains one energy core, it will restore 10% of its HP. If the boss obtains three energy cores, it will deal an explosive attack that instantly kills all players, failing the raid. Players must interact with a charging rod via the Dungeon Special Function key (default: F1) and connect the tether to the boss. Afterwards, players must obtain a blue energy core, allowing them to deactivate one charging rod (also with the Dungeon Special Function key (default: F1)).",
                                            "- One player can grab and connect multiple tethers at once.",
                                            "If a player obtains an energy core, there will be a blue light surrounding their character, and they will receive the Charging Energy buff. Both of these will disappear once the player has deactivated a charging rod.",
                                            "If a player with an energy core obtains a second one, they will instantly die."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        solo: {
                                            name: {
                                                en: "Solo Mode Variation:",
                                            },
                                            description: {
                                                en: ["- Only the top 4 charging rods will be activated.","- Players do not have to connect a tether to the boss, going directly to the deactivation phase.",]
                                            }
                                        }
                                    }
                                },
                                circuitoverload: {
                                    name: {
                                        en: "Circuit Overload",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    unavoidable: true,
                                    groggy: true,
                                    description: {
                                        en: [
                                            "The boss moves to a random location on the right side of the arena and becomes untargetable. At the same time, a charging rod will spawn on the left side of the arena. This charging rod will emit a red stream of electricity. Standing in the red stream will be inflicted with stacks of Charging. Once it reaches 5 stacks, the player will freeze in place and extend the red stream in the direction they're facing. Players must use their bodies to create a relay from the charging rod to the boss.",
                                            "When a player comes into contact with the red electric stream, they will be immobilized whether on the ground or in midair.",
                                            "Players who are connected to the charging rod will emit electricity a short distance directly above/below them, as well as horizontally in the direction they are facing.",
                                            "Players who are connected to another player will only emit electricity horizontally in the direction they are facing."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        diff3: {
                                            name: {
                                                en: "Difficulty 3 Variation:",
                                            },
                                            description: {
                                                en: "- The range of the player-released electricity is reduced.",
                                            }
                                        },
                                        solo: {
                                            name: {
                                                en: "Solo Mode Variation:",
                                            },
                                            description: {
                                                en: "- A nearly complete path will automatically be generated, only requiring one final connection, players simply need to stand in front of the boss looking toward its direction to complete the chain."
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        phase2: {
                            phasenum: {
                                en: "Phase 2",
                                es: "Fase 2",
                                kr: "2단계",
                                jp: "フェーズ2",
                                br: "Fase 2"
                            },
                            phasebname: {
                                en: "Defense System",
                                es: "Sistema de Defensa",
                                kr: "",
                                jp: "",
                                br: ""
                            },
                            concepts: {
                                phasegimmick: {
                                    name: {
                                        en: "Phase Gimmick",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "When a player gets hit by any of the boss' attacks, they will receive one stack of Surveillance that lasts for 15 seconds. When any player in the party reaches 30 stacks, that player's stacks will be removed and the boss will instantly cast Activate Annihilation Mode.",
                                            "Additionally, the boss will periodically target 1~2 players with a red and teal beam. After a few seconds, the boss will fire a cube traveling along the path of the beam. If the cube hits a player, it will deal a small amount of damage. If the cube hits the boss, it will decrease its damage reduction by 4% per cube. If the boss is hit by 15 of these cubes, it will cease attacking and enter a groggy state for a short period of time. Using 3 hyperactive skills will extend this groggy duration.",
                                            "In Difficulty 3, each cube will decrease the boss' damage reduction by 3.5%."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            np: {
                                activateannihilationmode: {
                                    name: {
                                        en: "Activate Annihilation Mode",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "The boss erratically fires off lasers coming from all directions. The location of these lasers is indicated by red warning lines briefly before they are fired. These lasers could be horizontal, vertical, or diagonal.",
                                            "The hitbox of the lasers is significantly larger than what the warning lines suggest (reaching about 3 players wide), meaning the safe spots are smaller than one might initially expect.",
                                            "It is possible to avoid these lasers by using special active skills with long invincibility frames such as Spriggan, Particle Ray, or certain master skills such as Dignity.",
                                            "It is not recommended to use your hyperactive skill, due to its long cooldown and its necessity in prolonging groggy phases."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        diff3: {
                                            name: {
                                                en: "Difficulty 3 Variation:",
                                            },
                                            description: {
                                                en: ["- The lasers cannot be avoided with invincibility frames.",
                                                "- The lasers appear to fire randomly with no consistency or pattern."],
                                            }
                                        }
                                    }
                                },
                                missileexplosion: {
                                    name: {
                                        en: "Missile Explosion",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Targets a random player with a red, square-shaped reticle and the Target Set debuff. After ~2 seconds, the boss fires a missile which will track down the player, exploding in a large area upon contact with said player or after a certain period of time.",
                                            "The missile explosion deals heavy damage.",
                                            "It is recommended for the targeted player to lure the missile away from the rest of the party.",
                                            "The reticle may be difficult to notice due to it blending in with the colors of the environment and the boss' other attacks. It is recommended to ensure that players have a resurrection effect or title active when the reticle spawns."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                lasersweep: {
                                    name: {
                                        en: "Laser Sweep",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "The boss moves upwards and fires a vertical laser downwards while moving left or right.",
                                            "The boss will never sweep the edges of the map, always stopping before or sweeping the other direction."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                stationarylaser: {
                                    name: {
                                        en: "Stationary Laser",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Fires a stationary vertical or diagonal laser that deals moderate damage and inflicts Confusion for ?? seconds.",
                                            "The boss can fire multiple stationary lasers at the same time.",
                                            "The Confusion can be removed with skills that cleanse debuffs or provides debuff immunity."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                targetedlaser: {
                                    name: {
                                        en: "Targeted Laser",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Targets a random player and fires a large laser, dealing heavy damage."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                activateannihilationmodehorizontal: {
                                    name: {
                                        en: "Activate Annihilation Mode - Horizontal",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "The boss targets a random player with a horizontal laser. After a brief moment, the laser's position will be locked and the laser fired.",
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        diff3: {
                                            name: {
                                                en: "Difficulty 3 Variation:",
                                            },
                                            description: {
                                                en: "- Cannot be avoided with invincibility frames.",
                                            }
                                        }
                                    }
                                },
                                activateannihilationmodevertical: {
                                    name: {
                                        en: "Activate Annihilation Mode - Vertical",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "The boss targets a random player with a vertical laser. After a brief moment, the laser's position will be locked and the laser fired.",
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        diff3: {
                                            name: {
                                                en: "Difficulty 3 Variation:",
                                            },
                                            description: {
                                                en: "- Cannot be avoided with invincibility frames.",
                                            }
                                        }
                                    }
                                },
                                activateannihilationmodecross: {
                                    name: {
                                        en: "Activate Annihilation Mode - Cross",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "The boss targets a random player with an X-shaped laser. After a few seconds, the laser's position will be locked and the lasers fired. This is always performed in tandem with a Targeted Laser.",
                                            "It is recommended for the targeted player to bait this laser away from the rest of the party.",
                                            "The boss will often use Activate Annihilation Mode - Horizontal at the same time as this attack."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        diff3: {
                                            name: {
                                                en: "Difficulty 3 Variation:",
                                            },
                                            description: {
                                                en: "- Cannot be avoided with invincibility frames.",
                                            }
                                        }
                                    }
                                },
                                minefield: {
                                    name: {
                                        en: "Minefield",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Disperses 12 mines - 6 on each side - which explode after a short period of time. Both the initial hit and the explosion deal moderate damage and inflict Confusion for ?? seconds.",
                                            "The Confusion can be removed with skills that cleanse debuffs or provides debuff immunity."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                electromagneticdischarge: {
                                    name: {
                                        en: "Electromagnetic Discharge",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "The boss turns to face the camera and spins around while releasing electricity. The boss will heal 5x HP bars per player hit. Additionally, any players hit will have all their Active and Special Active Skills set on cooldown for 2 seconds per hit.",
                                            "Due to the quick multi-hit nature of this attack, it is easy for your skills to end up on a 20s+ cooldown."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            mechs: {
                                generalinfo: {
                                    name: {
                                        en: "Mechanics General Info",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "The boss will perform one of these moves approximately every minute, or forcibly at 151x HP bars if one has not been performed already."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                securitykeyscan: {
                                    name: {
                                        en: "Security Key Scan",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    unavoidable: true,
                                    description: {
                                        en: [
                                            "Assigns every living player a security key, indicated by the mark above their character's head and the respective Pass Obtained buff. After a certain amount of time, the boss will scan the arena from left to right. If it detects any players, at the end of the scan it will release a fatal attack, killing everyone and failing the raid. Players must find and activate a barrier matching their security key and hide inside it during the scan. Each barrier requires two adjacent levers to be activated with the Dungeon Special Function key (default: F1).",
                                            "You will be inflicted with Unavoidable Death, rending revival abilities useless.",
                                            "One player is able to activate both levers.",
                                            "The barrier will deactivate after a certain amount of time. Players should take caution to not activate the barrier too early."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                consecutivescan: {
                                    name: {
                                        en: "Consecutive Scan",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    unavoidable: true,
                                    description: {
                                        en: [
                                            "Displays three security keys, one after another, and then scans the arena from left to right three times. Players must enter the barrier matching the security keys, in order, to avoid being detected. If the boss detects any players, at the end of the scan it will release a fatal attack, killing everyone and failing the raid.",
                                            "eg: The boss displays the yellow mark first, then green, then blue. Players must first hide within the yellow barrier while the boss scans the arena. When it is safe to do so, players must then move to the green barrier and wait for the boss to execute the second scan. Finally, players must move to the blue barrier and wait for the boss to execute the third scan.",
                                            "You will be inflicted with Unavoidable Death, rending revival abilities useless.",
                                            "The barriers are spawned in random locations around the arena."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                targetedconsecutivelasers: {
                                    name: {
                                        en: "Targeted Consecutive Lasers",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Targets every player with a laser from high above, indicated by a red square reticle. After a few seconds, these lasers lock in place and fire. This repeats a total of three times.",
                                            "The boss will only use this attack in Difficulty 3."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            }
                        }
                    }
                },
                oh: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Orchestra Hall"],
                            es: ["Sala de la Orquesta"],
                        }
                    },
                    num: {
                        en: "",
                        es: "",
                        kr: "",
                        jp: "",
                        br: ""
                    },
                    name: {
                        en:"- [terminology.0] -",
                        es:"- [terminology.0] -",
                        kr:"- [terminology.0] -",
                        jp:"- [terminology.0] -",
                        br:"- [terminology.0] -"},
                    content: {
                        phase1: {
                            phasenum: {
                                en: "Phase 1",
                                es: "Fase 1",
                                kr: "1단계",
                                jp: "フェーズ1",
                                br: "Fase 1"
                            },
                            phasebname: {
                                en: "Conductor",
                                es: "Director",
                                kr: "",
                                jp: "",
                                br: ""
                            },
                            concepts: {
                                phasegimmick: {
                                    name: {
                                        en: "Phase Gimmick",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "When a player gets hit by any of the boss' attacks, they will receive one stack of Torment of Inspiration that lasts for the remainder of the fight. Upon reaching five stacks, the debuff will be replaced with Source of Inspiration which also lasts for the remainder of the fight. When a player with the Source of Inspiration debuff is hit by certain attacks, they will 'retain' this attack and can press the Dungeon Special Function key (default: F1) to Release and 'repeat' the attack to remove the Source of Inspiration.",
                                            "If a player obtains a second stack of Source of Inspiration, they will forcefully Release any attack they are 'retaining'. If a player is hit by another player's Release, they will also gain a stack of Source of Inspiration although without the forced Release.",
                                            "Finally, when the boss is hit by any Releases, it will restore 5% of its max HP."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            np: {
                                teleport: {
                                    name: {
                                        en: "Teleport",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Teleport next to a player. He will have hyper armor when doing this, cleansing any debuff he is applied with."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                batonswing: {
                                    name: {
                                        en: "Baton Swing",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Swings his baton twice and finishes with a small musical explosion from the ground in front. Each hit will inflict one stack of Torment of Inspiration.",
                                            "This is the Conductor's most frequently used attack while players are within range."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                violinperformance: {
                                    name: {
                                        en: "Violin Performance",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Pulls out a violin and plays a short melody. The melody resonates as a line AoE that covers the entire platform Conductor is standing on. The violin melody will continuously damage any players in range and apply a Torment of Inspiration stack per hit. Any players hit will additionally be afflicted with a Violin's Melody debuff that decreases all attack for 10 seconds.",
                                            "When a player with Source of Inspiration is hit by this attack, the Violin Release will change slightly depending on the number of stacks.",
                                            "- At one stack, the Violin Release will emit a line AoE that covers the entire platform the player is standing on.",
                                            "- At two stacks, the Violin Release will emit 3 line AoEs - one on the platform the player is standing on, as well as one directly above and below.",
                                            "- At three stacks, the Violin Release will emit 5 line AoEs, essentially encompassing the entire stage.",
                                            "The violin melody is capable of hitting slightly above one platform. Players should move two platforms above to ensure they are not hit by the attack.",
                                            "Players are recommended to Release the violin melody either at the top-most platform or the bottom-most platform, depending on where the boss and the rest of the party are.",
                                            "Players should take caution Releasing the violin melody at the top-most platform when the boss is about to perform an Ultimate Attack, as he is capable of healing from Releases during this time."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        diff3: {
                                            name: {
                                                en: "Difficulty 3 Variation:",
                                            },
                                            description: {
                                                en: "- The Conductor will spawn 2 AoE lines: one on the platform directly above him, and one on the platform directly below him.",
                                            }
                                        }
                                    }
                                },
                                celloperformance: {
                                    name: {
                                        en: "Cello Performance",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Pulls out a cello and plays a short melody, emitting a circular AoE around him. The cello melody will continuously damage any players in range and apply a stack of Torment of Inspiration per hit.",
                                            "When a player with Source of Inspiration is hit by this attack, the Cello Release will linger for a longer period of time, depending on the number of stacks.",
                                            "Players are recommended to Release the cello melody in a corner away from the rest of the party.",
                                            "Players should take caution Releasing the cello melody in the top left corner when the boss is about to perform an Ultimate Attack, as he is capable of healing from Releases during this time."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        diff3: {
                                            name: {
                                                en: "Difficulty 3 Variation:",
                                            },
                                            description: {
                                                en: "- After this attack ends, the Conductor will spawn 4 clones of himself that repeat the performance, the four clones will either be directly above, below, and to his sides, or at each diagonal position.",
                                            }
                                        }
                                    }
                                },
                                fluteperformance: {
                                    name: {
                                        en: "Flute Performance",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Pulls out a flute and plays a melody, emitting a circular AoE around him. While the wavelength of the melody is red, the AoE size will gradually increase and attacking Conductor will cause the AoE size to decrease. While the wavelength of the melody is blue, the AoE size will gradually decrease and attacking Conductor will cause the AoE size to increase. After playing through both color wavelengths, the AoE will explode, dealing lethal damage and inflicting one stack of Torment of Inspiration.",
                                            "When a player with Source of Inspiration is hit by this attack, the Flute Release will appear as a yellow wavelength around the player. This wavelength will continuously grow in size until the player Releases it.",
                                            "Difficulty 3 Variation:",
                                            "- The Conductor will spawn a clone that simultaneously plays the flute.",
                                            "Players should take caution Releasing the flute melody in the top left corner when the boss is about to perform an Ultimate Attack, as he is capable of healing from Releases during this time."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        diff3: {
                                            name: {
                                                en: "Difficulty 3 Variation:",
                                            },
                                            description: {
                                                en: "- The Conductor will spawn a clone that simultaneously plays the flute.",
                                            }
                                        }
                                    }

                                }
                            },
                            mechs: {
                                generalinfo: {
                                    name: {
                                        en: "Mechanics General Info",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Conductor will become untargetable and will randomly use the following attacks at certain HP intervals.",
                                            "250x / 151x / 100x"
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                skilledperformance: {
                                    name: {
                                        en: "Skilled Performance",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    unavoidable: true,
                                    groggy: true,
                                    description: {
                                        en: [
                                            "The conductor will teleport to the top left of the arena and become intangible. Music notes will appear across the map color coded: blue Crotchet, purple Quaver, and red Semiquaver. A bar will move from the left side of the arena to the right. Players must use a Special Active when the bar passes by the note, the type of Special Active will correspond to the color: Tenacity for blue, Strength for purple, and Bravery for red. Depending on how successful your team is at the performance, varying outcomes can occur.",
                                            "A perfect performance will put the boss in a staggered state and increase team damage.",
                                            "If one note is not successfully played, the boss will deal massive damage to the party.",
                                            "If two or more notes are missed, the entire party will be killed."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                tuningperformance: {
                                    name: {
                                        en: "Tuning Performance",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    unavoidable: true,
                                    groggy: true,
                                    description: {
                                        en: [
                                            "The conductor will teleport to the top left of the arena and become intangible. A red bar will appear on the left side of the area and a constant pushing force will pull you toward the left side. A string of 10 notes will appear beneath the boss's health bar. Music notes will begin to travel from the right side of the map to the left, make the correct sequence of notes hit the red bar. Change or destroy the note by either attacking them with commands, or using the Dungeon Special Function key (default: F1). Depending on how successful your team is at the performance, varying outcomes can occur.",
                                            "You will be inflicted with Unavoidable Death, rending revival abilities useless.",
                                            "While the notes that appear can start in different stages, they will progress: Crotchet → Quaver → Semiquaver → destroyed.",
                                            "A perfect performance will put the boss in a staggered state and increase team damage.",
                                            "If one note is not successfully played, the boss will deal massive damage to the party.",
                                            "If two or more notes are missed, the entire party will be killed."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        diff3: {
                                            name: {en: "Difficulty 3 Variation:"},
                                            description: {en: [" - The music sheet may include a Repeat Sign, causing certain sequences to repeat.",]}
                                        }
                                    }
                                },
                                conductorcheck: {
                                    name: {
                                        en: "Conductor Check",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    unavoidable: true,
                                    groggy: true,
                                    description: {
                                        en: [
                                            "Many blue orbs will appear across the map. Each will appear in columns of 4 of the same music note. A music sheet will appear beneath the boss's health bar. Each player will be assigned a number 1 up to 6 (depending on party size) indicative of the order the boss will check on them. Based on the type of note and what staff they're placed on in the music sheet, a player must stand on the blue orb representing that note. The boss will cycle through all available team members and will cycle back to the player marked with 1 and so on till the full performance is complete. Depending on how successful your team is at the performance, varying outcomes can occur.",
                                            "You will be inflicted with Unavoidable Death, rending revival abilities useless.",
                                            "The four staffs of the music sheet line up with the platform layers and column of 4 notes.",
                                            "While there are three columns of Crotchets, and two columns of Quavers and Semiquavers, the existence of repeating columns is just there for visual clarity, which one you use doesn't matter so long as it is the right note.",
                                            "A perfect performance will put the boss in a staggered state and increase team damage.",
                                            "If one note is not successfully played, the boss will not retaliate, but will not be staggered.",
                                            "If two or more notes are missed, the entire party will be killed."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        solo: {
                                            name: {en: "Solo Mode Variation:"},
                                            description: {en: ["- The player will be marked with a random number 1-6, all the other positions will be automatically filled by robots.",]}
                                        },
                                        diff3: {
                                            name: {en: "Difficulty 3 Variation:"},
                                            description: {en: [" - The music sheet may include a Repeat Sign, causing certain sequences to repeat, the order which Conductor checks on player still remains the same.",]}
                                        }
                                    }
                                }
                            }
                        },
                        phase2: {
                            phasenum: {
                                en: "Phase 2",
                                es: "Fase 2",
                                kr: "2단계",
                                jp: "フェーズ2",
                                br: "Fase 2"
                            },
                            phasebname: {
                                en: "Maestro",
                                es: "",
                                kr: "",
                                jp: "",
                                br: ""
                            },
                            concepts: {
                                phasegimmick: {
                                    name: {
                                        en: "Phase Gimmick",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "The boss will have a circular music meter above their HP bar, this meter will fill up whenever you are hit by the boss's Sound Beam attacks. When the meter reaches 100%, a random skill or consumable slot will be marked with a music note, banning their use."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            np: {
                                soundbeam: {
                                    name: {
                                        en: "Sound Beam",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Marks either a horizontal or vertical area with a blue light, which then is swept with a beam of music energy.",
                                            "After the 2nd tempo shift, two additional beams will generate to the sides of the first one.",
                                            "The beams themselves do not ignore invincibility frames, however will still build up the Music Meter."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                choirsummon: {
                                    name: {
                                        en: "Choir Summon",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "After the first Tempo Shift, Maestro will periodically summon Choir Members. They will drop down from the sky, dealing damage upon hitting the ground."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                balldrop: {
                                    name: {
                                        en: "Ball Drop",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Five yellow or blue orbs will fall from the sky. The blue orbs do minor damage while the yellow orbs will do significantly more damage, but will unlock a banned slot if the player has one. Any missed orbs will result in a Choir Member drone being summoned.",
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        solo: {
                                            name: {en: "Solo Mode Variation:"},
                                            description: {
                                                en: ["- Only two orbs will drop, one yellow and one blue."]
                                            }
                                        },
                                    }
                                },
                                soundbeammayhem: {
                                    name: {
                                        en: "Sound Beam Mayhem",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "Conduct an intense performance and cause a continuous flurry of sound beams to appear one after the other based on the position of the players.",
                                            "At low HP, another version of this attack can occur where Choir Members will be summoned.",
                                            "This attack will build up the Music Meter."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                instrumenttransformation: {
                                    name: {
                                        en: "Instrument Transformation",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Transform a player into an instrument. The player will play a short rhythm game where they must press Z, X, or C as indicated by the bar. Missed inputs will increase their music meter, successful performances will decrease the meter."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                temposhift: {
                                    name: {
                                        en: "Tempo Shift",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "At certain HP thresholds the boss will switch up the music and increase the speed of battle."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            },
                            mechs: {
                                generalinfo: {
                                    name: {
                                        en: "Mechanics General Info",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    description: {
                                        en: [
                                            "Maestro will become untargetable and will randomly use the following attacks at certain HP intervals: 250x / 151x / 100x",
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                grandpiano: {
                                    name: {
                                        en: "Grand Piano",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    unavoidable: true,
                                    groggy: true,
                                    timed: "1:40",
                                    description: {
                                        en: [
                                            "Teleport the players away, one player will be taken to a set of piano keys while the rest will be teleported to the interior, met with the string of the piano. The player by the keys will be given the order in which the players must play the strings and must communicate it to their team. An incorrect input will result in the sequence resetting.",
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    variants: {
                                        solo: {
                                            name: {
                                                en: "Solo Mode Variation:"
                                            },
                                            description: {
                                                en: ["- You will always be teleported to the string side and the Conductor will give you the answer.",
                                                "You will be inflicted with Unavoidable Death, rending revival abilities useless.",
                                                "In Solo Mode, Conductor will use \"C!\" to denote C-sharp."]
                                            }
                                        }
                                    }
                                },
                                bigbandperformance: {
                                    name: {
                                        en: "Big Band Performance",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    unavoidable: true,
                                    groggy: true,
                                    timed: true,
                                    heal: true,
                                    description: {
                                        en: [
                                            "Transform up to 4 players into various instruments. The camera will pan to instruments in the background which will play a string of 4 notes, comprising of blue Crotchets, purple Quavers, and red Semiquavers which correspond to the Z, X, and C keys. Each player must match the sequence played by their corresponding instrument. This will happen 4 times, once for each instrument in the background. Successfully performing this will stun the boss. Taking too long will result in death and the boss healing a portion of their HP.",
                                            "You will be inflicted with Unavoidable Death, rending revival abilities useless.",
                                            "The instrument you are will be indicated with a pink spotlight, while all others will be blue.",
                                            "When it is time for an instrument to play, the spotlight above them will turn yellow.",
                                            "You will not be penalized for any actions you do while it is not your turn.",
                                            "Playing the wrong note will not immediately fail you, but will reset the sequence of notes you have to play."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                },
                                finalperformance: {
                                    name: {
                                        en: "Final Performance",
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    },
                                    iframe: true,
                                    description: {
                                        en: [
                                            "After hitting 1 HP, a cutscene will play and he will regain 45x bars of HP and perform a more intense version of his Sound Beam Mayhem. After completing it, he will be left in a staggered state for a prolonged period of time."
                                        ],
                                        es: "",
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }
                                }
                            }
                        }
                    }
                },
                circhip: {
                    title: {
                        en: "Circuits and Chips", es: "Circuitos y Chips", kr: "회로와 칩", jp: "回路とチップ", br: "Circuitos e Chips"
                    },
                    content: {
                        en: ["You can obtain 'Circuit Amplifier' through purchase or Serpentium dungeon play. You can socket them into the Exascale Armor via Camp: Steel Wall > Haivan > Equip Circuit.","Circuits are divided into 3 variants/colors and 3 shapes with different rotations:","Colors: Compute (Red), Cycle (Blue) and Restore (Green).","Shapes: 3 Shapes: T, L and I.","Rotations: T (&top; &vdash; &dashv; &bot;) L (&ulcorner; &llcorner; &lrcorner; &urcorner;), I (I &mdash;).","There are 3 set effects, 1 per circuit color, and each one gives different effects. Usually, Red and Blue are used for DPS, while Green is used for Supporting, the effects of each set are the following:"],
                    },
                    table: {
                        title: 'Set Effects',
                        columns: [
                            { key: 'name',   label: 'Set Name' },
                            { key: 'effect', label: 'Set Effect' }
                        ],
                        rows: [
                            {
                                name: 'Compute',
                                effect: 'Adaptation +2%\nBuff - Nearby Party\'s Critical Damage Increase 10% (Does not stack)\nObtain \'Logic\' Effect for 30 sec. every time Active and Special Active Skill is used. (Max 20 stacks).\nWhen \'Logic\' reaches 20 stacks, obtain \'Generate\' effect.\nLogic: Physical/Magical Attack Power 1% increase per stack\nGenerate: Pressing the [Item Special Function] key removes all stacks of \'Logic\' and replaces them with \'Reset\' effect that lasts for 5 sec.\nReset: Master Skill/Hyperactive Skill Damage increases by 500% and Received Potion Recovery Effect decreases by 50%. Logic Effect cannot be obtained.'
                            },
                            {
                                name: 'Cycle',
                                effect: 'Adaptation +2%\nBuff - Nearby Party\'s Critical Damage Increase 10% (Does not stack)\nObtain \'Flow\' Effect after starting dungeon.\nChange to \'Resist\' effect if the Armor\'s Skill Cooldown Reset Effect activates while holding the \'Flow\' Effect.\nChange to \'Flow\' Effect if the Armor\'s Skill Cooldown Reset Effect activates while holding the \'Resist\' Effect.\nFlow: Skill Cooldown Reset chance +8%, Special Active Skill Cooldown Speed 1.2x.\nResist: Skill Cooldown Reset chance +8%, All Skill Damage 16%.'
                            },
                            {
                                name: 'Restore',
                                effect: 'Adaptation +2%\nBuff - Nearby Party\'s Physical Attack Power Increase 10% (Does not stack)\nBuff - Nearby Party\'s Magical Attack Power Increase 10% (Does not stack)\nBuff – Nearby Party\'s All Skill Damage +[sum of Active, Tenacity, Strength, Bravery Skill Damage Increase on Gloves Circuit x 0.8] (Does not stack)\nUpon starting the dungeon, obtain \'Repair\' Effect for 60 sec.\nOnce \'Repair\' effect ends, change to \'Bridge\' effect.\nIf [Item Special Function] is pressed while \'Bridge\' effect is active, change to \'Complete\' effect for 10 sec.\nOnce \'Complete\' effect ends, change to \'Repair\' Effect for 60 sec.\nRepair: Damage Received 12% Decrease.\nBridge: Upon obtaining the effect, grants a 1 time shield equal to 30% of Max HP to nearby party members. (Shield Duration 10 sec.)\nComplete: For 10 sec., Action Speed increases by 15%, cooldown for the skill registered in Transcendence Skill Slot will become 0.5 sec. for all nearby party members.\nUsing the skill 5 times will end the effect. (Complete buff will not be reapplied for 60 sec.)'
                            }
                        ]
                    },
                    shape: {
                        content: {
                            en: ["Exascale / Metholon armors have 1 Circuit Board per piece (totaling 4), when all the Circuit Boards are active and are all of the same color, the armor set effect is enabled.","The recommended stats for each circuit board depends on the armor piece and the color that you want to build.","If you build red, the recommended stats are:","Continuous Damage (Top), Polarize (Bottom), Active, Tenacity, Strength, Bravery Skill Damage (Gloves), Damage to Boss (Shoes).","If you build blue, the recommended stats are:","Skill Cooldown Reset Chance (Top), Polarize (Bottom), Active, Tenacity, Strength, Bravery Skill Damage (Gloves), Damage to Boss (Shoes).","For green, the recommended stats are:","Skill Cooldown Reset Chance (Top), Polarize (Bottom), Active, Tenacity, Strength, Bravery Skill Damage (Gloves), Buff - Party's Action Speed (Shoes).","The recommended stats are not mandatory, but they're usually the stats that will give you the most damage output increase, except for a few classes that might be an exception.","","There are 2 stages to building your Circuit Board: the 'Bare-bones' setup and the 'advanced' setup. the bare-bones setup is formed by several L and I low value circuits, while the advanced setup is formed by several T circuits and 3 L circuits acting as corners, the advanced setup have a higher maximum possible stat since they can include 'Replicator' circuits, which basically grab the summary of the stats provided by the adjacent circuits, and divides it by two (example: adjacent circuit's values are 1% 0.8% and 0.9%, the summary is 2.7%, divided by two, means the replicator circuit will give 1.3% stat).","Note: Be wary of where you put your replicator circuits, since if you putting 2 replicators adjacently or in a spot where they only receive 2 stats will just end in a loss of stats.","Both setups are shown in the images below. Replicator circuit locations are highlighted in the advanced setup image."]
                        },
                       title: {
                            en: "Circuit Board"
                       },
                       img: {
                            primary: [
                                { src: "/images/circsLI.png", alt: "Bare-bones setup: Example of how the circuits should be built using only I and L circuits" },
                                { src: "/images/circsLT.png", alt: "Advanced setup: Example of how the circuit board should end after replacing I circuits for T circuits." },
                            ]   
                        },
                        content2: {
                            en: ["Once a Circuit Board is activated, it's stat information will be displayed in the right part of the UI.","Note: Once you socket a circuit you won't be able to remove it. so be careful with where you put your circuits."]
                        }
                    },
                    chip: {
                        title: {
                            en: "Chips"
                        },
                        content: {
                            en: ["Chips are the Harconium equivalent of Exascale/Metholon Armor, You can obtain Chips by playing Serpentium, Doom Aporia or Nebulon Raid, coming with 2 random effects, similarly to Harconium effects, the first effect is a benefit, whilst the second is a punishment, and the effects will only apply once all four chip slots are filled."],
                        },
                        tuning: {
                            title: {
                                en: "Tuning"
                            },
                            content: {
                                en: ["Tuning System is a new feature accessible via Camp: Steel Wall > Haivan > Chip Tuning.","When Chips are dropped, they come at a base tune of +0/-0 with have 10 tune opportunities.","When tuning a chip in the Chip Tuning System, you're presented with a 'Fail' and 'Success' chance. Failing will increase the punishment effect value, and Successing will increase the benefit effect value, this means that if you fail 5 times and succeed 5 times (consuming the chip's 10 tune opportunities) your chip will end up at tune +5/-5.","After all chip opportunities are consumed, the only way to re-tune the same chip is by using a System Chip Reset Ticket, either dropped from raid of bought from item mall. Each chip has a maximum reset amount of 3, after that, tuning the same chip becomes impossible."],
                            },
                            img: {
                                primary: [
                                    { src: "/images/chipui.png", alt: "Chip Tuning System User Interface"}
                                ]
                            },
                            table: {
                                title: 'Success Options',
                                columns: [
                                    { key: 'stat',     label: 'Stat' },
                                    { key: 'starting', label: 'Starting Number' },
                                    { key: 'maximum',  label: 'Maximum Number' }
                                ],
                                rows: [
                                    { stat: 'Critical Damage', starting: '1%', maximum: '10%' },
                                    { stat: 'Polarize', starting: '1%', maximum: '10%' },
                                    { stat: 'All Skill Damage Increase', starting: '1%', maximum: '10%' },
                                    { stat: 'Deal 𝑥% of Damage as Continuous Damage for 3 sec.', starting: '1%', maximum: '10%' },
                                    { stat: 'Increased Physical Attack', starting: '1%', maximum: '10%' },
                                    { stat: 'Increased Magical Attack', starting: '1%', maximum: '10%' },
                                    { stat: 'Increased damage to Bosses', starting: '2%', maximum: '14%' },
                                    { stat: 'Reduced Damage from Bosses', starting: '2%', maximum: '14%' },
                                    { stat: 'Movement Speed', starting: '2%', maximum: '14%' },
                                    { stat: 'Recovery Item Effect', starting: '2%', maximum: '14%' },
                                    { stat: 'HP Increase', starting: '2%', maximum: '14%' },
                                    { stat: 'Tenacity Skill Damage Increase', starting: '2%', maximum: '14%' },
                                    { stat: 'Strength Skill Damage Increase', starting: '2%', maximum: '14%' },
                                    { stat: 'Bravery Skill Damage Increase', starting: '2%', maximum: '14%' },
                                    { stat: 'Hyper Skill Damage Increase', starting: '2%', maximum: '14%' },
                                    { stat: 'Damage Reduction', starting: '2%', maximum: '14%' },
                                    { stat: 'Damage when hitting enemy\nWith more than 50% HP', starting: '1%', maximum: '10%' },
                                    { stat: 'Damage when hitting enemy\nWith less than 50% HP', starting: '1%', maximum: '10%' },
                                    { stat: 'Critical', starting: '3%', maximum: '16%' },
                                    { stat: 'Maximize', starting: '3%', maximum: '16%' }
                                ]
                            },
                            table2: {
                                title: 'Fail Options',
                                columns: [
                                    { key: 'stat',     label: 'Stat' },
                                    { key: 'starting', label: 'Starting Number' },
                                    { key: 'maximum',  label: 'Maximum Number' }
                                ],
                                rows: [
                                    { stat: 'Critical Damage', starting: '-2%', maximum: '-12%' },
                                    { stat: 'All Skill Damage Increase', starting: '-2%', maximum: '-12%' },
                                    { stat: 'Reduced Damage from Bosses', starting: '-2%', maximum: '-12%' },
                                    { stat: 'Movement Speed', starting: '-2%', maximum: '-12%' },
                                    { stat: 'HP Increase', starting: '-2%', maximum: '-12%' },
                                    { stat: 'Polarization', starting: '-2%', maximum: '-12%' },
                                    { stat: 'MP Consumption', starting: '-2%', maximum: '-12%' },
                                    { stat: 'Increased Skill Cooldown Time', starting: '-2%', maximum: '-12%' },
                                    { stat: 'Damage Reduction', starting: '-2%', maximum: '-12%' },
                                    { stat: 'Max MP', starting: '-10', maximum: '-110' },
                                    { stat: 'All Attribute Resistance', starting: '-50', maximum: '-150' },
                                    { stat: 'Critical', starting: '-5%', maximum: '-15%' },
                                    { stat: 'Maximize', starting: '-5%', maximum: '-15%' }
                                ]
                            }
                        }
                    }
                }
            }
        },
        stage7: {
            title: { en: "Stage 7", es: "Etapa 7", kr: "7단계", jp: "ステージ7", br: "Estágio 7" },
            stage7_title: { en: "Doom Aporia", es: "Doom Aporia", kr: "둠 아포리아", jp: "ドゥームアポリア", br: "" },
            content_cop: { en: "Cornerstone of Prophecy", es: "Piedra Angular de la Profecía", kr: "", jp: "", br: "" },
            content_nrr: { en: "Nightmare: Reset Room", es: "Pesadilla: Habitación de Reinicio", kr: "", jp: "", br: "" },
            content_qth: { en: "Queen's Throne Hall", es: "Sala del Trono de la Reina", kr: "", jp: "", br: "" },
            content_wtfl: { en: "Wilting Tower: Flight", es: "Torre Marchita: Vuelo", kr: "", jp: "", br: "" },
            content_wtfa: { en: "Wilting Tower: Fall", es: "Torre Marchita: Caída", kr: "", jp: "", br: "" },
            titles: {
                nptitle: {en: "Normal Patterns", es: "Patrones normales"},
                mtitle: { en: "Mechanics", es: "Mecanicas"},
                fmtitle: { en: "Forced Mechanics", es: "Mecanicas forzadas"},
                stdifftitle: { en: "Difficulty Changes between stages"},
                s2title: { en: "Stage 2 and below"},
                s1title: { en: "Stage 1"}
            },
            sections: {
                // DOOM APORIA RAID START
                cop: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Cornerstone of Prophecy"],
                            es: ["Piedra Angular de la Profecía"],
                            kr: [""],
                            jp: [""],
                            br: [""]
                        }
                    },
                    stdiff: {
                        diffs: { 
                            s2: {
                                changes: {en: ["Failing Medusa does not spawn Specter's Hands.","Initial time until fall after Barkat goes mad during <Fall> is 2 minutes instead."]},
                            }
                        }
                    },
                    num: { en: "1st Dungeon", es: "1ra Mazmorra", kr: "첫 번째 던전", jp: "最初のダンジョン", br: "1ª Masmorra" },
                    name: { en: "- Cornerstone of Prophecy -", es: "- Piedra Angular de la Profecía -", kr: "- 예언의 초석 -", jp: "- 予言の礎石 -", br: "- Pedra Angular da Profecia -"},
                    content: {
                        phase1: {phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                                 phasebname: { en: "Type-E Echidna", es: "Tipo-E Equidna", kr: "E형 에키드나", jp: "タイプEエキドナ", br: "Tipo-E Equidna" },
                                 concepts: {
                                    gatecharge:{
                                        img: {
                                            secondary: [
                                                {src: "/images/mechs/2111concept1.png"},
                                                {src: "/images/mechs/2111concept1_2.png"}
                                            ]
                                        },
                                        name: { en: "Gate Charge", es: "Carga de Puerta", kr: "게이트 차지", jp: "ゲートチャージ", br: "Carga do Portão" },
                                        description: { en: ["At the beginning of the fase, all 6 players position themselves in the platforms to direct an electricity beam that comes from the upper platform’s right side, into a receptor that is on the below right part of the arena, there are 3 electricity rods in the platforms between, one per platform. The electricity beam needs to go through all the rods before reaching the receptor. The beam is intercepted by players standing in it’s path, if you face the direction the beam is coming from, the beam will go down, if you look at the side opposite from where the beam is coming from, the beam will go up. This process will be repeated 3 times before the gate is opened. Theres a 1 minute time limit that refreshes every time the beam reaches the receptor. Failing to reach the receptor before time limit results in party wipe."]},
                                        variants: {
                                            solo: {
                                                name: {en: "Solo Mode Variation:"},
                                                description: {en: ["- The beam will already be redirected through all the conductors and downward to the bottom platform. The player will only need to direct the beam toward the receptor. This only needs to be done once before proceeding onto the main phase."]}
                                            },
                                        }
                                    },
                                 },
                                 np: {
                                    approachingwave:{
                                        vid: {
                                            src: "/images/mechs/2111np1.mp4"
                                        },
                                        name: { en: "Approaching Wave", es: "Ola Acercándose", kr: "다가오는 파도", jp: "接近する波", br: "Onda se Aproximando" },
                                        description: { en: ["3 rounds of circular waves that close in, recommended to iframe."]}
                                    },
                                    eightdirectionallaser:{
                                        vid: {
                                            src: "/images/mechs/2111np2.mp4"
                                        },
                                        name: { en: "8-Directional Laser", es: "Láser de 8 Direcciones", kr: "8방향 레이저", jp: "8方向レーザー", br: "Laser de 8 Direções" },
                                        description: {en: ["Shoots lasers in 8 directions from Echidna's position, not recommended to stay far away since this attack is mildly hard to iframe."]}
                                    }
                                 },          
                                 mechs: {
                                    guardlevel:{
                                        img: {
                                            secondary: [
                                                { src: "/images/mechs/guardlevel.png"}
                                            ]
                                        },
                                        name: { en: "Guard Level System", es: "", kr: "", jp: "", br: "" },
                                        description: { en: ["Getting hit by <8-Directional Laser> or <Approaching Wave> fills the Guard Level gauge. Guard Level gauge has 5 Levels, Each level increases the threat of guard level patterns (Patterns exclusive to guard level are shown below)."]},
                                        stealthcombatdoll:{
                                            name: { en: "Stealth Combat Doll", es: "Muñeca de Combate Sigilosa", kr: "스텔스 전투 인형", jp: "ステルス戦闘ドール", br: "Boneca de Combate Furtiva" },
                                            description: { en: ["First appears after Guard Level reaches 1.", "Summons invisible monsters. If not defeated, they perform an area attack and disappear, They’re easily ignorable, since the attack they perform doesn’t increase Guard Level gauge, and often doesn’t kill."]}
                                        },
                                        targetedlaser:{
                                            name: { en: "Targeted Laser", es: "", kr: "", jp: "", br: "" },
                                            description: { en: ["First appears after Guard Level reaches 1.","Targets a party member and follows them, after some time, it stops tracking the player and fires a laser where it stopped tracking. Number of lasers increases with Guard Level."]}
                                        },
                                        chargeinterference:{
                                            name: { en: "Charge Interference", es: "Interferencia de Carga", kr: "차지 간섭", jp: "チャージ干渉", br: "Interferência de Carga" },
                                            unavoidable: true,
                                            groggy: true,
                                            description: { en: ["Triggers whenever Guard Level is increased. 6 objects will show up on different platforms, they can either be a cube or diamond shape, 5 of the 6 cubes will share the same shape, Echidna will appear and consume the only object that was different from the others, afterwards, it will start charging, counter by using 2 Hyperactive skills OR by destroying the cube where Echidna will appear (reducing 2% of its HP).","If none of those 2 actions is performed, after some time, Echidna's charge will explode, causing instant death."]},
                                            note: { en: ["Only use Hyperactive AFTER Echidna starts Charging, using Hyperactive before can result in the Hyperactive not counting towards countering the attack."]}
                                        },
                                    },
                                    spin:{
                                        vid: {
                                            src: "/images/mechs/2111mech1.mp4"
                                        },
                                        name: { en: "Spin", es: "Giro", kr: "회전", jp: "スピン", br: "Giro" },
                                        description: { en: ["Echidna raises up then spins at a rapid speed, dealing continuous damage to anybody nearby. Any players hit will be inflicted with Ravage."]}
                                    },
                                },
                                forcedmechs: {
                                    gaseruption: {
                                        img: {
                                            tertiary: [
                                                { src: "/images/mechs/2111fm2.png"}
                                            ]
                                        },
                                        name: { en: "Gas Eruption", es: "Erupción de Gas", kr: "가스 분출", jp: "ガス噴出", br: "Erupção de Gás" },
                                        unavoidable: true,
                                        groggy: true,
                                        forcedat: { en: "Forced at 140 or 80 bars"},
                                        description: { en: ["Gas will start to erupt from all trapdoors and holes except the ones in the middle (total of 6). Players need to find the safe gas looking at their debuffs: when on safe gas, players get cloud debuff, other gases give a skull debuff. Players outside the safe zone receive lethal damage."]},
                                        note: { en: ["If 3 players are in the safe zone, the remaining players can stand and not receive damage as long as they stay outside of Echidna's path"]}
                                    },
                                    laserguidance: {
                                        img: {
                                            tertiary: [
                                                { src: "/images/mechs/2111fm1.png", alt: "Light behind the trapdoors."},
                                                { src: "/images/mechs/2111fm1_2.png", alt: "Echidna comes out to grab a player."},
                                                { src: "/images/mechs/2111fm1_3.png", alt: "Spawned colored cube."}
                                            ]
                                        },
                                        name: { en: "Laser Guidance", es: "Guía Láser", kr: "레이저 유도", jp: "レーザー誘導", br: "Guia de Laser" },
                                        unavoidable: true,
                                        groggy: true,
                                        forcedat: { en: "Forced at 140 or 80 bars"},
                                        description: { en: ["5 players position themselves to cover the 5 trapdoors located in the floor (only one player per trapdoor). The remaining player needs to stay off the trapdoors, since if more than one player gets eaten by Echidna at the same time, it will trigger a wipe. Echidna will come out from a trapdoor that can be identified by the lights behind it, if they're turned on, means Echidna will come out from there. Will eat the player standing in it, stunning the player and continuously dealing them damage. Another player needs to throw any type of orb to make Echidna free the player that was getting eaten, After being freed, the player receives a colored buff between Green, Blue or Red, and a brand of the same color will be shown on top of their head. Echidna will once again hide inside the trapdoors and choose another trapdoor to come out from.","This process will be repeated 3 times, each time giving the player freed a different brand (Brands cannot be repeated), afterwards, 2 cubes 1 colored Green and one colored Blue will appear on top of the 2 trapdoors Echidna didn't come out from.","Players with brands gets targeted by a laser and will then position in a way that allows the laser to destroy the cube matching the color of their brand. Failing to do so results in a wipe."]},
                                        note: { en: ["-If Echidna comes out from a trapdoor and there is no player or if Echidna grabs an already branded player, it will immediately hide and one of the 3 brands will essentially become unobtainable, since it gets skipped.","- If players already have blue and green brand, everyone can get off the trapdoors, since there’s no need to get the red brand. Different from the others, the red brand is not related to any cube, it's laser just deals damage to anyone that touches it, in case of getting it, make sure to make it point to a position where no one can get damaged."],}
                                    }
                                }
                            },
                            phase2: {phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                                concepts: {
                                    chilldebuff: {
                                        name: { en: "Chill Debuff"},
                                        description: { en: ["Stacks from frost attacks. Once buff reaches 10 stacks, the player gets frozen, freeze debuff doesn’t expire until another player uses command skill in the frozen player."]}
                                    },
                                    feardebuff: {
                                        name: { en: "Fear Debuff"},
                                        description: { en: ["Stacks from necromancy attacks. Reaching 3 stacks cause instant death."]}
                                    },
                                    specterhands: {
                                        name: { en: "Specter's Hands"},
                                        description: { en: ["Shadow appears in the ground, after a short period, hands will surge from the shadow and give 2 stacks of <Fear Debuff> to players hit by them.  "]}
                                    },
                                    frostlaser: {
                                        name: { en: "Frost Laser"},
                                        description: { en: ["a Frozen laser falls from the sky, dealing high damage to anyone hit by it, works similar to Specter's Hands, but it doesnt give debuff stacks."]},
                                    }
                                },
                                phasebname: { en: "Barkat" },
                                np: {
                                    frostexplosion: {
                                        vid: {
                                            src: "/images/mechs/2112np2.mp4"
                                        },
                                        name: { en: "Frost Explosion", es: "Explosión de Escarcha", kr: "서리 폭발", jp: "フロストエクスプロージョン", br: "Explosão de Geada" },
                                        iframe: true,
                                        description: { en: ["Barkat attacks with both wings stabbing them into the ground causing explosions near them. Stab attack petrifies for a short period. Explosions increase Chill Debuff stacks."]},
                                    },
                                    frostbreath: {
                                        vid: {
                                            src: "/images/mechs/2112np1.mp4"
                                        },
                                        name: { en: "Frost Breath", es: "Aliento de Escarcha", kr: "서리 숨결", jp: "フロストブレス", br: "Sopro de Geada" },
                                        iframe: true,
                                        description: { en: ["Barkat attacks with claws twice then releases a long frost breath. Getting hit by it rapidly stacks Chill Debuff."]},
                                    }
                                },
                                mechs: {
                                    medusa: {
                                        img: {
                                            tertiary: [
                                                { src: "/images/mechs/2112mech1.png"}
                                            ]
                                        },
                                        name: { en: ["Medusa"]},
                                        iframe: true,
                                        description: {en: ["All players receive an Eye-like debuff (called Medusa Eye for simpleness), which can be on open or closed state, while also shown an Eye Icon above their head that matches the state of the debuff.","If the eye is open: Players need to face Barkat.","If the eye is closed: Players need to look away from Barkat.","If at least 1 player fails to meet the condition, barkat causes high damage and Specter's Hands to appear under the player, following them for a short period of time before locking position."]},
                                    },
                                    _sep1: {
                                        separation: {
                                            en: "- After <Fall> -"
                                        }
                                    },
                                    discharge: {
                                        img: {
                                            tertiary: [
                                                { src: "/images/mechs/2112mech2.png"}
                                            ]
                                        },
                                        name: { en: "Discharge", es: "Descarga", kr: "방전", jp: "ディスチャージ", br: "Descarga" },
                                        description: { en: ["A console will appear in the middle of the arena, players can charge the console by pressing Dungeon Function Key repeatedly. In the meanwhile, Barkat will protect herself with a shield and charge a Frost breath attack. To attack, Barkat will remove her shield, in that period, 2 players need to press Dungeon Function Key close to her. If done correctly, Barkat will be stunned. Pressing Dungeon Function Key before Barkat removes her shield or not pressing Dungeon Function Key in time will result in Barkat destroying the console.","Successfully charging the console will increase the <Fall> timer by certain amount."]}
                                    },
                                    gazingblackhand: {
                                        img: {
                                            tertiary: [
                                                { src: "/images/mechs/2112mech3.png"}
                                            ]
                                        },
                                        name: { en: "Gazing Black Hand", es: "Mano Negra que Mira", kr: "응시하는 검은 손", jp: "凝視する黒い手", br: "Mão Negra que Enxerga" },
                                        iframe: true,
                                        description: { en: ["up to 3 players are marked consecutively and receive an eye-like debuff with a 3 second timer, when timer expires, Specter’s Hands will spawn from Barkat’s shadow and thrust in the direction the player was when the timer expired, essentially damaging everyone in its way and giving them Fear debuff stacks. Marked players should move to a position where no one can be damaged by Specter’s Hands until their timer expires to avoid killing members of the party on accident."]}
                                    }
                                },
                                forcedmechs: {
                                    deathzone: {
                                        vid: {
                                            src: "/images/mechs/2112fm1.mp4"
                                        },
                                        forcedat: { en: "Forced at 175 or 100 bars"},
                                        name: { en: "Death Zone", es: "Zona de Muerte", kr: "데스 존", jp: "デスゾーン", br: "Zona da Morte" },
                                        iframe: true,
                                        groggy: true,
                                        description: { en: ["Barkat hides and at the same time, the edges of the map are filled with shadows. Players need to group at the center of the map, otherwise they will receive Fear Debuff stacks from the shadows. At the same time, the remaining part of the arena will be filled with inminent Specter's Hands and/or Frost Lasers. All players receive a buff that looks like a hand, and has a color with it (red/purple) if the buff is purple, you’re immune to Frost Lasers, else, if the buff is red, you’re immune to Specter’s Hands, based on the color, move to avoid the Frost Laser or Specter's Hand."]},
                                        note: { en: ["- Specter's Hands will not increase Fear debuff stacks during this mechanic.","- This is repeated 3 times, and each time players can be given a different buff.","- All players have share the same buff during this mechanic."] }
                                    },
                                    eyeoffear: {
                                        vid: {
                                            src: "/images/mechs/2112fm2.mp4"
                                        },
                                        forcedat: { en: "Forced at 175 or 100 bars"},
                                        iframe: true,
                                        groggy: true,
                                        deathtimed: true,
                                        name: { en: "Eye of Fear", es: "Ojo del Miedo", kr: "공포의 눈", jp: "恐怖の目", br: "Olho do Medo" },
                                        description: { en: ["Barkat puts player into an illusion where they turned into objects. Players need to move forward when the Eyes of fear are closed, once they reach Barkat, use Z command to hit her, hitting her multiple times will release all players from the illusion. Moving when the Eyes of fear are open causes players to freeze."]},
                                    },
                                    fall: {
                                        forcedat: { en: "Forced at 25 bars"},
                                        name: { en: "Fall", es: "Caída", kr: "낙하", jp: "フォール", br: "Queda" },
                                        deathtimed: "1:30",
                                        description: { en: ["Barkat goes mad and deactivates the elevator power supply, making the elevator fall slowly."]}
                                    }
                                }
                            }
                        }
                    },
                    // DOOM APORIA 2nd DUNGEON
                nrr: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Nightmare: Reset Room"],
                            es: ["Pesadilla: Habitación de Reinicio"],
                            kr: [""],
                            jp: [""],
                            br: [""]
                        }
                    },
                    num: { en: "2nd Dungeon", es: "2da Mazmorra", kr: "두 번째 던전", jp: "2番目のダンジョン", br: "2ª Masmorra" },
                    name: { en: "- Nightmare: Reset Room -", es: "- Pesadilla: Sala de Reinicio -", kr: "- 악몽: 리셋 룸 -", jp: "- ナイトメア：リセットルーム -", br: "- Pesadelo: Sala de Reinício -"},
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            concepts: {
                                banishment: {
                                    name: { en: "Banishment Debuff"},
                                    description: { en: ["Receiving damage from Bifron, Specters or Specter Swarm gives Banishment stacks. At 10 stacks, the player is moved to another map: a small vertical room. Player is also transformed, and must slowly make his way down the room, in the way down, the player must collect the glowing orb and escape via the portal within 30s. Failing to do so results in death."]}
                                },
                                area: {
                                    img: {
                                        small: [
                                            { src: "/images/mechs/2121concept1.png", alt: "Deployable Area in-game."}
                                        ]
                                    },
                                    name: { en: "Area Deployment"},
                                    description: { en: ["One player is given a deployable area, and can use Dungeon Function Key to release it, when released, area burns HP and MP but reveal hidden platforms that contact it. It’s recommended to put areas in a place where they can’t reach players, since the MP burn can result in loss of DPS, areas also reveal specters and make them able to get hit by skills."]}
                                }
                            },
                            phasebname: { en: "Bifron"},
                            np: {
                                slash: {
                                    vid: {
                                        src: "/images/mechs/2121np1.mp4"
                                    },
                                    name: { en: "Slash"},
                                    description: { en: ["Bifron performs a slash that deals low damage. Gives 1 Banishment stack on hit."]}
                                },
                                smash: {
                                    vid: {
                                        src: "/images/mechs/2121np2.mp4"
                                    },
                                    name: { en: "Smash"},
                                    description: { en: ["Bifron stabs his sword to the ground, causing an explosion burst that comes out from the ground. Gives 1 <Banishment stack> per hit, but the skill does a fast multi-hit, so standing inside the burst can increase stacks fast."]}
                                }
                            },
                            mechs: {
                                spatialslash: {
                                    name: { en: "Spatial Slash"},
                                    description: { en: ["Bifron starts charging and pulls players toward him, after some time, it slashes all players who couldn’t run from his pull, inflicting lethal damage. Dodge by dashing/running in the opposite direction when being pulled."]}
                                },
                                soulwave: {
                                    name: { en: "Soul Wave"},
                                    iframe: true,
                                    description: { en: ["Bifron moves to the center of the arena and creates a barrier surrounding him, then stabs his sword, causing an explosion that damages everyone outside the barrier. Using skills inside the barrier when the explosion happens causes lethal rapid damage. Do not use skills until the barrier disappears."]}
                                },
                                soulexplosion: {
                                    name: { en: "Soul Explosion"},
                                    iframe: true,
                                    description: { en: ["An orb will be fixated on each player, after some time, it will play an audio cue, indicating that the orb locked position. Players need to group, then run once the orb locks position, the orb will explode shortly after it locks position."]}
                                },
                                soullink: {
                                    name: { en: "Soul Link"},
                                    iframe: true,
                                    description: { en: ["A Dark Soul orb chases a designated player and inflicts a stack of banishment debuff on touch. The orb can be destroyed by leading it into an area."]}
                                },
                                _sep1: {
                                    separation: { en: "- After <Soul Severance (Upper)> -"}
                                },
                                msoullink: {
                                    name: { en: "Mass Soul Link"},
                                    iframe: true,
                                    description: { en: ["A Dark Soul orb targets each player.","Each player must collect only the orb tracking them. Collecting another's orb results in instant death."]}
                                }
                            },
                            forcedmechs: {
                                soulseveranceu: {
                                    img: {
                                        small: [
                                            { src: "/images/mechs/2121fm1.png", alt: "Teleporter."},
                                            { src: "/images/mechs/2121fm1_2.png", alt: "Safe Zone."},
                                        ]
                                    },
                                    name: { en: "Soul Severance (Upper)"},
                                    unavoidable: true,
                                    iframe: true,
                                    groggy: true,
                                    deathtimed: true,
                                    forcedat: { en: "Forced at 225 bars"},
                                    description: { en: ["Bifron escapes to the upper floor and starts charging an attack. All players are given areas, and need to release them, revealing the invisible platforms useful to help them make their way up to the portals on the top part of the arena. Upon teleporting to the upper arena, players need to find the 2 platforms affected by souls to survive Bifron’s attack."]},
                                    note: { en: ["Only 3 players can stand in the same platform affected by souls, so there should be 3 in one, and 3 in the other."]},
                                    variants: {
                                        solo: {
                                            name: { en: "Solo Mode Variation:" },
                                            description: { en: ["- Two areas on each side of the room will automatically be deployed to help the player reach the teleporter."]}
                                        }
                                    }
                                },
                                soulseverancel: {
                                    name: { en: "Soul Severance (Lower)"},
                                    unavoidable: true,
                                    iframe: true,
                                    groggy: true,
                                    deathtimed: true,
                                    forcedat: { en:"Forced at 150 bars"},
                                    description: { en: ["Bifron escapes to the lower floor and starts charging an attack, players need to use the portals at the edges of the upper arena to go back; After going back, all players are given areas and must release them in spots where they can reveal platforms that help them make their way up to the safe zones that will spawn at random invisible platforms."]},
                                    note: { en: ["Similarly to ⟨Soul Severance (Upper)⟩, only 3 players can stand in each safe zone, more than 4 standing in the same safe zone will result in all the players in the safe zone becoming vulnerable to Bifron’s attack.","It’s recommended for supports to go for a different safe zone, since area burns HP and MP, it’s better to have a support on each safe zone to heal the others."]},
                                    variants: {
                                        solo: {
                                            name: { en: "Solo Mode Variation:" },
                                            description: { en: ["- Two areas on each side of the room will automatically be deployed to help the player reach the safe zone."]}
                                        }
                                    }
                                },
                                equalizer: {
                                    img: {
                                            tertiary: [
                                                { src: "/images/mechs/2121fm2.png"}
                                            ]
                                        },
                                    name: { en: "Equalizer"},
                                    unavoidable: true,
                                    iframe: true,
                                    groggy: true,
                                    forcedat: { en: "Forced at 75 bars"},
                                    description: { en: [" Bifron moves to the center of the arena, then a random number of white orbs, max of 4, surround him. Bifron will perform 4 rounds of explosions on his position, giving 1 Infusion stack to players hit by the explosion. The number of white orbs indicates the number of times players need to be hit by Bifron’s explosions since they have an equal amount of Infusion stacks. If no player is hit by Bifron’s explosion, all players are given 1 Infusion stack. All players whose Infusion stacks do not match the number of white orbs shown will die."]},
                                    note: { en: ["It’s important to communicate with your team to determinate who is going to enter to receive infusion stacks each explosion, the recommended number of people per explosion depends on the number of white orbs shown."]},
                                    variants: {
                                        solo: {
                                            name: { en: "Solo Mode Variation:" },
                                            description: { en: ["- The player is given a range from 0-3 chances to summon a specter for bifron to hit instead of them in order to avoid the punishment of infusion stacks when no player is hit."]}
                                        }
                                    }
                                }
                            }
                        },
                        phase2: {
                            description: { en: ["For the sake of context: this phase needs players to get used to the layout both in arena and upper floor."]},
                            concepts: {
                                ufl: {
                                    name: { en: "Upper Floor Layout"},
                                    description: { en: ["The top platform of the arena has a portal that teleports players to the middle room of the upper floor, which contains 3 different rooms, each with an imprisonment room accessible via the portal on the top left or top right platform of the rooms, in the middle platform of the imprisonment room is a portal that allows players to go back to the initial arena.","At the edge of the rooms of the upper floor are doors that lead to a vertical hall, on the top part of the hall is a portal that teleports you to the vertical hall of a different room, going down is a door that leads you to the main hall of the room. Imprisonment rooms and the direction of the room you’re at is identified by symbol color: pink is left, green is center and yellow is right.","When in imprisonment room, players can identify the room via the symbol color on top of the chimney, and when in the main hall, players can identify the room via the symbol color in the middle of the room."]},
                                    img: {
                                        primary: [
                                            {src: "/images/mechs/ufl.png", alt: "Upper Floor Layout Diagram"}
                                        ]
                                    },
                                },
                                banishmentp2: {
                                    name: { en: "Banishment Debuff"},
                                    description: { en: ["The debuff receives a change:","At 10 stacks, players will instead be imprisoned in one of the 3 imprisonment rooms of the upper floor and must be rescued within 55s. Failure results in imprisoned player’s death, and Specter Swarm healing 5% of its total HP."]}
                                },
                            },
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            phasebname: { en: "Specter Swarm"},
                                np: {
                                    clawswipe: {
                                        vid: {
                                            src: "/images/mechs/2122np1.mp4"
                                        },
                                        name: { en: "Claw Swipe"},
                                        iframe: true,
                                        description: { en: ["Attacks in the direction of the player Specter Swarm is targeting, performs 2 attacks that give 1 Banishment stack each, then a final swipe that gives 2 Banishment stacks."]}
                                    }
                                },
                                mechs: {
                                    bindingchain: {
                                        vid: {
                                            src: "/images/mechs/2122mech1.mp4"
                                        },
                                        name: { en: "Binding Chain"},
                                        iframe: true,
                                        description: { en: ["The floor below 4 players starts to glow. After some time, Specter Swarm will do an Uppercut, and Specter’s Hands spawn on the glowing floor; Players should dodge those, since being hit by them, causes players to be imprisoned after some seconds. The cage imprisoning players can be broken by other players using command attacks or active skills."]}
                                    },
                                    specterfanofexplosion: {
                                        name: { en: "Specter Fan of Explosion"},
                                        iframe: true,
                                        description: { en: ["Arena is divided into 5 zones. Specter Swarm will cast an explosion in random zones, being hit by the explosions result in lethal damage. Additionally, a random number of players will be marked with small bombs with cross or x shape (+, x). Players with the same shape can stay in the same position without being damaged, but they can be damaged by players with different shapes."]}
                                    },
                                    specterwot: {
                                        img: {
                                            secondary: [
                                                { src: "/images/mechs/2122mech2.png"}
                                            ]
                                        },
                                        name: { en: "Specter Wall of Torment"},
                                        iframe: true,
                                        description: { en: ["Specter Swarm will use <Binding Chain>. This time, 1-2 players (supports if possible) need to let themselves be hit by the Specter’s Hands, after Shadow Hands disappear from the floor, concentrated lasers will spawn at the edges of the arena, inflicting lethal damage to anyone that touches it. The background will flash red twice from one of the sides, repeating a total of 3 times (meaning the background will flash 6 times total), these determinates the order on which the Specter waves will come out from. Free players must stand close to the imprisoned players and use them as a cover to prevent the Specter Wave from damaging them."]}
                                    },
                                    oneirophany: {
                                        name: { en: "Oneirophany"},
                                        iframe: true,
                                        description: { en: ["Specter Swarm teleports to the middle and strikes the ground. Background will be covered by small, bloomed flowers on both sides, but one side will be fake, a random player will have the fake side revealed to him and must move as soon as possible and use F5 to advise the party of the safe zone. This pattern repeats 3 times before ending."]}
                                    }
                                },
                                forcedmechs: {
                                    illusionmaze: {
                                        name: { en: "Illusion Maze"},
                                        unavoidable: true,
                                        iframe: true,
                                        groggy: true,
                                        deathtimed: "1:40",
                                        forcedat: { en: "Forced at 210 bars"},
                                        description: { en: ["All players will be teleported to the Upper Floor; Portals will be randomized and only 1 of the 3 portals in the Imprisonment room will be available. Players must find the portal that leads to the only Imprisonment room with a portal to go back to the Arena."]}
                                    },
                                    orbrelay: {
                                        img: {
                                            tertiary: [
                                                { src: "/images/mechs/2122fm1_2.png"},
                                            ]
                                        },
                                        name: { en: "Orb Relay"},
                                        unavoidable: true,
                                        iframe: true,
                                        groggy: true,
                                        deathtimed: "1:40",
                                        forcedat: { en: "Forced at 150 bars"},
                                        description: { en: ["Specter Swarm prepares to throw a Soul Orb. Two large portals labeled 0 and 7 appear in the arena. Each player is assigned a portal and a number from 1 to 6 based on the order they joined the party, from oldest to newest. Players must then form three pre-assigned pairs and go to different rooms: Players 1 and 2 go to the left room, Players 3 and 4 stay in the middle room, and Players 5 and 6 go to the right room. Each of these rooms contains a smaller Relay Orb (can be either in the hall or the imprisonment room). In each room, both players must use the Dungeon Function Key to place their personal portals around the Relay Orb, forming a gate. The rule is that the player with the odd number (1, 3, or 5) must place their portal to the right of the orb, and the player with the even number (2, 4, or 6) must place their portal to the left of the orb. Once all six portals are correctly placed, Specter Swarm launches Soul Orb into Portal 0. The orb then travels sequentially through the chain of portals from 0 to 7. As it passes through each room's portal gate, it consumes that room's Relay Orb, growing larger. If all three Relay Orbs are successfully eaten, the Soul Orb reaches its full size, exits through Portal 7 and strikes Specter Swarm.","Otherwise, if any Relay Orb is missed, the orb will be too small when it reaches Portal 7, failing the mech."]},
                                        variants: {
                                            solo: {
                                                name: {en: "Solo Mode Variation:"},
                                                description: {en:["- The player will be marked with a number from 1-6. All portals beside the player's will already be in the place they need to be."]}
                                            }
                                        }
                                    },
                                    std: {
                                        img: {
                                            normal: [
                                                { src: "/images/mechs/2122fm2.png", alt: "Empty spot."},
                                                { src: "/images/mechs/2122fm2_2.png", alt: "Spot with furniture."}
                                            ]
                                        },
                                        name: { en: "Spot the difference"},
                                        unavoidable: true,
                                        iframe: true,
                                        groggy: true,
                                        deathtimed: "1:40",
                                        forcedat: { en: "Forced at 75 bars"},
                                        description: { en: ["Pairs of 2 players are teleported to each hall of the Upper Floor. In each room, there are 12 interactable eyes positioned in a set pattern: 4 in the left vertical corridor, 4 in the central hall, and 4 in the right vertical corridor. Behind or near each eye spot, there can be random furniture from a set list: Chair (Ch), Sofa (S), Clock (Cl), Lamp (L), Mirror (M), or Pot (P). There can only be 2 or fewer pieces of furniture in each section of the room (left, center, right). One player in each room must record the furniture they see by writing down the first letter of each furniture piece in its corresponding spot, using 'x' for empty spots, in this exact format: 'x x x x / x x x x / x x x x'  (e.g., 'Cl Ch x x / x x S x / x M x P'). After all three rooms record their layouts, the team must compare them to find one unique piece of furniture per room. A piece of furniture only counts as a 'difference' for a room if it is different from what is in the same position in both other rooms. If it matches even one other room, it is not a valid difference.","For example:","Room 1: x x M S / x Ch x x / x P x L","Room 2: x x S S / x Ch Cl x / x P x L","Room 3: x x M S / x Ch Cl x / x P x M","Looking at the furniture from all the rooms, we can see that in position 3, Room 2 has a Sofa, while Rooms 1 and 3 have a Mirror, so Room 2's difference is spotted.","In position 7, Room 1 has nothing (x), while Rooms 2 and 3 have a Clock (Cl), so Room 1's difference is spotted.","In position 12, Room 3 has a Mirror (M), while Rooms 1 and 2 have a Lamp (L), so Room 3's difference is spotted. Once the three unique differences are identified (one per room), the players must use the Dungeon Function Key on the specific eye in that spot in each room."]},
                                        variants: {
                                            solo: {
                                                name: {en: "Solo Mode Variation:"},
                                                description: {en:["- The player will always be sent to the center room.","- The layout of the two parallel rooms on the left and right will be given in the chat window. find the sole item that is different between the 3 rooms using the information provided."]}
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    // DOOM APORIA 3rd DUNGEON
                qth: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Queen's Throne Hall"],
                            es: ["Sala del Trono de la Reina"],
                            kr: ["여왕의 왕좌 홀"],
                            jp: ["女王の玉座の間"],
                            br: ["Salão do Trono da Rainha"]
                        },
                    },
                    stdiff: {
                        diffs: { 
                            s2: {
                                changes: {en: ["Mull Darkness appears at 150 bars.","Haures appears at 90 bars.","Invite Abyss does not appear.","Beast's Restraint pattern does not happen.","Mull Darkness's Restraint happens at 150 bars.","Haures’ Garden happens at 60 bars.", "Invite Abyss-related patterns do not happen."]},
                            },
                            s1: {
                                changes: { en: ["Mull Darkness appears at 90 bars.","Haures does not appear.","Mull Darkness's Restraint at 120 bars.","Haures-related patterns do not appear."]}
                            }
                        }
                    },
                    num: { en: "3rd Dungeon", es: "3ra Mazmorra", kr: "세 번째 던전", jp: "3番目のダンジョン", br: "3ª Masmorra" },
                    name: { en: "- Queen's Throne Hall -", es: "- Sala del Trono de la Reina -", kr: "- 여왕의 왕좌 홀 -", jp: "- 女王の玉座の間 -", br: "- Salão do Trono da Rainha -"},
                    content: {
                        phase1: {
                            description: { en: ["IMPORTANT CONTEXT: This dungeon will contain named weapons, listed here:","Sephirot Phantasma: Spear","Mull Darkness: Hammer","Haures: Fan","Invite Abyss: Sword"]},
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Tarith and Apollyon"},
                            np: {
                                aponormalpattern: {
                                    name: { en: "Apollyon Normal Patterns", es: "Patrones Normales de Apollyon", kr: "아폴리온 일반 패턴", jp: "アポリオン通常パターン", br: "Padrões Normais de Apollyon" },
                                    iframe: true,
                                    description: { en: ["Constantly attacks with Claw and will occasionally attack with Breath and Shockwave patterns. Its hits apply Attack reduction debuff (Cleansable)."]}
                                },
                                tarithnormalpattern: {
                                    name: { en: "Tarith Normal Patterns", es: "Patrones Normales de Tarith", kr: "타리스 일반 패턴", jp: "タリス通常パターン", br: "Padrões Normais de Tarith" },
                                    iframe: true,
                                    description: { en: ["Constantly shoots players and will occasionally cast Pillars of Light that chain one after another. Both deal moderate damage."]}
                                },
                            },
                            mechs: {
                                sephirotphantasma: {
                                    img: {
                                            normal: [
                                                { src: "/images/mechs/2131mech1.png"}
                                            ]
                                        },
                                    name: { en: "Sephirot Phantasma", es: "Sephirot Fantasma", kr: "세피로트 환영", jp: "セフィロトファンタズマ", br: "Sephirot Fantasma" },
                                    iframe: true,
                                    description: { en: ["First spawns at 270 bars.","Magic circles will appear on random platforms. Players who get Sephirot Phantasma’s debuff> will be given spears and place 1-2 spears in each circle to dissipate them. Failing to dissipate circles will trigger an explosion that deals lethal damage."]},
                                    sephirotpierce: {
                                        name: { en: "Sephirot Phantasma - Pierce", es: "Sephirot Fantasma - Perforación", kr: "", jp: "", br: "" },
                                        iframe: true,
                                        description: { en: ["Sephirot will start tracking a random player, then lock position after some time, afterwards, it will fall doing high damage to anyone hit by it."]},
                                        note: { en: ["- Neglectable with proper defense."]}
                                    },
                                },
                                mulldarkness: {
                                    name: { en: "Mull Darkness"},
                                    iframe: true,
                                    forcedat: { en: "After 210 bars."},
                                    description: { en: ["A magic circle will appear on a random platform, on top of the magic circle, there will be multiple circle icons that stablishes the number of players who need to stand in the circle in order to dissipate it."]},
                                    failcondition: { en: ["Failing to dissipate the circle will trigger an explosion that deals fatal damage."]},
                                    mulldarknessexplosion: {
                                        name: { en: "Mull Darkness - Explosion"},
                                        iframe: true,
                                        description: { en: ["Mull Darkness spawns at a random place in the arena (not on the platforms) and start charging an attack, the range of its attack will periodically increase if no one stands inside the range, if a player is inside the range of the explosion, the range will periodically decrease, then after some time, it will forcefully attack."]},
                                        note: { en: ["- Assign a support to stand inside in order to decrease the range of the explosion. "]}
                                    },
                                },
                                haures: {
                                    vid: {
                                        src: "/images/mechs/2131mech3.mp4"
                                    },
                                    name: { en: "Haures", es: "Haures", kr: "하우레스", jp: "ハウレス", br: "Haures" },
                                    iframe: true,
                                    forcedat: { en: "After 150 bars."},
                                    description: { en: ["Haures will create subsequent Arena-wide typhoons. The safe zone is in the direction at which Haures' head faces. Typhoons deal high damage, but with proper defense, they don’t deal enough damage to kill players, so you can skip the process of going to the safe zone."]},
                                    haurestornado: {
                                        name: { en: "Haures - Tornado", es: "Haures - Tornado", kr: "하우레스 - 토네이도", jp: "ハウレス - トルネード", br: "Haures - Tornado" },
                                        iframe: true,
                                        description: {en: ["Haures will cast a small advancing tornado that continuously deals damage to players in its way. It doesn’t deal much damage."]}
                                    },
                                },
                                inviteabyss: {
                                    vid: {
                                        src: "/images/mechs/2131mech4.mp4"
                                    },
                                    name: { en: "Invite Abyss", es: "Invitar al Abismo", kr: "초대 심연", jp: "招待アビス", br: "Convidar Abismo" },
                                    iframe: true,
                                    forcedat: { en: "After 90 bars."},
                                    description: { en: ["First spawns at 90 bars.","Once Invite Abyss spawns, it will warn all players on where it will attack (3 times), then start attacking on the positions it foretold. Players must avoid being in the marked areas when Invite Abyss attacks."]},
                                    iahs: {
                                        name: { en: "Invite Abyss - Horizontal Slash", es: "Invitar al Abismo - Corte Horizontal", kr: "초대 심연 - 수평 베기", jp: "招待アビス - 水平斬り", br: "Convidar Abismo - Corte Horizontal" },
                                        iframe: true,
                                        description: { en: ["Invite Abyss will periodically attack with slashes that deal a moderate amount of damage."]}
                                    }
                                },
                            },
                            forcedmechs: {
                                brand: {
                                    img: {
                                        normal: [
                                            { src: "/images/mechs/2131fm1.png", alt: "Blue Brand."},
                                            { src: "/images/mechs/2131fm1_2.png", alt: "Red Brand."}
                                        ]
                                    },
                                    forcedat: { en: "Forced at 180 bars", es: "Forzado a las 180 barras", kr: "", jp: "", br: "" },
                                    name: { en: "Brand", es: "Marca", kr: "", jp: "", br: "" },
                                    unavoidable: true,
                                    iframe: true,
                                    groggy: true,
                                    deathtimed: true,
                                    description: { en: ["Hitting Tarith drops Puppet King(purple) brands while hitting Apollyon drops Demonic(blue) brands around the arena and the platforms. Players must grab one of them using Dungeon Function Button and pair up Puppet King brands with Demonic brands to survive Tarith’s attack. which means 3 players will grab Puppet King brand and 3 players will grab Demonic brand."]},
                                    note: { en: ["- Depending on the party the host may decide whether or not to organize who grabs each brand."]},
                                    variants: {
                                        solo: {
                                            name: { en: "Solo Mode Variation:"},
                                            description: { en: ["an Elsword Knight Emperor (1st path) will appear already protected by either Puppet King or Demonic Brand."]}
                                        }
                                    }
                                },
                                portal: { 
                                    vid: {
                                        src: "/images/mechs/2131fm2.mp4"
                                    },
                                    forcedat: { en: "Forced at 60 bars", es: "Forzado a las 60 barras", kr: "", jp: "", br: "" },
                                    name: { en: "Portal", es: "", kr: "", jp: "", br: "" },
                                    unavoidable: true,
                                    iframe: true,
                                    groggy: true,
                                    wipetimed: true,
                                    description: { en: ["All weapons dispel and Tarith hides. Apollyon will mark and restrain one player, then shows the restrained player 5 symbols in random order (Star, Diamond, Circle, Hourglass, Flower); After all symbols are shown to the restrained player, portals with symbols will appear on random platforms with a symbol on top of them, hit the portals in the order that Apollyon revealed to reveal Tarith."]},
                                    note: { en: ["- If a portal with the incorrect symbol is hit, mech will immediately end as failure and trigger a Party Wipe.","- It is highly recommended to write the order given by Apollyon on Party chat, since it’s easier to keep track of."]},
                                    variants: {
                                        solo: {
                                            name: { en: "Solo Mode Variation:"},
                                            description: { en: ["Since there's only 1 player, the player will always be grabbed, and once Apollyon finishes telling the order, they will be allowed to move again."]}
                                        }
                                    }
                                }
                            }
                        },
                        phase2: {
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            phasebname: { en: "Tarith and Type-Q Steel Queen"},
                            concepts: {
                                punishmentsystem: {
                                    name: { en: "Punishment System", es: "Sistema de Castigo", kr: "처벌 시스템", jp: "罰システム", br: "Sistema de Punição" },
                                    description: { en: ["On phase start, a gauge will start filling slowly; at 100%, different mechanics will be triggered as a <Punishment>. Getting hit by Steel Queen's will give a certain amount of <Punishment stacks>, after reaching 30 stacks, the gauge will increase by a certain amount."]}
                                },
                            },
                            mechs: {
                                name: { en: "Mechanics" },
                                punishmentmechs:{
                                    name: { en: "Punishment Mechanics", es: "Mecánicas de Castigo", kr: "처벌 메커니즘", jp: "罰メカニクス", br: "Mecânicas de Punição" },
                                    iframe: true,
                                    sephirotphantasma: {
                                        name: { en: "Sephirot Phantasma (Punishment)", es: "Sephirot Fantasma (Castigo)", kr: "세피로트 환영 (처벌)", jp: "セフィロトファンタズマ(罰)", br: "Sephirot Fantasma (Punição)" },
                                        description: { en: ["All players get Sephirot Phantasma's debuff, with a timer depending on their party join position, the 2 oldest members have a timer that lasts 12 seconds, the 3rd and 4th to join have a timer that lasts 6 seconds and 5th and 6th have a 2 seconds timer, once the timer expires, Sephirot Phantasma will fall on the position the player was when the timer expired, damaging anyone who’s hit by it; If 2 Sephirot Phantasma collide with each other, it will trigger an explosion that deals lethal damage. It’s recommended that once the gauge reaches 100% the 3rd and 4th player separate to avoid spears falling in the same place."], 
                                            es: ["Todos los jugadores reciben el debufo de Sephirot Phantasma, con un temporizador que depende de la posición en la que se unio al grupo: los dos miembros más antiguos tienen un temporizador que dura 12 segundos, el segundo y el quinto en unirse tienen un temporizador que dura 6 segundos y el tercero y el cuarto tienen un temporizador de 2 segundos. Una vez que el temporizador expira, Sephirot Phantasma caerá en la posición en la que se encontraba el jugador cuando expiró el temporizador, dañando a cualquiera que sea golpeado por él. Si dos Sephirot Phantasma chocan entre sí, se producirá una explosión que causará un daño letal. Se recomienda que una vez que el medidor alcance el 100 %, el tercer y cuarto jugador se separen para evitar que las lanzas caigan en el mismo lugar."]},
                                    },
                                    mulldarkness: {
                                        name: { en: "Mull Darkness (Punishment)"},
                                        description: {en: ["Mull Darkness will fall from the sky, once it reaches the ground it will explode. Hitting it reduces the range of the explosion and pushes it back up. "]},
                                        note: { en: [" - This can be neglected if the party has enough defense to tank it."]}
                                    },
                                    haures: {
                                        img: {
                                            tertiary: [
                                                { src: "/images/mechs/2132mech1_3.png", alt: "Example of the mech with 3 tenacity/blue tornadoes visible."}
                                            ]
                                        },
                                        name: { en: "Haures (Punishment)", es: "Haures (Castigo)", kr: "하우레스 (처벌)", jp: "ハウレス(罰)", br: "Haures (Punição)" },
                                        description: { en: ["Haures will create 3 tornadoes (blue, purple or orange) on the steps of the edges of the arena. Use skill of the same tier as the color of the tornado to dispel it, blue is equal to tenacity, purple is equal to strength, orange is equal to bravery; If the tornadoes are not dispelled after some time, they will explode."]},
                                        note: { en: ["- When using the wrong skill tier on a tornado, it will instantly trigger an explosion that deals lethal damage.","- Tornadoes explosion width is only half of the arena, so players can choose to only dispel tornados from 1 side and stay there until the other side explodes.","- DPS characters usually lack tenacity skills on their rotation, so its better to assign supports to deal with tornadoes."]},
                                    },
                                    inviteabyss: {
                                        name: { en: "Invite Abyss (Punishment)", es: "Invitar al Abismo (Castigo)", kr: "초대 심연 (처벌)", jp: "招待アビス(罰)", br: "Convidar Abismo (Punição)" },
                                        description: { en: ["Platforms will appear in the middle of the arena. Each player will be shown a different safe zone between the platforms, after some time, Invite Abyss will slash the whole arena except the safe zone."]}
                                    }
                                },
                                steelqueenspear: {
                                    vid: {
                                        src: "/images/mechs/2132mech2.mp4"
                                    },
                                    name: { en: "Steel Queen - Spear", es: "Reina de Acero - Lanza", kr: "스틸 퀸 - 창", jp: "スチールクイーン - 槍", br: "Rainha de Aço - Lança" },
                                    iframe: true,
                                    description: { en: ["Steel Queen throws Sephirot Phantasma at multiple players on their current position, falling after some time. Deals lethal damage."]},
                                    punishmentstacks: { en: ["Gives 5 Punishment stacks per hit."]}
                                },
                                steelqueensmash: {
                                    vid: {
                                        src: "/images/mechs/2132mech3.mp4"
                                    },
                                    name: { en: "Steel Queen - Smash", es: "Reina de Acero - Aplastamiento", kr: "스틸 퀸 - 스매시", jp: "スチールクイーン - スマッシュ", br: "Rainha de Aço - Esmagamento" },
                                    iframe: true,
                                    description: { en: ["Steel Queen slams the floor with Mull Darkness dealing high damage. "]},
                                    punishmentstacks: { en: ["Gives 9 Punishment stacks on hit."]}
                                },
                                steelqueensteeltornado: {
                                    vid: {
                                        src: "/images/mechs/2132mech4.mp4"
                                    },
                                    name: { en: "Steel Queen - Steel Tornado", es: "Reina de Acero - Tornado de Acero", kr: "스틸 퀸 - 스틸 토네이도", jp: "スチールクイーン - スチールトルネード", br: "Rainha de Aço - Tornado de Aço" },
                                    iframe: true,
                                    description: { en: ["Steel Queen swings Haures and creates a tornado that moves slowly. "]},
                                    punishmentstacks: { en: ["Swing: Gives 3 Punishment stacks on hit | Tornado: Gives 1 Punishment stack per hit."]}
                                },
                                sqs: {
                                    vid: {
                                        src: "/images/mechs/2132mech5.mp4"
                                    },
                                    name: { en: "Steel Queen - Slash", es: "Reina de Acero - Corte", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: { en: ["Steel Queen does a horizontal slash with Invite Abyss then creates a wave that moves forward."]},
                                    punishmentstacks: { en: ["Slash: Gives 6 Punishment stacks on hit | Wave: Gives 2 Punishment stacks per hit.",]},
                                    note: { en: ["The wave itself doesn’t deal a lot of damage, but if the player doesn’t have super armor, the wave can drag the player and deal lethal damage. "]}
                                },
                                symbolbrand: {
                                    img: {
                                        tertiary: [
                                            { src: "/images/mechs/2132mech6.png", alt: "Symbols in-game (even though the skills make them barely visible)."}
                                        ]
                                    },
                                    name: { en: "Symbol Brand"},
                                    iframe: true,
                                    timed: true,
                                    description: {en: ["All players are linked in pairs of brands with different shapes and colors, after some time, one will be bound/shackles and, the other must damage other brands using skills to free them:","Triangle(red), which can be destroyed by players with blue circle.","Square(mint), which can be destroyed by players with red triangle.","Circle(blue), which can be destroyed by players with green square."]},
                                    note: { en: ["- If the gauge is 100% during this mechanic, it will delay the activation of the ⟨Punishment Mechanic⟩ until everyone is freed from the brand’s bound, so always deal with the brands first.","- If any player remains binded after the timer expires, or if the player dies, the bind will explode dealing high damage."]},
                                    variants: {
                                        solo: {
                                            name: { en: "Solo Mode Variation:"},
                                            description: {en: ["This attack cannot happen."]}
                                        }
                                    }
                                }
                            },
                            forcedmechs: {
                                name: { en: "Forced Mechanics", es: "Mecánicas Forzadas", kr: "강제 메커니즘", jp: "強制メカニクス", br: "Mecânicas Forçadas" },
                                roc: {
                                    vid: {
                                        src: "/images/mechs/2132fm1.mp4"
                                    },
                                    name: { en: "Rain of Chaos"},
                                    unavoidable: true,
                                    iframe: true,
                                    groggy: true,
                                    forcedat: { en: "Forced at 240 bars", es: "Forzada a las 240 barras", kr: "", jp: "", br: "" },
                                    description: {en: ["Tarith and Steel Queen will move to 1 of 3 positions: Left, Middle or Right then mark 3 players with Snipe; Players with Snipe don’t damage themselves, but damage players without Snipe.","When Left: Tarith will mark 3 players with Snipe and Sephirot will fall everywhere but the steps on the left side of the arena, then Sephirot will start falling slowly from left to right, only leaving a small safe zone, this pattern repeats until the safe zone reaches the other side of the arena.","When Right: Essentially functions the same as ‘When Left’ but on reverse, starts on the right side, and slowly moves to the left.",,"When Middle: Sephirot will fall on the entire map, but with gaps between each spear, the next time it attacks, it will target the previous safe zone, and so on until mech ends."]},
                                    note: { en: ["- Since players with Snipe cannot damage themselves, it’s better for them to group in a different place so that they don’t kill people without snipe on accident."]},
                                    variants: {
                                        solo: {
                                            name: { en: "Solo Mode Variation:"},
                                            description: {en: ["Tarith cannot Snipe."]}
                                        }
                                    }
                                },
                                sniping: {
                                    img: {
                                        normal: [
                                            { src: "/images/mechs/2132fm2.png", alt: ""}
                                        ]
                                    },
                                    name: { en: "Sniping"},
                                    unavoidable: true,
                                    iframe: true,
                                    groggy: true,
                                    forcedat: { en: "Forced at 180 bars", es: "Forzada a las 180 barras", kr: "180바에서", jp: "180バーで", br: "a 180 barras" },
                                    description: {en: ["Platforms will spawn in the middle of the arena, along with 6 Apollyons and Tarith guns scattered along the platform, 3 random players and Apollyons will be marked and have one of Tarith guns track them. Marked players need to position themselves in a way that makes Tarith guns chain the marked Apollyons instead of them. After all 3 guns fire, it will trigger a second round, marking another 3 random players, and the 3 remaining Apollyons, once again, marked players need to position themselves to chain the marked Apollyons."]},
                                    note: { en: ["- Chains can clip through other chains and Tarith guns, but it will chain any player or Apollyon in the way even if it was already chained, so double check to make sure the path towards the marked Apollyon is free."]},
                                    variants: {
                                        solo: {
                                            name: { en: "Solo Mode Variation:"},
                                            description: {en: ["Limited to 2 rounds: one rifle per round."]}
                                        }
                                    }
                                },
                                goh: {
                                    img: {
                                        normal: [
                                            { src: "/images/mechs/2132fm3.png", alt: "Giant Flower in the middle."},
                                            { src: "/images/mechs/2132fm3_2.png", alt: "Small Flower."}
                                        ]
                                    },
                                    name: { en: "Garden of Haures"},
                                    unavoidable: true,
                                    iframe: true,
                                    groggy: true,
                                    wipetimed: "15s each flower",
                                    forcedat: { en: "Forced at 120 bars", es: "Forzada a las 120 barras", kr: "", jp: "", br: "" },
                                    description: {en: ["A giant, non-interactable flower will spawn in the middle of the arena. Afterwards, small flowers will constantly spawn on the floor. Attack the flowers with command attacks to remove them. then, after a couple of rounds, platforms will appear while Haures prepares his final attack.","Players below the highest platform will die once Haures attacks. "]},
                                },
                                inviteabyssorb: {
                                    img: {
                                        small: [
                                            { src: "/images/mechs/2132fm4.png", alt: "Orb when not hit/does not have a mark."}
                                        ]
                                    },
                                    name: { en: "Invite Abyss' Orbs", es: "Orbes de Invite Abyss"},
                                    unavoidable: true,
                                    iframe: true,
                                    groggy: true,
                                    forcedat: { en: "Forced at 60 bars", es: "Forzada a las 60 barras", kr: "", jp: "", br: "" },
                                    description: {en: ["Tarith, who is on the left side and Steel Queen who is on the right side, will exchange orbs. Orbs with Punishment marks must NOT reach Steel Queen. Orbs without mark must reach her."], es: ["Tarith, que está en el lado izquierdo, y Steel Queen, que está en el lado derecho, intercambiarán orbes. Los orbes con marcas de castigo NO deben llegar a Steel Queen. Los orbes sin marca deben llegar a ella."]},
                                    note: {en: ["- If Steel Queen makes contact with an orb that has the Punishment mark, it will trigger a wipe."]}
                                },
                            }
                        }                        
                    }
                },
                // DOOM APORIA 4th DUNGEON
                wtfl: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Wilting Tower: Flight"],
                            es: ["Torre Marchita: Vuelo"],
                            kr: ["시들어가는 탑: 비행"],
                            jp: ["しおれた塔：飛行"],
                            br: ["Torre Murcha: Voo"]
                        },
                    },
                    stdiff: {
                        diffs: { 
                            s2: {
                                changes: {en: ["Magnetic Field Black Hole forced at 225 bars. ","Simon Says’ rounds decreased to 4.","No forced mech at 0.5 bars in phase 2.","Roman Numeral Magic Circle time limit increases to 45s and Medusa Eye can only be open."]},
                            },
                            s1: {
                                changes: { en: ["Magnetic Field Black Hole does not happen. ","Simon Says rounds decreased to 2.","Prophecy does not happen.","Roman Numeral Magic Circle time limit increases to 50s."]}
                            }
                        }
                    },
                    num: { en: "4th Dungeon", es: "4ta Mazmorra", kr: "네 번째 던전", jp: "4番目のダンジョン", br: "4ª Masmorra" },
                    name: { en: "- Wilting Tower: Flight -", es: "- Torre Marchita: Vuelo -", kr: "- 시들어가는 탑: 비행 -", jp: "- しおれた塔：飛行 -", br: "- Torre Murcha: Voo -"},
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Dragon Jabberwock"},
                            concepts: {
                                magneticfield: {
                                    name: { en: "Magnetic Field"},
                                    description: { en: ["At the beginning of the phase, players will be afflicted with either a Positive Ion or a Negative Ion debuff, indicating their Polarity. 3 random players get blue (positive / +) charge, and the remaining 3 get red (negative / -) charge. Same charges repel and stun players that contact, it’s recommended to be aware of where players with the same charge are, since moving carelessly can be lethal.","Certain attacks can increase the size of the polarity, size goes down to normal after 20 seconds or after using a hyperactive skill."]}
                                },
                                efz: {
                                    name: { en: "Electric Field Zone"},
                                    description: { en: ["The Electric Field Zone is the ceiling of the map/arena, touching it equals to instant death. Players can bypass the damage with 'Fully Charged' buff. Inside the Field, there are 4 Lightning rods positioned horizontally that can be shut down if they’re lit (they can only light up during certain mechanics)."]}
                                }
                            },
                            np: {
                                sweep: {
                                    vid: {
                                        src: "/images/mechs/2141np1.mp4"
                                    },
                                    name: { en: "Sweep"},
                                    description: { en: ["Jabberwock swipes with its claw, dealing high damage to player hit by it."]}
                                },
                                bite: {
                                    vid: {
                                        src: "/images/mechs/2141np2.mp4"
                                    },
                                    name: { en: "Bite"},
                                    magneticfield: true,
                                    description: { en: ["Jabberwock bites and provokes an explosion."]}
                                },
                            },
                            mechs: {
                                flowchange: {
                                    name: { en: "Flow Change"},
                                    description: { en: ["Barkat randomly changes players charge polarity (maintains 3:3 ratio of positives and negatives, some players can stay with the same polarity). This change will be warned by the dungeon seconds before it happens, so people can stay away to avoid accidental repels."]}
                                },
                                dmb: {
                                    name: { en: "Deployable Mana Bomb"},
                                    description: { en: ["A random player is periodically given a man a bomb of the same polarity as them and must use Dungeon Function Key to place it (or after some time without placing it), After placement, the bomb will explode and release friction to the left, right and up. Players of the same polarity as the bomb will be pushed if touched by the friction released by the bomb."]},
                                    note: { en: ["No one should ever put bombs below a player, since if they get pushed up, they will touch the Electric Field."]}
                                },
                                breath: {
                                    vid: {
                                        src: "/images/mechs/2141mech3.mp4"
                                    },
                                    name: { en: "Breath"},
                                    iframe: true,
                                    magneticfield: true,
                                    description: { en: ["Jabberwock pulls back and slowly breathes fire from one end of the arena to the other, player should move to the opposite direction from which Jabberwock faces."]}
                                },
                                laseremission: {
                                    vid: {
                                        src: "/images/mechs/2141mech4.mp4"
                                    },
                                    name: { en: "Laser Emission"},
                                    iframe: true,
                                    magneticfield: true,
                                    description: { en: ["6 lasers fire from Jabberwock’s wings, three from each side of the arena, and then targets them to 1 player. Before lasers reach the arena, players will be able to see a warning zone where they will hit. It’s recommended that once lasers come out from Jabberwock's wings, everyone moves to the lowest part of the area until they lock target to avoid lasers from potentially covering the entire arena."]}
                                },
                                chargeneutralization: {
                                    img: {
                                        small: [
                                            { src: "/images/mechs/2141mech5.png", alt: ""},
                                            { src: "/images/mechs/2141mech5_2.png", alt: ""}
                                        ]
                                    },
                                    name: { en: "Charge Neutralization"},
                                    description: { en: ["Jabberwock fires a large charge into the air, after some seconds, the charge will position itself on top of Jabberwock’s head. Players of any polarity can interact with this charge. Upon interaction, the charge will be divided into 2 smaller charges of a random polarity, players of the opposite polarity must touch the charges to neutralize them. Once again, upon contact, the charges are divided into 2 smaller ones of random polarity, and players of the opposite polarity must neutralize them, though this time they don’t become smaller anymore. Failing to neutralize all charges in 20s makes remaining charges create a map-wide explosion (can potentially wipe). "]}
                                }
                            },
                            forcedmechs: {
                                chargeinterference: {
                                    img: {
                                        normal: [
                                            { src: "/images/mechs/2141fm1.png", alt: ""},
                                            { src: "/images/mechs/2141fm1_2.png", alt: ""}
                                        ]
                                    },
                                    name: { en: "Charge Interference"},
                                    unavoidable: true,
                                    iframe: true,
                                    groggy: true,
                                    wipetimed: true,
                                    forcedat: { en: "Forced at 270/225/90/45 bars"},
                                    description: { en: ["2 to 4 big mana bombs of random polarity will spawn on the middle platform. Each bomb will have a shield with their opposite polarity. All players will be given a Deployable Mana Bomb. Mana Bombs with opposite polarity of the shield placed next to the shield can break it. After the shield is broken, the big mana bomb explosion sequence will start, and players hit by them will be given Fully Charged Buff. Players need to position themselves on top of the big bomb to pass through the Electric Field, once they go through, they need to shut down the Lightning rods that are lit (only rods that have a shielded bomb below them are lit)."]}
                                },
                                polarityfield: {
                                    img: {
                                        secondary: [
                                            { src: "/images/mechs/2141fm2.png", alt: ""},
                                        ]
                                    },
                                    name: { en: "Polarity Field"},
                                    unavoidable: true,
                                    iframe: true,
                                    deathtimed: true,
                                    forcedat: { en: "Forced at 225/90/45 bars"},
                                    description: { en: ["2 big magnetic fields appear in the sides of the arena, players of the opposite polarity need to enter this magnetic field but stay far enough, so that all 3 players can fit without being pushed off. After some time, Jabberwock will trigger an explosion that kills anyone who isn’t inside these magnetic fields. Magnetic fields slowly pull players towards the middle, so players should be careful and walk back to their original position."]}
                                },
                                simonsays: {
                                    img: {
                                        normal: [
                                            { src: "/images/mechs/2141fm3_2.png", alt: ""},
                                            { src: "/images/mechs/2141fm3_3.png", alt: ""},
                                        ]
                                    },
                                    name: { en: "Simon Says"},
                                    unavoidable: true,
                                    iframe: true,
                                    timed: true,
                                    forcedat: { en: "Forced at 150 and 0.5 bars"},
                                    description: { en: ["4 players are given special mana bombs that give Fully Charged Buff, they should place the bomb on the middle platform, below lightning rods, then position themselves on top of the bomb to go up, then move to where the lightning rods platforms are (only 1 player per rod). Regardless of if 4 players are positioned or not, Jabberwock will send power to random rods, lighting them up. Players need to shut down the lit rods but leave rods that didn’t lit untouched, lit rods will shut down automatically if not manually shut down after some seconds or interacting with a rod that did not lit both count as a mistake. making 2 mistakes will trigger a party wipe. Jabberwock will repeat this process multiple times.","If done correctly:","At 150 bars: Jabberwock will cast breath in the entire area and move all players to a smaller arena.","At 0.5 bars: Jabberwock will fly off the map and end the phase."]}
                                },
                            }
                        },
                        phase2: {
                            concepts: {
                                    chilldebuff: {
                                        name: { en: "Chill Debuff"},
                                        description: { en: ["Same as the Cornerstone of Prophecy version: Stacks from frost attacks. Once buff reaches 10 stacks, the player gets frozen, freeze debuff doesn’t expire until another player uses command skill in the frozen player."]}
                                    },
                                    feardebuff: {
                                        name: { en: "Fear Debuff"},
                                        description: { en: ["Same as the Cornerstone of Prophecy version: Stacks from necromancy attacks. Reaching 3 stacks causes instant death."]}
                                    }
                            },
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            phasebname: { en: "Opinionated Barkat", es: "Barkat Opinionada", es: "독마 바르캇", jp: "ドグマ・バルカット", br: "Dogma Barkat"},
                            np: {
                                frostexplosion: {
                                    vid: {
                                        src: "/images/mechs/2142np1.mp4"
                                    },
                                    name: { en: "Frost Explosion", es: "Explosión de Escarcha", kr: "서리 폭발", jp: "フロストエクスプロージョン", br: "Explosão de Geada" },
                                    iframe: true,
                                    description: { en: ["Barkat attacks with both wings stabbing them into the ground causing explosions near them. Stab attack petrifies for a short period. Explosions increase Chill Debuff stacks."]},
                                },
                                frostbreath: {
                                    vid: {
                                        src: "/images/mechs/2142np2.mp4"
                                    },
                                    name: { en: "Frost Breath", es: "Aliento de Escarcha", kr: "서리 숨결", jp: "フロストブレス", br: "Sopro de Geada" },
                                    iframe: true,
                                    description: { en: ["Barkat attacks with claws twice then releases a long frost breath in the direction of a random player, differently to the Cornerstore of Prophecy version of this attack, the direction can be redirected even after the attack starts. Getting hit by it rapidly stacks Chill Debuff."]},
                                }
                            },
                            mechs: {
                                medusa: {
                                    img: {
                                        tertiary: [
                                            { src: "/images/mechs/2142mech1.png", alt: ""},
                                        ]
                                    },
                                    name: { en: "Medusa"},
                                    iframe: true,
                                    description: {en: ["All players receive an Eye-like debuff, which can be open or closed, the state of the eye will be different for every player. They're also shown an Eye Icon above their head tht matches the state of the debuff. Players need to face towards (If eye is open) or away (If eye is closed) from Barkat. Failure causes high damage and Specter's Hands appear under all playesr, following them for a short period of time before locking position."]},
                                },
                                fallingrocks: {
                                    img: {
                                        small: [
                                            { src: "/images/mechs/2142mech4.png", alt: ""},
                                        ]
                                    },
                                    name: { en: "Falling Rocks"},
                                    iframe: true,
                                    description: { en: ["Jabberwock hits the ground and makes a rock fall on the position of a random player. Players hit by the rock receive lethal damage (only one player can be hit by each rock)."]},
                                    fallingrocksalt: {
                                    forcedat: {en: "After <Collapse>"},
                                    iframe: true,
                                    description: { en: ["The falling rock has a designated color. Players with the same aura color as the rock can destroy it after touching it. If the rock hits the ground, it will explode dealing lethal damage. This has limited range, around half the arena."]}
                                },
                                },
                                _sep1:{
                                    separation: { en: " - After <Collapse> - "}
                                },
                                magicaura: {
                                    name: { en: "Magic Aura"},
                                    description: { en: ["3 random players are given Frost Aura (mint color) and the remaining 3 are given Specter Aura (black color), these last until phase end."]}
                                },
                                magicexplosion: {
                                    name: { en: "Magic Explosion"},
                                    iframe: true,
                                    description: { en: ["Big circles spawn on the floor, after some time, they cast a barrage of explosion that extends vertically. Players with the same aura color as the circle in the floor do not receive damage."]}
                                },
                                auracrown: {
                                    img: {
                                        tertiary: [
                                            { src: "/images/mechs/2142mech3.png", alt: ""},
                                        ]
                                    },
                                    name: { en: "Aura Crown"},
                                    iframe: true,
                                    description: { en: ["Colored crowns spawn in random platforms. Players with the same aura color as the crown can dispel the crowns by standing on them. Crowns that are not dispelled before certain time will explode causing lethal damage."]}
                                }
                            },
                            forcedmechs: {
                                spaceseparation: {
                                    img: {
                                        secondary: [
                                            { src: "/images/mechs/2142fm2.png", alt: ""},
                                        ]
                                    },
                                    name: { en: "Space Separation"},
                                    iframe: true,
                                    forcedat: { en: "Forced at 405 bars. Appears every 60s after first appearance."},
                                    description: { en: ["Shadow Hands divide the area horizontally or vertically. A random number of players are given eye debuff like the ones from medusa. An open eye has a value of +1, while closed has a value of -1. Players need to arrange people with eyed buffs in a way that makes both sides have equal values. Failing to make both sides have the same value triggers an explosion that deals lethal damage.","ej. If 2 players have open eyes, they should split to make both sides have a value of +1. If both are on the same side, one side will have a value of +2 and the other has a 0, which would trigger the explosion."]}
                                },
                                deathzone: {
                                    vid: {
                                        src: "/images/mechs/2142fm1.mp4"
                                    },
                                    name: { en: "Death Zone"},
                                    iframe: true,
                                    forcedat: { en: "Forced at 315 bars. Appears every 2 minutes after first appearance."},
                                    description: { en: ["Barkat hides, at the same time, the edges of the map are filled with a shadowy mist that inflicts Fear debuff. Players need to group at the center of the map. At the same time, the middle part of the arena will be filled by either Specter's Hands or Frost Lasers for a total of 3 rounds (only one type appears per round, both can’t spawn at the same time).","All players receive either a buff that looks like a hand and has a color with it (red/purple).","If the round spawns Specter’s Hands, if you get the hand buff, then it’s a safe zone. Otherwise, if the round spawns Frost Lasers, if you get the hand buff, then it’s not safe.","After a couple of seconds, lasers/hands will attack everywhere but the safe zones. Once they disappear, they will double down and attack the previous safe zones, so players must move to a position that was already attacked."]}
                                },
                                collapse: {
                                    vid: {
                                        src: "/images/mechs/2142fm3.mp4"
                                    },
                                    name: { en: "Collapse"},
                                    unavoidable: true,
                                    iframe: true,
                                    deathtimed: true,
                                    forcedat: { en: "Forced at 225 bars"},
                                    description: { en: ["Barkat goes to the middle and protects herself with a shield, when she lets her guard down, the shield will disappear. Using Dungeon Function Key when the interaction text is displayed will spawn a safe zone in a random platform. Using Dungeon Function Key before the interaction text is displayed, or after it disappears will result in Barkat casting an explosion that deals lethal damage. This process can only be done once per player, so players who fail are prevented from trying again. Barkat will let her guard down 12 times before mech ends, any player that is not in a safe zone before mech ends will die. All alive players will be led to a new area."]}
                                },
                                romannumeral: {
                                    name: { en: "Roman Numeral"},
                                    unavoidable: true,
                                    iframe: true,
                                    deathtimed: "0:40",
                                    forcedat: { en: "Forced at 112.5 bars | Can appear at 0.5 bars"},
                                    description: { en: ["2 players are given Medusa Eye in either closed or open state. Simultaneously, six magic circles appear on the top platforms and another six appear on the floor.","To reveal the hidden Roman numeral on a circle, a player without the Medusa Eye must stand on it.Once revealed, the two players with Medusa Eyes must work together to read the number. Each sees a different, non-overlapping part of the numeral, making their views complementary.","The recommended method is for four players without Medusa Eyes to stand on the top platforms first, revealing all six upper circles.","The two Medusa Eye players then write their partial view of these top numbers in party chat using the format: 'xxx xxx' (e.g., Player 1: '74x xx2', Player 2: 'xx7 27x').","After sharing, the group moves to the ground floor to repeat the process for the bottom six circles, with the Medusa Eye players sharing their partial views again.","A designated player should then merge all the partial numbers into a single full map, using the format: 'xxx xxx // xxx xxx' (e.g., '747 872 // 327 775').","Once the full Roman numeral map is known, players must determine the safe spots based on the Medusa Eye type:","If the eye is Closed, then circles whose Roman numeral appear exactly 6 times total across all 12 circles are dangerous (all other circles are safe).","If the eye is Open, then circles whose Roman numeral appears exactly 6 times are the safe spots. All players must move to and stand alone in a safe circle before timer ends; if two or more players occupy the same circle, it deactivates. Any player who is not in a safe circle dies."]},
                                    img:{
                                        primary: [ 
                                            { src: "/images/mechs/2142mech12.png", alt:"How this mech looks in-game from the perspective of someone with Medusa Eyes."}
                                        ]
                                    },
                                    note: {
                                        en: ["- If at any point during this mechanic the number of alive players falls below 4, the mechanic will forcedfully end in failure."," - This entire process repeats three times, with Medusa Eye being given to two different random players each repetition."]
                                    }
                                },
                                prophecy: {
                                    img: {
                                        secondary: [
                                            { src: "/images/mechs/2142fm4.png", alt: ""},
                                            { src: "/images/mechs/2142fm4_2.png", alt: ""},
                                        ]
                                    },
                                    name: { en: "Prophecy"},
                                    unavoidable: true,
                                    iframe: true,
                                    groggy: true,
                                    deathtimed: true,
                                    forcedat: { en: "Forced at 22.5 bars | can appear at 0.5 bars"},
                                    description: { en: ["All players' screens will darken. While darkened, each player can see only one specific Roman numeral and its position. The other five numbers will be hidden. Players must communicate and combine their information to identify all six numbers.","Every player must write the shown numeral in the position shown from left to right (ej. xxxx7x). Once all 6 numbers are provided, one player should merge them all since it’s easier to keep track of when in a single message.","Numerals will appear, one on each platform, from 1 to 8, then, a player will receive Medusa Eye and a chat whisper with one of the following prophecies:","‘This is a single point. A lonely solitude, but a complete pillar of beginning.’ (Equals to 1)","‘Light and Dark, self and others, right and wrong. All conflict sprouts from two forks in the path.’ (Equals to 2)","‘Aaaa… This is the trinity, the ultimate perfection. The beginning of multi-dimensions and the start of ALL.’ (Equals to 3)","‘The quadrilateral number of stability and security that will open the road to harmonic completion.’ (Equals to 4)","‘The shining star, the five horns. Those who seek power must be wary of corruption.’ (Equals to 5)","‘The highest number on a dice, also known as a demonic number. I wonder where the fate would take you?’ (Equals to 6)","Based on what the given prophecy equals to, players need to stand in the numeral of the number whose position equals to the value of the prophecy (ej. 728431, Prophecy equals to 1, player should stand in number 7, since it’s the number on position 1)."]},
                                    note: {
                                        en: ["- if the alive player count goes below 4, or the prophecy is failed twice, death timer will automatically expire.","- Standing on a wrong number kills the player"]
                                    }
                                },
                            }
                        }                        
                    }
                },
                // DOOM APORIA 5th DUNGEON
                wtfa: { 
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: "Wilting Tower: Fall",
                            es: "Torre Marchita: Caída",
                            kr: "시들어가는 탑: 추락",
                            jp: "しおれた塔：落下",
                            br: "Torre Murcha: Queda"
                        }
                    },
                    stdiff: {
                        diffs: { 
                            s2: {
                                changes: {en: ["Magnetic Field Black Hole forced at 225 bars. ","Simon Says’ rounds decreased to 4.","No forced mech at 0.5 bars in phase 2.","Roman Numeral Magic Circle time limit increases to 45s and Medusa Eye can only be open."]},
                            },
                            s1: {
                                changes: { en: ["Magnetic Field Black Hole does not happen. ","Simon Says rounds decreased to 2.","Prophecy does not happen.","Roman Numeral Magic Circle time limit increases to 50s."]}
                            }
                        }
                    },
                    num: { en: "5th Dungeon", es: "5ta Mazmorra", kr: "다섯 번째 던전", jp: "5番目のダンジョン", br: "5ª Masmorra" },
                    name: { en: "- Wilting Tower: Fall -", es: "- Torre Marchita: Caída -", kr: "- 시들어가는 탑: 추락 -", jp: "- しおれた塔：落下 -", br: "- Torre Murcha: Queda -"},
                    content: {
                        phase1: {
                            concepts: {
                                    ecd: {
                                        name: { en: "Energy Charging Devices"},
                                        description: { en: ["On phase start, players will need to destroy 4 devices while dodging the attacks coming from Echoes of Doom. Each destroyed device reduces its HP by 25 bars and decreases its damage reduction by 4.75%. While destroying the devices, the floor will slowly electrify. Players who touch the electrified field will receive lethal multi-hit damage. Failing to destroy all devices before the floor electrifies entirely makes the task way harder, recommended to restart if this happens. After all 4 devices are destroyed all players will fall and enter the real arena and start the fight versus Echoes of Doom."]}
                                    },
                                    manabombs: {
                                        name: { en: "Mana Bombs"},
                                        description: { en: ["A random player will be given a Mana Bomb, but differently to Wilting Tower: Flight, players hit by the bomb will receive lethal damage. If a Mall, Bomb is placed next to a device, the bomb will reduce 25% of the device’s HP."]}
                                    }
                            },
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Echoes of Doom", es: "Ecos de la Perdicion", kr: "묵시록의 메아리", jp: "黙示録のエコー", br: "Eco do Apocalipse"},
                            np: {
                                _sep1: {
                                    separation: { en: " - After destroying all 4 devices - "}
                                },
                                clawswipes: {
                                    vid: {
                                        src: "/images/mechs/215np1.mp4"
                                    },
                                    name: { en: "Claw Swipes"},
                                    iframe: true,
                                    description: { en: ["Echoes of Doom will target random players and cast 3 attacks: Horizontal, Vertical and cross claw, claws follow players then lock position seconds before the attack. If claws hit platforms 5 times, they will disappear for a short period."]}
                                },
                                electricexplosion: {
                                    vid: {
                                        src: "/images/mechs/215np2.mp4"
                                    },
                                    name: { en: "Electric Explosion"},
                                    iframe: true,
                                    description: { en: ["Small red circle will appear in all players, after a moment, it explodes, dealing moderate damage to players in range, it’s not lethal but if the explosions get stacked it will deal more damage."]}
                                },
                            },
                            mechs: {
                                fallinglightning: {
                                    name: { en: "Falling Lightning"},
                                    iframe: true,
                                    description: { en: ["Lightning targets all players and falls after some time. Players hit by lightning will have their attack power reduced and receive moderate to lethal damage depending on the amount of defense they have."]}
                                },
                                electricpillar: {
                                    vid: {
                                        src: "/images/mechs/215mech2.mp4"
                                    },
                                    name: { en: "Electric Pillar"},
                                    iframe: true,
                                    forcedat: {en: "Casted immediately after <Falling Lightning>"},
                                    description: { en: ["Vertical pillars of light will fall near the players, leaving a safe zone between them for players to be in. Players hit by the pillar will receive moderate damage."]}
                                },
                                tailwhip: {
                                    vid: {
                                        src: "/images/mechs/215mech3.mp4"
                                    },
                                    name: { en: "Tail Whip"},
                                    iframe: true,
                                    forcedat: {en: "Replaces <Electric Pillar> after destroying 2 devices."},
                                    description: { en: ["After Falling Lightning ends, Echoes of Doom will whip his tail on the floor, dealing lethal damage to anyone hit by it. Players should dodge by jumping and staying in air until the attack ends."]}
                                },
                                breath: {
                                    vid: {
                                        src: "/images/mechs/215mech4.mp4"
                                    },
                                    name: { en: "Breath"},
                                    iframe: true,
                                    forcedat: {en: "Replaces <Tail Whip> after destroying 3 devices."},
                                    description: { en: ["Essentially a Tail Whip variant, it’s the same, but with Echoes of Doom’s breath instead of its tail."]}
                                },
                                _sep1: {
                                    separation: { en: " - After destroying all 4 devices - "}
                                },
                                flightm: {
                                    vid: {
                                        src: "/images/mechs/215mech6.mp4"
                                    },
                                    name: { en: "Flight – Middle"},
                                    iframe: true,
                                    description: { en: ["Echoes of Doom flies off the map and then returns, positioning itself in the middle-left section. After a moment, it roars, granting a freezing interaction (activatable with the Dungeon Function Key) to any players standing near it. It then begins charging its breath attack. If the freezing interaction is activated, the player instantly freezes in place, becoming immune to the breath attack and creating a small protective zone that blocks the breath for any players standing directly behind them. The recommended strategy is for all players except one to move to the middle-right side of the arena to avoid receiving the freezing interaction. The one remaining player stays near the boss to receive the interaction, then moves to the group and freezes themselves in front of everyone to protect the entire party. Players struck by the breath receive moderate multi-hit damage. Frozen players can be unfrozen by their allies using repeated command attacks or active skills. If a player who received the freezing interaction does not activate it, the interaction will explode after the timer expires, dealing lethal damage to the holder and others nearby. If a frozen player is not unfrozen before the interaction expires, the explosion will still happen."]},
                                    variants: {
                                        solo: {
                                            name: {en: "Solo Mode Variation:"},
                                            description: {en: ["An Elsword Knight Emperor (1st path) will appear somewhere in the arena. the player must receive the freezing interaction and freeze itself in front of the NPC to protec it. if done correctly, the player will be freed after the attack is over."]}
                                        }
                                    }
                                },
                                flighte: {
                                    vid: {
                                        src: "/images/mechs/215mech5.mp4"
                                    },
                                    name: { en: "Flight – Edges"},
                                    iframe: true,
                                    description: { en: ["Echoes of Doom flies off the map and returns, positioning itself either in the top-left or bottom-left corner of the arena. If it positions in the top-left, it will use its breath attack to cover the entire map except the elevated top platforms. If it positions in the bottom-left, it will use its breath to cover the entire map except the ground-level bottom platforms. Players must immediately move to the corresponding safe area (top platforms or bottom platforms) to avoid the breath attack."]},
                                },
                                ioorb: {
                                    img: {
                                        small: [
                                            { src: "/images/mechs/215mech7.png", alt: ""}
                                        ]
                                    },
                                    name: { en: "Inside/Outside Orb"},
                                    description: { en: ["Echoes of Doom throws an Orb that follows a random player, any player who touch the orb will obtain an Inside or Outside mark. Both will explode after 10s. Inside mark deals damage to the holder that decreases with the number of players near him, while outside mark deals damage to the holder that increases with the number of players near him."]}
                                },
                                
                            },
                            forcedmechs: {
                                _sep1: {
                                    separation: { en: " - After destroying all 4 devices - "}
                                },
                                tornado: {
                                    vid: {
                                        src: "/images/mechs/215fm1.mp4"
                                    },
                                    name: { en: "Tornado"},
                                    iframe: true,
                                    groggy: true,
                                    forcedat: { en: "Forced at 350 bars"},
                                    description: { en: ["All players are forced to different random locations, and a blue circle spawns on their position, then after some seconds, all players will be teleported to the top-right / bottom-right part of the arena. Echoes of Doom will start a storm and start throwing waves of tornadoes from the left side. Players need to go back to the position where they were forced to stay inside the blue circle while avoiding the waves of tornadoes. Players hit by the tornadoes receive high or lethal damage depending on their gear and receive confusion debuff, which inverts your up and down movement actions. After 13 waves of tornadoes, the storm will stop, and Echoes of Doom will strike all the arena with thunder. Players outside of their blue circle when Echoes of Doom strikes the arena will die."]}
                                },
                                absorb: {
                                    img: {
                                        normal: [
                                            { src: "/images/mechs/215fm2.png", alt: ""},
                                            { src: "/images/mechs/215fm2_2.png", alt: ""}
                                        ]
                                    },
                                    name: { en: "Absorb"},
                                    iframe: true,
                                    groggy: true,
                                    forcedat: { en: "Forced at 250 bars"},
                                    description: { en: ["Echoes of Doom flies away to begin the absorption process. The six corner devices in the arena each generate a glowing charge that slowly expands outward. Each player must position themselves between the middle and the outer edge of the devices, one player per device. As a charge expands and touches its assigned player, it instantly shrinks back to its minimum size and grants that player 1 stack. With correct positioning, the player only touches the charge as it grows, causing it to immediately shrink again. This cycle will be repeated to give each player 4 stacks before the mechanic ends. If all six charges should be at their minimum when the animation plays to succeed. If any player reaches 5 stacks, they receive a special charge interaction that must be carried and placed away to prevent the boss from absorbing it."]},
                                    note: { en: ["- If even one charge is not at minimum size, the boss consumes them and wipes the party.","- Avoid letting a charge grow too large without touching it, and do not touch a charge while it is already at its smallest size, as this will rapidly increase your stacks."]}
                                },
                                debris: {
                                    vid: {
                                        src: "/images/mechs/215fm3.mp4"
                                    },
                                    name: { en: "Rock Debris"},
                                    iframe: true,
                                    groggy: true,
                                    forcedat: { en: "Forced at 150 bars"},
                                    description: { en: ["Echoes of Doom flies away, causing rock debris to fall and land on various platforms. It will then target a random player with a powerful laser four times in a row. All players must group tightly together in one of four pre-marked positions (A, B, C, or D shown in the mechanic image) before each laser targets. By doing this, the boss's laser will strike and destroy the rock debris instead of the players. After each laser attack is telegraphed, the entire group must move together to the next required position. If any player is out of position and gets targeted by the laser directly, it will likely leave at least one debris intact, resulting in a party wipe."]}
                                },
                                symbol: {
                                    img: {
                                        secondary: [
                                            { src: "/images/mechs/215fm4.png", alt: ""}
                                        ]
                                    },
                                    name: { en: "Symbol"},
                                    unavoidable: true,
                                    iframe: true,
                                    groggy: true,
                                    wipetimed: true,
                                    forcedat: { en: "Forced at 50 bars"},
                                    description: { en: ["Echoes of Doom retreats to the background, and Roman Numeral Symbols appear on random platforms. These symbols periodically cast damaging thunder strikes into the arena. Each symbol has a matching pair elsewhere. Players must use the Dungeon Function Key to pick up a symbol, which marks them. The team should split into pairs, with each pair picking up the same symbol type. The two players with matching symbols must then make physical contact to dispel both of their marks. This process repeats until all symbol pairs are dispelled."]},
                                    note: { en: ["- If a player dies to thunder damage while carrying a mark, that mark is lost and unless the player with the other part of the pair dies, the mechanic becomes impossible to complete."]}
                                },
                                berserk: {
                                    vid: {
                                        src: "/images/mechs/215fm5.mp4"
                                    },
                                    name: { en: "Berserk"},
                                    iframe: true,
                                    groggy: true,
                                    forcedat: { en: "Forced at 0.5 bars"},
                                    description: { en: ["Echoes of Doom Recovers 50 HP bars and stops doing all their previous attacks, instead follows a pattern where it flies off and performs 3 rounds of spamming claw swipes in random parts of the arena, then performs <Flight – Edges>."]},
                                    note: { en: ["- This pattern is repeated until phase ends."]}
                                },
                            }
                        },  
                    }
                }
                // DOOM APORIA RAID END
            }
        },
        stage8: {
            title: { en: "Stage 8", es: "Etapa 8", kr: "8단계", jp: "ステージ8", br: "Estágio 8" },
            content_tts: { en: "[terminology.0]", es: "[terminology.0]", terminology: {"es":["Solución del Arbol T"],"en":["T-Tree Solution"]}},
            content_bs: { en: "[terminology.0]", es: "[terminology.0]", terminology: {"es":["Refugio de Armamento Biológico"],"en":["Bioweapon Shelter"]}},
            content_pz: { en: "[terminology.0]", es: "[terminology.0]", terminology: {"es":["Zona Progressiva"],"en":["Progressive Zone"]}},
            content_oua: { en: "[terminology.0]", es: "[terminology.0]", terminology: {"es":["Operación Resaca: Alfa"],"en":["Operation Undertow: Alpha"]}},
            content_ouo: { en: "[terminology.0] [terminology.1]: Omega", es: "[terminology.0] [terminology.1]: Omega", terminology: {"es":["Operación","Resaca"],"en":["Operation","Undertow"]}},
            sections: {
                he: {
                    img: {
                        ico: []
                    },
                    title: {
                        en: "Endgame"
                    },
                    content: {
                        en: ["!Henir's Time and Space - High Entropy!","High Entropy is a new instance of Henir dungeon. It goes back to how base Henir used to work: no resurrections, dying means you have to do all stages, and instead of Bethma - Elrianode bosses, you fight Abyss - Aporia Raid bosses with remixed mechanics. It has 5 stages and each stage rewards you with Fragments, up to 40 per week.","!Rewards!","You can trade High Entropy fragments for things such as Max Value L/T Type Circuits, or new Force Skills: {{https://cobodex.eu/en/item/43958|Eternal Dimension|external}} (which is a replacement for Eroding Energy), {{https://cobodex.eu/en/item/43959|Time Dilation|external}} and {{https://cobodex.eu/en/item/43960|Liminal Space|external}}."]
                    }
                },
                neb: {
                    img: {
                        primary: [
                            { src: "/images/nebulonrui.png", float: "left"}
                        ],
                        ico: [
                            { src: "/images/blackfrag.webp", inline: true},
                            { src: "/images/glitterain.webp", inline: true},
                            { src: "/images/nebuproto.webp", inline: true},
                            { src: "/images/taintedspikehorn.webp", inline: true},
                            { src: "/images/glitterinsignia.webp", inline: true},
                        ]
                    },
                    content: {
                        en: ["!Nebulon Raid!","Nebulon Raid is a major raid. It consists of 5 dungeons: !T-Tree Solution!, !Bioweapon Shelter!, !Progressive Zone!, !Operation Undertow: Alpha! and !Operation Undertow: Omega!.","!Raid Rewards!","[pic:img.primary.0]Clearing nebulon raid dungeons for the first time in a week rewards with [pic:img.ico.0]Black Fragments, those can be traded for [pic:img.ico.1]Glitterain Cores and [pic:img.ico.2]Nebulon Suit Protos.","!Accessories!: Clearing Progressive Zone can drop [pic:img.ico.3]{{https://cobodex.eu/en/item/30873|Tainted Spikehorn|external}} at fixed chances, and Clearing Operation Undertow: Omega can drop [pic:img.ico.4]{{https://cobodex.eu/en/item/30872|Glitter's Insignia|external}}. These 2 accs serve as replacements for Serpentium Raid accessory set.","!Armor!: Nebulon Raid features a new armor, the Nebulon Suit Armor. This armor is crafted by combining a Glitterain Core and a Nebulon Suit Proto via NPC Feta. Glitterain Cores and Protos can be crafted with black fragments, as mentioned before, but they can also be obtained via Auction in the Dark Elf Black Market.","Nebulon Suit Armor carries over the systems of the Exascale Armor, Circuits and Chips, has 5 sockets instead of 4 due to it being legendary quality, and feature a new system, called cartridges. (Refer to the Cartridges guide for info)"]
                    }
                },
                tts: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {"es":["Solución del Arbol T",null],"en":["T-Tree Solution","T-Tree Solution"],"br":[null,""]},
                    },
                    num: {
                        en: "",
                        es: "",
                        kr: "",
                        jp: "",
                        br: ""
                    },
                    name: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {"es":["- Solución del Arbol T -",null],"en":["- T-Tree Solution -","- T-Tree Solution -"],"br":[null,""]},
                    },
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Super Glitter", es: "Super Glitter", kr: "", jp: "", br: "" },
                            np: {
                                bombardment: {
                                    vid: {
                                        src: "/images/mechs/2421bo.mp4"
                                    },
                                    name: { en: "Bombardment", es: "Bombardeo", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Super Glitter will cast explosions indicated by a pink telegraph, you can tank the damage. The number of explosions is random from a minimum of 1 to a maximum of 4."],
                                        es: ["Super Glitter lanzará explosiones indicadas por un telégrafo rosa, puedes tanquear el daño. El número de explosiones es aleatorio desde un mínimo de 1 hasta un máximo de 4."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                swing: {
                                    vid: {
                                        src: "/images/mechs/2421sw.mp4"
                                    },
                                    name: { en: "Swing", es: "Balanceo", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Super Glitter performs a swing on the left side of the arena, and then on the right, this is tank-able with proper defense, though it's recommended to dodge otherwise."],
                                        es: ["Super Glitter balancea su arma hacia el lado izquierdo de la arena, y luego al derecho, esto se puede tanquear con defensa adecuada, aunque se recomienda esquivar."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            mechs: {
                                absorption: {
                                    vid: {
                                        src: "/images/mechs/2421ab.mp4"
                                    },
                                    name: { en: "Absorption", es: "Absorción", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Super Glitter creates a green orb that surrounds it and charges energy. After its done charging, its damage reduction goes up by 10% until the next absorption pattern and performs 4 swings with a telegraph appearing before each; Dodge the swings, since they can be lethal."],
                                        es: ["Super Glitter crea un orbe verde que lo rodea y carga energía. Después de terminar de cargar, su reducción de daño aumenta un 10% hasta el siguiente patrón de absorción y realiza 4 balanceos con un telégrafo apareciendo antes de cada uno; Esquiva los balanceos, ya que pueden ser letales."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["If strength/bravery skills are not used, Absorption will end without performing the swings or Super Glitter gaining damage reduction."],
                                        es: ["Si no se usan habilidades de fuerza/valentía, la Absorción terminará sin que se realicen balanceos y Supper Glitter no gana reducción de daño."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                slam: {
                                    vid: {
                                        src: "/images/mechs/2421sl.mp4"
                                    },
                                    name: { en: "Slam", es: "Golpe", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    forcedat: { en: "Every 60 seconds", es: "Cada 60 segundos", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Super Glitter howls, stunning the party and afterwards forms a green box on the entire arena except the edges, Players need to spam left and right key to break free from the stun and move outside the box until the slam happens."],
                                        es: ["Super Glitter aúlla, aturdiendo al grupo y después forma una caja verde en toda la arena excepto los bordes. Los jugadores deben presionar repetidamente las teclas izquierda y derecha para liberarse del aturdimiento y moverse fuera de la caja hasta que ocurra el golpe."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                duel: {
                                    vid: {
                                        src: "/images/mechs/2421du.mp4"
                                    },
                                    name: { en: "Duel", es: "Duelo", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    wipetimed: true,
                                    forcedat: { en: "Every 3 minutes", es: "Cada 3 minutos", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Super Glitter teleports to the upper floor and starts charging and forms a green and pink box, and afterwards, will prompt a dialog that indicates the number of party members that must be inside the box before the timer ends."],
                                        es: ["Super Glitter se teletransporta al piso superior y comienza a cargar, formando una caja verde con rosa, después mostrará un diálogo que indica el número de miembros del grupo que deben estar dentro de la caja antes de que termine el temporizador."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            forcedmechs: {
                                pillars: {
                                    vid: {
                                        src: "/images/mechs/2421pi.mp4"
                                    },
                                    name: { en: "Pillars", es: "Pilares", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced at 200x", es: "Forzado en 200x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    groggy: true,
                                    description: {
                                        en: ["Super Glitter jumps away, 2 pillars will fall on fixed locations, indicated by telegraphs with warning signs. 4 more pillars are assigned to random players across 2 different rounds. Players should place them somewhere where they don't overlap with any other pillar and stay in place until their telegraphs locks place, indicated by a blink. After all pillars' telegraphs are positioned, they will fall, and Super Glitter will start falling towards a random player, indicated by a telegraph similar to the pillar ones, but bigger. If there's not enough space for it to descend an instant wipe will be triggered."],
                                        es: ["Super Glitter salta lejos, 2 pilares caeran en ubiaciones establecidas, indicadas por telégrafos con simbolos de peligro. 4 pilares mas son asignados a jugadores aleatorios a lo largo de 2 rondas diferentes. Los jugadores deben colocarlos donde no se superpongan con otros pilares y permanecer quietos hasta que se fije la posición de sus telegrafos, indicado por un parpadeo. Después de que los telégrafos de los pilares estén posicionados, caerán, y Super Glitter empezara a caer sobre un jugador al azar, indicado por un telégrafo similar al de los pilares, pero mas grande. Si no hay suficiente espacio para que descienda, se ejecutará un wipe."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                explosiveampoules: {
                                    vid: {
                                        src: "/images/mechs/2421ex.mp4"
                                    },
                                    name: { en: "Explosive Ampoules", es: "Ampollas Explosivas", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced at 100x", es: "Forzado en 100x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    wipetimed: true,
                                    groggy: true,
                                    description: {
                                        en: ["Super Glitter charges back and forth multiple times, then stops at the center and creates a red box that surrounds it, afterwards will slam the ground multiple times, causing methane (green) ampoules to fall on both sides of the arena slowly rolling towards the Super Glitter. Players should use [terminology.0] [terminology.1] [terminology.2] (F1) on the ampoules until they turn purple, and then allow them to reach them to roll. After being delivered 6 purple capsules, mech will end. Otherwise, if Super Glitter ingests too many green capsules, timer will automatically expire."],
                                        es: ["Super Glitter embiste de un lado a otro varias veces, luego se detiene en el centro y crea una caja roja que lo rodea, después golpeará el suelo varias veces, causando que ampollas de metano (verdes) caigan en ambos lados de la arena rodando lentamente hacia Super Glitter. Los jugadores deben usar la [terminology.0] [terminology.1] [terminology.2] (F1) en las ampollas hasta que se vuelvan púrpuras, y luego permitir que rueden hacia él. Después de entregar 6 ampollas púrpuras, la mecánica terminará. De lo contrario, si Super Glitter ingiere demasiadas ampollas verdes, se ejecutara un wipe."],
                                        kr: "", jp: "", br: "",
                                        terminology: {"es":["Tecla de Función","de","Mazmorra"],"en":["Dungeon","Function","Key"]},
                                    },
                                    note: {
                                        en: ["Avoid using F1 on purple ampoules since they will explode, cause lethal damage and reduce consumable effectiveness by 95% for 15s."],
                                        es: ["Evita usar F1 en ampollas púrpuras ya que explotarán, causarán daño letal y reducirán la efectividad de consumibles en un 95% durante 15s."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            }
                        },
                        phase2: {
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            phasebname: { en: "T-Tree", es: "T-Tree", kr: "", jp: "", br: "" },
                            np: {
                                drone: {
                                    vid: {
                                        src: "/images/mechs/2422dr.mp4"
                                    },
                                    name: { en: "Drone", es: "Dron", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["A drone will be summoned and will target a random player. The targeted player should stand in front of the drone to prevent its advance so that it doesn't hit all players, eventually exploding in place."],
                                        es: ["Se invocará un dron y apuntará a un jugador aleatorio. El jugador objetivo debera pararse en frente del dron para prevenir su avance para que no dañe a todos los jugadores,  eventualmente explotando en el lugar."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                wires: {
                                    vid: {
                                        src: "/images/mechs/2422wi.mp4"
                                    },
                                    name: { en: "Wires", es: "Cables", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["A bunch of wires will drop off a location, indicated by a red telegraph, causing moderate damage to players nearby."],
                                        es: ["Un montón de cables caerán en una ubicación, indicada por un telégrafo rojo, causando daño moderado a los jugadores cercanos."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                lasers: {
                                    name: { en: "Lasers", es: "Láseres", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    vertical: {
                                        vid: {
                                            src: "/images/mechs/2422la_ve.mp4"
                                        },
                                        name: { en: "Vertical Variation", es: "Variación Vertical", kr: "", jp: "", br: "" },
                                        description: {
                                            en: ["Lasers will fall in a large area indicated by a red telegraph that covers most of the map, except the edges of the map. If a player is hit by the laser, their duration is extended."],
                                            es: ["Los láseres caerán en un área grande indicada por un telégrafo rojo que cubre la mayor parte del mapa, excepto los bordes del mapa. Si un jugador es golpeado por el láser, su duración se extiende."],
                                            kr: "", jp: "", br: ""
                                        }
                                    },
                                    diagonal: {
                                        name: { en: "Diagonal Variation", es: "Variación Diagonal", kr: "", jp: "", br: "" },
                                        description: {
                                            en: ["A laser will be fired from either the upper left or upper right corner of the map, indicated by which monitor is shaking."],
                                            es: ["Se disparará un láser desde la esquina superior izquierda o superior derecha del mapa, indicado por qué monitor está temblando."],
                                            kr: "", jp: "", br: ""
                                        }
                                    },
                                    horizontal: {
                                        vid: {
                                            src: "/images/mechs/2422la_ho.mp4"
                                        },
                                        name: { en: "Horizontal Variation", es: "Variación Horizontal", kr: "", jp: "", br: "" },
                                        description: {
                                            en: ["Lasers will be fired from the walls, indicated by a red telegraph."],
                                            es: ["Se dispararán láseres desde las paredes, indicados por un telégrafo rojo."],
                                            kr: "", jp: "", br: ""
                                        }
                                    }
                                }
                            },
                            mechs: {
                                designatedlaser: {
                                    vid: {
                                        src: "/images/mechs/2422de.mp4"
                                    },
                                    name: { en: "Designated Laser", es: "Láser Designado", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    description: {
                                        en: ["Two lasers will be aimed at random party members, and drones will appear on random platforms of the map. Afterwards, a shape will be displayed in the lower monitor, indicating the drone the lasers should hit, both players should move to make their lasers point at the correct drone and move after they lock place but before they fire."],
                                        es: ["Dos láseres apuntarán a miembros aleatorios del grupo, y aparecerán drones en plataformas aleatorias del mapa. Después, se mostrará una forma en el monitor inferior, indicando el dron que los láseres deben golpear. Ambos jugadores deben moverse para que sus láseres apunten al dron correcto y moverse después de que se fijen pero antes de que disparen."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["The symbol can change half mech, so be wary."],
                                        es: ["El símbolo puede cambiar a mitad de la mecánica, así que ten cuidado."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                coloredarrows: {
                                    vid: {
                                        src: "/images/mechs/2422co.mp4"
                                    },
                                    name: { en: "Colored Arrows", es: "Flechas de Colores", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    description: {
                                        en: ["The camera zooms out as red and yellow arrows fly from the sides, the direction from where they will fly from is displayed on the monitor. Players obtain red shields and should then take turns to get hit by the yellow arrows up to 6 times. Upon contact with a yellow arrow, the shield will break."],
                                        es: ["La cámara se aleja mientras flechas rojas y amarillas vuelan desde los lados, la dirección desde donde volarán se muestra en el monitor. Los jugadores obtienen escudos rojos y deben turnarse para ser golpeados por las flechas amarillas hasta 6 veces. Al contacto con una flecha amarilla, el escudo se romperá."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["If you hit an arrow without a shield, you receive lethal damage."],
                                        es: ["Si te golpea una flecha sin escudo, recibes daño letal."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                safezone: {
                                    vid: {
                                        src: "/images/mechs/2422sa.mp4"
                                    },
                                    name: { en: "Safe Zone", es: "Zona Segura", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    description: {
                                        en: ["The camera zooms out, Afterwards, lasers' telegraphs cover the entire arena except 1 spot, all players should then move to that safe spot. This will be repeated 5 times before the mech ends."],
                                        es: ["La cámara se aleja. Después, los telégrafos de los láseres cubren toda la arena excepto 1 lugar, todos los jugadores deben moverse a ese lugar seguro. Esto se repetirá 5 veces antes de que termine la mecánica."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            forcedmechs: {
                                droneshuffle: {
                                    vid: {
                                        src: "/images/mechs/2422dr_s.mp4"
                                    },
                                    name: { en: "Drone Shuffle", es: "Baraja de Drones", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced At 225x, 150x and 75x", es: "Forzado en 225x, 150x y 75x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    timed: "1:00",
                                    groggy: true,
                                    heal: "75x",
                                    description: {
                                        en: ["6 drones with numbers 1 to 6 in them will spawn at designated places, they then will hide the numbers and will be shuffled 4 times. Once they end shuffling, a random player will be selected to hack, indicated by its screen borders turning green. Selected players should use F1 near the drones in numerical order to activate a QTE (quick time event) to hack the drone.", "Hacking the correct drone will deactivate its shield, but hacking the incorrect drone will reactivate all shields."],
                                        es: ["6 drones con números del 1 al 6 aparecerán en lugares designados, luego ocultarán los números y se barajarán 4 veces. Una vez que terminen de barajarse, se seleccionará un jugador aleatorio para hackear, indicado por los bordes de su pantalla tornándose verdes. Los jugadores seleccionados deben usar F1 cerca de los drones en orden numérico para activar un QTE (Quick Time Event, o Evento de Tiempo Rápido) para hackear el dron.", "Hackear el dron correcto desactivará su escudo, pero hackear el dron incorrecto reactivará todos los escudos."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["Players should organize their number before entering the dungeon so they can properly follow their drone inside the dungeon and type their number after they're done shuffling. Otherwise it will become a mess."],
                                        es: ["Los jugadores deben organizar su número antes de entrar a la mazmorra para poder seguir correctamente su dron dentro de la mazmorra y escribir su número después de que terminen de barajarse. De lo contrario, se pueden desordenar mucho."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            }
                        }
                    }
                },
                bs: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Bioweapon Shelter"],
                            es: ["Refugio de Armas Biológicas"],
                        }
                    },
                    name: {
                        en:"- [terminology.0] -",
                        es:"- [terminology.0] -",
                        kr:"- [terminology.0] -",
                        jp:"- [terminology.0] -",
                        br:"- [terminology.0] -"},
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Epsilon", es: "Épsilon", kr: "", jp: "", br: "" },
                            concepts: {
                                sectors: {
                                    name: { en: "Sectors", es: "Sectores", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Arena is divided into 4 sectors, with three randomly inflicted debuffs at the start of the dungeon, limited to 1 debuff per sector. The list of debuffs are Gravity Reduction, Gravity Increase, and All Speed -20%, indicated by the symbol on the debuff bar or the red indicator in the wall of each sector."],
                                        es: ["La arena está dividida en 4 sectores, con tres desventajas infligidas aleatoriamente al inicio de la mazmorra, limitado a 1 desventaja por sector. La lista de desventajas son Reducción de Gravedad, Aumento de Gravedad y Velocidad -20%, indicadas por el símbolo en la barra de desventajas o el indicador rojo en la pared de cada sector."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            np: {
                                swing: {
                                    vid: {
                                        src: "/images/mechs/2431sw.mp4"
                                    },
                                    name: { en: "Swing", es: "Balanceo", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Epsilon swipes its claws forward."],
                                        es: ["Épsilon lanza sus garras hacia adelante."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                clawslam: {
                                    vid: {
                                        src: "/images/mechs/2431cl.mp4"
                                    },
                                    name: { en: "Claw Slam", es: "Golpe de Garra", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Epsilon buries his claws in the ground, provoking an explosion."],
                                        es: ["Épsilon entierra sus garras en el suelo, provocando una explosión."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                dash: {
                                    vid: {
                                        src: "/images/mechs/2431da.mp4"
                                    },
                                    name: { en: "Dash", es: "Embestida", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Epsilon charges forward with its body dealing significant damage."],
                                        es: ["Épsilon embiste hacia adelante con su cuerpo infligiendo daño significativo."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            mechs: {
                                stampede: {
                                    vid: {
                                        src: "/images/mechs/2431st.mp4"
                                    },
                                    name: { en: "Stampede", es: "Estampida", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    deathtimed: true,
                                    description: {
                                        en: ["Epsilon moves to one edge of the arena and charges towards the other side, meanwhile, a random player will be marked and stunned. On touch, Epsilon will devour the player and anyone standing in its path. All players receive a debuff that resembles a sector, meaning Epsilon should be lured there, and eaten players will receive 1 of the 3 possible 'Escape plan' debuffs that indicates the skill types that other player should use in order to set them free from epsilon."],
                                        es: ["Épsilon se mueve a un borde de la arena y embiste hacia el otro lado, mientras tanto, un jugador aleatorio será marcado y aturdido. Al contacto, Épsilon devorará al jugador y a cualquiera que esté en su camino. Todos los jugadores reciben una desventaja que se asemeja a un sector, lo que significa que Épsilon debe ser atraído allí, y los jugadores devorados recibirán 1 de los 3 posibles desventajas de 'Plan de Escape' que indican los tipos de habilidades que otros jugadores deben usar para liberarlos de Épsilon."],
                                        kr: "", jp: "", br: ""
                                    },
                                    orangebluederivation: {
                                        ico: {
                                            icoBlock: true,
                                            ico: [
                                                { 
                                                    src: "/images/mechs/2431debuff2.webp", 
                                                    alt: {
                                                        en: "I'm devising an escape plan. One full of Activity and Tenacity came to my mind.",
                                                        es: "Estoy ideando un plan de escape. Uno lleno de Actividad y Tenacidad vino a mi mente."
                                                    },
                                                    captionType: "quote" 
                                                },
                                            ]   
                                        },
                                        name: { en: "Escape Plan - Active and Tenacious Plan", es: "Plan de Escape - Plan Activo y Tenaz", kr: "", jp: "", br: "" },
                                        derivationClass: "derivation-red",
                                        description: {
                                            en: ["A player who was not yet been devoured must use [terminology.0]/[terminology.1] skills in order to be freed."],
                                            es: ["Un jugador que aún no ha sido devorado debe usar habilidades [terminology.0]/[terminology.1] para liberarlo."],
                                            kr: "", jp: "", br: "",
                                            terminology: {"es":["Activas","Tenacidad"],"en":["Active","Tenacity"]},
                                        }
                                    },
                                    reddarkbluederivation: {
                                        ico: {
                                            icoBlock: true,
                                            ico: [
                                                { 
                                                    src: "/images/mechs/2431debuff1.webp", 
                                                    alt: {
                                                        en: "I'm devising an escape plan. Looks like a single powerful strike should do the trick.",
                                                        es: "Estoy ideando un plan de escape. Parece que un solo golpe poderoso debería funcionar."
                                                    },
                                                    captionType: "quote" 
                                                },
                                            ]   
                                        },
                                        name: { en: "Escape Plan - Powerful Attack", es: "Plan de Escape - Ataque Poderoso", kr: "", jp: "", br: "" },
                                        derivationClass: "derivation-red",
                                        description: {
                                            en: ["A player who was not yet been devoured must use their Hyperactive skill in order to be freed."],
                                            es: ["Un jugador que aún no ha sido devorado debe usar su [terminology.0]Hiperactiva para liberarlo."],
                                            kr: "", jp: "", br: "",
                                            terminology: {"es":["habilidad "],"en":[""]},
                                        }
                                    },
                                    greenderivation: {
                                        ico: {
                                            icoBlock: true,
                                            ico: [
                                                { 
                                                    src: "/images/mechs/2431debuff3.webp", 
                                                    alt: {
                                                        en: "I'm devising an escape plan. Looks like we will need a master's class on how to get out of this.",
                                                        es: "Estoy ideando un plan de escape. Parece que necesitaremos la clase de un maestro para averiguar cómo salir de esta."
                                                    },
                                                    captionType: "quote" 
                                                },
                                            ]   
                                        },
                                        name: { en: "Escape Plan - Master Escapist Techniques", es: "Plan de Escape - Técnicas Maestras de Escape", kr: "", jp: "", br: "" },
                                        derivationClass: "derivation-red",
                                        description: {
                                            en: ["5 players who have not yet been devoured must use any [terminology.0] of their [terminology.1] [terminology.2] in order to be freed."],
                                            es: ["5 jugadores que aún no han sido devorados deben usar cualquier [terminology.0] de su [terminology.1] [terminology.2] para liberarlo."],
                                            kr: "", jp: "", br: "",
                                            terminology: {"es":["etapa","habilidad","maestra"],"en":["stage","master","skill"]},
                                        }
                                    }
                                }
                            },
                            forcedmechs: {
                                consolehijacking: {
                                    vid: {
                                        src: "/images/mechs/2431co.mp4"
                                    },
                                    name: { en: "Console Hijacking", es: "Hackeo de Consola", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced at 200x", es: "Forzado en 200x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    wipetimed: true,
                                    groggy: true,
                                    description: {
                                        en: ["Epsilon moves to one edge of the arena and starts charging. 2 party members should operate the consoles that appear on the first and last sector. After operating, their skill bar is changed to Z, X, C, similarly to Serpentium raid. Pressing Z, X or C will prompt to close a green barrier, each button closing a different one. If both players close their part of the barrier at the same time, they will stay in place, otherwise they will retract back. After the timer expires, Epsilon will charge through the barriers, the clear condition of this mech is to have all 3 barriers closed."],
                                        es: ["Épsilon se mueve a un borde de la arena y comienza a cargar. 2 miembros del grupo deben operar las consolas que aparecen en el primer y último sector. Después de operar, su barra de habilidades cambia a Z, X, C, similar a la raid de Serpentium. Presionar Z, X o C cerrará una barrera verde, cada botón cierra una diferente. Si ambos jugadores cierran su parte de la barrera al mismo tiempo, permanecerán en su lugar, de lo contrario se retraerán. Después de que expire el temporizador, Épsilon embestirá a través de las barreras, la condición de superación de esta mecánica es tener las 3 barreras cerradas."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                flappyslop: {
                                    vid: {
                                        src: "/images/mechs/2431fl.mp4"
                                    },
                                    name: { en: "Flappy Bird but Slop", es: "Flappy Bird, Pero Malhecho", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced at 100x", es: "Forzado en 100x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    deathtimed: true,
                                    groggy: true,
                                    description: {
                                        en: ["All players get teleported to the first sector and transform into balls, having their skill bar replaced for Z (Bat Wings), and X (Dash Forward), the 3 barriers will half close leaving a gap for players to fly through, while making the ceiling electrified and having dark spheres spawn at random locations. After the timer expires Epsilon will kill any player who isn't at the 4th sector."],
                                        es: ["Todos los jugadores son teletransportados al primer sector y se transforman en bolas, con su barra de habilidades reemplazada por Z (Alas de Murciélago) y X (Embestida hacia Adelante). Las 3 barreras se cerrarán a la mitad dejando un espacio para que los jugadores vuelen a través, mientras el techo se electrifica y aparecen esferas oscuras en ubicaciones aleatorias. Después de que expire el temporizador, Épsilon matará a cualquier jugador que no esté en el 4to sector."],
                                        kr: "", jp: "", br: ""
                                    },
                                    shockwavederivation: {
                                        name: { en: "Shockwave", es: "Onda de Choque", kr: "", jp: "", br: "" },
                                        derivationClass: "derivation-red",
                                        description: {
                                            en: ["Receiving Damage during the mech will grant a Shockwave stack, slowing the player down. At 8 stacks, the player is teleported back to the 1st sector."],
                                            es: ["Recibir daño durante la mecánica otorgará una acumulación de Onda de Choque, ralentizando al jugador. Con 8 acumulaciones, el jugador es teletransportado de vuelta al 1er sector."],
                                            kr: "", jp: "", br: ""
                                        }
                                    }
                                }
                            }
                        },
                        phase2: {
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            phasebname: { en: "Shushu", es: "Shushu", kr: "", jp: "", br: "" },
                            np: {
                                shushusdash: {
                                    vid: {
                                        src: "/images/mechs/2432da.mp4"
                                    },
                                    name: { en: "Dash", es: "Embestida", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Shushu's Dash is a slightly upgraded version of Epsilon's Dash."],
                                        es: ["La Embestida de Shushu es una versión ligeramente mejorada de la Embestida de Épsilon."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                shushuclawslam: {
                                    vid: {
                                        src: "/images/mechs/2432cl.mp4"
                                    },
                                    name: { en: "Claw Slam", es: "Golpe de Garra", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Shushu's Claw Slam is a slightly upgraded version of Epsilon's Claw Slam."],
                                        es: ["El Golpe de Garra de Shushu es una versión ligeramente mejorada del Golpe de Garra de Épsilon."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                shushuswing: {
                                    vid: {
                                        src: "/images/mechs/2432sw.mp4"
                                    },
                                    name: { en: "Swing", es: "Balanceo", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Shushu's Swing is a slightly upgraded version of Epsilon's Swing."],
                                        es: ["El Balanceo de Shushu es una versión ligeramente mejorada del Balanceo de Épsilon."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            mechs: {
                                breath: {
                                    vid: {
                                        src: "/images/mechs/2432br.mp4"
                                    },
                                    name: { en: "Breath", es: "Aliento", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    inv: true,
                                    description: {
                                        en: ["Shushu flies to one edge of the arena, afterwards will begin to charge a laser. 3 levels of platforms will appear. After Shushu finishes charging it will target either the top or bottom platform."],
                                        es: ["Shushu vuela a un borde de la arena, después comenzará a cargar un láser. Aparecerán 3 niveles de plataformas. Después de que Shushu termine de cargar, apuntará a la plataforma superior o inferior."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["After this pattern repeats thrice, Shushu will follow up with either <Flying Thrust> or <Howling>."],
                                        es: ["Después de que este patrón se repita tres veces, Shushu continuará con <Embestida Voladora> o <Aullido>."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                flyingthrust: {
                                    vid: {
                                        src: "/images/mechs/2432fl.mp4"
                                    },
                                    name: { en: "Flying Thrust", es: "Embestida Voladora", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Shushu will target a random player to thrust, indicated by a yellow telegraph. After some time, the telegraph position will be locked and Shushu will thrust through there, being hit by its thrust inflicts lethal damage."],
                                        es: ["Shushu apuntará a un jugador aleatorio para embestir, indicado por un telégrafo amarillo. Después de un tiempo, la posición del telégrafo se fijará y Shushu embestirá a través de allí, ser golpeado por su embestida inflige daño letal."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                howling: {
                                    name: { en: "Howling", es: "Aullido", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Shushu howls, applying an uncleansable Confusion debuff for 12 seconds."],
                                        es: ["Shushu aúlla, aplicando una desventaja de Confusión no purificable durante 12 segundos."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            forcedmechs: {
                                volleyball: {
                                    vid: {
                                        src: "/images/mechs/2432vo.mp4"
                                    },
                                    name: { en: "Volleyball", es: "Voleibol", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced at 200x", es: "Forzado en 200x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    inv: true,
                                    unavoidable: true,
                                    wipetimed: true,
                                    groggy: true,
                                    description: {
                                        en: ["Shushu moves to either edge of the map. Afterwards releases a yellow orb. Players should make the orb bounce to charge it and stop it from touching the ground or the ceiling. After its fully charged, make it touch Shushu in order to end the mech."],
                                        es: ["Shushu se mueve a cualquier borde del mapa. Después libera un orbe amarillo. Los jugadores deben hacer rebotar el orbe para cargarlo y evitar que toque el suelo o el techo. Después de que esté completamente cargado, haz que toque a Shushu para terminar la mecánica."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                sadamdareutagi: {
                                    vid: {
                                        src: "/images/mechs/2432sa.mp4"
                                    },
                                    name: { en: "Sadam-dareutagi (Ladder Game)", es: "Sadam-dareutagi (Juego de la Serpiente)", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced at 100x", es: "Forzado en 100x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    wipetimed: true,
                                    groggy: true,
                                    description: {
                                        en: ["Shushu will fly to either edge of the map, afterwards, horizontal lines with occasional ladders (vertical lines) will appear connecting each level at random. Each player will obtain a F1 release that spawns a vertical line upon usage. At a random level, at the very left of the platforms there will be a red arrow indicating where an orb will travel from, and an arrow at the very right, indicating where it needs to reach, Players should use their F1 release to help the orb travel to its destination."],
                                        es: ["Shushu volará a cualquier borde del mapa, después, líneas horizontales con escaleras ocasionales (líneas verticales) aparecerán conectando cada nivel al azar. Cada jugador obtendrá un uso de Funcion F1 que genera una línea vertical al usarse. En un nivel aleatorio, en el extremo izquierdo de las plataformas habrá una flecha roja que indica desde dónde viajará un orbe, y una flecha en el extremo derecho que indica a dónde debe llegar. Los jugadores deben usar su F1 para ayudar al orbe a viajar a su destino."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["The orb can travel through the ground."],
                                        es: ["El orbe puede viajar a través del suelo."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            }
                        }
                    }
                },
                pz: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Progressive Zone"],
                            es: ["Zona Progresiva"],
                        }
                    },
                    name: {
                        en:"- [terminology.0] -",
                        es:"- [terminology.0] -",
                        kr:"- [terminology.0] -",
                        jp:"- [terminology.0] -",
                        br:"- [terminology.0] -"},
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Macbeth the Arrogant", es: "Macbeth el Arrogante", kr: "", jp: "", br: "" },
                            np: {
                                twoplustwoslash: {
                                    vid: {
                                        src: "/images/mechs/2441do.mp4"
                                    },
                                    name: { en: "Double Slash", es: "Corte Doble", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Macbeth swings its spear horizontally, and then vertically, and following up, Macbeth's holograms will be formed on random positions, performing a map-wide vertical and horizontal slash indicated by a cyan telegraph."],
                                        es: ["Macbeth balancea su lanza horizontalmente y luego verticalmente, y después, se formarán hologramas de Macbeth en posiciones aleatorias, realizando un corte vertical y horizontal en todo el mapa indicado por un telégrafo cian."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                concentratedthrust: {
                                    vid: {
                                        src: "/images/mechs/2441co.mp4"
                                    },
                                    name: { en: "Concentrated Thrust", es: "Embestida Concentrada", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Macbeth teleports to a random platform level, then starts charging before thrusting through the arena. Afterwards, Macbeth's clones will repeat the attack on 1-4 platform levels."],
                                        es: ["Macbeth se teletransporta a un nivel de plataforma aleatorio, luego comienza a cargar antes de embestir a través de la arena. Posteriormente, los clones de Macbeth repetiran el ataque en 1 a 4 niveles de plataformas."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["Facing Macbeth when it finishes charging will inflict Confusion for 5s, if 3 or more players were inflicted with confusion, Thrust's vertical range will increase."],
                                        es: ["Mirar a Macbeth cuando termina de cargar infligirá Confusión durante 5s, si 3 o más jugadores fueron afectados con confusión, el rango vertical de la Embestida aumentará."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            mechs: {
                                hologramplunge: {
                                    vid: {
                                        src: "/images/mechs/2441mu.mp4"
                                    },
                                    name: { en: "Multiple Double Slashes", es: "Cortes Dobles Múltiples", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    inv: true,
                                    description: {
                                        en: ["4 holograms spawn in random locations, each performing a plus (+) shaped double slash on the direction they face. Players should find the blind spots (similar to 21-3-1, aka. Queen Throne's Hall Invite Abyss Mech) to avoid the attacks."],
                                        es: ["Aparecen 4 hologramas en ubicaciones aleatorias, cada uno realizando un doble corte en forma de cruz (+) en la dirección que miran. Los jugadores deben encontrar los puntos ciegos (similar a la mecánica [terminology.0]en 21-3-1 [terminology.1]([terminology.2] [terminology.3] [terminology.4]) para evitar los ataques."],
                                        kr: "", jp: "", br: "",
                                        terminology: {"es":["","de Invitación al Abismo ","Salón del Trono de","la","Reina"],"en":["de Invite Abyss ","","Queen's","Throne","Hall"]},
                                    }
                                },
                                hologramdive: {
                                    vid: {
                                        src: "/images/mechs/2441ho_d.mp4"
                                    },
                                    name: { en: "Holograms Dive", es: "Zambullida de los Hologramas", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["4 holograms will fall from the sky indicated by cyan telegraphs covering the entire arena. All holograms except one will reach the ground, 1 will stop early. Players should move to the spot that the hologram that will stop early won't reach."],
                                        es: ["4 hologramas caerán del cielo indicados por telégrafos cian que cubren todo el arena. Todos los hologramas excepto uno llegarán al suelo, 1 se detendrá temprano. Los jugadores deben moverse al lugar que el holograma que se detendrá temprano no alcanzará."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                macbethplunge: {
                                    vid: {
                                        src: "/images/mechs/2441ma.mp4"
                                    },
                                    name: { en: "Macbeth Plunge", es: "Zambullida de Macbeth", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Macbeth jumps out of the player's field of view and then targets a random player, indicated by a small pink telegraph, After the telegraph position is locked, Macbeth will dive and deal damage to its surroundings, and shortly after, a hologram will mimic this attack, indicated by a cyan telegraph."],
                                        es: ["Macbeth salta fuera del campo de visión del jugador y luego apunta a un jugador aleatorio, indicado por un pequeño telégrafo rosa. Después de que la posición del telégrafo se fija, Macbeth se lanzará y causará daño a sus alrededores, y poco después, un holograma imitará este ataque, indicado por un telégrafo cian."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                hologramsrace: {
                                    vid: {
                                        src: "/images/mechs/2441ho_r.mp4"
                                    },
                                    name: { en: "Holograms Race", es: "Carrera de Hologramas", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["1 Hologram will spawn on each platform level and then start charging to thrust forward, indicated by cyan telegraphs, one of the 4 telegraphs will have a different visual cue, its slower than the other 3. That one hologram will stop early, Players should move to zone the hologram that will stop early wont reach."],
                                        es: ["1 Holograma aparecerá en cada nivel de plataforma y comenzará a cargar para embestir hacia adelante, indicado por telégrafos cian, uno de los 4 telégrafos tendrá una señal visual diferente, es más lento que los otros 3. Ese holograma parará antes. Los jugadores deben moverse a la zona que el holograma que parará antes no alcanzara."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            forcedmechs: {
                                walltilebombs: {
                                    vid: {
                                        src: "/images/mechs/2441wa.mp4"
                                    },
                                    name: { en: "Wall Tile Bombs", es: "Baldosas de Pared Bomba", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced at 226x, can appear at 0.5x", es: "Forzado en 226x, puede aparecer en 0.5x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    wipetimed: true,
                                    groggy: true,
                                    description: {
                                        en: ["4 green wall tiles spawn in random, fixed spots of a 4x8 grid to serve as safe zones. Next, 4 random players get an F1 Release to place 4-space-long red bomb tiles on the grid. Once those are placed, 4 other players receive F1 Releases to place 3-space-long red bomb tiles. Players must position all red tiles perfectly into the remaining empty slots without overlapping the green tiles. Finally, everyone must quickly stand on the green tiles to survive the massive room-wide explosion."],
                                        es: ["4 baldosas de pared verdes aparecen en lugares fijos aleatorios de una cuadrícula 4x8 para servir como zonas seguras. Luego, 4 jugadores aleatorios obtienen un Lanzamiento F1 para colocar baldosas de bomba rojas de 4 espacios de largo en la cuadrícula. Una vez colocadas, otros 4 jugadores reciben Lanzamientos F1 para colocar baldosas de bomba rojas de 3 espacios de largo. Los jugadores deben posicionar todas las baldosas rojas perfectamente en los espacios vacíos restantes sin superponer las baldosas verdes. Finalmente, todos deben pararse rápidamente en las baldosas verdes para sobrevivir a la masiva explosión en toda la sala."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["Overlapping a green tile or leaving empty grid spaces will trigger an instant wipe."],
                                        es: ["Superponer una baldosa verde o dejar espacios vacíos en la cuadrícula activará una eliminación instantánea."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                hologramblocking: {
                                    vid: {
                                        src: "/images/mechs/2441ho_b.mp4"
                                    },
                                    name: { en: "Hologram Blocking", es: "Bloqueo de Hologramas", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced at 150x, can appear at 0.5x", es: "Forzado en 150x, puede aparecer en 0.5x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    groggy: true,
                                    description: {
                                        en: ["Holograms will attempt to dash through random, fixed spots indicated by pink telegraphs. Meanwhile, all players will receive a shield facing Left, Up or Right. Players should make use of this shield to block the advance of the Holograms."],
                                        es: ["Los hologramas intentarán atravesar lugares fijos aleatorios indicados por telégrafos rosas. Mientras tanto, todos los jugadores recibirán un escudo orientado hacia la Izquierda, Arriba o Derecha. Los jugadores deben usar este escudo para bloquear el avance de los Hologramas."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["If any of the holograms completes his advance an instant wipe will be triggered."],
                                        es: ["Si alguno de los hologramas completa su avance, se activará una eliminación instantánea."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                hologrammemorygame: {
                                    vid: {
                                        src: "/images/mechs/2441ho_mg.mp4"
                                    },
                                    name: { en: "Hologram Memory Game", es: "Juego de Memoria de Hologramas", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced at 75x, can appear at 0.5x", es: "Forzado en 75x, puede aparecer en 0.5x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    groggy: true,
                                    description: {
                                        en: ["Holograms will spawn on the right side of almost every platform level, except for one safe level, and rush forward. This repeats 4 times, indicated by cyan arrow telegraphs. Players must dodge to the safe platform each time and note down the sequence of safe levels to prepare for the memory game.", "After the 4th rush, the memory game begins: F1-prompt holograms spawn on the left side of all levels, and all players except one are stunned. The right-side holograms will repeat their 4 rushes. The free player must follow the recorded safe sequence, interacting with the left hologram on the correct level to break everyone's stun, and then lead the team to the safe zone."],
                                        es: ["Los hologramas aparecerán en el lado derecho de casi todos los niveles de plataforma, excepto un nivel seguro, y avanzarán rápidamente. Esto se repite 4 veces, indicado por telégrafos de flecha cian. Los jugadores deben esquivar a la plataforma segura cada vez y anotar la secuencia de niveles seguros para prepararse para el juego de memoria.", "Después de la 4ta embestida, comienza el juego de memoria: hologramas interactuables usando el F1 aparecen en el lado izquierdo de todos los niveles, y todos los jugadores excepto uno están aturdidos. Los hologramas del lado derecho repetirán sus 4 embestidas. El jugador libre debe seguir la secuencia segura registrada, interactuando con el holograma izquierdo en el nivel correcto para romper el aturdimiento de todos, y luego guiar al equipo a la zona segura."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["Interacting with the wrong hologram will trigger an instant wipe.","(To be confirmed) Each level can only be used once as a safe zone, meaning each level will be a safe zone once."],
                                        es: ["Interactuar con el holograma incorrecto resultara en un wipe.","(Por confirmarse) Cada nivel solo puede ser usado una vez como zona segura, lo que significa que cada nivel será una zona segura una vez."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            }
                        },
                        phase2: {
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            phasebname: { en: "Owen", es: "Owen", kr: "", jp: "", br: "" },
                            concepts: {
                                riftcrystals: {
                                    name: { en: "Rift Crystals", es: "Cristales de la Grieta", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["6 purple crystals are randomly placed throughout the arena. After being infused with Henir's energy the crystal enlarges and becomes a target damageable with commands and active skills. After Owen's HP reaches 150x, the positions of the crystals will change."],
                                        es: ["6 cristales púrpuras se colocan aleatoriamente en toda la arena. Después de ser infundidos con la energía de Henir, el cristal se agranda y se vuelve un objetivo dañable con comandos y habilidades activas. Después de que la HP de Owen alcanza 150x, las posiciones de los cristales cambiarán."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["Infused Crystals cannot be re infused before their energy is depleted."],
                                        es: ["Los cristales infundidos no pueden ser infundidos de nuevo antes de agotar su energía."],
                                        kr: "",
                                        jp: "",
                                        br: ""
                                    }

                                },
                                dimensionalinstability: {
                                    name: { en: "Dimensional Instability", es: "Inestabilidad Dimensional", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Being hit by Owen's normal patterns will increase the gauge on the top middle of the screen, this gauge is individual for each player. After the gauge reaches 100, the player will be teleported to another dimension and obtain \"Henir's Erosion\" debuff. While being in another dimension, <Rift Crystals> gain a F1 prompt, upon use, the gauge resets to 0."],
                                        es: ["Ser golpeado por los patrones normales de Owen aumentará el medidor en la parte superior central de la pantalla, este medidor es individual para cada jugador. Después de que el medidor alcanza 100, el jugador será teletransportado a otra dimensión y obtendrá la desventaja \"Erosión de Henir\". Mientras está en otra dimensión, los <Cristales de la Grieta> obtienen un uso de Funcion F1, al usarlo, el medidor se reinicia a 0."],
                                        kr: "", jp: "", br: ""
                                    },
                                    henirserosion: {
                                        ico: {
                                            icoBlock: true,
                                            ico: [
                                                { 
                                                    src: "/images/mechs/2442debuff1.webp", 
                                                    alt: {
                                                        en: "The one consumed by Henir can manipulate its space to deplete its energy.",
                                                        es: "El consumido por Henir puede manipular su espacio para agotar su energía."
                                                    },
                                                    captionType: "quote" 
                                                },
                                            ]
                                        },
                                        name: { en: "Henir's Erosion", es: "Erosión de Henir", kr: "", jp: "", br: "" },
                                        derivationClass: "derivation-red",
                                        description: {
                                            en: ["Failing to deplete Henir's energy within 10 seconds will result in instant death."],
                                            es: ["No lograr agotar la energía de Henir dentro de 10 segundos resultará en muerte instantánea."],
                                            kr: "", jp: "", br: ""
                                        }
                                    }
                                }
                            },
                            np: {
                                triangleslash: {
                                    vid: {
                                        src: "/images/mechs/2442tr.mp4"
                                    },
                                    name: { en: "Triangle Slash", es: "Corte Triangular", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Owen slashes diagonally upward towards any side then slashes diagonally downwards, finishing with a dash towards its initial position."],
                                        es: ["Owen corta diagonalmente hacia arriba en cualquier lado y luego corta diagonalmente hacia abajo, finalizando con un impulso hacia su posicion inicial."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                swordfall: {
                                    vid: {
                                        src: "/images/mechs/2442sw.mp4"
                                    },
                                    name: { en: "Sword Fall", es: "Espadas que Caen", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    forcedat: { en: "After a <Rift Crystal> is infused with Henir's energy", es: "Después de que un <Cristal de la Grieta> es infundido con la energía de Henir", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Owen will summon big swords that fall after a short period of time, leaving some safe spots, after all swords disappear, Owen attacks the previously safe zones."],
                                        es: ["Owen invocará grandes espadas que caen después de un corto período de tiempo, dejando algunos lugares seguros, después de que todas las espadas desaparecen, Owen ataca las zonas previamente seguras."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                targetedswordfall: {
                                    name: { en: "Targeted Sword Fall", es: "Espadas que Caen Dirigidas", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Every 3 minutes", es: "Cada 3 minutos", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Owen summons falling swords in the position of each player."],
                                        es: ["Owen invoca espadas que caen en la posición de cada jugador."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                            },
                            mechs: {
                                charge: {
                                    name: { en: "Charge", es: "Carga", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    judgementcut: {
                                        vid: {
                                            src: "/images/mechs/2442ch_ju.mp4"
                                        },
                                        name: { en: "Judgement Cut", es: "Corte de Juicio", kr: "", jp: "", br: "" },
                                        description: {
                                            en: ["Owen will be surrounded by a purple orb. Hitting him pushes him. After a while he will end charging and perform several slashes around him covering almost the entire arena. Players should push him to an edge and move fast to the other edge to avoid being hit."],
                                            es: ["Owen estará rodeado por un orbe púrpura. Golpearlo lo empuja. Después de un rato terminará de cargar y realizará varios cortes a su alrededor cubriendo casi toda la arena. Los jugadores deben empujarlo a un borde y moverse rápido al otro borde para evitar ser golpeados."],
                                            kr: "", jp: "", br: ""
                                        }
                                    },
                                    influxcut: {
                                        vid: {
                                            src: "/images/mechs/2442ch_in.mp4"
                                        },
                                        name: { en: "Influx Cut", es: "Corte de Afluencia", kr: "", jp: "", br: "" },
                                        description: {
                                            en: ["Owen's energy will start flowing inwards, with his attack range gradually becoming smaller. Hitting Owen will stop his attack range from becoming smaller so refrain from hitting him until the range is small enough. After he's done charging, he will perform slashes inside the range indicated by a dark blue telegraph."],
                                            es: ["La energía de Owen comenzará a fluir hacia adentro, con su rango de ataque volviéndose gradualmente más pequeño. Golpear a Owen detendrá que su rango de ataque se haga más pequeño, así que abstente de golpearlo hasta que el rango sea lo suficientemente pequeño. Después de que termine de cargar, realizará cortes dentro del rango indicado por un telégrafo azul oscuro."],
                                            kr: "", jp: "", br: ""
                                        }
                                    },
                                    effluxcut: {
                                        vid: {
                                            src: "/images/mechs/2442ch_ef.mp4"
                                        },
                                        name: { en: "Efflux Cut", es: "Corte de Eflujo", kr: "", jp: "", br: "" },
                                        description: {
                                            en: ["Owen's energy will start flowing outwards, with his attack range gradually becoming bigger. Hitting Owen will stop his attack range from becoming bigger and potentially decrease it. After he's done charging, he will perform slashes inside the range indicated by a dark blue telegraph."],
                                            es: ["La energía de Owen comenzará a fluir hacia afuera, con su rango de ataque volviéndose gradualmente más grande. Golpear a Owen detendrá que su rango de ataque se haga más grande y potencialmente lo disminuirá. Después de que termine de cargar, realizará cortes dentro del rango indicado por un telégrafo azul oscuro."],
                                            kr: "", jp: "", br: ""
                                        }
                                    }
                                },
                                henirsenvoy: {
                                    vid: {
                                        src: "/images/mechs/2442he_e1.mp4",
                                        src: "/images/mechs/2442he_e2.mp4"
                                    },
                                    name: { en: "Henir's Envoy", es: "Enviado de Henir", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    inv: true,
                                    description: {
                                        en: ["Owen floats into the sky. A random player's <Dimensional Instability> gauge forcefully reaches 100% and is banished to the alternate dimension. Inside the dimension, that player can see an arena-wide grid of energy orbs with only a single safe spot. The banished player must quickly find that safe opening and press F5 to ping its location for the team, allowing everyone to dodge the incoming crystal pillar explosions."],
                                        es: ["Owen flota hacia el cielo. El medidor de <Inestabilidad Dimensional> de un jugador aleatorio alcanza forzosamente el 100% y es desterrado a la dimensión alternativa. Dentro de la dimensión, ese jugador puede ver una cuadrícula de orbes de energía en toda la arena con solo un lugar seguro. El jugador desterrado debe encontrar rápidamente esa apertura segura y presionar F5 para marcar su ubicación para el equipo, permitiendo que todos esquiven las explosiones de pilares de cristal entrantes."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["After Owen's HP is below 150x, this pattern will be repeated once right after it happens."],
                                        es: ["Después de que la HP de Owen esté por debajo de 150x, este patrón se repetirá una vez inmediatamente después de que ocurra."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                quadrupleslash: {
                                    vid: {
                                        src: "/images/mechs/2442qu.mp4"
                                    },
                                    name: { en: "Quadruple Slash", es: "Corte Cuádruple", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    wipetimed: true,
                                    description: {
                                        en: ["Owen will teleport to the position of a random <Rift Crystal> and perform 4 slashes at the same time, with their range indicated by a dark blue telegraph. After performing the slashes, Owen becomes invisible and starts charging a map-wide attack. Players should move out of the slashes range, and afterwards move to the crystal Owen was positioned on then press F1 to activate a safe zone before he finishes charging."],
                                        es: ["Owen se teletransportará a la posición de un <Cristal de Grieta> aleatorio y realizará 4 cortes al mismo tiempo, con su rango indicado por un telégrafo azul oscuro. Después de realizar los cortes, Owen se vuelve invisible y comienza a cargar un ataque en todo el mapa. Los jugadores deben salir del rango de los cortes y después moverse al cristal en el que Owen estaba posicionado y presionar F1 para activar una zona segura antes de que termine de cargar."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["The safe zone isn't too big so you should make sure all players are close before activating the safe zone."],
                                        es: ["La zona segura no es demasiado grande, así que asegúrate de que todos los jugadores estén cerca antes de activar la zona segura."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                henirssight: {
                                    vid: {
                                        src: "/images/mechs/2442he_s1.mp4",
                                        src: "/images/mechs/2442he_s2.mp4"
                                    },
                                    name: { en: "Henir's Sight", es: "Visión de Henir", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    deathtimed: "0:15",
                                    description: {
                                        en: ["Owen emits a flashing light and begins charging a powerful attack. During this time, certain players will see specific glowing blue, topped with small floating orbs that indicate how many players each crystal can protect. To survive Owen's incoming blast, players who can see the glowing crystals must call out their capacity limits in chat so the team can distribute themselves safely."],
                                        es: ["Owen emite una luz parpadeante y comienza a cargar un ataque poderoso. Durante este tiempo, ciertos jugadores verán brillos azules específicos, coronados con pequeños orbes flotantes que indican cuántos jugadores puede proteger cada cristal. Para sobrevivir a la explosión entrante de Owen, los jugadores que pueden ver los cristales brillantes deben decir sus límites de capacidad en el chat para que el equipo se distribuya de manera segura."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["Each player can only see 1-2 glowing crystals, but multiple players will share the duty of spotting and calling them out."],
                                        es: ["Cada jugador solo puede ver 1-2 cristales brillantes, pero múltiples jugadores compartirán el deber de detectarlos y anunciarlos."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            }
                        }
                    }
                },
                oua: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Operation Undertow: Alpha"],
                            es: ["Operación Resaca: Alfa"],
                        }
                    },
                    name: {
                        en:"- [terminology.0] -",
                        es:"- [terminology.0] -",
                        kr:"- [terminology.0] -",
                        jp:"- [terminology.0] -",
                        br:"- [terminology.0] -"},
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Glitter Commander", es: "Comandante Glitter", kr: "", jp: "", br: "" },
                            np: {
                                doublejab: {
                                    vid: {
                                        src: "/images/mechs/2451do1.mp4"
                                    },
                                    name: { en: "Double Jab", es: "Golpe Doble", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Glitter Commander performs a quick double punch and then summons an Ally, it being either Super Glitter or Macbeth's Hologram. The summoned ally will then perform one of its normal patterns. For Super Glitter, it can either perform 'Bombardment' or 'Swing' and the Hologram can perform '2+2 Slash' or 'Concentrated Thrust'"],
                                        es: ["El Comandante Glitter realiza un rápido doble puñetazo y luego invoca a un Aliado, siendo Super Glitter o el Holograma de Macbeth. El aliado invocado realizará uno de sus patrones normales. Para Super Glitter, puede realizar 'Bombardeo' o 'Balanceo' y el Holograma puede realizar 'Corte 2+2' o 'Embestida Concentrada'"],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                hologramplunge: {
                                    vid: {
                                        src: "/images/mechs/2451ho.mp4"
                                    },
                                    name: { en: "Hologram Plunge", es: "Zambullida de Holograma", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Glitter Commander steps back and summons Macbeth's Hologram, targeting a random player indicated by a pink telegraph. After the telegraph position is locked, the hologram will dive down dealing lethal damage to its surroundings."],
                                        es: ["El Comandante Glitter retrocede e invoca el Holograma de Macbeth, apuntando a un jugador aleatorio indicado por un telégrafo rosa. Después de que la posición del telégrafo se fija, el holograma se lanzará causando daño letal a sus alrededores."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            mechs: {
                                alliancecombo: {
                                    vid: {
                                        src: "/images/mechs/2451al_a.mp4"
                                    },
                                    name: { en: "Alliance Combo", es: "Combo de Alianza", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Super Glitter spawns and camera zooms out, immediately followed by a Howl that stuns all players. All players will be prompted to spam left and right keys to free themselves from the stun. In the meanwhile, Macbeth holograms appears on every platform level except one, then prepare for a concentrated thrust indicated by cyan telegraphs."],
                                        es: ["Super Glitter aparece y la cámara se aleja, inmediatamente seguido por un Aullido que aturde a todos los jugadores. Se pedirá a todos los jugadores que presionen repetidamente las teclas izquierda y derecha para liberarse del aturdimiento. Mientras tanto, los hologramas de Macbeth aparecen en cada nivel de plataforma excepto uno, y luego se preparan para una embestida concentrada indicada por telégrafos cian."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                guidedmissiles: {
                                    vid: {
                                        src: "/images/mechs/2451gu.mp4"
                                    },
                                    name: { en: "Guided Missiles", es: "Misiles Guiados", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Glitter Commander targets up to 3 players and shoots missiles at them, indicated by a green crosshair telegraph. After the telegraphs lock position, the missiles will be shot after a short delay. Players with the crosshair telegraph should move away from the party and wait until the telegraph position is locked before going back."],
                                        es: ["El Comandante Glitter apunta a hasta 3 jugadores y les dispara misiles, indicados por un telégrafo de mira verde. Después de que los telégrafos fijan su posición, los misiles se dispararán después de un breve retraso. Los jugadores con el telégrafo de mira deben alejarse del grupo y esperar hasta que la posición del telégrafo se fije antes de regresar."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                outwardinwardexplosion: {
                                    img: {
                                        primary: [
                                            { src: "/images/mechs/2451ou.png"}
                                        ]
                                    },
                                    name: { en: "Outward / Inward Explosion", es: "Explosión Hacia Afuera / Hacia Adentro", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    forcedat: { en: "Every minute", es: "Cada minuto", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Glitter Commander raises its fist, giving 3 random players an arrow mark of either red or green color. Red arrows mean an outward explosion that surrounds the marked player will be triggered, the arrow mark owner is immune to the explosion but deals lethal damage to everyone else, while green arrows mean the explosion is inward and must group with your party members to dispel the explosion, otherwise dealing lethal damage to the arrow mark owner.", "Resuming: Red arrow mark = stay away from party. Green arrow mark = group with party."],
                                        es: ["El Comandante Glitter levanta el puño, dando a 3 jugadores aleatorios una marca de flecha de color rojo o verde. Las flechas rojas significan que se activará una explosión hacia afuera que rodea al jugador marcado, el dueño de la marca de flecha es inmune a la explosión pero inflige daño letal a todos los demás, mientras que las flechas verdes significan que la explosión es hacia adentro y debes agruparte con los miembros de tu grupo para disipar la explosión, de lo contrario inflige daño letal al dueño de la marca de flecha.", "Resumiendo: Marca de flecha roja = aléjate del grupo. Marca de flecha verde = agrúpate con el grupo."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                missileblocking: {
                                    vid: {
                                        src: "/images/mechs/2451mi.mp4"
                                    },
                                    name: { en: "Missile Blocking", es: "Bloqueo de Misiles", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Glitter Snipers outside the map will target 3 random players, indicated by red telegraphs, and they will be stunned after a short delay. The remaining 3 players receive 'Shield' buff and a Shield icon above them. Players with 'Shield' buff should intercept the sniper's shots to protect the targeted players."],
                                        es: ["Los Francotiradores Glitter fuera del mapa apuntarán a 3 jugadores aleatorios, indicados por telégrafos rojos, y serán aturdidos después de un breve retraso. Los 3 jugadores restantes reciben el beneficio 'Escudo' y un icono de Escudo sobre ellos. Los jugadores con el beneficio 'Escudo' deben interceptar los disparos del francotirador para proteger a los jugadores objetivo."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["Shots failed to be intercepted will trigger an explosion that deals lethal damage to the surrounding area."],
                                        es: ["Los disparos que no sean interceptados activarán una explosión que inflige daño letal al área circundante."],
                                        kr: "", jp: "", br: ""
                                    },
                                    shield: {
                                        ico: {
                                            icoBlock: true,
                                            ico: [
                                                { 
                                                    src: "/images/mechs/2451buff1.webp", 
                                                    alt: {
                                                        en: "It can defend against the sniper fire that is aimed at your allies.",
                                                        es: "Puede defender contra el fuego de francotirador que apunta a tus aliados."
                                                    },
                                                    captionType: "quote" 
                                                },
                                            ]
                                        },
                                        name: { en: "Shield", es: "Escudo", kr: "", jp: "", br: "" },
                                        derivationClass: "derivation-green",
                                        description: {
                                            en: ["Gain the ability to block sniper bullets."],
                                            es: ["Obtén la capacidad de bloquear balas de francotirador."],
                                            kr: "", jp: "", br: ""
                                        }
                                    }
                                }
                            },
                            forcedmechs: {
                                radiotransmission: {
                                    vid: {
                                        src: "/images/mechs/2451ra.mp4"
                                    },
                                    name: { en: "Radio Transmission", es: "Transmisión de Radio", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced at 200x", es: "Forzado a 200x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    groggy: true,
                                    timed: true,
                                    inv: true,
                                    description: {
                                        en: ["Glitter Commander teleports away. Immediately after, 4 barriers (Zones 1 to 4) appear at set locations. The exact number of each zone is hidden and will only be revealed upon contact. Random players will receive whispers containing scrambled pieces of an Intercepted Radio Signal. Players must type their fragments in chat to piece the full message together and determine the correct action.","@@info:!Scrambled Message Pieces!@@","Zones: zo... ...[terminology.1] ([terminology.2] [terminology.3]) @@mute:|@@ ...[terminology.1] [terminology.4]... ([terminology.2] [terminology.5]) @@mute:|@@ ...on... ...[terminology.6]... ([terminology.2] [terminology.7]) @@mute:|@@ z...[terminology.8] [terminology.9]... ([terminology.2] [terminology.10]) | [terminology.11]... ...[terminology.1] ([terminology.12] [terminology.13])","Modifiers: ...+... (+) | ...-... (-) @@mute:|@@ ...ept... ([terminology.14])","Units: [terminology.15].. u...[terminology.16] (0) @@mute:|@@ [terminology.17]... un... (1) @@mute:|@@ ...[terminology.19] ...[terminology.20] (2) @@mute:|@@ [terminology.21]... uni... (3) @@mute:|@@ ..[terminology.22]... ...[terminology.23] (4) @@mute:|@@ ...[terminology.24] ...[terminology.25]... (5)","@@info:!Full Command Phrases!@@","Com.... ...ire at all zo... = Commence fire at all zones. @@mute:|@@ ..men... foc... fi... = Commence focus fire.","...vac... to the sa... ...ne = Evacuate to the safe zone..","Eva... fro... the zo... = Evacuate from the zone. @@mute:|@@ ...cua... ...om the ...afe ...ne = Evacuate from the safe zone","...vac... fr... ...sign... zo... = Evacuate from Designated Zone","Fr... th... des... ne, = From the designated zone @@mute:|@@ Fr... th... ...arg... ...ne = From the Target Zone","... uat... imm... = Evacuate immediately","Sa.... ...ne has ...ang... = Safe zone has changed","Fr... th... ...ren... ..ne, = From the current zone.","@@info:!Examples & How to React!@@","Example 1 @@mute:(Exclusion)@@: Com.... ...ire at all zo... ...ept... z...e fo... (Commence fire at all zones except Zone Four) = Zone 4 is the only safe zone.","Example 2 @@mute:(Unit Allocation)@@: zo... ...ne ... ...wo ...its + ...on... ...hre... ... ..ou... ...nits (Zone One: 2 units / Zone Three: 4 units) = 2 players must enter Zone 1, and 4 players must enter Zone 3.","Example 3 @@mute:(Mid-way Change)@@: Sa.... ...ne has ...ang... Fr... th... ...ren... ..ne, ... z...e fo... (Safe zone has changed. From the current zone, to Zone Four) = The previous safe zone is no longer valid; all players must move to Zone 4 immediately.","Example 4 @@mute:(All Out Attack)@@: Com.... ...ire at all zo... (Commence fire at all zones) = All zones will be attacked. Players must stay outside of all 4 barriers.","@@warn:+ and - modifiers apply mathematically: If a message says ^'zone 1 ...+... zone 2'^, then they're refering to ^zone 3^.@@"],
                                        es: ["Glitter Commander se teletransporta. Inmediatamente después, aparecerán 4 barreras (Zonas 1 a 4) en ubicaciones fijas. El número exacto de cada zona está oculto y solo se revelará al entrar en contacto con ella. Jugadores aleatorios recibirán susurros con fragmentos codificados de una Señal de Radio Interceptada. Los jugadores deben escribir sus fragmentos en el chat para armar el mensaje completo y determinar la acción correcta.","@@info:!Fragmentos de Mensajes Codificados[terminology.0]","Zonas: zo... ...[terminology.1] ([terminology.2] [terminology.3]) | ...[terminology.1] [terminology.4]... ([terminology.2] [terminology.5]) | ...on... ...[terminology.6]... ([terminology.2] [terminology.7]) | z...[terminology.8] [terminology.9]... ([terminology.2] [terminology.10]) | [terminology.11]... ...[terminology.1] ([terminology.12] [terminology.13])","Modificadores: ...+... (+) | ...-... (-) | ...ept... ([terminology.14])","Unidades: [terminology.15].. u...[terminology.16] (0) | [terminology.17]... un...[terminology.18] (1) | ...[terminology.19] ...[terminology.20] (2) | [terminology.21]... uni...[terminology.18] (3) | ..[terminology.22]... ...[terminology.23] (4) | ...[terminology.24] ...[terminology.25]... (5)","@@info:!Frases de Comando Completas!@@","Com.... ...[terminology.26] [terminology.27] [terminology.28] zo... = [terminology.29]Comenzar fuego en todas las zonas[terminology.30]","...vac... [terminology.31] [terminology.32] [terminology.33]... ...[terminology.1] = [terminology.34]Evacuar a la zona segura[terminology.30]","..men... [terminology.35]... [terminology.36]... = [terminology.37]Comenzar fuego concentrado[terminology.30]","Eva... [terminology.38]... [terminology.39] zo... = [terminology.40]Evacuar de la zona[terminology.30]","...cua... ...[terminology.41] [terminology.42] [terminology.43]...[terminology.44] ...[terminology.1] = [terminology.45]Evacuar de la zona segura[terminology.30]","...vac... [terminology.46]... ...[terminology.47]... [terminology.48]...[terminology.49] = [terminology.50]Evacuar de la Zona Designada[terminology.30]","[terminology.51]... [terminology.52]... des... [terminology.1], = [terminology.53]Desde la zona designada[terminology.30]","... [terminology.54]... [terminology.55]... = [terminology.56]Evacuar de inmediato[terminology.30]","[terminology.57]","[terminology.58]","@@info:!Ejemplos y Cómo Reaccionar!@@","Ejemplo 1 (Exclusión): Com.... ...[terminology.26] [terminology.27] [terminology.28] zo... ...ept... z...[terminology.8] [terminology.9]... ([terminology.59] [terminology.60] [terminology.61] [terminology.62] [terminology.63] [terminology.14] [terminology.2] [terminology.10]) = La Zona 4 es la única zona segura.","Ejemplo 2 (Asignación de Unidades): zo... ...[terminology.1] ... ...[terminology.19] ...[terminology.20] + ...on... ...[terminology.6]... ... ..[terminology.22]... ...[terminology.23] ([terminology.2] [terminology.3]: 2 [terminology.64] / [terminology.2] [terminology.7]: 4 [terminology.64]) = 2 jugadores deben entrar a la Zona 1, y 4 jugadores deben entrar a la Zona 3.","Ejemplo 3 (Cambio a Mitad del Mecanismo): [terminology.65].... ...[terminology.66] [terminology.67] [terminology.68]...[terminology.69]... [terminology.70] [terminology.71]... [terminology.72]...[terminology.73] ..[terminology.1], ... z...[terminology.8] [terminology.9]... ([terminology.74] [terminology.75] [terminology.67] [terminology.76]. [terminology.77] [terminology.39] [terminology.78] [terminology.79], [terminology.31] [terminology.2] [terminology.10]) = La zona segura anterior ya no es válida; todos los jugadores deben moverse a la Zona 4 de inmediato.","Ejemplo 4 (Ataque Total): Com.... ...[terminology.26] [terminology.27] [terminology.28] zo... ([terminology.59] [terminology.60] [terminology.61] [terminology.62] [terminology.63]) = Todas las zonas serán atacadas. Los jugadores deben quedarse fuera de las 4 barreras.","@@warn:Los modificadores + y - se aplican matematicamente: Si un mensaje dice ^'[terminology.80] 1 ...+... [terminology.80] 2'^, entonces el mensaje se refiere a la ^zona 3^.@@"],
                                        kr: "", jp: "", br: "",
                                        terminology: {"es":["!@@","na","Zona","Uno","do","Dos","re","Tres","a","cua","Cuatro","To","Todas las","zonas","excepto","ce","da...","un","da...","o","da...","tr","ua","da...","nc...","da","go","en","to...","",".","a la","zo...","se","","fue","conc","","de","la","","de la","...ona","se","","","de","na des","","na","","De","la zo","","cua","inm","","Zo.... ...gu... ha cam... = La zona segura ha cambiado.","De... la zo... ac... ..na, = Desde la zona actual.","Comenzar fuego","en","todas","las","zonas","unidades","Zo","gu...","ha","cam"," De","la","zo","ac","","La zona","segura","cambiado","Desde","zona","actual","zona"],"en":[" (Inglés)!@@","ne","Zone","One","tw","Two","hre","Three","e","fo","Four","Al","All","zone","except","ze","ts","on","","wo","its","th","ou","nits","ve","ni","ire","at","all","Commence fire at all zones (",").","to","the","sa","Evacuate to the safe zone (","foc","fi","Commence focus fire (","fro","the","Evacuate from the zone (","om","the","","afe","Evacuate from the safe zone (","fr","sign","zo","","Evacuate from Designated Zone (","Fr","th","From the designated zone (","uat","imm","Evacuate immediately (","Sa.... ...ne has ...ang... = Safe zone has changed (La zona segura ha cambiado).","Fr... th... ...ren... ..ne, = From the current zone (Desde la zona actual).","Commence","fire","at","all","zones","units","Sa","ne","has","","ang","Fr...","th","","ren...","Safe","zone","changed","From","current","zone","zone"]},
                                    }
                                },
                                alloutattack: {
                                    vid: {
                                        src: "/images/mechs/2451al_oa.mp4"
                                    },
                                    name: { en: "All-Out Attack", es: "Ataque Total", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced at 100x", es: "Forzado a 100x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    groggy: true,
                                    inv: true,
                                    description: {
                                        en: ["Glitter Commander teleports away to launch an All-Out Attack using Super Glitter's Pillars and Macbeth's Concentrated Thrust. All players will see telegraphs marking where the Pillars will drop, while 4 random players are targeted by Macbeth's Clones via a pink telegraph. Much like the regular Pillars mechanic, Pillars cannot overlap. Additionally, Clones must not overlap with each other either. A single player can be targeted by both mechanics simultaneously, and both positions will lock at the exact same time. Once locked, everyone must quickly sprint to a safe zone."],
                                        es: ["El Comandante Glitter se teletransporta lejos para lanzar un Ataque Total usando los Pilares de Super Glitter y la Embestida Concentrada de Macbeth. Todos los jugadores verán telégrafos marcando dónde caerán los Pilares, mientras que 4 jugadores aleatorios son objetivo de los Clones de Macbeth mediante un telégrafo rosa. Al igual que la mecánica regular de Pilares, los Pilares no pueden superponerse. Además, los Clones tampoco deben superponerse entre sí. Un solo jugador puede ser objetivo de ambas mecánicas simultáneamente, y ambas posiciones se fijarán exactamente al mismo tiempo. Una vez fijadas, todos deben correr rápidamente a una zona segura."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["If any Pillars overlap or any Clones overlap, it will trigger an instant wipe.", "Placing the Clones on all platforms except the first is usually the safest way to secure a proper safe zone."],
                                        es: ["Si algún Pilar se superpone o algún Clon se superpone, activará una eliminación instantánea.", "Colocar los Clones en todas las plataformas excepto la primera suele ser la forma más segura de asegurar una zona segura adecuada."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            }
                        },
                        phase2: {
                            phasenum: { en: "Phase 2", es: "Fase 2", kr: "2단계", jp: "フェーズ2", br: "Fase 2" },
                            phasebname: { en: "Nebulon's Iron Fist", es: "Puño de Hierro de Nebulon", kr: "", jp: "", br: "" },
                            concepts: {
                                unstableplatforms: {
                                    name: { en: "Unstable Platforms", es: "Plataformas Inestables", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["The platforms that constitute the arena are weak, failing to properly do mechanics will further weaken them, eventually causing them to collapse. Collapsed or weakened platforms will recover after some time."],
                                        es: ["Las plataformas que constituyen la arena son débiles, fallar en hacer las mecánicas correctamente las debilitará aún más, eventualmente causando su colapso. Las plataformas colapsadas o debilitadas se recuperarán después de un tiempo."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            np: {
                                downwardstrike: {
                                    vid: {
                                        src: "/images/mechs/2452do.mp4"
                                    },
                                    name: { en: "Downward Strike", es: "Golpe Descendente", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Iron Fist charges and strikes with a powerful punch to the ground. If a yellow warning text is prompted saying \"The damage will accumulate on the ground hit by the next downward strike\" while Iron Fist charges, then the punch will actually damage the ground, potentially destroying already weakened platforms."],
                                        es: ["Puño de Hierro carga y golpea con un poderoso puñetazo al suelo. Si aparece un texto de advertencia amarillo diciendo \"El daño se acumulará en el suelo golpeado por el próximo golpe descendente\" mientras Puño de Hierro carga, entonces el puñetazo dañará el suelo, potencialmente destruyendo plataformas ya debilitadas."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            mechs: {
                                missiledefense: {
                                    vid: {
                                        src: "/images/mechs/2452mi_d.mp4"
                                    },
                                    name: { en: "Missile Defense", es: "Defensa de Misiles", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Every minute", es: "Cada minuto", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Iron Fist becomes surrounded by a green aura as 3 players receive distinct \"Missile Defense\" debuffs, each marked by a unique icon above their heads. Shortly after, Iron Fist fires a colored missile, displaying the matching icon above his own head to indicate which player must intercept it. The player with the corresponding mark must jump in front of the missile to block it safely; if a player with the wrong mark touches it, they will take lethal damage."],
                                        es: ["Puño de Hierro se rodea de un aura verde mientras 3 jugadores reciben desventajas distintas de \"Defensa de Misiles\", cada una marcada por un icono único sobre sus cabezas. Poco después, Puño de Hierro dispara un misil de color, mostrando el icono correspondiente sobre su propia cabeza para indicar qué jugador debe interceptarlo. El jugador con la marca correspondiente debe saltar frente al misil para bloquearlo de forma segura; si un jugador con la marca incorrecta lo toca, recibirá daño letal."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["If the missile reaches its destination without being blocked, it will detonate and heavily damage the ground."],
                                        es: ["Si el misil llega a su destino sin ser bloqueado, detonará y dañará gravemente el suelo."],
                                        kr: "", jp: "", br: ""
                                    },
                                    missiledefense: {
                                        ico: {
                                            icoBlock: true,
                                            ico: [
                                                { src: "/images/mechs/2452debuff1_1.webp", alt: { en: "", es: "" }, captionType: "quote" },
                                                { src: "/images/mechs/2452debuff1_2.webp" },
                                                { 
                                                    src: "/images/mechs/2452debuff1_3.webp", 
                                                    alt: {
                                                        en: "The one affected can destroy missiles of the correct type.",
                                                        es: "El afectado puede destruir misiles del tipo correcto."
                                                    },
                                                    captionType: "quote" 
                                                },
                                            ],
                                        },
                                        name: { en: "Missile Defense", es: "Defensa de Misiles", kr: "", jp: "", br: "" },
                                        derivationClass: "derivation-red",
                                        description: {
                                            en: ["The player affected by a debuff is capable of blocking a missile that matches their debuff color and symbol."],
                                            es: ["El jugador afectado por una desventaja es capaz de bloquear un misil que coincida con el color y símbolo de su desventaja."],
                                            kr: "", jp: "", br: ""
                                        }
                                    }
                                },
                                missilesiege: {
                                    img: {
                                        primary: [
                                            {src: "/images/mechs/2452mi_s.png"}
                                        ]
                                    },
                                    name: { en: "Missile Siege", es: "Asedio de Misiles", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Every 30 seconds", es: "Cada 30 segundos", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Iron Fist raises its right arm, giving start to the siege. Meanwhile, a random player will be targeted and have a mark above their head. Missiles will start falling from the upper left or upper right wall, depending on which wall the player is the closest to. Missiles deal around half of your HP worth of damage, so the targeted party member should move away from the party and dodge them by timing their jump."],
                                        es: ["Puño de Hierro levanta su brazo derecho, dando inicio al asedio. Mientras tanto, un jugador aleatorio será objetivo y tendrá una marca sobre su cabeza. Los misiles comenzarán a caer desde la pared superior izquierda o superior derecha, dependiendo de a qué pared esté más cerca el jugador. Los misiles infligen alrededor de la mitad de tu HP de daño, por lo que el miembro del grupo objetivo debe alejarse del grupo y esquivarlos sincronizando su salto."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                methanelasers: {
                                    vid: {
                                        src: "/images/mechs/2452me.mp4"
                                    },
                                    name: { en: "Methane Lasers", es: "Láseres de Metano", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    hyper: true,
                                    forcedat: { en: "Every 1 minute and 30 seconds", es: "Cada 1 minuto y 30 segundos", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Iron Fist extends its arm. Afterwards, every player will be targeted by a laser coming from above, with its range indicated by a crimson telegraph. After a short delay, the telegraphs will lock position and the lasers will be fired, staying for 3 or so seconds. Players should group together and dodge fast when the telegraph positions are locked to make dodging the lasers easier."],
                                        es: ["Puño de Hierro extiende su brazo. Después, cada jugador será objetivo de un láser que viene desde arriba, con su rango indicado por un telégrafo carmesí. Después de un breve retraso, los telégrafos fijarán su posición y los láseres se dispararán, permaneciendo durante unos 3 segundos. Los jugadores deben agruparse y esquivar rápido cuando las posiciones de los telégrafos se fijen para facilitar esquivar los láseres."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                powerfulpunch: {
                                    vid: {
                                        src: "/images/mechs/2452po.mp4"
                                    },
                                    name: { en: "Powerful Punch", es: "Puñetazo Poderoso", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    hyper: true,
                                    description: {
                                        en: ["Iron Fist moves to the right side of the arena and begins charging while slowly pulling players towards itself. Meanwhile, falling debris tears an opening in the ceiling as a set of lasers indicated by crimson+green telegraphs fall across the arena. A second wave of lasers follows immediately, and Iron Fist will deliver his punch at the same time this second wave of lasers is fired. To survive, players must quickly climb through the opening in the ceiling right after the first laser wave ends to avoid the punch."],
                                        es: ["Puño de Hierro se mueve al lado derecho de la arena y comienza a cargar mientras arrastra a los jugadores hacia sí. Al mismo tiempo, escombros que caen abren un agujero en el techo mientras un conjunto de láseres indicados por telégrafos carmesí+verde caen sobre la arena. Una segunda ola de láseres sigue inmediatamente, y Puño de Hierro lanzará su puñetazo al mismo tiempo que se dispara esta segunda ola de láseres. Para sobrevivir, los jugadores deben trepar rápidamente a través de la abertura en el techo justo después de que termine la primera ola de láseres para evitar el puñetazo."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                largemissile: {
                                    vid: {
                                        src: "/images/mechs/2452la.mp4"
                                    },
                                    name: { en: "Large Missile", es: "Misil Grande", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Every minute", es: "Cada minuto", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Iron Fist targets a random player, with a falling missile indicated by a crimson telegraph with an hexagonal pattern in it. After a short delay, the telegraph will blink, indicating its position has been locked and a large methane missile is fired towards the locked position, damaging the platforms it hits."],
                                        es: ["Puño de Hierro apunta a un jugador aleatorio, con un misil que cae indicado por un telégrafo carmesí con un patrón hexagonal. Después de un breve retraso, el telégrafo parpadeará, indicando que su posición ha sido fijada y un gran misil de metano se dispara hacia la posición fijada, dañando las plataformas que golpea."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                targetedmissile: {
                                    vid: {
                                        src: "/images/mechs/2452ta.mp4"
                                    },
                                    name: { en: "Targeted Missile", es: "Misil Dirigido", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Iron Fist raises its right arm, targeting 2 random players with thin, red diagonal telegraphs that show the incoming path of two missiles. The targeted players must position themselves on opposite sides of the arena so that the firing trajectories cross perfectly. This forces the two missiles to collide with each other and safely detonate in mid-air."],
                                        es: ["Puño de Hierro levanta su brazo derecho, apuntando a 2 jugadores aleatorios con telégrafos diagonales rojos delgados que muestran la trayectoria entrante de dos misiles. Los jugadores objetivo deben posicionarse en lados opuestos de la arena para que las trayectorias de disparo se crucen perfectamente. Esto obliga a los dos misiles a chocar entre sí y detonar de forma segura en el aire."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            forcedmechs: {
                                gravitationalspacing: {
                                    vid: {
                                        src: "/images/mechs/2452gr.mp4"
                                    },
                                    name: { en: "Gravitational Spacing", es: "Espaciado Gravitacional", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    inv: true,
                                    description: {
                                        en: ["Iron Fist moves to the right side of the arena, and begins charging a powerful punch. NPC Peta will broadcast a message stating that the gravity sensor is activated, giving players an F1 prompt to lock themselves in mid-air upon usage. Simultaneously, players are targeted with plus-shaped (+) or cross-shaped (x) lasers, marked by crimson telegraphs with green outlines. Players must use the F1 prompt to lock their positions as high up as possible near the ceiling (the orange zone) while spacing out to avoid hitting each other with their lasers. To minimize casualties and ensure survival, the team's aerial formation must strictly resolve in one of combinations: ++xxx+ or +++xxx."],
                                        es: ["Puño de Hierro se mueve al lado derecho de la arena, y comienza a cargar un puñetazo poderoso. El NPC Peta transmitirá un mensaje indicando que el sensor de gravedad está activado, dando a los jugadores un aviso F1 para fijarse en el aire al usarlo. Simultáneamente, los jugadores son objetivo de láseres en forma de cruz (+) o en forma de aspa (x), marcados por telégrafos carmesí con contornos verdes. Los jugadores deben usar el aviso F1 para fijar sus posiciones lo más alto posible cerca del techo (la zona naranja) mientras se espacian para evitar golpearse entre sí con sus láseres. Para minimizar bajas y asegurar la supervivencia, la formación aérea del equipo debe resolverse estrictamente en una de las combinaciones: ++xxx+ o +++xxx."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            }
                        }
                    }
                },
                ouo: {
                    titlekey: {
                        en: "[terminology.0]",
                        es: "[terminology.0]",
                        kr: "[terminology.0]",
                        jp: "[terminology.0]",
                        br: "[terminology.0]",
                        terminology: {
                            en: ["Operation Undertow: Omega"],
                            es: ["Operación Resaca: Omega"],
                        }
                    },
                    name: {
                        en:"- [terminology.0] -",
                        es:"- [terminology.0] -",
                        kr:"- [terminology.0] -",
                        jp:"- [terminology.0] -",
                        br:"- [terminology.0] -"},
                    content: {
                        phase1: {
                            phasenum: { en: "Phase 1", es: "Fase 1", kr: "1단계", jp: "フェーズ1", br: "Fase 1" },
                            phasebname: { en: "Marcus of the Final Hour", es: "Marcus de la Hora Final", kr: "", jp: "", br: "" },
                            concepts: {
                                parrying: {
                                    name: { en: "Parrying", es: "Parry", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["On the middle top of the screen there's a green diamond shaped icon activable by prompting the Dungeon Function Key (F1). Using it will start a 6s cooldown until it can be used again.", "During several patterns, Marcus will indicate whenever his attacks can be parried by flashing of a certain color. When to parry differs depending on the color Marcus flashes.", "Blue flash: Use Parry Function should be used immediately.", "Red flash (Only possible after its HP goes down to 339x): Wait until Marcus is fully covered in red before using Parry Function.", "Yellow flash (Only possible after its HP goes down to 279x): Wait until Marcus' flash pulses 3 times before using Parry Function.", "A green forcefield appears for a short moment to signal the parry was successful, and Marcus will be staggered temporarily.", "To properly know when to Parry each attack, {{https://www.youtube.com/watch?v=Dn_QQUmuhO0|check this video|external}}."],
                                        es: ["En la parte superior central de la pantalla hay un icono verde en forma de diamante activable mediante la Tecla de Función de Mazmorra (F1). Usarlo iniciará un enfriamiento de 6s hasta que pueda usarse de nuevo.", "Durante varios patrones, Marcus indicará cuándo sus ataques pueden ser desviados (parry) parpadeando de un color determinado. Cuándo hacer el parry difiere dependiendo del color que Marcus parpadee.", "Parpadeo azul: La Función de Parry debe usarse inmediatamente.", "Parpadeo rojo (Solo posible después de que su HP baje a 339x): Espera hasta que Marcus esté completamente cubierto de rojo antes de usar la Función de Parry.", "Parpadeo amarillo (Solo posible después de que su HP baje a 279x): Espera hasta que el parpadeo de Marcus pulse 3 veces antes de usar la Función de Parry.", "Un campo de fuerza verde aparece por un breve momento para indicar que el parry fue exitoso, y Marcus quedará aturdido temporalmente.", "Para saber correctamente cuándo hacer Parry a cada ataque, {{https://www.youtube.com/watch?v=Dn_QQUmuhO0|mira este video|external}}."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            np: {
                                onetwofive: {
                                    vid: {
                                        src: "/images/mechs/246on.mp4"
                                    },
                                    name: { en: "1-1-5 (3-Punch Combination)", es: "1-1-5 (Combinación de 3 Puñetazos)", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Marcus performs 2 quick jabs then charges an uppercut. Flashing during his charge. Failing to parry inflicts lethal damage and triggers a map-wide explosion that also inflicts lethal damage."],
                                        es: ["Marcus realiza 2 golpes rápidos y luego carga un gancho ascendente. Parpadea durante su carga. Fallar el parry inflige daño letal y activa una explosión en todo el mapa que también inflige daño letal."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                stomp: {
                                    vid: {
                                        src: "/images/mechs/246st.mp4"
                                    },
                                    name: { en: "Stomp", es: "Pisotón", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    description: {
                                        en: ["Marcus jumps to a random player, inflicting him with 'Target Specified' debuff and a mark on top of their head. Then raises its leg to prepare to stomp. While preparing, it will flash."],
                                        es: ["Marcus salta hacia un jugador aleatorio, infligiéndole la desventaja 'Objetivo Especificado' y una marca sobre su cabeza. Luego levanta la pierna para prepararse para pisar. Mientras se prepara, parpadeará."],
                                        kr: "", jp: "", br: ""
                                    },
                                    targetspecified: {
                                         ico: {
                                            icoBlock: true,
                                            ico: [
                                                { 
                                                    src: "/images/mechs/2461debuff1.webp", 
                                                    alt: {
                                                        en: "You have been targeted, Marcus is after you.",
                                                        es: "Has sido marcado como objetivo, Marcus va tras de ti."
                                                    },
                                                    captionType: "quote" 
                                                },
                                            ]
                                        },
                                        name: { en: "Target Specified", es: "Objetivo Especificado", kr: "", jp: "", br: "" },
                                        derivationClass: "derivation-red",
                                        description: {
                                            en: ["You have been targeted, Marcus is after you.", "Cannot move, jump, awaken nor use commands or skills until this debuff is dispelled."],
                                            es: ["Has sido marcado como objetivo, Marcus va tras de ti.", "No puedes moverte, saltar, despertar ni usar comandos o habilidades hasta que esta desventaja sea disipada."],
                                            kr: "", jp: "", br: ""
                                        }
                                    }
                                }
                            },
                            mechs: {
                                timedmissiles: {
                                    img: {
                                        primary: [
                                            { src: "/images/mechs/246ti.png" }
                                        ]
                                    },
                                    name: { en: "Timed Missiles", es: "Misiles Cronometrados", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    forcedat: { en: "Every minute", es: "Cada minuto", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Marcus swings its left arm signaling to launch a missile. When the missile is launched, a yellow text will appear saying a bullet has fallen from the ceiling. Players should assign 2 characters with strong commands to immediately start searching the missile and destroy it using only commands and active skills."],
                                        es: ["Marcus balancea su brazo izquierdo señalando el lanzamiento de un misil. Cuando el misil es lanzado, aparecerá un texto amarillo diciendo que una bala ha caído del techo. Los jugadores deben asignar 2 personajes con comandos fuertes para comenzar a buscar inmediatamente el misil y destruirlo usando solo comandos y habilidades activas."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["Using [Force] Drain is also possible."],
                                        es: ["Usar [Force] Drenado también es posible."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                methaneorbs: {
                                    vid: {
                                        src: "/images/mechs/246me.mp4"
                                    },
                                    name: { en: "Methane Orbs", es: "Orbes de Metano", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    forcedat: { en: "Every minute more or less", es: "Cada minuto más o menos", kr: "", jp: "", br: "" },
                                    description: {
                                        en: ["Marcus swings its left arm signaling to fire a bunch of methane orbs at randomly selected players (up to 3). The randomly selected players will be surrounded by a giant green marker. After a short delay, the orb will collide with the marker, provoking an explosion that releases 2 waves of Methane Orbs."],
                                        es: ["Marcus balancea su brazo izquierdo señalando el disparo de un montón de orbes de metano a jugadores seleccionados aleatoriamente (hasta 3). Los jugadores seleccionados aleatoriamente estarán rodeados por un marcador verde gigante. Después de un breve retraso, el orbe chocará con el marcador, provocando una explosión que libera 2 oleadas de Orbes de Metano."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                giantmethaneorb: {
                                    vid: {
                                        src: "/images/mechs/246gi.mp4"
                                    },
                                    name: { en: "Giant Methane Orb", es: "Orbe de Metano Gigante", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    forcedat: { en: "Every 1 minute and 30 seconds", es: "Cada 1 minuto y 30 segundos", kr: "", jp: "", br: "" },
                                    heal: "20x",
                                    description: {
                                        en: ["Marcus jumps to the right side of the arena and summons a large, pulsing methane orb. Parry the orb whenever it flashes.", "This orb flashes differently to how Marcus' flash works: When its blue, it will flash blue on its 6th pulse. When its red, it will travel faster and will flash on the 4th pulse. When its Yellow, it will travel the fastest and will flash on the 2nd pulse.", "After each successful parry, the orb will back down and continue moving. After being parried 4 times, it will dispel."],
                                        es: ["Marcus salta al lado derecho de la arena e invoca un gran orbe de metano pulsante. Haz parry al orbe cuando parpadee.", "Este orbe parpadea de manera diferente a como funciona el parpadeo de Marcus: Cuando es azul, parpadeará azul en su 6to pulso. Cuando es rojo, viajará más rápido y parpadeará en el 4to pulso. Cuando es amarillo, viajará lo más rápido y parpadeará en el 2do pulso.", "Después de cada parry exitoso, el orbe retrocederá y continuará moviéndose. Después de ser desviado (parry) 4 veces, se disipará."],
                                        kr: "", jp: "", br: ""
                                    },
                                    note: {
                                        en: ["After Parrying the Orb, the Player that parried will receive 'Parry Restriction' Debuff for 15s.", "Failing to stop the methane orb from reaching the other side will result in it exploding, dealing lethal damage."],
                                        es: ["Después de hacer Parry al Orbe, el Jugador que lo desvió recibirá la Desventaja 'Restricción de Parry' durante 15s.", "No lograr detener el orbe de metano para que llegue al otro lado resultará en su explosión, infligiendo daño letal."],
                                        kr: "", jp: "", br: ""
                                    },
                                    parryrestriction: {
                                        ico: {
                                            icoBlock: true,
                                            ico: [
                                                { 
                                                    src: "/images/mechs/2461debuff2.webp", 
                                                    alt: {
                                                        en: "Parry becomes unavailable for a short period.",
                                                        es: "El Parry se vuelve no disponible por un corto período."
                                                    },
                                                    captionType: "quote" 
                                                },
                                            ]
                                        },
                                        name: { en: "Parry Restriction", es: "Restricción de Parry", kr: "", jp: "", br: "" },
                                        derivationClass: "derivation-red",
                                        description: {
                                            en: ["Parry becomes unavailable for a short period."],
                                            es: ["El Parry se vuelve no disponible por un corto período."],
                                            kr: "", jp: "", br: ""
                                        }
                                    }
                                },
                                parrydischarge: {
                                    vid: {
                                        src: "/images/mechs/246pa.mp4"
                                    },
                                    name: { en: "Parry Discharge", es: "Descarga de Parry", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Every 4 minutes", es: "Cada 4 minutos", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    inv: true,
                                    description: {
                                        en: ["Marcus jumps to the center of the map and begins charging. After a brief delay, he flashes and slams down. Players must parry this slam to absorb his charged energy, which inflicts <Parry Restriction>. The absorbed energy locks in place after 5 seconds and explodes shortly after, meaning the parrying player must quickly deposit it away from the group. Marcus repeats this slam 6 times, requiring each player to take turns parrying exactly once.", "During this mechanic, Marcus' yellow flash changes: players must wait for 4 pulses and parry precisely on the 5th pulse."],
                                        es: ["Marcus salta al centro del mapa y comienza a cargar. Después de un breve retraso, parpadea y golpea el suelo. Los jugadores deben hacer parry a este golpe para absorber su energía cargada, lo que inflige <Restricción de Parry>. La energía absorbida se fija en su lugar después de 5 segundos y explota poco después, lo que significa que el jugador que hizo parry debe depositarla rápidamente lejos del grupo. Marcus repite este golpe 6 veces, requiriendo que cada jugador se turne para hacer parry exactamente una vez.", "Durante esta mecánica, el parpadeo amarillo de Marcus cambia: los jugadores deben esperar 4 pulsos y hacer parry precisamente en el 5to pulso."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            },
                            forcedmechs: {
                                worthinesstest: {
                                    vid: {
                                        src: "/images/mechs/246wo.mp4"
                                    },
                                    name: { en: "Worthiness Test", es: "Prueba de Dignidad", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced at 200x", es: "Forzado en 200x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    inv: true,
                                    description: {
                                        en: ["Marcus teleports away. Meanwhile, all players are teleported to random locations and are inflicted with <Target Specified>. Marcus will then teleport to each player one by one counterclockwise, and start charging a punch. Parrying the punch will grant a shield. After Marcus is done punching all the players. He will stomp and instantly kill every player who isn't shielded."],
                                        es: ["Marcus se teletransporta lejos. Mientras tanto, todos los jugadores son teletransportados a ubicaciones aleatorias y reciben <Objetivo Especificado>. Marcus se teletransportará a cada jugador uno por uno en sentido antihorario, y comenzará a cargar un puñetazo. Hacer parry al puñetazo otorgará un escudo. Después de que Marcus termine de golpear a todos los jugadores, pisará y matará instantáneamente a cada jugador que no esté protegido."],
                                        kr: "", jp: "", br: ""
                                    }
                                },
                                finalstruggle: {
                                    vid: {
                                        src: "/images/mechs/246fi.mp4"
                                    },
                                    name: { en: "Final Struggle", es: "Lucha Final", kr: "", jp: "", br: "" },
                                    forcedat: { en: "Forced at 5x", es: "Forzado en 5x", kr: "", jp: "", br: "" },
                                    iframe: true,
                                    unavoidable: true,
                                    description: {
                                        en: ["Marcus teleports away as 4 devices spawn evenly distributed across the map. Each device displays either one or two glowing orange squares, which indicate the minimum number of players required to parry simultaneously. After a moderate delay, Marcus teleports to a random device to strike it. Each time Marcus' attack is parried successfully turns 1 of the device's squares green and grants the entire party 1 stack of 'Gravitational Plasticity'. Once Marcus finishes targeting all 4 devices, an instant wipe will be triggered if any of the device's squares remains orange."],
                                        es: ["Marcus se teletransporta lejos mientras 4 dispositivos aparecen distribuidos uniformemente por el mapa. Cada dispositivo muestra uno o dos cuadrados naranjas brillantes, que indican el número mínimo de jugadores requeridos para hacer parry simultáneamente. Después de un retraso moderado, Marcus se teletransporta a un dispositivo aleatorio para golpearlo. Cada vez que el ataque de Marcus es desviado (parry) exitosamente, 1 de los cuadrados del dispositivo se vuelve verde y otorga a todo el grupo 1 acumulación de 'Plasticidad Gravitacional'. Una vez que Marcus termina de apuntar a los 4 dispositivos, se activará un wipe si alguno de los cuadrados de los dispositivos permanece naranja."],
                                        kr: "", jp: "", br: ""
                                    }
                                }
                            }
                        }
                    }
                },
                cartridge: {
                    title: {
                        en: "Cartridge System", "es": "Sistema de Cartuchos", kr: "카트리지 시스템", jp: "カートリッジシステム", br: "Sistema de Cartuchos"
                    },
                    img: {
                        primary: [
                            { src: "/images/cartridge.png", alt: "Cartridge UI in game."}
                        ]
                    },
                    content: {
                        en: ["Cartridge System is a system introduced alongside Nebulon Suit Armor, it can be accessed through Dungeon List's Nebulon Raid Reward List, on the Cartridge Collection section (for some reason).","Cartridges are dropped after clearing Nebulon Raid dungeons for the first time in a week.","Obtaining any cartridge will automatically add it to the collection, any duplicate will be automatically scrapped and converted to Cartridge Scrap Points.","All cartridges start at level 1 upon obtainment, using a fixed amount of Cartridge Scrap Points and ED increases the level of a cartridge of your choice via NPC T-Tree Almighty.","1 Cartridge can be equipped per armor piece, and they cannot be repeated (cannot use the same cartridge twice).","Characters can only hold up to 50,000 Cartridge Scrap Points at a time.","@@warn:^Cartridges and Cartridge Levels are character-wide, meaning upgrades and unlocks won't work for alt characters, unless you unlock those for them too. Nebulon Suit Armor cannot be shared through bank if at least 1 cartridge is socketed. Cartridges sockets can be removed for free.^@@"]
                    },
                    table: {
                        title: {
                            en: "Growth Cost"
                        },
                        important: true,
                        columns: [
                            { key: 'stage',            label: 'Stage' },
                            { key: 'hyperED',          label: 'ED' },
                            { key: 'hyperPoints',      label: 'Points' },

                        ],
                        rows: [
                            { stage: '1>2',    hyperED: '10,000,000\n20,000,000 (Hyper Cartridge)', hyperPoints: '100\n200 (Hyper Cartridge)'},
                            { stage: '2>3',    hyperED: '25,000,000\n50,000,000 (Hyper Cartridge)', hyperPoints: '300\n600 (Hyper Cartridge)'},
                            { stage: '3>4',    hyperED: '65,000,000\n130,000,000 (Hyper Cartridge)', hyperPoints: '5,000\n1,000 (Hyper Cartridge)'},
                            { stage: '4>5',    hyperED: '200,000,000\n400,000,000 (Hyper Cartridge)', hyperPoints: '700\n1,400 (Hyper Cartridge)'},
                            { stage: '5>MAX',  hyperED: '450,000,000\n900,000,000 (Hyper Cartridge)', hyperPoints: '1,100\n2,200 (Hyper Cartridge)'}
                        ]
                    },
                    table_2: {
                        title: {
                            en: "Stats per Cartridge"
                        },
                        important: true,
                        columns: [
                            { key: 'category', labelKey: 'Category', cellId: 'col-category'},
                            { key: 'name',     labelKey: 'Name', cellId: 'col-name'},
                            { key: 'options',  labelKey: 'Stats', cellId: 'col-options'}
                        ],
                        rows: [
                            // --- Hyper (7 rows) ---
                            { category: 'Hyper', categoryRowspan: 6,
                            name: 'Hyper Cartridge [Amplify]',
                            options: 'Upon using a skill enhanced by the Transcendence Slot buff, restores @@info:[25/40/55/70/85/100] MP@@ per sec. for 5 sec.\n@@mute:(Cooldown: 10 sec.)@@\nUpon using a skill enhanced by the Transcendence Slot buff, does not consume Special Resources for @@info:[1/2/3/4/5/6] sec.@@\n@@mute:(Cooldown: 10 sec.)@@'
                            },
                            { categoryHidden: true,
                            name: 'Hyper Cartridge [Overflow]',
                            options: ["All Skill Damage Increase when under the effect of Fighter Potion +@@info:[0.5%/1%/1.5%/2%/2.5%/3%]@@\nDamage Reduction Increase when under the effect of Stone Apple/Giant Stone Apple +@@info:[0.5%/1%/1.5%/2%/2.5%/3%]@@\nAction Speed Increase when under the effect of Twister Apple/Twister Andromeda Apple +@@info:[0.5%/1%/1.5%/2%/2.5%/3%]@@"]
                            },
                            { categoryHidden: true, name: 'Hyper Cartridge [Tactical]',   
                                options: 'Normal Monster Damage Increase +@@info:[1.5%/2%/2.5%/3%/4%/5%]@@\nIf no party members are present, defeating a monster increases Boss Damage by @@info:0.5%@@ for 30 sec. (Can stack up to @@info:[3/6/9/12/15/20]@@ times)' },
                            { categoryHidden: true, name: 'Hyper Cartridge [Accelerate]', 
                                options: '@@info:30%@@ chance to reduce Special Active Skill Cooldown when using a Special Active Skill by @@info:[1%/1.5%/2%/2.5%/3%/5%]@@ @@mute:(Reactivation Cooldown:@@@@info: [10/9/8/7/5/4] @@@@mute:sec.)@@' },
                            { categoryHidden: true, name: 'Hyper Cartridge [Mutate]',    
                                options: 'Polarize @@danger:-10%@@\nHyper Adaptation @@info:+[0.5%/1%/1.5%/2%/3%/4%]@@' },
                            { categoryHidden: true, name: 'Hyper Cartridge [Supply]',     
                                options: 'When a Support character uses a Special Active Skill, there is a @@info:50%@@ chance to grant a buff to self that accelerates Special Active Skill Cooldown by @@info:1.2x@@ for 5 sec. @@mute:(Reactivation Cooldown:@@@@info: [40/35/30/25/20/12] @@@@mute:sec.)@@\n Amplify Received Damage Reduced @@danger:(Does Not Stack)@@ buffs granted to allies by Support Characters by @@info:[0.5%/1%/1.5%/2%/2.5%/3%]@@' },

                            // --- Support (3 rows) ---
                            { category: 'Support', categoryRowspan: 3,
                            name: 'Support Cartridge Type - I',
                            options: 'Amplify Physical/Magical Attack Increased @@danger:(Does Not Stack)@@ buffs granted to allies by Support Characters by @@info:[0.5%/1%/1.5%/2%/2.5%/3%]@@'
                            },
                            { categoryHidden: true, name: 'Support Cartridge Type - II',  
                                options: 'Amplify All Skill Damage Increased @@danger:(Does Not Stack)@@ buffs granted to allies by Support Characters by @@info:[0.5%/1%/1.5%/2%/2.5%/3%]@@' },
                            { categoryHidden: true, name: 'Support Cartridge Type - III', 
                                options: 'Amplify Action Speed Increased @@danger:(Does Not Stack)@@ buffs granted to allies by Support Characters by @@info:[0.5%/1%/1.5%/2%/2.5%/3%]@@' },

                            // --- Battle (5 rows) ---
                            { category: 'Battle', categoryRowspan: 5,
                            name: 'Battle Cartridge Type - I',
                            options: 'Continuous Damage @@info:+ (0.5%/1%/1.5%/2%/2.5%/3%)@@'
                            },
                            { categoryHidden: true, name: 'Battle Cartridge Type - II',  options: 'All Skill Damage @@info:+ (0.5%/1%/1.5%/2%/2.5%/3%)@@' },
                            { categoryHidden: true, name: 'Battle Cartridge Type - III', options: 'Active, Tenacity, Strength, Bravery Skill Damage Increase @@info:+ (0.5%/1%/1.5%/2%/2.5%/3%)@@' },
                            { categoryHidden: true, name: 'Battle Cartridge Type - IV',  options: 'Critical Damage Increase @@info:+ (0.5%/1%/1.5%/2%/2.5%/3%)@@' },
                            { categoryHidden: true, name: 'Battle Cartridge Type - V',   options: 'Damage to Bosses @@info:+ (0.5%/1%/1.5%/2%/2.5%/3%)@@' },

                            // --- Classic (5 rows) ---
                            { category: 'Classic', categoryRowspan: 5,
                            name: 'Classic Cartridge Type - I',
                            options: 'Polarize @@info:+ (0.5%/1%/1.5%/2%/2.5%/3%)@@'
                            },
                            { categoryHidden: true, name: 'Classic Cartridge Type - II',  options: 'All Skill Cooldown Decrease @@info:+ (0.5%/1%/1.5%/2%/2.5%/3%)@@ @@mute:(excluding Bond skills)@@' },
                            { categoryHidden: true, name: 'Classic Cartridge Type - III', options: 'Action Speed @@info:+ (0.5%/1%/1.5%/2%/2.5%/3%)@@' },
                            { categoryHidden: true, name: 'Classic Cartridge Type - IV',  options: 'EXP @@success:+ (2%/4%/6%/8%/10%/15%)@@' },
                            { categoryHidden: true, name: 'Classic Cartridge Type - V',   options: 'Item Drop Rate @@success:+ (2%/4%/6%/8%/10%/15%)@@' }
                        ]
                    }
                }
            }
        },
        guides: {
            htd: {
                title: {
                    en: 'How to DPS', es: 'Cómo hacer DPS', kr: 'DPS하는 방법', jp: 'DPSのやり方', br: 'Como fazer DPS'
                },
                intro: {
                    en: [
                        "DPSing is about properly managing the resources you're given to maximize your damage output. This guide serves to tell what you can do to do so."
                    ]
                },
                sections: {
                    gear: {
                        title: { en: '1. Gear' },
                        description: {
                            en: [
                                "Assuming you've properly followed the guides relevant to your progression stage, we won't be detailing this since it's technically already been covered, except for a few exceptions."
                            ]
                        },
                        accessories: {
                            title: { en: '1.1 Accessories' },
                            description: {
                                en: [
                                    "There are a couple of non-raid accessories that you must get in order to boost your DPSing, them being:",
                                    "{{https://cobodex.eu/en/item/30657|Baryon’s Fur|external}} (Later replaced by {{https://cobodex.eu/en/item/30871|Elite Glitter’s Faceguard|external}})","This accessory gives Adaptation and Multiplicative All Skill Damage, which by itself is already a great addition, but since Multiplicative in dungeon is treated as the product of all Multiplicative sources, it gets further boosted during party play (due to Buff – All Skill Damage and other sources).",
                                    "{{https://cobodex.eu/en/item/30610|Code of Honor|external}} / {{https://cobodex.eu/en/item/30658|Engine Cooling System|external}} (Later replaced by {{https://cobodex.eu/en/item?search=Mandala|Spirit Lord's Mandala|external}})","These accessories give %DMG to enemies with less/more than 50% HP (in the case of mandala its dmg to enemies with less than 100% HP). Since this stat is somewhat pure, the damage increase given is high, the only downside to this is needing to swap between the 2 accessories once the enemy falls below 50% HP, since forgetting about it makes you lose damage.",
                                    "{{https://cobodex.eu/en/item/30644|Complete Energy Conversion Ring|external}} (Later replaced by {{https://cobodex.eu/en/item/30870|Fragment of the Mirror World|external}})","This accessory gives Attack Power, 1% per debuff, up to 3% (2 per debuff, max 4% for Fragment of the Mirror World). It doesn’t give much attack but it’s still something you eventually want to get since Attack Power is a good stat and will most of the times be the most pure (most pure = highest output increasing stat)."
                                ]
                            }
                        }
                    },
                    class: {
                        title: { en: '2. Class' },
                        skill_set: {
                            title: { en: '2.1 Skill Set' },
                            description: {
                                en: [
                                    "Almost if not all characters have buffs and debuff skills on their skill bar, which have different effects such as increasing your stats or decreasing target’s defense, etc. These types of buffs can be seen on your buff list and debuffs can be seen below the Boss HP bar (sadly, as of now, it only works on raid bosses)."
                                ]
                            }
                        },
                        rotation: {
                            title: { en: '2.2 Rotation' },
                            description: {
                                en: [
                                    "Each character has a rotation, which means the order on which they press their skills to maximize their damage while properly taking care of their buffing/debuffing skills. Check guides of your character on places like {{https://cobodex.eu|CoboDex|external}} to know how your rotation goes and what skills you should use."
                                ]
                            }
                        },
                        positioning: {
                            title: { en: '2.3 Positioning' },
                            description: {
                                en: [
                                    "Each skill has a different hitbox, some are small or track enemies, which means it doesn’t matter much how you position as long as you hit, but large skills can do more or less damage depending on how far you are from the boss. Testing where the skill does more damage is essential to maximizing the output of each skill."
                                ]
                            }
                        },
                        variations: {
                            title: { en: '2.4 Variations' },
                            description: {
                                en: [
                                    "As aforementioned, Skill performance can vary depending on the proportions of each boss, so the “Best skill” can be different on some bosses than others, this also applies for Mod Skills, so checking the performance of each skill on different sizes is a key factor."
                                ]
                            }
                        }
                    },
                    title_swapping: {
                        title: { en: '3. Title Swapping' },
                        description: {
                            en: [
                                "The mechanic of title swapping consists of using more than one title during play, using the swap button (which doesn’t come binded to anything at first so you need to bind it yourself in-game).",
                                "There are different types of titles on the game, them being Main, Skill Affecting, Boost, Resurrection, and Support, each having different tiers depending on the progression stage you’re in.",
                                "<p>&nbsp;<p>@@warn:Main Titles@@","The ones that provide the most consistent damage output. You should default to if not using the others. These titles (from older to newer) are:","{{https://cobodex.eu/en/title/1420|Pierce the Heavens|external}} > {{https://cobodex.eu/en/title/1820|Survival of the Cold|external}} > {{https://cobodex.eu/en/title/2060|Black and White|external}} > {{https://cobodex.eu/en/title/2210|Natural Flow|external}} > {{https://cobodex.eu/en/title/2350|Dogma|external}}",
                                "<p>&nbsp;<p>@@warn:Skill Affecting titles@@","Situational titles that are only used only certain conditions. Them being:","{{https://cobodex.eu/en/title/2050|Night Parade of the White-Ghost|external}}: Allows you to use a skill without putting it into cooldown once every 25 seconds.","{{https://cobodex.eu/en/title/1840|The Setting Sun|external}}: Allows you to decrease the cooldown of all your skills by 30% after awakening while having the title on, useful for when all your useful skills are on cooldown.",
                                "<p>&nbsp;<p>@@warn:Boost titles@@","They provide buffs to increase DPS permanently by increasing your All Damage and All Speed (Movement, Jump and Cast Speed) by awakening with the title on, only stripped after death or after the dungeon ends. They are basically only used at the beginning of the dungeon or if you die mid dungeon. These titles (from older to newer) are:","{{https://cobodex.eu/en/title/1470|Guardian of Elrianode|external}} > {{https://cobodex.eu/en/title/2160|Freed Shadow|external}} > {{https://cobodex.eu/en/title/2320|Concerto|external}} > {{https://cobodex.eu/en/title/2420|Overpower|external}}","@@mute:(Note: Guardian of Elrianode and Freed Shadow have the same dmg increase effect, the benefit of freed shadow is only the resurrection effect.)@@",
                                "<p>&nbsp;<p>@@warn:Res. titles@@"," These don’t really affect your DPS perse, but they’re still important to it since they can save you of lethal hits (unless the unavoidable death debuff is present), essentially making you able to neglect certain mechanics to dedicate that time to DPS. Relevant ones are:","{{https://cobodex.eu/en/title/2050|Night Parade of the White-Ghost|external}} - {{https://cobodex.eu/en/title/2160|Freed Shadow|external}} - {{https://cobodex.eu/en/title/2320|Concerto|external}} - {{https://cobodex.eu/en/title/2420|Overpower|external}} - {{https://cobodex.eu/en/title/2250|Attack of the Steel Machines|external}}",
                                "<p>&nbsp;<p>@@warn:Support titles@@ are those that temporarily buffs self/allies or debuffs enemies. These titles (from older to newer) are:","{{https://cobodex.eu/en/title/2110|Festival|external}} / {{https://cobodex.eu/en/title/690|Reaper|external}} / {{https://cobodex.eu/en/title/2200|King of Abyss|external}} > {{https://cobodex.eu/en/title/2250|Attack of the Steel Machines|external}}"
                            ]
                        }
                    },
                    outsource: {
                        title: { en: '4. Outsource Buff / Debuffs' },
                        description: {
                            en: [
                                "This refers to buffs and debuffs that are related to accessories, items, etc.",
                                "- @@success:Wind Orb@@: Consumable with 30s CD that lowers the target’s defense by 50% for 15s.",
                                "- @@success:Abyssal Incense / Book of Fate@@: Raid Accessory with a debuff that lasts 30s (cannot be reapplied until the debuff ends) and lowers the target’s defense by 15%",
                                "- @@success:Green Exascale effect@@: Usually the support has this, once activated, it grants the capacity to reset Skill CD for skills in Transcendence Slot 5 times, It provides a great damage boost."
                            ]
                        }
                    },
                    pet: {
                        title: { en: '5. Pet' },
                        description: {
                            en: [
                                "Pets also give stats that can further increase DPS: Giving extra Crit/Maxi, Attack Power and Max MP.","The best free to play (from worse to best) Pets are Mellow > Recluse / Annihilator"
                            ]
                        },
                        encouragement: {
                            title: { en: '5.1 Encouragement' },
                            description: {
                                en: [
                                    "Feeding your pet increases it’s Hunger and Affinity. After reaching 40% Hunger, @@info:Pet Encouragement@@ is activated, which periodically increases your defensive stats and Crit/Maxi, it’s not 100% sustainable though. The values given by encouragement are increased by Affinity%.",
                                    "Feeding Pet through Growth system gives Pet Growth Points. After reaching 3000 Growth Points, @@info:Special Encouragement@@ is unlocked, this can give 1 out of 3 effects:","- 50% HP/MP Recovery","- 5% Attack Power", "- All Skill Cooldown Reset.","The effect given is random unless you buy the premium item Pet consumable Slot Upgrade, which allows you to set the activation method and the effect it gives, this is also affected by Affinity%.",
                                    "Encouragement Lasts 24s (36s with 1000 Patience Growth Points) and has a 180s cooldown (93s with 15% CD Gem and 1000 Cheer Growth Points), while Special Encouragement lasts 30s (45s with 1000 Patience Growth Points) and has a 90s CD (46s with 15% CDR Gem and 1000 Cheer Growth Points), this can be reduced via Growth Points and Pet Skill Gems."
                                ]
                            }
                        }
                    },
                    customization: {
                        title: { en: '6. Customization' },
                        description: {
                            en: [
                                "The Customization system can increase your DPS by a bit, having Skill Cut-ins and Awakening Effects (you can get those via Event dungeons, or buying them off Item Mall) for a total of 5% Specific Tier Skill Damage. Additionally, you can also buy @@info:Ariel’s Pass@@ off Item Mall for the Mark, which gives 3% Hyper Adaptation."
                            ]
                        }
                    },
                    artifact: {
                        title: { en: '7. Mirror Del Artifact Activation' },
                        description: {
                            en: [
                                "Activating Artifact Skill at the correct moment can be a good DPS boost too, specially if you have 3 counts and good effects already. The best moment to activate it can depend on the boss. If you do the dungeon fast enough, it’s best to seek for the moment where you are least interrupted by HP thresholds, otherwise, If it’s a dungeon you take long in, it’s best to consume most if not all the activation counts on the phase where you damage the most. It’s still important to keep thresholds and timers in mind, as activating it right before a timed mech happens will likely waste the count."
                            ]
                        }
                    },
                    timers: {
                        title: { en: '8. Timers' },
                        description: {
                            en: [
                                "These include the aforementioned skill buffs and other equipment related buffs.",
                                "{{https://cobodex.eu/en/item/30686|Maestro Halo|external}}: 300s Timer; This is important to take in mind, if Maestro Halo Timer is ending, you need to ensure it won’t end during Green Exascale effect or you will lose damage. This can be done by removing the accessory and reequipping it to deactivate the effect and then reactivate it manually.",
                                "@@success:Atma of Flow Set Effect@@ (If applicable): 60s Timer; Same case as Maestro Halo. If you unequip or swap to a different set, you'll gain a 30s debuff that prevents you from receiving any atma set effect.",
                            ]
                        }
                    }
                }
            } 
        }
    },
}
