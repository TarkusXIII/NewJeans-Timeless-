/* =========================================================
   TIME WITH NEWJEANS — SCRIPT PRINCIPAL (WALLPAPER ENGINE)
   ========================================================= */

(function () {
    "use strict";

    /* =========================================================
       1. INTEGRANTES POWERPUFF (COM FALLBACK SVG TRANSPARENTE)
       ========================================================= */
    const POWERPUFF_MEMBERS = [
        { id: "minji",    name: "Minji",    color: "#56b4f9", image: "Fundos/powerpuff/powerpuff-01.png" },
        { id: "haerin",   name: "Haerin",   color: "#7ce39b", image: "Fundos/powerpuff/powerpuff-02.png" },
        { id: "hanni",    name: "Hanni",    color: "#f598b4", image: "Fundos/powerpuff/powerpuff-03.png" },
        { id: "danielle", name: "Danielle", color: "#f7d560", image: "Fundos/powerpuff/powerpuff-04.png" },
        { id: "hyein",    name: "Hyein",    color: "#b79cff", image: "Fundos/powerpuff/powerpuff-05.png" }
    ];

    /**
     * Gera um SVG inline transparente de apoio caso o PNG local ainda não exista na pasta.
     */
    function getPowerpuffFallbackUri(memberId) {
        const svgs = {
            minji: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M22 46C20 22 48 10 74 14C100 18 110 42 104 72L94 64L88 78L72 68L58 84L42 74L24 80Z" fill="#151722" stroke="#111" stroke-width="3.5"/><path d="M36 74L20 100L30 108L46 84Z" fill="#56b4f9" stroke="#111" stroke-width="3.5"/><path d="M22 97L15 108L26 113L33 102Z" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="18" cy="110" rx="8" ry="6" transform="rotate(-30 18 110)" fill="#111"/><ellipse cx="64" cy="48" rx="34" ry="27" fill="#ffd9c4" stroke="#111" stroke-width="3.8"/><path d="M30 44C32 16 94 14 98 44L86 44L78 30L68 44L56 44L63 26L51 44Z" fill="#151722" stroke="#111" stroke-width="3"/><ellipse cx="52" cy="52" rx="13" ry="14" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="54" cy="52" rx="9" ry="10.5" fill="#56b4f9"/><ellipse cx="55" cy="52" rx="6" ry="7" fill="#111"/><circle cx="51" cy="47" r="3.4" fill="#fff"/><ellipse cx="83" cy="50" rx="12" ry="13" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="81" cy="51" rx="8.5" ry="9.5" fill="#56b4f9"/><ellipse cx="80" cy="51" rx="5.5" ry="6.5" fill="#111"/><circle cx="77" cy="46" r="3" fill="#fff"/><path d="M64 62Q69 67 74 61" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/></svg>`,
            haerin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M34 30L44 8L58 26Z" fill="none" stroke="#151722" stroke-width="4"/><path d="M84 32L102 18L98 44Z" fill="none" stroke="#151722" stroke-width="4"/><path d="M26 42C24 22 98 20 102 52L106 88L88 86L82 96L20 82Z" fill="#f5a542" stroke="#111" stroke-width="3.5"/><path d="M36 74L22 98L33 106L48 84Z" fill="#7ce39b" stroke="#111" stroke-width="3.5"/><path d="M23 96L15 107L26 112L34 101Z" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="19" cy="109" rx="8" ry="6" transform="rotate(-30 19 109)" fill="#111"/><ellipse cx="64" cy="50" rx="34" ry="26" fill="#ffd9c4" stroke="#111" stroke-width="3.8"/><path d="M31 44C32 18 96 18 98 44L88 41L82 32L76 41L66 40L60 30L53 40L42 32L36 42Z" fill="#f5a542" stroke="#111" stroke-width="3"/><ellipse cx="52" cy="53" rx="13" ry="13" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="53" cy="55" rx="8" ry="8.5" fill="#63b84d"/><ellipse cx="53" cy="55" rx="5" ry="5.5" fill="#111"/><circle cx="50" cy="51" r="2.8" fill="#fff"/><ellipse cx="83" cy="52" rx="12" ry="12" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="82" cy="54" rx="7.5" ry="8" fill="#63b84d"/><ellipse cx="82" cy="54" rx="4.5" ry="5" fill="#111"/><circle cx="79" cy="50" r="2.6" fill="#fff"/><path d="M62 63Q70 72 75 63Z" fill="#b84b66" stroke="#111" stroke-width="2.6"/></svg>`,
            hanni: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M36 30C16 32 10 66 20 84C26 70 32 56 38 46Z" fill="#b142aa" stroke="#111" stroke-width="3.5"/><path d="M88 30C110 34 114 68 100 84C96 70 92 56 84 48Z" fill="#b142aa" stroke="#111" stroke-width="3.5"/><path d="M40 76L26 98L36 106L52 84Z" fill="#f598b4" stroke="#111" stroke-width="3.5"/><path d="M27 97L20 107L30 112L37 102Z" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="23" cy="109" rx="7.5" ry="5.5" transform="rotate(-28 23 109)" fill="#111"/><ellipse cx="64" cy="52" rx="32" ry="25" fill="#ffd9c4" stroke="#111" stroke-width="3.8"/><path d="M33 44C34 22 94 22 96 44L86 43L78 34L70 43L62 34L54 43L44 35L39 44Z" fill="#b142aa" stroke="#111" stroke-width="3"/><ellipse cx="52" cy="55" rx="12" ry="13" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="54" cy="55" rx="8.5" ry="9.5" fill="#f05da4"/><ellipse cx="55" cy="55" rx="5.5" ry="6.5" fill="#111"/><circle cx="51" cy="50" r="3" fill="#fff"/><ellipse cx="81" cy="54" rx="11.5" ry="12.5" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="79" cy="54" rx="8" ry="9" fill="#f05da4"/><ellipse cx="78" cy="54" rx="5.2" ry="6" fill="#111"/><circle cx="75" cy="49" r="2.8" fill="#fff"/><path d="M62 64Q67 72 72 64Z" fill="#b84b66" stroke="#111" stroke-width="2.4"/></svg>`,
            danielle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="30" cy="28" r="16" fill="#151722" stroke="#111" stroke-width="3.5"/><circle cx="96" cy="30" r="15" fill="#151722" stroke="#111" stroke-width="3.5"/><path d="M38 74L24 98L35 106L50 84Z" fill="#f7d560" stroke="#111" stroke-width="3.5"/><path d="M25 97L18 107L28 112L35 102Z" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="21" cy="109" rx="8" ry="6" transform="rotate(-28 21 109)" fill="#111"/><ellipse cx="64" cy="50" rx="34" ry="27" fill="#ffd9c4" stroke="#111" stroke-width="3.8"/><path d="M30 44C32 16 94 14 98 44L84 40L66 28L46 40Z" fill="#151722" stroke="#111" stroke-width="3"/><ellipse cx="52" cy="52" rx="13.5" ry="14.5" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="54" cy="52" rx="9.5" ry="10.5" fill="#f7d560"/><ellipse cx="55" cy="52" rx="6.5" ry="7.5" fill="#111"/><circle cx="51" cy="46" r="3.6" fill="#fff"/><ellipse cx="83" cy="50" rx="12" ry="13" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="81" cy="51" rx="8.5" ry="9.5" fill="#f7d560"/><ellipse cx="80" cy="51" rx="5.8" ry="6.8" fill="#111"/><circle cx="77" cy="45" r="3.2" fill="#fff"/><path d="M62 63Q67 69 72 62" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/></svg>`,
            hyein: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M34 38C20 34 16 70 22 92L38 80L48 92L62 78L78 90C90 76 92 48 80 30C64 10 42 18 34 38Z" fill="#f47b2a" stroke="#111" stroke-width="3.5"/><ellipse cx="58" cy="14" rx="7" ry="5" transform="rotate(-20 58 14)" fill="#78c8f7" stroke="#111" stroke-width="2.5"/><ellipse cx="67" cy="14" rx="6" ry="4.5" transform="rotate(20 67 14)" fill="#78c8f7" stroke="#111" stroke-width="2.5"/><path d="M40 74L26 98L36 106L52 84Z" fill="#b79cff" stroke="#111" stroke-width="3.5"/><path d="M27 97L20 107L30 112L37 102Z" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="23" cy="109" rx="8" ry="6" transform="rotate(-28 23 109)" fill="#111"/><ellipse cx="66" cy="50" rx="32" ry="26" fill="#ffd9c4" stroke="#111" stroke-width="3.8"/><path d="M35 44C36 20 96 18 98 44L86 43L78 33L70 43L62 33L54 43L44 34L38 44Z" fill="#f47b2a" stroke="#111" stroke-width="3"/><ellipse cx="55" cy="52" rx="12.5" ry="13.5" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="57" cy="52" rx="8.8" ry="9.8" fill="#9c7ae8"/><ellipse cx="58" cy="52" rx="5.8" ry="6.8" fill="#111"/><circle cx="54" cy="47" r="3.2" fill="#fff"/><ellipse cx="84" cy="51" rx="11.5" ry="12.5" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="82" cy="51" rx="8" ry="9" fill="#9c7ae8"/><ellipse cx="81" cy="51" rx="5.2" ry="6" fill="#111"/><circle cx="78" cy="46" r="2.8" fill="#fff"/><path d="M65 62Q70 67 75 61" fill="none" stroke="#111" stroke-width="2.8" stroke-linecap="round"/></svg>`
        };
        return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgs[memberId] || svgs.minji)}`;
    }

    const failedMembers = new Set();

    /**
     * Associa a ilustração PNG transparente da integrante com cache de fallback em SVG.
     */
    function bindPowerpuff(imgEl, memberIndex) {
        if (!imgEl) return;
        const member = POWERPUFF_MEMBERS[memberIndex] || POWERPUFF_MEMBERS[0];
        const fallback = getPowerpuffFallbackUri(member.id);
        imgEl.dataset.memberId = member.id;
        if (failedMembers.has(member.id)) {
            imgEl.onerror = null;
            imgEl.src = fallback;
            return;
        }
        imgEl.onerror = () => {
            if (imgEl.dataset.memberId !== member.id) return;
            failedMembers.add(member.id);
            imgEl.onerror = null;
            imgEl.src = fallback;
        };
        imgEl.src = encodeURI(member.image);
    }

    /* =========================================================
       2. CATÁLOGO (9 ITENS) COM TÍTULOS DUAL-TONE & TIPOGRAFIA
       ========================================================= */
    const WALLPAPERS = [
        {
            src: "Fundos/Attention.webm",
            type: "clip",
            title: "Attention",
            titleParts: [["Attention", "#a8f26a"]],
            subtitle: "1st EP · New Jeans",
            year: "2022",
            memberIndex: 0,
            accent: "#88ec3a",
            fontStyle: "modern-clean",
            introStyle: "attention-mixed",
            attentionGlyphs: [
                ["A", "att-f-genty",   -4,  2, 1.04, "-0.06em"],
                ["t", "att-f-sans",     0, -2, 0.96, "-0.04em"],
                ["t", "att-f-pixel",    0,  1, 1.00, "-0.03em"],
                ["e", "att-f-fairfax", -2, -2, 1.02, "-0.05em"],
                ["n", "att-f-sans",     0,  1, 0.96, "-0.03em"],
                ["t", "att-f-brush",    3, -1, 1.00, "-0.04em"],
                ["i", "att-f-bello",    4,  1, 1.02, "-0.05em"],
                ["o", "att-f-sans",     0,  0, 0.94, "-0.03em"],
                ["n", "att-f-pixel",    0,  2, 0.98, "0"]
            ],
            logo: null
        },
        {
            src: "Fundos/How Sweet.webm",
            type: "clip",
            title: "How Sweet",
            titleParts: [["How ", "#f7f7ef"], ["Sweet", "#f4978e"]],
            subtitle: "Double Single · How Sweet",
            year: "2024",
            memberIndex: 2,
            accent: "#f4978e",
            fontStyle: "retro-script",
            introStyle: "how-sweet-script",
            logo: null
        },
        {
            src: "Fundos/Right Now(Jazz ver.).webm",
            type: "clip",
            title: "Right Now",
            titleParts: [["Right ", "#f7f7ef"], ["Now", "#8fd3ff"]],
            subtitle: "Japan Debut Single · Jazz Ver.",
            year: "2024",
            memberIndex: 1,
            accent: "#8fd3ff",
            fontStyle: "condensed-deco",
            introStyle: "right-now-deco",
            logo: null
        },
        {
            src: "Fundos/Hurt.webm",
            type: "clip",
            title: "Hurt",
            titleParts: [["Hurt", "#f7f7ef"]],
            subtitle: "1st EP · New Jeans",
            year: "2022",
            memberIndex: 4,
            accent: "#c4b5fd",
            fontStyle: "heavy-italic",
            introStyle: "hurt-citypop",
            logo: null
        },
        {
            src: "Fundos/Ditto.webm",
            type: "clip",
            title: "Ditto",
            titleParts: [["Dit", "#f7f7ef"], ["to", "#e091a6"]],
            subtitle: "Single Album · OMG",
            year: "2022",
            memberIndex: 0,
            accent: "#e091a6",
            fontStyle: "calligraphy",
            introStyle: "ditto-script",
            logo: null
        },
        {
            src: "Fundos/Get Up.webm",
            type: "clip",
            title: "Get Up",
            titleParts: [["Get ", "#f7f7ef"], ["Up", "#f598d2"]],
            subtitle: "2nd EP · Interlude",
            year: "2023",
            memberIndex: 3,
            accent: "#f598d2",
            fontStyle: "condensed-deco",
            introStyle: "get-up-layered",
            logo: null
        },
        {
            src: "Fundos/NewJeans.webm",
            type: "clip",
            title: "NewJeans",
            // Estilo bolha contornado e inclinado em branco + rosa
            titleParts: [["New", "#f7f7ef"], ["Jeans", "#f78cc0"]],
            subtitle: "2nd EP · Get Up",
            year: "2023",
            memberIndex: 1,
            accent: "#f78cc0",
            fontStyle: "bubble-pop",
            introStyle: "newjeans-pop",
            introGlyphs: [
                ["N", "#f7f7ef", -5,  3],
                ["e", "#f7f7ef",  3, -2],
                ["w", "#f7f7ef", -2,  2],
                ["J", "#f78cc0", -4, -3],
                ["e", "#f78cc0",  3,  2],
                ["a", "#f78cc0", -2, -1],
                ["n", "#f78cc0",  2,  2],
                ["s", "#f78cc0", -3, -2]
            ],
            logo: null
        },
        {
            src: "Fundos/Supernatural.webm",
            type: "clip",
            title: "Supernatural",
            titleParts: [["Super", "#f7f7ef"], ["natural", "#f598b4"]],
            subtitle: "Japan Debut Single · Supernatural",
            year: "2024",
            memberIndex: 2,
            accent: "#f598b4",
            fontStyle: "rounded-display",
            introStyle: "supernatural",
            introLines: [
                [
                    ["S", "#f04b98", -9, 4],
                    ["u", "#f55d87", 6, -5],
                    ["p", "#f66b2d", -6, 1],
                    ["e", "#f89b24", 8, 3],
                    ["r", "#f9dc29", -7, -3]
                ],
                [
                    ["N", "#f5ee33", -8, 2],
                    ["a", "#8ee23a", 6, 5],
                    ["t", "#1ac562", -5, -5],
                    ["u", "#1bc7b4", 7, 2],
                    ["r", "#28b4f4", -6, 0],
                    ["a", "#1f8ded", 5, 4],
                    ["l", "#784fc4", -10, -1]
                ]
            ],
            logo: null
        },
        {
            image: "Fundos/newjeans.jpg",
            type: "photo",
            title: "NewJeans",
            titleParts: [["New", "#f7f7ef"], ["Jeans", "#f0afbd"]],
            subtitle: "Editorial Still · Photo",
            year: "2023",
            memberIndex: 3,
            accent: "#f0afbd",
            fontStyle: "rounded-display",
            introStyle: "newjeans-oval",
            logo: null
        }
    ];

    const FONT_CLASSES = [
        "font-serif-editorial",
        "font-geometric-sans",
        "font-modern-clean",
        "font-rounded-display",
        "font-bubble-pop",
        "font-condensed-deco",
        "font-calligraphy",
        "font-retro-script",
        "font-heavy-italic"
    ];

    const ICON_PAUSE_SVG = `<rect x="3.5" y="2.5" width="3.2" height="11" rx="1.2" /><rect x="9.3" y="2.5" width="3.2" height="11" rx="1.2" />`;
    const ICON_PLAY_SVG = `<path d="M4.3 2.7a1 1 0 0 1 1.5-.86l7.8 5.29a1 1 0 0 1 0 1.72l-7.8 5.29a1 1 0 0 1-1.5-.86V2.7Z" />`;

    const PLAY_MODES = [
        { id: "loop", label: "LOOP", svg: `<path d="M12.5 5.5A5 5 0 1 0 13 9" /><path d="M12.8 2.5v3h-3" />` },
        { id: "sequence", label: "FILA", svg: `<path d="M2.5 8h10" /><path d="M9 4.5L12.5 8 9 11.5" />` },
        { id: "shuffle", label: "SHUF", svg: `<path d="M2.5 4.5h2.2l6.6 7h2.2" /><path d="M2.5 11.5h2.2l2-2.1M9.4 6.6l1.9-2.1h2.2" /><path d="M11.8 2.8l1.7 1.7-1.7 1.7M11.8 9.8l1.7 1.7-1.7 1.7" />` }
    ];

    const MEDIA_ERROR_NAMES = {
        1: "carregamento abortado",
        2: "erro de rede/arquivo",
        3: "falha ao decodificar",
        4: "formato não suportado ou arquivo não encontrado"
    };

    const PREFS_KEY = "time-with-newjeans.preferences.v4";
    const INTRO_VISIBLE_MS = 7000;
    const AUTOHIDE_MS = 5000;

    /* =========================================================
       3. REFERÊNCIAS DO DOM
       ========================================================= */
    const dom = {
        root: document.documentElement,
        body: document.body,
        videoA: document.getElementById("wallpaper-video-a"),
        videoB: document.getElementById("wallpaper-video-b"),
        bgStill: document.getElementById("bg-still"),
        videoStatus: document.getElementById("video-status"),

        intro: document.getElementById("clip-intro"),
        introBadgeText: document.getElementById("intro-badge-text"),
        introHero: document.getElementById("intro-hero"),
        introTitleWrap: document.getElementById("intro-title-wrap"),
        introSubtitle: document.getElementById("intro-subtitle"),
        bunnyImg: document.getElementById("bunny-img"),

        clipBtnTop: document.getElementById("btn-fundo"),
        clipNumberTop: document.getElementById("clip-number"),

        clockCard: document.getElementById("clock-card"),
        autohideProgress: document.getElementById("autohide-progress"),
        autohideProgressFill: document.getElementById("autohide-progress-fill"),
        clipYearBadge: document.getElementById("clip-year-badge"),
        pinBtn: document.getElementById("btn-pin"),
        pinLabel: document.getElementById("pin-label"),
        panelToggle: document.getElementById("btn-panel-toggle"),

        localClock: document.getElementById("relogio-local"),
        calendarMonth: document.getElementById("calendar-month"),
        calendarYear: document.getElementById("calendar-year"),
        calendarDay: document.getElementById("calendar-day"),
        calendarWeekday: document.getElementById("calendar-weekday"),
        ticketBtn: document.getElementById("btn-ticket-member"),
        ticketMascot: document.getElementById("ticket-mascot"),
        ticketMemberTag: document.getElementById("ticket-member-tag"),

        discPlaylistBtn: document.getElementById("btn-disc-playlist"),
        cdMemberImg: document.getElementById("cd-member-img"),
        clipNumberLarge: document.getElementById("clip-number-large"),
        nowPlayingLabel: document.getElementById("now-playing-label"),
        mediaTypeBadge: document.getElementById("media-type-badge"),
        clipKind: document.getElementById("clip-kind"),
        clipTitle: document.getElementById("clip-title"),
        clipSubtitle: document.getElementById("clip-subtitle"),

        progressRow: document.getElementById("progress-row"),
        timeCurrent: document.getElementById("time-current"),
        timeDuration: document.getElementById("time-duration"),
        seekTrack: document.getElementById("seek-track"),
        seekFill: document.getElementById("seek-fill"),
        seekHero: document.getElementById("seek-hero"),

        prevBtn: document.getElementById("btn-prev"),
        nextBtn: document.getElementById("btn-next"),
        playToggleBtn: document.getElementById("btn-video-toggle"),
        playKeyIcon: document.getElementById("play-key-icon"),
        playToggleLabel: document.getElementById("video-toggle-label"),
        playlistBtn: document.getElementById("btn-playlist"),
        playModeBtn: document.getElementById("btn-play-mode"),
        playModeIcon: document.getElementById("play-mode-icon"),
        playModeLabel: document.getElementById("play-mode-label"),
        muteBtn: document.getElementById("btn-mute"),
        muteIcon: document.getElementById("mute-icon"),
        volumeSlider: document.getElementById("volume-slider"),

        audioBarsContainer: document.getElementById("audio-bars"),
        collapsedBarsContainer: document.getElementById("collapsed-bars"),

        playlistDrawer: document.getElementById("playlist-drawer"),
        playlistCloseBtn: document.getElementById("btn-close-playlist"),
        playlistList: document.getElementById("playlist-list"),

        collapsedDock: document.getElementById("collapsed-dock"),
        dockTipState: document.getElementById("dock-tip-state"),
        dockTipTitle: document.getElementById("dock-tip-title"),
        dockPlayBtn: document.getElementById("btn-dock-play"),
        dockPlayIcon: document.getElementById("dock-play-icon"),
        dockExpandBtn: document.getElementById("btn-dock-expand")
    };

    /* =========================================================
       4. PREFERÊNCIAS SALVAS & ESTADO DO PLAYER
       ========================================================= */
    function loadPrefs() {
        try {
            const raw = window.localStorage.getItem(PREFS_KEY);
            if (!raw) return {};
            const parsed = JSON.parse(raw);
            return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
        } catch (err) {
            return {};
        }
    }

    const prefs = loadPrefs();

    function savePref(key, value) {
        prefs[key] = value;
        try {
            window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
        } catch (err) {
            /* Ignora erro caso o ambiente bloqueie localStorage */
        }
    }

    // Fallback SVG para o coelho NewJeans no rodapé esquerdo
    if (dom.bunnyImg) {
        dom.bunnyImg.addEventListener("error", () => {
            if (dom.bunnyImg.dataset.fallback) return;
            dom.bunnyImg.dataset.fallback = "1";
            const bunnySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 126" fill="none"><path d="M44 42C48 16 78 2 92 10C100 15 84 34 62 46Z" fill="#f7fbff" stroke="#17275c" stroke-width="4" stroke-linejoin="round"/><path d="M62 47C82 28 114 20 123 30C130 38 108 58 76 62Z" fill="#f7fbff" stroke="#17275c" stroke-width="4" stroke-linejoin="round"/><path d="M72 48C88 35 110 28 117 34C121 39 104 52 80 55Z" fill="#17275c"/><path d="M76 62C88 72 88 92 74 104C60 116 36 116 22 104C12 96 12 84 18 76C16 60 28 46 44 42" fill="#f7fbff" stroke="#17275c" stroke-width="4" stroke-linejoin="round"/><ellipse cx="29" cy="74" rx="5.5" ry="6.5" fill="#17275c"/><ellipse cx="52" cy="73" rx="6" ry="7" fill="#17275c"/><path d="M29 88Q33 92 36 88Q40 92 44 88" stroke="#17275c" stroke-width="2.6" stroke-linecap="round"/></svg>`;
            dom.bunnyImg.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(bunnySvg)}`;
        });
    }

    const videos = [dom.videoA, dom.videoB];
    let activeSlot = 0;
    let loadToken = 0;

    let currentIndex = Number.isInteger(prefs.wallpaperIndex)
        && prefs.wallpaperIndex >= 0
        && prefs.wallpaperIndex < WALLPAPERS.length
        ? prefs.wallpaperIndex
        : 0;

    let playModeIndex = PLAY_MODES.findIndex((m) => m.id === prefs.playMode);
    if (playModeIndex < 0) playModeIndex = 0;

    let userVolume = typeof prefs.volume === "number" && Number.isFinite(prefs.volume)
        ? Math.min(Math.max(prefs.volume, 0), 1)
        : 0.7;
    let isMuted = prefs.muted === true;
    let userPaused = false;
    let isDraggingSeek = false;
    let isPlaylistOpen = false;
    let isPanelCollapsed = prefs.panelState === "collapsed";
    let autoHideEnabled = typeof prefs.autoHide === "boolean" ? prefs.autoHide : false;
    let autoHideRemaining = AUTOHIDE_MS;
    let isHoveringCard = false;
    let introTimer = null;

    function getDayOfYearIndex(date) {
        const start = new Date(date.getFullYear(), 0, 0);
        return Math.abs(Math.floor((date - start) / 86400000)) % POWERPUFF_MEMBERS.length;
    }

    let ticketMemberIndex = Number.isInteger(prefs.ticketMemberIndex)
        && prefs.ticketMemberIndex >= 0
        && prefs.ticketMemberIndex < POWERPUFF_MEMBERS.length
        ? prefs.ticketMemberIndex
        : getDayOfYearIndex(new Date());

    /* =========================================================
       5. HELPERS DE TÍTULO DUAL-TONE & INTRO DE 7 SEGUNDOS
       ========================================================= */
    function buildDualToneFragment(titleParts) {
        const frag = document.createDocumentFragment();
        titleParts.forEach(([text, color]) => {
            const span = document.createElement("span");
            span.textContent = text;
            span.style.color = color;
            frag.append(span);
        });
        return frag;
    }

    /**
     * Monta o overlay lateral esquerdo com a tipografia específica de cada música.
     */
    function renderClipIntro(item) {
        const member = POWERPUFF_MEMBERS[item.memberIndex] || POWERPUFF_MEMBERS[0];
        const typeLabel = item.type === "photo" ? "PHOTO" : "CLIP";

        window.clearTimeout(introTimer);
        dom.introBadgeText.textContent = `${item.year} · ${typeLabel} · ${member.name.toUpperCase()}`;
        dom.introSubtitle.textContent = item.subtitle;
        bindPowerpuff(dom.introHero, item.memberIndex);

        const renderTextTitle = () => {
            dom.introTitleWrap.innerHTML = "";
            const h2 = document.createElement("h2");
            const styleMod = item.introStyle ? ` clip-intro__title--${item.introStyle}` : "";
            h2.className = `clip-intro__title font-${item.fontStyle}${styleMod}`;

            // 1. Attention: letras mistas (Genty / Sans / Pixel / Fairfax / Brush / Bello)
            if (item.introStyle === "attention-mixed" && Array.isArray(item.attentionGlyphs)) {
                item.attentionGlyphs.forEach(([ch, cls, rot, dy, sc, mx]) => {
                    const wrap = document.createElement("span");
                    wrap.className = `att-glyph ${cls}`;
                    wrap.style.setProperty("--rot", `${rot}deg`);
                    wrap.style.setProperty("--dy", String(dy));
                    wrap.style.setProperty("--sc", String(sc));
                    wrap.style.setProperty("--mx", mx);

                    const stroke = document.createElement("span");
                    stroke.className = "att-glyph__stroke";
                    stroke.setAttribute("aria-hidden", "true");
                    stroke.textContent = ch;

                    const fill = document.createElement("span");
                    fill.className = "att-glyph__fill";
                    fill.textContent = ch;

                    wrap.append(stroke, fill);
                    h2.append(wrap);
                });
            }
            // 2. How Sweet: cursivo empilhado em adesivo
            else if (item.introStyle === "how-sweet-script") {
                const top = document.createElement("span");
                top.className = "hs-line hs-line--top";
                top.textContent = "How";
                const bottom = document.createElement("span");
                bottom.className = "hs-line hs-line--bottom";
                bottom.textContent = "Sweet";
                h2.append(top, bottom);
            }
            // 3. Right Now: Art Deco condensado luminoso
            else if (item.introStyle === "right-now-deco") {
                h2.textContent = "RIGHT NOW";
            }
            // 4. Hurt: bold itálico + NEW JEANS serifado espaçado
            else if (item.introStyle === "hurt-citypop") {
                const main = document.createElement("span");
                main.className = "hurt-main";
                main.textContent = "HURT";
                const sub = document.createElement("span");
                sub.className = "hurt-sub";
                sub.textContent = "NEW JEANS";
                h2.append(main, sub);
            }
            // 5. Ditto: caligrafia com ornamentos finos em SVG
            else if (item.introStyle === "ditto-script") {
                h2.innerHTML =
                    `<svg class="ditto-swash" viewBox="0 0 420 150" fill="none" aria-hidden="true">` +
                    `<path d="M58 58C24 22 108 10 144 46C170 72 90 128 32 106C6 96 30 68 96 58" stroke="rgba(255,244,249,0.68)" stroke-width="1.6" stroke-linecap="round"/>` +
                    `<path d="M180 42C242 18 366 12 390 54C406 82 356 108 324 88C304 76 320 50 356 54" stroke="rgba(255,244,249,0.64)" stroke-width="1.5" stroke-linecap="round"/>` +
                    `<path d="M98 118C164 146 296 144 352 108" stroke="rgba(255,244,249,0.62)" stroke-width="1.4" stroke-linecap="round"/>` +
                    `</svg>` +
                    `<span class="ditto-word">Ditto</span>`;
            }
            // 6. Get Up: bloco rosa gigante atrás + script branco contornado
            else if (item.introStyle === "get-up-layered") {
                h2.innerHTML =
                    `<span class="getup-back" aria-hidden="true">` +
                    `<span class="getup-back__stroke">GET UP</span>` +
                    `<span class="getup-back__fill">GET UP</span>` +
                    `</span>` +
                    `<span class="getup-front">Get Up</span>` +
                    `<span class="getup-sparkle" aria-hidden="true">✦</span>` +
                    `<span class="getup-sparkle getup-sparkle--r" aria-hidden="true">✦</span>`;
            }
            // 7. NewJeans (clip): bolhas contornadas e inclinadas (New branco + Jeans rosa)
            else if (item.introStyle === "newjeans-pop" && Array.isArray(item.introGlyphs)) {
                item.introGlyphs.forEach(([ch, color, rot, dy]) => {
                    const glyph = document.createElement("span");
                    glyph.className = "njpop-glyph";
                    glyph.textContent = ch;
                    glyph.style.setProperty("--clr", color);
                    glyph.style.setProperty("--rot", `${rot}deg`);
                    glyph.style.setProperty("--dy", String(dy));
                    h2.append(glyph);
                });
            }
            // 8. NewJeans (photo): badge oval rosa Y2K
            else if (item.introStyle === "newjeans-oval") {
                h2.textContent = "NewJeans";
            }
            // 9. Supernatural: bolhas rainbow Murakami em duas linhas
            else if (Array.isArray(item.introLines) && item.introLines.length > 0) {
                item.introLines.forEach((letters) => {
                    const line = document.createElement("span");
                    line.className = "intro-word-line";
                    letters.forEach(([ch, color, rot, dy]) => {
                        const glyph = document.createElement("span");
                        glyph.className = "intro-glyph";
                        glyph.textContent = ch;
                        glyph.style.setProperty("--clr", color);
                        glyph.style.setProperty("--rot", `${rot}deg`);
                        glyph.style.setProperty("--dy", String(dy));
                        line.append(glyph);
                    });
                    h2.append(line);
                });
            } else {
                h2.append(buildDualToneFragment(item.titleParts));
            }

            dom.introTitleWrap.append(h2);
        };

        // Suporte opcional a logo oficial PNG/SVG com fallback automático para o título estilizado
        if (item.logo) {
            dom.introTitleWrap.innerHTML = "";
            const img = document.createElement("img");
            img.className = "clip-intro__logo";
            img.alt = item.title;
            img.onerror = renderTextTitle;
            img.src = encodeURI(item.logo);
            dom.introTitleWrap.append(img);
        } else {
            renderTextTitle();
        }

        dom.intro.classList.remove("is-visible");
        void dom.intro.offsetWidth;
        dom.intro.classList.add("is-visible");

        introTimer = window.setTimeout(() => {
            dom.intro.classList.remove("is-visible");
        }, 380 + INTRO_VISIBLE_MS);
    }

    function renderTicketMember() {
        const member = POWERPUFF_MEMBERS[ticketMemberIndex] || POWERPUFF_MEMBERS[0];
        dom.root.style.setProperty("--ticket-accent", member.color);
        dom.ticketMemberTag.textContent = member.name.toUpperCase();
        bindPowerpuff(dom.ticketMascot, ticketMemberIndex);
        dom.ticketBtn.title = `Integrante do dia: ${member.name} — clique para alternar`;
    }

    /* =========================================================
       6. RELÓGIO SPLIT-FLAP & CALENDÁRIO TICKET
       ========================================================= */
    let prevFlip = { h: "", m: "", s: "" };

    function updateClock() {
        const now = new Date();
        let h = String(now.getHours()).padStart(2, "0");
        let m = String(now.getMinutes()).padStart(2, "0");
        let s = String(now.getSeconds()).padStart(2, "0");

        try {
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
            const parts = new Intl.DateTimeFormat("pt-BR", {
                timeZone: tz,
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hourCycle: "h23"
            }).formatToParts(now);
            const map = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
            h = map.hour || h;
            m = map.minute || m;
            s = map.second || s;
        } catch (err) {
            /* Fallback seguro para horário local bruto */
        }

        const fH = prevFlip.h && prevFlip.h !== h ? " is-flipping" : "";
        const fM = prevFlip.m && prevFlip.m !== m ? " is-flipping" : "";
        const fS = prevFlip.s && prevFlip.s !== s ? " is-flipping" : "";

        dom.localClock.dateTime = now.toISOString();
        dom.localClock.innerHTML =
            `<span class="sf-tile${fH}">${h}</span><span class="sf-sep">:</span>` +
            `<span class="sf-tile${fM}">${m}</span><span class="sf-sep">:</span>` +
            `<span class="sf-tile sf-tile--sec${fS}">${s}</span>`;
        prevFlip = { h, m, s };

        dom.calendarMonth.textContent = new Intl.DateTimeFormat("en-US", { month: "short" })
            .format(now).replace(".", "").toUpperCase();
        dom.calendarDay.textContent = String(now.getDate()).padStart(2, "0");
        dom.calendarWeekday.textContent = new Intl.DateTimeFormat("en-US", { weekday: "short" })
            .format(now).replace(".", "").toUpperCase();
        dom.calendarYear.textContent = String(now.getFullYear());
    }

    /* =========================================================
       7. VOLUME & PROPRIEDADES DO WALLPAPER ENGINE
       ========================================================= */
    function applyVolume() {
        const effective = isMuted ? 0 : userVolume;
        videos.forEach((v) => {
            v.volume = effective;
            v.muted = effective === 0;
        });
        dom.volumeSlider.value = String(Math.round(effective * 100));
        dom.muteBtn.setAttribute("aria-pressed", String(effective === 0));
        dom.muteIcon.innerHTML = effective === 0
            ? `<path d="M2.5 6h2.8l3.5-3v10l-3.5-3H2.5z" /><path d="M11 6l3.5 4M14.5 6L11 10" />`
            : `<path d="M2.5 6h2.8l3.5-3v10l-3.5-3H2.5z" /><path d="M11.2 5.5a3.5 3.5 0 0 1 0 5" />`;
    }

    window.wallpaperPropertyListener = {
        applyUserProperties(properties) {
            if (!properties || typeof properties !== "object") return;
            const volumeKey = Object.keys(properties).find((key) => /^volume\d*$/.test(key));
            if (volumeKey && properties[volumeKey]) {
                const val = Number(properties[volumeKey].value);
                if (Number.isFinite(val)) {
                    userVolume = Math.min(Math.max(val / 100, 0), 1);
                    if (userVolume > 0) isMuted = false;
                    savePref("volume", userVolume);
                    savePref("muted", isMuted);
                    applyVolume();
                }
            }
        }
    };

    // Desbloqueia áudio na primeira interação do usuário quando o navegador exigir gesto
    document.addEventListener("pointerdown", () => {
        if (userPaused || WALLPAPERS[currentIndex].type === "photo") return;
        const activeVid = videos[activeSlot];
        if (activeVid && activeVid.getAttribute("src")) {
            applyVolume();
            if (activeVid.paused) {
                activeVid.play().catch(() => {});
            }
        }
    }, { once: true });

    /* =========================================================
       8. PLAYER, PLAYLIST & CROSSFADE DUPLO
       ========================================================= */
    function formatTime(sec) {
        if (!Number.isFinite(sec) || sec < 0) return "00:00";
        const whole = Math.floor(sec);
        return `${String(Math.floor(whole / 60)).padStart(2, "0")}:${String(whole % 60).padStart(2, "0")}`;
    }

    function updateSeekUI(current, duration) {
        if (!Number.isFinite(duration) || duration <= 0) {
            dom.timeCurrent.textContent = "00:00";
            dom.timeDuration.textContent = "--:--";
            dom.seekFill.style.width = "0%";
            dom.seekTrack.setAttribute("aria-valuenow", "0");
            return;
        }
        const ratio = Math.min(Math.max(current / duration, 0), 1);
        dom.timeCurrent.textContent = formatTime(current);
        dom.timeDuration.textContent = formatTime(duration);
        dom.seekFill.style.width = `${(ratio * 100).toFixed(2)}%`;
        dom.seekTrack.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
    }

    function updatePlayToggleUI() {
        const item = WALLPAPERS[currentIndex];
        const isPhoto = item.type === "photo";
        const paused = isPhoto ? false : userPaused;

        dom.body.classList.toggle("is-paused", paused);
        dom.playToggleBtn.hidden = isPhoto;
        dom.dockPlayBtn.hidden = isPhoto;
        dom.progressRow.classList.toggle("is-hidden-still", isPhoto);

        dom.playToggleBtn.classList.toggle("is-paused-state", paused);
        dom.dockPlayBtn.classList.toggle("is-paused-state", paused);

        dom.playKeyIcon.innerHTML = paused ? ICON_PLAY_SVG : ICON_PAUSE_SVG;
        dom.dockPlayIcon.innerHTML = paused ? ICON_PLAY_SVG : ICON_PAUSE_SVG;
        dom.playToggleLabel.textContent = paused ? "PLAY" : "PAUSE";
        dom.playToggleBtn.setAttribute("aria-pressed", String(!paused));
        dom.playToggleBtn.setAttribute("aria-label", paused ? "Reproduzir vídeo" : "Pausar vídeo");
        dom.dockPlayBtn.setAttribute("aria-label", paused ? "Reproduzir vídeo" : "Pausar vídeo");

        dom.dockTipState.textContent = isPhoto ? "PHOTO" : (paused ? "PLAY" : "PAUSE");
        dom.dockTipTitle.textContent = item.title;
    }

    function updatePlayModeUI() {
        const mode = PLAY_MODES[playModeIndex];
        dom.playModeIcon.innerHTML = mode.svg;
        dom.playModeLabel.textContent = mode.label;
        videos.forEach((v) => { v.loop = mode.id === "loop"; });
        savePref("playMode", mode.id);
    }

    function buildPlaylist() {
        dom.playlistList.innerHTML = "";
        WALLPAPERS.forEach((item, idx) => {
            const member = POWERPUFF_MEMBERS[item.memberIndex] || POWERPUFF_MEMBERS[0];
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "playlist-item" + (idx === currentIndex ? " is-current" : "");
            btn.dataset.index = String(idx);

            const num = document.createElement("span");
            num.className = "playlist-item__num";
            num.textContent = String(idx + 1).padStart(2, "0");

            const dot = document.createElement("span");
            dot.className = "playlist-item__dot";
            dot.style.background = member.color;

            const text = document.createElement("span");
            text.className = "playlist-item__text";
            const titleSpan = document.createElement("span");
            titleSpan.append(buildDualToneFragment(item.titleParts));
            const sub = document.createElement("span");
            sub.className = "playlist-item__sub";
            sub.textContent = item.subtitle;
            text.append(titleSpan, sub);

            const yr = document.createElement("span");
            yr.className = "playlist-item__year";
            yr.textContent = item.year;

            btn.append(num, dot, text, yr);
            btn.addEventListener("click", () => {
                selectWallpaper(idx);
                togglePlaylist(false);
            });
            dom.playlistList.append(btn);
        });
    }

    function highlightPlaylist() {
        dom.playlistList.querySelectorAll(".playlist-item").forEach((el) => {
            el.classList.toggle("is-current", Number(el.dataset.index) === currentIndex);
        });
    }

    function togglePlaylist(force) {
        isPlaylistOpen = typeof force === "boolean" ? force : !isPlaylistOpen;
        dom.playlistDrawer.classList.toggle("is-open", isPlaylistOpen);
        dom.playlistBtn.setAttribute("aria-expanded", String(isPlaylistOpen));
        if (isPlaylistOpen) autoHideRemaining = AUTOHIDE_MS;
    }

    function getNextIndex(dir) {
        if (PLAY_MODES[playModeIndex].id === "shuffle" && WALLPAPERS.length > 1) {
            let pick = currentIndex;
            while (pick === currentIndex) {
                pick = Math.floor(Math.random() * WALLPAPERS.length);
            }
            return pick;
        }
        return (currentIndex + dir + WALLPAPERS.length) % WALLPAPERS.length;
    }

    /**
     * Carrega a faixa selecionada com crossfade entre as camadas A/B de vídeo.
     */
    function selectWallpaper(index) {
        currentIndex = ((index % WALLPAPERS.length) + WALLPAPERS.length) % WALLPAPERS.length;
        savePref("wallpaperIndex", currentIndex);

        const item = WALLPAPERS[currentIndex];
        const member = POWERPUFF_MEMBERS[item.memberIndex] || POWERPUFF_MEMBERS[0];
        const num = String(currentIndex + 1).padStart(2, "0");
        const token = ++loadToken;

        dom.videoStatus.hidden = true;
        dom.root.style.setProperty("--clip-accent", item.accent);
        dom.root.style.setProperty("--clip-member-color", member.color);

        dom.clipNumberTop.textContent = num;
        dom.clipNumberLarge.textContent = num;
        dom.clipYearBadge.textContent = item.year;
        dom.clipKind.textContent = item.type === "photo" ? "PHOTO" : "CLIP";
        dom.nowPlayingLabel.textContent = item.type === "photo" ? "VIEWING STILL" : "NOW PLAYING";
        dom.mediaTypeBadge.textContent = item.type === "photo" ? "PHOTO" : "CLIP";
        dom.clipSubtitle.textContent = item.subtitle;

        // Aplica tipografia e cores duplas no título do card direito
        dom.clipTitle.classList.remove(...FONT_CLASSES);
        dom.clipTitle.classList.add(`font-${item.fontStyle}`);
        dom.clipTitle.innerHTML = "";
        dom.clipTitle.append(buildDualToneFragment(item.titleParts));

        bindPowerpuff(dom.cdMemberImg, item.memberIndex);
        bindPowerpuff(dom.seekHero, item.memberIndex);
        renderClipIntro(item);
        highlightPlaylist();

        if (item.type === "clip") userPaused = false;
        updatePlayToggleUI();

        // Modo foto estática
        if (item.type === "photo") {
            videos.forEach((v) => {
                v.oncanplay = null;
                v.onerror = null;
                v.onended = null;
                v.classList.remove("is-active");
                v.pause();
                v.removeAttribute("src");
                v.load();
            });
            const probe = new Image();
            probe.onload = () => {
                if (token !== loadToken) return;
                dom.bgStill.style.backgroundImage = `url("${encodeURI(item.image)}")`;
                dom.bgStill.classList.add("is-active");
            };
            probe.onerror = () => {
                if (token !== loadToken) return;
                dom.bgStill.classList.remove("is-active");
                dom.videoStatus.textContent = `IMAGEM NÃO ENCONTRADA: ${item.image}`;
                dom.videoStatus.hidden = false;
            };
            probe.src = encodeURI(item.image);
            updateSeekUI(0, 0);
            return;
        }

        // Modo vídeo: alterna camada A/B sem flashes pretos
        const nextSlot = 1 - activeSlot;
        const incoming = videos[nextSlot];
        const outgoing = videos[activeSlot];

        outgoing.onerror = null;
        outgoing.onended = null;

        incoming.oncanplay = null;
        incoming.onerror = null;
        incoming.onended = null;
        incoming.loop = PLAY_MODES[playModeIndex].id === "loop";
        incoming.volume = isMuted ? 0 : userVolume;
        incoming.muted = isMuted || userVolume === 0;
        incoming.src = encodeURI(item.src);

        incoming.oncanplay = () => {
            if (token !== loadToken) return;
            dom.bgStill.classList.remove("is-active");
            incoming.classList.add("is-active");
            outgoing.classList.remove("is-active");
            activeSlot = nextSlot;

            if (!userPaused) {
                const attempt = incoming.play();
                if (attempt && typeof attempt.catch === "function") {
                    attempt.catch((err) => {
                        if (err && err.name === "NotAllowedError" && !incoming.muted) {
                            incoming.muted = true;
                            incoming.play().catch(() => {});
                        }
                    });
                }
            }

            window.setTimeout(() => {
                if (token !== loadToken) return;
                if (!outgoing.classList.contains("is-active")) {
                    outgoing.oncanplay = null;
                    outgoing.onerror = null;
                    outgoing.onended = null;
                    outgoing.pause();
                    outgoing.removeAttribute("src");
                    outgoing.load();
                }
            }, 700);
        };

        incoming.onerror = () => {
            if (token !== loadToken) return;
            const code = incoming.error ? incoming.error.code : 0;
            const reason = (MEDIA_ERROR_NAMES[code] || "erro desconhecido").toUpperCase();
            dom.videoStatus.textContent = `ERRO NO CLIP (${code}): ${reason} | ${item.src}`;
            dom.videoStatus.hidden = false;
        };

        incoming.onended = () => {
            if (token !== loadToken) return;
            if (PLAY_MODES[playModeIndex].id !== "loop") {
                selectWallpaper(getNextIndex(1));
            }
        };

        incoming.load();
    }

    function togglePlayPause() {
        if (WALLPAPERS[currentIndex].type === "photo") return;
        userPaused = !userPaused;
        updatePlayToggleUI();
        const activeVid = videos[activeSlot];
        if (userPaused) {
            activeVid.pause();
        } else {
            activeVid.play().catch((err) => {
                if (err && err.name === "NotAllowedError") {
                    activeVid.muted = true;
                    activeVid.play().catch(() => {});
                }
            });
        }
    }

    // Controle de seek por arraste ou clique
    function seekAtClientX(clientX) {
        if (WALLPAPERS[currentIndex].type === "photo") return;
        const rect = dom.seekTrack.getBoundingClientRect();
        if (rect.width <= 0) return;
        const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
        const v = videos[activeSlot];
        if (Number.isFinite(v.duration) && v.duration > 0) {
            v.currentTime = ratio * v.duration;
            updateSeekUI(v.currentTime, v.duration);
        }
    }

    dom.seekTrack.addEventListener("pointerdown", (e) => {
        isDraggingSeek = true;
        dom.seekTrack.classList.add("is-dragging");
        try {
            dom.seekTrack.setPointerCapture(e.pointerId);
        } catch (err) {
            /* Ignora em navegadores sem suporte a pointer capture */
        }
        seekAtClientX(e.clientX);
    });
    dom.seekTrack.addEventListener("pointermove", (e) => {
        if (isDraggingSeek) seekAtClientX(e.clientX);
    });
    const endSeek = () => {
        isDraggingSeek = false;
        dom.seekTrack.classList.remove("is-dragging");
    };
    dom.seekTrack.addEventListener("pointerup", endSeek);
    dom.seekTrack.addEventListener("pointercancel", endSeek);

    /* =========================================================
       9. PAINEL RECOLHÍVEL & AUTO-HIDE (5 SEGUNDOS)
       ========================================================= */
    function updatePinUI() {
        dom.pinBtn.setAttribute("aria-pressed", String(!autoHideEnabled));
        dom.pinLabel.textContent = autoHideEnabled ? "AUTO" : "FIXO";
        dom.pinBtn.title = autoHideEnabled
            ? "Auto-recolher ligado — clique para fixar"
            : "Painel fixo — clique para ativar auto-recolher";
    }

    function setPanelCollapsed(collapsed) {
        isPanelCollapsed = collapsed;
        dom.body.classList.toggle("panel-collapsed", collapsed);
        dom.panelToggle.setAttribute("aria-expanded", String(!collapsed));
        if (collapsed) {
            togglePlaylist(false);
        } else {
            autoHideRemaining = AUTOHIDE_MS;
        }
        savePref("panelState", collapsed ? "collapsed" : "expanded");
    }

    dom.clockCard.addEventListener("mouseenter", () => { isHoveringCard = true; });
    dom.clockCard.addEventListener("mouseleave", () => {
        isHoveringCard = false;
        autoHideRemaining = AUTOHIDE_MS;
    });

    let lastWheel = 0;
    dom.collapsedDock.addEventListener("wheel", (e) => {
        e.preventDefault();
        const now = performance.now();
        if (now - lastWheel < 260) return;
        lastWheel = now;
        selectWallpaper(getNextIndex(e.deltaY > 0 ? 1 : -1));
    }, { passive: false });

    /* =========================================================
       10. VISUALIZADOR HÍBRIDO DE ÁUDIO (WALLPAPER ENGINE)
       ========================================================= */
    const BAR_COUNT = 32;
    const REST_HEIGHT = 7;
    const SOUND_THRESHOLD = 0.004;
    const FOLLOW_VOLUME = true;
    const SPECTRUM_INFLUENCE = 0.45;
    const TREBLE_BOOST = 1.6;

    const audioBars = Array.from({ length: BAR_COUNT }, () => {
        const el = document.createElement("span");
        el.className = "audio-visualizer__bar";
        dom.audioBarsContainer.append(el);
        return el;
    });

    const collapsedBars = Array.from({ length: BAR_COUNT }, () => {
        const el = document.createElement("span");
        el.className = "collapsed-bar";
        dom.collapsedBarsContainer.append(el);
        return el;
    });

    const displayedLevels = new Array(BAR_COUNT).fill(0);
    const spectrumShare = new Array(BAR_COUNT).fill(0.5);
    let spectrumPeak = 0.05;
    let hasSound = false;
    let soundLevel = 0;
    let silenceTimer = null;
    let waveTick = 0;

    function updateAudioVisualizer(audioArray) {
        if (!audioArray || audioArray.length < 128) {
            hasSound = false;
            return;
        }

        let energy = 0;
        for (let i = 0; i < 64; i += 1) {
            energy += (audioArray[i] + audioArray[64 + i]) / 2;
        }
        energy /= 64;

        hasSound = Number.isFinite(energy) && energy > SOUND_THRESHOLD;
        soundLevel = Math.min(Math.sqrt(Math.max(energy - SOUND_THRESHOLD, 0) / 0.12), 1);

        window.clearTimeout(silenceTimer);
        silenceTimer = window.setTimeout(() => { hasSound = false; }, 300);

        if (!hasSound) return;

        let framePeak = 0;
        for (let i = 0; i < BAR_COUNT; i += 1) {
            const f = i * 2;
            const left = (audioArray[f] + audioArray[f + 1]) / 2;
            const right = (audioArray[64 + f] + audioArray[65 + f]) / 2;
            const avg = Math.max((left + right) / 2, 0);
            const boost = 1 + (i / (BAR_COUNT - 1)) * (TREBLE_BOOST - 1);
            const level = Math.min(Math.sqrt(Math.max(avg - 0.008, 0) * 3.8) * boost, 1);
            const prev = displayedLevels[i];
            displayedLevels[i] = level > prev ? prev + (level - prev) * 0.65 : prev * 0.84;
            framePeak = Math.max(framePeak, displayedLevels[i]);
        }

        spectrumPeak = Math.max(framePeak, spectrumPeak * 0.995, 0.05);
        for (let i = 0; i < BAR_COUNT; i += 1) {
            spectrumShare[i] = Math.min(displayedLevels[i] / spectrumPeak, 1);
        }
    }

    if (typeof window.wallpaperRegisterAudioListener === "function") {
        window.wallpaperRegisterAudioListener(updateAudioVisualizer);
    }

    /* =========================================================
       11. LOOP PRINCIPAL DE ANIMAÇÃO (rAF)
       ========================================================= */
    let lastFrame = performance.now();

    function tick(now) {
        const dt = Math.min((now - lastFrame) / 1000, 0.1);
        lastFrame = now;

        if (WALLPAPERS[currentIndex].type === "clip" && !isDraggingSeek) {
            const v = videos[activeSlot];
            if (Number.isFinite(v.duration) && v.duration > 0) {
                updateSeekUI(v.currentTime, v.duration);
            }
        }

        const counting = autoHideEnabled && !isPanelCollapsed && !isHoveringCard && !isPlaylistOpen;
        if (counting) {
            autoHideRemaining = Math.max(0, autoHideRemaining - dt * 1000);
            dom.autohideProgress.classList.add("is-running");
            dom.autohideProgressFill.style.transform = `scaleX(${(autoHideRemaining / AUTOHIDE_MS).toFixed(3)})`;
            if (autoHideRemaining <= 0) setPanelCollapsed(true);
        } else {
            dom.autohideProgress.classList.remove("is-running");
        }

        if (hasSound) waveTick += dt * 3.0;
        const gain = FOLLOW_VOLUME ? 0.35 + 0.65 * soundLevel : 1;

        for (let i = 0; i < BAR_COUNT; i += 1) {
            let h = REST_HEIGHT;
            if (hasSound) {
                const wave = Math.abs(Math.sin(waveTick + i * 0.35) * Math.cos(waveTick * 0.6 - i * 0.15));
                const shaped = (1 - SPECTRUM_INFLUENCE) + SPECTRUM_INFLUENCE * spectrumShare[i];
                h = 7 + wave * 88 * shaped * gain;
            }
            const val = `${h.toFixed(1)}%`;
            audioBars[i].style.setProperty("--bar-height", val);
            collapsedBars[i].style.setProperty("--bar-height", val);
        }

        window.requestAnimationFrame(tick);
    }

    /* =========================================================
       12. EVENTOS & ATALHOS DE TECLADO
       ========================================================= */
    dom.clipBtnTop.addEventListener("click", () => selectWallpaper(getNextIndex(1)));
    dom.nextBtn.addEventListener("click", () => selectWallpaper(getNextIndex(1)));
    dom.prevBtn.addEventListener("click", () => selectWallpaper(getNextIndex(-1)));
    dom.playToggleBtn.addEventListener("click", togglePlayPause);
    dom.dockPlayBtn.addEventListener("click", togglePlayPause);
    dom.discPlaylistBtn.addEventListener("click", () => togglePlaylist());
    dom.playlistBtn.addEventListener("click", () => togglePlaylist());
    dom.playlistCloseBtn.addEventListener("click", () => togglePlaylist(false));

    dom.playModeBtn.addEventListener("click", () => {
        playModeIndex = (playModeIndex + 1) % PLAY_MODES.length;
        updatePlayModeUI();
    });

    dom.muteBtn.addEventListener("click", () => {
        isMuted = !isMuted;
        if (!isMuted && userVolume === 0) userVolume = 0.7;
        savePref("volume", userVolume);
        savePref("muted", isMuted);
        applyVolume();
    });

    dom.volumeSlider.addEventListener("input", () => {
        userVolume = Number(dom.volumeSlider.value) / 100;
        isMuted = userVolume === 0;
        savePref("volume", userVolume);
        savePref("muted", isMuted);
        applyVolume();
    });

    dom.pinBtn.addEventListener("click", () => {
        autoHideEnabled = !autoHideEnabled;
        savePref("autoHide", autoHideEnabled);
        updatePinUI();
        autoHideRemaining = AUTOHIDE_MS;
    });

    dom.panelToggle.addEventListener("click", () => setPanelCollapsed(true));
    dom.dockExpandBtn.addEventListener("click", () => setPanelCollapsed(false));

    dom.ticketBtn.addEventListener("click", () => {
        ticketMemberIndex = (ticketMemberIndex + 1) % POWERPUFF_MEMBERS.length;
        savePref("ticketMemberIndex", ticketMemberIndex);
        renderTicketMember();
    });

    document.addEventListener("keydown", (e) => {
        if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
        if (e.key === " ") {
            e.preventDefault();
            togglePlayPause();
        } else if (e.key === "ArrowRight") {
            selectWallpaper(getNextIndex(1));
        } else if (e.key === "ArrowLeft") {
            selectWallpaper(getNextIndex(-1));
        } else if (e.key.toLowerCase() === "m") {
            dom.muteBtn.click();
        } else if (e.key.toLowerCase() === "p") {
            setPanelCollapsed(!isPanelCollapsed);
        } else if (e.key === "Escape" && isPlaylistOpen) {
            togglePlaylist(false);
        }
    });

    /* =========================================================
       13. INICIALIZAÇÃO
       ========================================================= */
    function init() {
        buildPlaylist();
        updatePlayModeUI();
        updatePinUI();
        applyVolume();
        renderTicketMember();
        updateClock();
        window.setInterval(updateClock, 1000);
        if (isPanelCollapsed) setPanelCollapsed(true);
        selectWallpaper(currentIndex);
        window.requestAnimationFrame(tick);
    }

    if (document.readyState === "complete") {
        init();
    } else {
        window.addEventListener("load", init);
    }
})();