(function () {
            "use strict";

            const POWERPUFF_MEMBERS = [
                { id: "minji",    name: "Minji",    color: "#56b4f9", image: "Fundos/powerpuff/powerpuff-01.png" },
                { id: "haerin",   name: "Haerin",   color: "#7ce39b", image: "Fundos/powerpuff/powerpuff-02.png" },
                { id: "hanni",    name: "Hanni",    color: "#f598b4", image: "Fundos/powerpuff/powerpuff-03.png" },
                { id: "danielle", name: "Danielle", color: "#f7d560", image: "Fundos/powerpuff/powerpuff-04.png" },
                { id: "hyein",    name: "Hyein",    color: "#b79cff", image: "Fundos/powerpuff/powerpuff-05.png" }
            ];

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

            const WALLPAPERS = [
                {
                    src: "Fundos/How Sweet.webm", cover: "Fundos/Capas/how-sweet.jpg", coverBg: ["#3c222a", "#17111a"],
                    type: "clip", title: "How Sweet", titleParts: [["How ", "#f7f7ef"], ["Sweet", "#f4978e"]],
                    subtitle: "Double Single · How Sweet", year: "2024", catalog: "ADOR-NJ02", memberIndex: 2, sticker: "DOUBLE SINGLE",
                    accent: "#f4978e", fontStyle: "retro-script", introStyle: "how-sweet-script", logo: null
                },
                {
                    src: "Fundos/Right Now(Jazz ver.).webm", cover: "Fundos/Capas/right-now.jpg", coverBg: ["#19324d", "#0b1422"],
                    type: "clip", title: "Right Now", titleParts: [["Right ", "#f7f7ef"], ["Now", "#8fd3ff"]],
                    subtitle: "Japan Debut Single · Jazz Ver.", year: "2024", catalog: "ADOR-NJ03", memberIndex: 1,
                    accent: "#8fd3ff", fontStyle: "condensed-deco", introStyle: "right-now-deco", logo: null
                },
                {
                    src: "Fundos/Attention.webm", cover: "Fundos/Capas/attention.jpg", coverBg: ["#1a3520", "#0b1512"],
                    type: "clip", title: "Attention", titleParts: [["Attention", "#a8f26a"]], subtitle: "1st EP · New Jeans",
                    year: "2022", catalog: "ADOR-NJ01", memberIndex: 0, accent: "#88ec3a", fontStyle: "modern-clean",
                    introStyle: "attention-mixed",
                    attentionGlyphs: [
                        ["A", "att-f-genty", -4, 2, 1.04, "-0.06em"], ["t", "att-f-sans", 0, -2, 0.96, "-0.04em"],
                        ["t", "att-f-pixel", 0, 1, 1.00, "-0.03em"], ["e", "att-f-fairfax", -2, -2, 1.02, "-0.05em"],
                        ["n", "att-f-sans", 0, 1, 0.96, "-0.03em"], ["t", "att-f-brush", 3, -1, 1.00, "-0.04em"],
                        ["i", "att-f-bello", 4, 1, 1.02, "-0.05em"], ["o", "att-f-sans", 0, 0, 0.94, "-0.03em"],
                        ["n", "att-f-pixel", 0, 2, 0.98, "0"]
                    ],
                    logo: null
                },
                {
                    src: "Fundos/Hurt.webm", cover: "Fundos/Capas/hurt.jpg", coverBg: ["#2d254a", "#12101f"],
                    type: "clip", title: "Hurt", titleParts: [["Hurt", "#f7f7ef"]], subtitle: "1st EP · New Jeans",
                    year: "2022", catalog: "ADOR-NJ04", memberIndex: 4, accent: "#c4b5fd", fontStyle: "heavy-italic",
                    introStyle: "hurt-citypop", logo: null
                },
                {
                    src: "Fundos/Ditto.webm", cover: "Fundos/Capas/ditto.jpg", coverBg: ["#312232", "#13131f"],
                    type: "clip", title: "Ditto", titleParts: [["Dit", "#f7f7ef"], ["to", "#e091a6"]],
                    subtitle: "Single Album · OMG", year: "2022", catalog: "ADOR-NJ05", memberIndex: 0,
                    accent: "#e091a6", fontStyle: "calligraphy", introStyle: "ditto-script", logo: null
                },
                {
                    src: "Fundos/Get Up.webm", cover: "Fundos/Capas/get-up.jpg", coverBg: ["#3c2142", "#141022"],
                    type: "clip", title: "Get Up", titleParts: [["Get ", "#f7f7ef"], ["Up", "#f598d2"]],
                    subtitle: "2nd EP · Interlude", year: "2023", catalog: "ADOR-NJ06", memberIndex: 3,
                    accent: "#f598d2", fontStyle: "condensed-deco", introStyle: "get-up-layered", logo: null
                },
                {
                    src: "Fundos/NewJeans.webm", cover: "Fundos/Capas/newjeans-clip.jpg", coverBg: ["#3c2139", "#161121"],
                    type: "clip", title: "NewJeans", titleParts: [["New", "#f7f7ef"], ["Jeans", "#f78cc0"]],
                    subtitle: "2nd EP · Get Up", year: "2023", catalog: "ADOR-NJ07", memberIndex: 1,
                    accent: "#f78cc0", fontStyle: "bubble-pop", introStyle: "newjeans-pop",
                    introGlyphs: [
                        ["N", "#f7f7ef", -5, 3], ["e", "#f7f7ef", 3, -2], ["w", "#f7f7ef", -2, 2],
                        ["J", "#f78cc0", -4, -3], ["e", "#f78cc0", 3, 2], ["a", "#f78cc0", -2, -1],
                        ["n", "#f78cc0", 2, 2], ["s", "#f78cc0", -3, -2]
                    ],
                    logo: null
                },
                {
                    src: "Fundos/Supernatural.webm", cover: "Fundos/Capas/supernatural.jpg", coverBg: ["#292849", "#111624"],
                    type: "clip", title: "Supernatural", titleParts: [["Super", "#f7f7ef"], ["natural", "#f598b4"]],
                    subtitle: "Japan Debut Single · Supernatural", year: "2024", catalog: "ADOR-NJ08", memberIndex: 2,
                    accent: "#f598b4", fontStyle: "rounded-display", introStyle: "supernatural",
                    introLines: [
                        [["S", "#f04b98", -9, 4], ["u", "#f55d87", 6, -5], ["p", "#f66b2d", -6, 1], ["e", "#f89b24", 8, 3], ["r", "#f9dc29", -7, -3]],
                        [["N", "#f5ee33", -8, 2], ["a", "#8ee23a", 6, 5], ["t", "#1ac562", -5, -5], ["u", "#1bc7b4", 7, 2], ["r", "#28b4f4", -6, 0], ["a", "#1f8ded", 5, 4], ["l", "#784fc4", -10, -1]]
                    ],
                    logo: null
                },
                {
                    src: "Fundos/Bubble Gum.webm", cover: "Fundos/Capas/bubble-gum.jpg", coverBg: ["#c85a87", "#241526"],
                    type: "clip", title: "Bubble Gum", titleParts: [["Bubble ", "#f7f7ef"], ["Gum", "#f598d2"]],
                    subtitle: "Single · Bubble Gum", year: "2024", catalog: "ADOR-NJ09", memberIndex: 1,
                    accent: "#f598d2", fontStyle: "bubblegum", introStyle: "bubble-gum", logo: null
                },
                {
                    src: "Fundos/Cool With You.webm", cover: "Fundos/Capas/Cool-with-you.jpg", coverBg: ["#2f3f68", "#101827"],
                    type: "clip", title: "Cool With You", titleParts: [["Cool With ", "#f7f7ef"], ["You", "#8fd3ff"]],
                    subtitle: "2nd EP · Get Up", year: "2023", catalog: "ADOR-NJ10", memberIndex: 3,
                    accent: "#8fd3ff", fontStyle: "coolwithyou", introStyle: "cool-with-you", logo: null
                },
                {
                    src: "Fundos/OMG.webm", cover: "Fundos/Capas/omg.jpg", coverBg: ["#5c2f56", "#191226"],
                    type: "clip", title: "OMG", titleParts: [["OMG", "#f7f7ef"]],
                    subtitle: "Single Album · OMG", year: "2023", catalog: "ADOR-NJ11", memberIndex: 0,
                    accent: "#f598b4", fontStyle: "omg", introStyle: "omg", logo: null
                }
            ];

            const FONT_CLASSES = [
                "font-serif-editorial", "font-geometric-sans", "font-modern-clean",
                "font-rounded-display", "font-bubble-pop", "font-condensed-deco",
                "font-calligraphy", "font-retro-script", "font-heavy-italic",
                "font-bubblegum", "font-coolwithyou", "font-omg"
            ];

            const EXACT_TITLE_VECTORS = {
                "bubble-gum": `<svg class="bubblegum-svg-exact exact-title-vector" viewBox="43 10 566 273" aria-hidden="true">
            <filter id="bg-soft-glow" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feFlood flood-color="#d8f3ff" flood-opacity="0.72" result="color" />
              <feComposite in="color" in2="blur" operator="in" result="glow" />
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <g transform="rotate(-3 326 98)" filter="url(#bg-soft-glow)">
              <path
                fill="#ffffff"
                fill-rule="evenodd"
                d="M54 148
                   C58 100, 78 44, 124 34
                   C156 27, 182 48, 180 78
                   C179 90, 173 98, 166 102
                   C178 112, 183 130, 174 148
                   L140 150
                   C144 134, 140 116, 126 114
                   C110 112, 98 122, 90 148 Z
                   M106 84
                   C110 64, 134 56, 148 68
                   C153 73, 151 82, 142 84
                   C128 87, 112 88, 106 84 Z"
              />
              <path
                fill="#ffffff"
                d="M190 54
                   C190 48, 214 48, 216 54
                   L214 114
                   C214 128, 224 134, 232 132
                   C242 130, 245 118, 245 108
                   L246 54
                   C246 48, 270 48, 270 55
                   L268 118
                   C267 148, 248 160, 226 158
                   C202 156, 189 140, 190 112 Z"
              />
              <path
                fill="#ffffff"
                fill-rule="evenodd"
                d="M278 148
                   C280 100, 290 54, 316 38
                   C338 25, 366 44, 362 76
                   C360 88, 353 95, 346 98
                   C358 106, 364 124, 354 142
                   C344 156, 314 158, 278 148 Z
                   M314 78 C316 62, 336 60, 338 72 C339 80, 328 84, 314 82 Z
                   M310 124 C312 106, 336 104, 338 120 C339 130, 324 134, 310 128 Z"
              />
              <path
                fill="#ffffff"
                fill-rule="evenodd"
                d="M370 148
                   C370 98, 378 52, 404 38
                   C426 26, 456 44, 452 76
                   C450 88, 444 95, 437 98
                   C450 106, 456 124, 446 142
                   C436 156, 406 158, 370 148 Z
                   M404 78 C406 62, 426 60, 428 72 C429 80, 418 84, 404 82 Z
                   M402 124 C404 106, 428 104, 430 120 C431 130, 416 134, 402 128 Z"
              />
              <path
                fill="#ffffff"
                d="M464 40
                   C464 34, 488 34, 490 42
                   C488 76, 486 106, 490 122
                   C494 128, 506 126, 514 124
                   C520 123, 522 146, 514 148
                   C496 154, 468 152, 462 132
                   C458 112, 461 74, 464 40 Z"
              />
              <path
                fill="#ffffff"
                d="M526 96
                   C524 58, 550 38, 588 40
                   C594 40, 594 64, 586 64
                   C566 64, 554 70, 554 80
                   C564 80, 576 80, 582 82
                   C587 84, 586 102, 579 103
                   C570 104, 560 104, 552 104
                   C553 118, 566 126, 592 124
                   C600 124, 602 148, 592 150
                   C554 156, 527 136, 526 96 Z"
              />
            </g>
            <g transform="rotate(-3 330 220)">
              <g filter="url(#bg-soft-glow)">
                <path
                  fill="#ffffff"
                  d="M316 178
                     C304 164, 282 162, 260 168
                     C230 176, 218 202, 224 228
                     C230 256, 256 268, 286 264
                     C314 260, 330 242, 330 218
                     C330 208, 326 202, 316 202
                     L278 202
                     C272 202, 272 224, 279 224
                     L302 224
                     C300 234, 288 240, 274 240
                     C258 240, 248 230, 249 214
                     C250 198, 262 188, 278 188
                     C292 188, 300 194, 306 198
                     C314 202, 324 188, 316 178 Z"
                />
                <path
                  fill="#ffffff"
                  d="M342 176
                     C342 168, 368 168, 368 176
                     L368 222
                     C368 236, 376 242, 384 240
                     C394 238, 398 228, 398 218
                     L398 176
                     C398 168, 424 168, 424 176
                     L424 224
                     C424 252, 406 266, 382 266
                     C358 266, 342 250, 342 222 Z"
                />
                <path
                  transform="rotate(-8 486 216)"
                  fill="#ffffff"
                  d="M430 256
                     C426 226, 432 190, 444 174
                     C454 162, 476 164, 486 184
                     C498 162, 524 160, 536 178
                     C548 194, 546 228, 536 256
                     C532 264, 514 264, 514 252
                     C516 232, 516 208, 512 198
                     C508 190, 496 196, 496 214
                     L496 248
                     C496 258, 474 258, 474 248
                     L474 212
                     C474 194, 458 190, 456 208
                     C454 226, 454 244, 454 254
                     C454 264, 432 264, 430 256 Z"
                />
              </g>
            </g>
          </svg>`,
                "cool-with-you": `<svg class="cool-svg-exact exact-title-vector" viewBox="160 47 448 279" aria-hidden="true">
            <g transform="translate(-26, 0)" fill="#e4e2df">
              <path
                d="M320 74
                   C308 50, 272 48, 236 74
                   C200 100, 184 146, 200 180
                   C212 204, 248 206, 276 188
                   C294 176, 298 158, 286 150
                   C278 144, 268 152, 274 162
                   C278 168, 276 174, 266 180
                   C248 190, 224 186, 224 156
                   C224 126, 242 90, 272 72
                   C290 62, 306 62, 314 74 Z"
              />
              <circle cx="318" cy="76" r="8.5" />
              <circle cx="277" cy="154" r="6.5" />
              <g transform="translate(292, 186) skewX(-20)">
                <path
                  fill-rule="evenodd"
                  d="M17 -41 C28 -41 34 -32 34 -20 C34 -8 28 1 17 1 C6 1 0 -8 0 -20 C0 -32 6 -41 17 -41 Z
                     M17 -35 C12 -35 10 -28 10 -20 C10 -12 12 -5 17 -5 C22 -5 24 -12 24 -20 C24 -28 22 -35 17 -35 Z"
                />
              </g>
              <g transform="translate(332, 186) skewX(-20)">
                <path
                  fill-rule="evenodd"
                  d="M17 -41 C28 -41 34 -32 34 -20 C34 -8 28 1 17 1 C6 1 0 -8 0 -20 C0 -32 6 -41 17 -41 Z
                     M17 -35 C12 -35 10 -28 10 -20 C10 -12 12 -5 17 -5 C22 -5 24 -12 24 -20 C24 -28 22 -35 17 -35 Z"
                />
              </g>
              <g transform="translate(372, 186) skewX(-20)">
                <path
                  d="M0 -66 C8 -68 15 -72 20 -76 L20 -10 C20 -4 23 -2 28 -6 L29 -3 C23 3 12 3 9 -6 L9 -62 C6 -61 3 -61 0 -63 Z"
                />
              </g>
              <path
                d="M294 210
                   C282 194, 256 194, 244 210
                   C236 222, 242 238, 256 238
                   C266 238, 270 228, 264 222
                   C260 218, 254 220, 254 226
                   C248 222, 248 212, 256 206
                   C266 198, 282 202, 288 214
                   L274 260
                   L284 260
                   L312 222
                   L304 260
                   L314 260
                   L354 202
                   L345 202
                   L314 246
                   L322 206
                   L314 206
                   L286 244 Z"
              />
              <circle cx="261" cy="227" r="5.5" />
              <g transform="translate(338, 258) skewX(-20)">
                <path d="M0 -36 C6 -38 12 -40 16 -43 L16 -10 C16 -5 19 -3 24 -7 L25 -4 C19 2 8 2 5 -7 L5 -33 L0 -33 Z" />
                <circle cx="11" cy="-54" r="5.5" />
              </g>
              <g transform="translate(358, 258) skewX(-20)">
                <path d="M4 -56 L15 -60 L15 -10 C15 -4 19 -3 24 -7 L25 -4 C19 2 7 2 4 -7 Z" />
                <path d="M-2 -40 L24 -40 L23 -34 L-3 -34 Z" />
              </g>
              <g transform="translate(382, 258) skewX(-20)">
                <path
                  d="M0 -66 C8 -68 14 -72 19 -76 L19 -30 C23 -38 30 -42 36 -41 C42 -40 44 -33 44 -24 L44 -10
                     C44 -5 47 -3 51 -7 L52 -4 C46 2 35 2 33 -7 L33 -25 C33 -31 30 -34 26 -32 C21 -30 19 -22 19 -15
                     L19 0 L8 0 L8 -62 L0 -63 Z"
                />
              </g>
              <path
                d="M424 198
                   C434 166, 464 148, 488 158
                   C498 162, 496 172, 488 182
                   C474 200, 468 214, 478 218
                   C488 222, 504 208, 520 184
                   L534 156
                   L546 156
                   L498 258
                   C480 298, 456 322, 434 318
                   C416 314, 412 292, 424 276
                   C432 266, 446 266, 450 274
                   C452 280, 446 284, 440 282
                   C434 280, 428 286, 430 296
                   C432 308, 444 310, 458 298
                   C470 286, 484 260, 500 226
                   C484 238, 464 240, 454 228
                   C446 218, 450 198, 464 180
                   C474 168, 474 162, 464 162
                   C450 162, 438 176, 430 200 Z"
              />
              <circle cx="445" cy="276" r="6.5" />
              <g transform="translate(520, 228) skewX(-20)">
                <path
                  fill-rule="evenodd"
                  d="M17 -41 C28 -41 34 -32 34 -20 C34 -8 28 1 17 1 C6 1 0 -8 0 -20 C0 -32 6 -41 17 -41 Z
                     M17 -35 C12 -35 10 -28 10 -20 C10 -12 12 -5 17 -5 C22 -5 24 -12 24 -20 C24 -28 22 -35 17 -35 Z"
                />
              </g>
              <g transform="translate(560, 228) skewX(-20)">
                <path
                  d="M0 -36 C6 -38 12 -40 16 -42 L16 -14 C16 -8 19 -5 24 -7 C29 -9 32 -16 32 -24 L32 -41
                     L43 -41 L43 -10 C43 -5 46 -3 50 -7 L51 -4 C45 2 34 2 32 -6 C27 0 19 3 12 1
                     C7 -1 5 -7 5 -14 L5 -33 L0 -33 Z"
                />
              </g>
              <text
                x="534"
                y="272"
                font-family="Cormorant Garamond, Georgia, serif"
                font-style="italic"
                font-weight="500"
                font-size="31"
                letter-spacing="1.2"
              >Side B</text>
            </g>
          </svg>`,
                omg: `<svg class="omg-svg-exact exact-title-vector" viewBox="19 21 522 171" aria-hidden="true">
            <path
              d="M114 33
                 C149 27, 178 44, 189 72
                 C201 102, 196 146, 172 169
                 C150 189, 108 190, 81 186
                 C54 182, 31 158, 25 129
                 C18 96, 36 62, 65 44
                 C81 35, 96 35, 114 33 Z"
              fill="#000000"
              stroke="#ffffff"
              stroke-width="3.2"
              stroke-linejoin="round"
            />
            <path
              d="M107 95
                 C117 92, 128 96, 128 106
                 C128 117, 116 125, 104 123
                 C94 121, 90 113, 94 104
                 C97 98, 101 97, 107 95 Z"
              fill="#000000"
              stroke="#ffffff"
              stroke-width="3.2"
              stroke-linejoin="round"
            />
            <path
              d="M214 55
                 C218 44, 232 39, 244 46
                 C255 52, 265 65, 277 65
                 C291 65, 305 55, 316 44
                 C332 28, 355 24, 369 31
                 C381 37, 381 54, 382 70
                 C384 93, 392 126, 388 148
                 C384 166, 368 171, 356 164
                 C346 158, 341 141, 336 126
                 C331 112, 326 105, 318 110
                 C309 116, 297 132, 282 135
                 C267 138, 255 129, 249 117
                 C245 110, 243 125, 242 138
                 C240 156, 230 169, 217 167
                 C204 165, 204 146, 205 127
                 C206 104, 208 72, 214 55 Z"
              fill="#000000"
              stroke="#ffffff"
              stroke-width="3.2"
              stroke-linejoin="round"
            />
            <path
              d="M465 26
                 C483 22, 502 35, 509 47
                 C514 57, 503 68, 496 74
                 C484 72, 466 73, 456 85
                 C446 98, 449 124, 462 139
                 C471 148, 487 148, 493 139
                 C497 133, 487 125, 481 116
                 C476 109, 481 98, 493 99
                 C511 100, 529 109, 535 126
                 C542 146, 533 175, 509 183
                 C484 192, 450 185, 434 163
                 C417 140, 409 108, 417 77
                 C424 50, 438 32, 465 26 Z"
              fill="#000000"
              stroke="#ffffff"
              stroke-width="3.2"
              stroke-linejoin="round"
            />
          </svg>`
            };

            function applyExactTitleVector(item, titleEl) {
                const markup = EXACT_TITLE_VECTORS[item.introStyle];
                if (!markup) return;
                titleEl.innerHTML = markup;
                titleEl.classList.add("has-exact-vector");
            }

            const ICON_PAUSE_SVG = `<rect x="3.5" y="2.5" width="3.2" height="11" rx="1.2" /><rect x="9.3" y="2.5" width="3.2" height="11" rx="1.2" />`;
            const ICON_PLAY_SVG = `<path d="M4.3 2.7a1 1 0 0 1 1.5-.86l7.8 5.29a1 1 0 0 1 0 1.72l-7.8 5.29a1 1 0 0 1-1.5-.86V2.7Z" />`;

            const PLAY_MODES = [
                { id: "loop",     label: "LOOP", svg: `<path d="M12.5 5.5A5 5 0 1 0 13 9" /><path d="M12.8 2.5v3h-3" />` },
                { id: "sequence", label: "FILA", svg: `<path d="M2.5 8h10" /><path d="M9 4.5L12.5 8 9 11.5" />` },
                { id: "shuffle",  label: "SHUF", svg: `<path d="M2.5 4.5h2.2l6.6 7h2.2" /><path d="M2.5 11.5h2.2l2-2.1M9.4 6.6l1.9-2.1h2.2" /><path d="M11.8 2.8l1.7 1.7-1.7 1.7M11.8 9.8l1.7 1.7-1.7 1.7" />` }
            ];

            const DESIGN_LABELS = { card: "CARD EDITION", vinyl: 'VINIL 12" EDITION', jewel: "JEWEL CD EDITION" };
            const MEDIA_ERROR_NAMES = {
                1: "carregamento abortado", 2: "erro de rede/arquivo",
                3: "falha ao decodificar", 4: "formato não suportado ou arquivo não encontrado"
            };

            const PREFS_KEY = "time-with-newjeans.dual.v1";
            const INTRO_VISIBLE_MS = 7000;
            const AUTOHIDE_MS = 5000;

            const dom = {
                root: document.documentElement, body: document.body,
                videoA: document.getElementById("wallpaper-video-a"), videoB: document.getElementById("wallpaper-video-b"),
                bgStill: document.getElementById("bg-still"), videoStatus: document.getElementById("video-status"),
                intro: document.getElementById("clip-intro"), introCoverWrap: document.getElementById("intro-cover-wrap"),
                introCoverImg: document.getElementById("intro-cover-img"), introCoverFallbackImg: document.getElementById("intro-cover-fallback-img"),
                introCoverFallbackCode: document.getElementById("intro-cover-fallback-code"), introBadgeText: document.getElementById("intro-badge-text"),
                introHero: document.getElementById("intro-hero"), introTitleWrap: document.getElementById("intro-title-wrap"),
                introSubtitle: document.getElementById("intro-subtitle"),
                editorialModeLabel: document.getElementById("editorial-mode-label"), editorialSub: document.getElementById("editorial-sub"),
                editorialTitleWrap: document.getElementById("editorial-title-wrap"),
                clockDisco: document.getElementById("relogio-disco"), clockCard: document.getElementById("relogio-card"),
                bunnyImg: document.getElementById("bunny-img"),
                clipBtnTop: document.getElementById("btn-fundo"), clipBtnLabel: document.getElementById("clip-btn-label"), clipNumberTop: document.getElementById("clip-number"),
                designButtons: Array.from(document.querySelectorAll("[data-design]")),
                clockCardEl: document.getElementById("clock-card"),
                autohideProgressCard: document.getElementById("autohide-progress-card"), autohideFillCard: document.getElementById("autohide-fill-card"),
                autohideProgressDisco: document.getElementById("autohide-progress-disco"), autohideFillDisco: document.getElementById("autohide-fill-disco"),
                clipYearBadge: document.getElementById("clip-year-badge"),
                pinBtnCard: document.getElementById("btn-pin-card"), pinBtnDisco: document.getElementById("btn-pin-disco"),
                pinLabels: Array.from(document.querySelectorAll(".pin-label")),
                panelToggleCard: document.getElementById("btn-panel-toggle-card"), panelToggleDisco: document.getElementById("btn-panel-toggle-disco"),
                ticketButtons: Array.from(document.querySelectorAll(".js-ticket-btn")),
                ticketMascots: Array.from(document.querySelectorAll(".js-ticket-mascot")),
                ticketMemberTags: Array.from(document.querySelectorAll(".js-ticket-member")),
                calMonths: Array.from(document.querySelectorAll(".js-cal-month")),
                calYears: Array.from(document.querySelectorAll(".js-cal-year")),
                calDays: Array.from(document.querySelectorAll(".js-cal-day")),
                calWeekdays: Array.from(document.querySelectorAll(".js-cal-weekday")),
                discPlaylistBtn: document.getElementById("btn-disc-playlist"), cdMemberImg: document.getElementById("cd-member-img"),
                clipNumberLarge: document.getElementById("clip-number-large"), nowPlayingLabel: document.getElementById("now-playing-label"),
                mediaTypeBadge: document.getElementById("media-type-badge"), clipKind: document.getElementById("clip-kind"),
                clipTitle: document.getElementById("clip-title"), clipSubtitle: document.getElementById("clip-subtitle"),
                albumStage: document.getElementById("album-stage"), vinylPeekBtn: document.getElementById("btn-vinyl-peek"),
                vinylLabelImg: document.getElementById("vinyl-label-img"), obiCode: document.getElementById("obi-code"),
                coverObiTitle: document.getElementById("obi-title"), coverArtwork: document.getElementById("cover-artwork"),
                coverArtworkImg: document.getElementById("cover-artwork-img"), coverFallbackHero: document.getElementById("cover-fallback-hero"),
                coverYearBadge: document.getElementById("cover-year-badge"),
                stickerKicker: document.getElementById("sticker-kicker"), stickerMeta: document.getElementById("sticker-meta"),
                coverTitleWrap: document.getElementById("cover-title-wrap"), coverSubtitle: document.getElementById("cover-subtitle"),
                flipToBBtn: document.getElementById("btn-flip-side-b"), flipToABtn: document.getElementById("btn-flip-side-a"),
                creditFormat: document.getElementById("credit-format"), creditCatalog: document.getElementById("credit-catalog"),
                creditMember: document.getElementById("credit-member"),
                progressRows: Array.from(document.querySelectorAll(".js-progress-row")),
                timeCurrents: Array.from(document.querySelectorAll(".js-time-current")),
                timeDurations: Array.from(document.querySelectorAll(".js-time-duration")),
                seekTracks: Array.from(document.querySelectorAll(".js-seek-track")),
                seekFills: Array.from(document.querySelectorAll(".js-seek-fill")),
                seekHeroes: Array.from(document.querySelectorAll(".js-seek-hero")),
                prevButtons: Array.from(document.querySelectorAll(".js-btn-prev")),
                nextButtons: Array.from(document.querySelectorAll(".js-btn-next")),
                playButtons: Array.from(document.querySelectorAll(".js-btn-play")),
                playIcons: Array.from(document.querySelectorAll(".js-play-icon")),
                playLabels: Array.from(document.querySelectorAll(".js-play-label")),
                modeButtons: Array.from(document.querySelectorAll(".js-btn-mode")),
                modeIcons: Array.from(document.querySelectorAll(".js-mode-icon")),
                modeLabels: Array.from(document.querySelectorAll(".js-mode-label")),
                muteButtons: Array.from(document.querySelectorAll(".js-btn-mute")),
                muteIcons: Array.from(document.querySelectorAll(".js-mute-icon")),
                volumeSliders: Array.from(document.querySelectorAll(".js-volume-slider")),
                playlistBtn: document.getElementById("btn-playlist"), playlistDrawer: document.getElementById("playlist-drawer"),
                playlistCloseBtn: document.getElementById("btn-close-playlist"),
                playlistListCard: document.getElementById("playlist-list-card"), playlistListDisco: document.getElementById("playlist-list-disco"),
                barsCardContainer: document.getElementById("audio-bars-card"), barsDiscoContainer: document.getElementById("audio-bars-disco"),
                collapsedBarsContainer: document.getElementById("obi-dock-bars"),
                collapsedDock: document.getElementById("collapsed-dock"), dockTipState: document.getElementById("dock-tip-state"),
                dockTipTitle: document.getElementById("dock-tip-title"), dockTipSub: document.getElementById("dock-tip-sub"),
                obiCatalog: document.getElementById("obi-dock-catalog"), dockObiTitle: document.getElementById("obi-dock-title"),
                obiEdition: document.getElementById("obi-dock-edition"), obiBarcode: document.getElementById("obi-dock-barcode"),
                dockPlayBtn: document.getElementById("btn-dock-play"), dockPlayIcon: document.getElementById("dock-play-icon"),
                dockExpandBtn: document.getElementById("btn-dock-expand")
            };

            function loadPrefs() {
                try {
                    const raw = window.localStorage.getItem(PREFS_KEY);
                    if (!raw) return {};
                    const parsed = JSON.parse(raw);
                    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
                } catch (err) { return {}; }
            }

            const prefs = loadPrefs();
            function savePref(key, value) {
                prefs[key] = value;
                try { window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (err) {}
            }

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
            let everLoadedRealVideo = false;

            let designMode = ["vinyl", "jewel"].includes(prefs.designMode) ? prefs.designMode : "vinyl";
            let currentIndex = Number.isInteger(prefs.wallpaperIndex) && prefs.wallpaperIndex >= 0 && prefs.wallpaperIndex < WALLPAPERS.length ? prefs.wallpaperIndex : 0;
            let ticketMemberIndex = Number.isInteger(prefs.ticketMemberIndex) && prefs.ticketMemberIndex >= 0 && prefs.ticketMemberIndex < POWERPUFF_MEMBERS.length ? prefs.ticketMemberIndex : (new Date().getDate() - 1) % POWERPUFF_MEMBERS.length;
            const savedModeIndex = PLAY_MODES.findIndex((m) => m.id === prefs.playMode);
            let playModeIndex = savedModeIndex >= 0 ? savedModeIndex : 0;
            let userVolume = Number.isFinite(Number(prefs.volume)) ? Math.min(Math.max(Number(prefs.volume), 0), 1) : 0.7;
            let isMuted = Boolean(prefs.muted);
            let userPaused = false;
            let autoHideEnabled = typeof prefs.autoHide === "boolean" ? prefs.autoHide : false;
            let isPanelCollapsed = prefs.panelState === "collapsed";
            let isPlaylistOpen = false;
            let isFlipped = false;
            let isFlippingNow = false;
            let isHoveringStage = false;
            let isDraggingSeek = false;
            let autoHideRemaining = AUTOHIDE_MS;
            let introTimer = null;
            let flipTimer = null;
            let resetBarsFlag = false;
            const failedCovers = new Set();

            function buildDualToneFragment(parts) {
                const frag = document.createDocumentFragment();
                if (!Array.isArray(parts)) return frag;
                parts.forEach(([text, color]) => {
                    const span = document.createElement("span");
                    span.textContent = text;
                    if (color) span.style.color = color;
                    frag.append(span);
                });
                return frag;
            }

            function createStylizedTitle(item, tagName, scaleBase) {
                const el = document.createElement(tagName || "h2");
                const styleMod = item.introStyle ? ` styled-title--${item.introStyle}` : "";
                const customFont = ["bubblegum", "coolwithyou", "omg"].includes(item.fontStyle);
                const fontMod = item.introStyle && !customFont ? "" : ` font-${item.fontStyle}`;
                el.className = `styled-title${fontMod}${styleMod}`;
                el.style.setProperty("--title-fs", `calc(${scaleBase} * var(--s))`);

                if (item.introStyle === "attention-mixed" && Array.isArray(item.attentionGlyphs)) {
                    item.attentionGlyphs.forEach(([ch, cls, rot, dy, sc, mx]) => {
                        const wrap = document.createElement("span");
                        wrap.className = `att-glyph ${cls}`;
                        wrap.style.setProperty("--rot", `${rot}deg`);
                        wrap.style.setProperty("--dy", String(dy));
                        wrap.style.setProperty("--sc", String(sc));
                        wrap.style.setProperty("--mx", mx);
                        const stroke = document.createElement("span");
                        stroke.className = "att-glyph__stroke"; stroke.setAttribute("aria-hidden", "true"); stroke.textContent = ch;
                        const fill = document.createElement("span");
                        fill.className = "att-glyph__fill"; fill.textContent = ch;
                        wrap.append(stroke, fill); el.append(wrap);
                    });
                } else if (item.introStyle === "how-sweet-script") {
                    el.innerHTML = `<span class="hs-line hs-line--top">How</span><span class="hs-line hs-line--bottom">Sweet</span>`;
                } else if (item.introStyle === "right-now-deco") {
                    el.textContent = "RIGHT NOW";
                } else if (item.introStyle === "hurt-citypop") {
                    el.innerHTML = `<span class="hurt-main">HURT</span><span class="hurt-sub">NEW JEANS</span>`;
                } else if (item.introStyle === "ditto-script") {
                    el.innerHTML =
                        `<svg class="ditto-swash" viewBox="0 0 420 150" fill="none" aria-hidden="true">` +
                        `<path d="M58 58C24 22 108 10 144 46C170 72 90 128 32 106C6 96 30 68 96 58" stroke="rgba(255,244,249,0.68)" stroke-width="1.6" stroke-linecap="round"/>` +
                        `<path d="M180 42C242 18 366 12 390 54C406 82 356 108 324 88C304 76 320 50 356 54" stroke="rgba(255,244,249,0.64)" stroke-width="1.5" stroke-linecap="round"/>` +
                        `<path d="M98 118C164 146 296 144 352 108" stroke="rgba(255,244,249,0.62)" stroke-width="1.4" stroke-linecap="round"/>` +
                        `</svg><span class="ditto-word">Ditto</span>`;
                } else if (item.introStyle === "get-up-layered") {
                    el.innerHTML =
                        `<span class="getup-back" aria-hidden="true"><span class="getup-back__stroke">GET UP</span><span class="getup-back__fill">GET UP</span></span>` +
                        `<span class="getup-front">Get Up</span>` +
                        `<span class="getup-sparkle" aria-hidden="true">✦</span>` +
                        `<span class="getup-sparkle getup-sparkle--r" aria-hidden="true">✦</span>`;
                } else if (item.introStyle === "newjeans-pop" && Array.isArray(item.introGlyphs)) {
                    item.introGlyphs.forEach(([ch, color, rot, dy]) => {
                        const glyph = document.createElement("span");
                        glyph.className = "njpop-glyph"; glyph.textContent = ch;
                        glyph.style.setProperty("--clr", color); glyph.style.setProperty("--rot", `${rot}deg`); glyph.style.setProperty("--dy", String(dy));
                        el.append(glyph);
                    });
                } else if (item.introStyle === "newjeans-oval") {
                    el.textContent = "NewJeans";
                } else if (item.introStyle === "bubble-gum") {
                    el.innerHTML = `<span>Bubble</span><span>Gum</span>`;
                } else if (item.introStyle === "cool-with-you") {
                    el.innerHTML = `<span>Cool</span><span>With You</span><span class="cwy-sub">Side B</span>`;
                } else if (item.introStyle === "omg") {
                    el.setAttribute("aria-label", "OMG");
                    el.innerHTML =
                        `<svg viewBox="0 0 360 120" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
                        `<path d="M58 18C32 20 14 40 16 66C18 90 36 104 62 102C88 100 108 82 108 58C108 32 88 16 58 18Z"/>` +
                        `<path d="M56 50C49 52 46 59 50 66C55 72 66 70 67 61C68 53 62 49 56 50Z"/>` +
                        `<path d="M126 92C122 86 121 38 124 28C128 19 141 24 152 38C160 48 166 50 176 42C186 33 196 18 208 22C216 25 215 62 214 82C213 96 202 100 194 94C186 88 188 64 184 56C178 64 166 78 158 76C149 74 146 58 142 54C139 68 144 88 138 94C134 98 129 96 126 92Z"/>` +
                        `<path d="M296 34C288 14 256 14 240 34C226 52 228 84 246 98C268 112 302 106 310 82C314 68 308 58 292 58C280 58 274 62 276 68C278 74 288 74 286 78C278 86 258 84 254 64C252 44 268 34 286 40C292 42 296 40 296 34Z"/>` +
                        `</svg>`;
                } else if (Array.isArray(item.introLines) && item.introLines.length > 0) {
                    item.introLines.forEach((letters) => {
                        const line = document.createElement("span");
                        line.className = "intro-word-line";
                        letters.forEach(([ch, color, rot, dy]) => {
                            const glyph = document.createElement("span");
                            glyph.className = "intro-glyph"; glyph.textContent = ch;
                            glyph.style.setProperty("--clr", color); glyph.style.setProperty("--rot", `${rot}deg`); glyph.style.setProperty("--dy", String(dy));
                            line.append(glyph);
                        });
                        el.append(line);
                    });
                } else {
                    el.append(buildDualToneFragment(item.titleParts));
                }
                applyExactTitleVector(item, el);
                return el;
            }

            function bindCoverArt(item) {
                dom.introCoverFallbackCode.textContent = item.type === "photo" ? "STILL" : (item.year || "");
                bindPowerpuff(dom.introCoverFallbackImg, item.memberIndex);
                bindPowerpuff(dom.coverFallbackHero, item.memberIndex);

                const coverPath = item.cover ? encodeURI(item.cover) : "";
                dom.introCoverWrap.dataset.coverSrc = coverPath;
                dom.coverArtwork.dataset.coverSrc = coverPath;

                const setFallbackState = (useFallback) => {
                    dom.introCoverWrap.classList.toggle("is-fallback", useFallback);
                    dom.coverArtwork.classList.toggle("is-fallback", useFallback);
                };

                if (!coverPath || failedCovers.has(coverPath)) {
                    setFallbackState(true);
                    dom.introCoverImg.removeAttribute("src");
                    dom.coverArtworkImg.removeAttribute("src");
                    return;
                }

                if (dom.coverArtworkImg.getAttribute("src") === coverPath && dom.coverArtworkImg.complete && dom.coverArtworkImg.naturalWidth > 0) {
                    setFallbackState(false);
                    return;
                }

                setFallbackState(true);
                const probe = new Image();
                probe.onload = () => {
                    if (dom.coverArtwork.dataset.coverSrc !== coverPath) return;
                    dom.introCoverImg.src = coverPath;
                    dom.coverArtworkImg.src = coverPath;
                    setFallbackState(false);
                };
                probe.onerror = () => {
                    if (dom.coverArtwork.dataset.coverSrc !== coverPath) return;
                    failedCovers.add(coverPath);
                    dom.introCoverImg.removeAttribute("src");
                    dom.coverArtworkImg.removeAttribute("src");
                    setFallbackState(true);
                };
                probe.src = coverPath;
            }

            function renderClipIntro(item) {
                const member = POWERPUFF_MEMBERS[item.memberIndex] || POWERPUFF_MEMBERS[0];
                const typeLabel = item.type === "photo" ? "PHOTO" : "CLIP";
                window.clearTimeout(introTimer);
                dom.introBadgeText.textContent = `${item.year} · ${typeLabel} · ${member.name.toUpperCase()}`;
                dom.introSubtitle.textContent = item.subtitle;
                bindPowerpuff(dom.introHero, item.memberIndex);
                dom.introTitleWrap.innerHTML = "";
                dom.introTitleWrap.append(createStylizedTitle(item, "h2", 68));

                if (designMode === "card" || isPanelCollapsed) {
                    dom.intro.classList.remove("is-visible");
                    void dom.intro.offsetWidth;
                    dom.intro.classList.add("is-visible");
                    introTimer = window.setTimeout(() => dom.intro.classList.remove("is-visible"), 380 + INTRO_VISIBLE_MS);
                }
            }

            function setDesignMode(mode) {
                if (mode === "card" || mode === "disco") mode = designMode === "jewel" ? "jewel" : "vinyl";
                if (!["vinyl", "jewel"].includes(mode)) return;
                designMode = mode;
                dom.body.classList.remove("mode-card", "mode-vinyl", "mode-jewel");
                dom.body.classList.add(`mode-${designMode}`);
                dom.designButtons.forEach((btn) => {
                    const isPressed = btn.dataset.design === "disco"
                        ? designMode !== "card"
                        : btn.dataset.design === designMode;
                    btn.setAttribute("aria-pressed", String(isPressed));
                });
                dom.clipBtnLabel.textContent = designMode === "card" ? "CHANGE CLIP" : "NEXT DISC";
                dom.editorialModeLabel.textContent = DESIGN_LABELS[designMode];
                dom.creditFormat.textContent = designMode === "jewel" ? "STEREO CD · 44.1 kHz" : '12" LP · 33⅓ RPM';
                if (designMode === "card") setFlipped(false);
                else { togglePlaylist(false); dom.intro.classList.remove("is-visible"); }
                savePref("designMode", designMode);
                resetBarsFlag = true;
                updateClock(true);
            }

            function setFlipped(flip) {
                isFlipped = Boolean(flip);
                dom.albumStage.classList.toggle("is-flipped", isFlipped);
                isFlippingNow = true;
                window.clearTimeout(flipTimer);
                flipTimer = window.setTimeout(() => { isFlippingNow = false; resetBarsFlag = true; }, 780);
                if (isFlipped) autoHideRemaining = AUTOHIDE_MS;
            }

            function renderTicketMember() {
                const member = POWERPUFF_MEMBERS[ticketMemberIndex] || POWERPUFF_MEMBERS[0];
                dom.root.style.setProperty("--ticket-accent", member.color);
                dom.ticketMemberTags.forEach((el) => { el.textContent = member.name.toUpperCase(); });
                dom.ticketMascots.forEach((img) => bindPowerpuff(img, ticketMemberIndex));
                dom.ticketButtons.forEach((btn) => { btn.title = `Integrante do dia: ${member.name} — clique para alternar`; });
            }

            let prevFlip = { h: "", m: "", s: "" };
            function buildClockMarkup(h, m, s, fH, fM, fS) {
                return `<span class="sf-tile${fH}">${h}</span><span class="sf-sep">:</span>` +
                    `<span class="sf-tile${fM}">${m}</span><span class="sf-sep">:</span>` +
                    `<span class="sf-tile sf-tile--sec${fS}">${s}</span>`;
            }

            function updateClock(force) {
                const now = new Date();
                let h = String(now.getHours()).padStart(2, "0");
                let m = String(now.getMinutes()).padStart(2, "0");
                let s = String(now.getSeconds()).padStart(2, "0");
                try {
                    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
                    const parts = new Intl.DateTimeFormat("pt-BR", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(now);
                    const map = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
                    h = map.hour || h; m = map.minute || m; s = map.second || s;
                } catch (err) {}

                if (force || prevFlip.s !== s || prevFlip.m !== m || prevFlip.h !== h) {
                    const fH = !force && prevFlip.h && prevFlip.h !== h ? " is-flipping" : "";
                    const fM = !force && prevFlip.m && prevFlip.m !== m ? " is-flipping" : "";
                    const fS = !force && prevFlip.s && prevFlip.s !== s ? " is-flipping" : "";
                    const html = buildClockMarkup(h, m, s, fH, fM, fS);
                    const iso = now.toISOString();
                    dom.clockCard.dateTime = iso; dom.clockCard.innerHTML = html;
                    dom.clockDisco.dateTime = iso; dom.clockDisco.innerHTML = html;
                    prevFlip = { h, m, s };
                }

                const month = new Intl.DateTimeFormat("en-US", { month: "short" }).format(now).replace(".", "").toUpperCase();
                const day = String(now.getDate()).padStart(2, "0");
                const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(now).replace(".", "").toUpperCase();
                const year = String(now.getFullYear());
                dom.calMonths.forEach((el) => { el.textContent = month; });
                dom.calDays.forEach((el) => { el.textContent = day; });
                dom.calWeekdays.forEach((el) => { el.textContent = weekday; });
                dom.calYears.forEach((el) => { el.textContent = year; });
            }

            function applyVolume() {
                const effective = isMuted ? 0 : userVolume;
                videos.forEach((v) => { v.volume = effective; v.muted = effective === 0; });
                const pct = String(Math.round(effective * 100));
                dom.volumeSliders.forEach((slider) => {
                    slider.value = pct;
                    slider.style.setProperty("--vol-fill", `${pct}%`);
                });
                const iconSvg = effective === 0
                    ? `<path d="M2.5 6h2.8l3.5-3v10l-3.5-3H2.5z" /><path d="M11 6l3.5 4M14.5 6L11 10" />`
                    : `<path d="M2.5 6h2.8l3.5-3v10l-3.5-3H2.5z" /><path d="M11.2 5.5a3.5 3.5 0 0 1 0 5" />`;
                dom.muteButtons.forEach((btn) => btn.setAttribute("aria-pressed", String(effective === 0)));
                dom.muteIcons.forEach((icon) => { icon.innerHTML = iconSvg; });
            }

            window.wallpaperPropertyListener = {
                applyUserProperties(properties) {
                    if (!properties || typeof properties !== "object") return;
                    if (properties.english) window.njSetLanguage(Boolean(properties.english.value));
                    if (properties.notas) document.body.classList.toggle("notas-off", !properties.notas.value);
                    const volumeKey = Object.keys(properties).find((key) => /^volume\d*$/.test(key));
                    if (volumeKey && properties[volumeKey]) {
                        const val = Number(properties[volumeKey].value);
                        if (Number.isFinite(val)) {
                            userVolume = Math.min(Math.max(val / 100, 0), 1);
                            if (userVolume > 0) isMuted = false;
                            savePref("volume", userVolume); savePref("muted", isMuted); applyVolume();
                        }
                    }
                }
            };

            document.addEventListener("pointerdown", () => {
                if (userPaused || WALLPAPERS[currentIndex].type === "photo") return;
                const activeVid = videos[activeSlot];
                if (activeVid && activeVid.getAttribute("src")) {
                    applyVolume();
                    if (activeVid.paused) activeVid.play().catch(() => {});
                }
            }, { once: true });

            function formatTime(sec) {
                if (!Number.isFinite(sec) || sec < 0) return "00:00";
                const whole = Math.floor(sec);
                return `${String(Math.floor(whole / 60)).padStart(2, "0")}:${String(whole % 60).padStart(2, "0")}`;
            }

            function updateSeekUI(current, duration) {
                const valid = Number.isFinite(duration) && duration > 0;
                const ratio = valid ? Math.min(Math.max(current / duration, 0), 1) : 0;
                const curText = valid ? formatTime(current) : "00:00";
                const durText = valid ? formatTime(duration) : "--:--";
                const pct = `${(ratio * 100).toFixed(2)}%`;
                const valNow = String(Math.round(ratio * 100));
                dom.timeCurrents.forEach((el) => { el.textContent = curText; });
                dom.timeDurations.forEach((el) => { el.textContent = durText; });
                dom.seekFills.forEach((el) => { el.style.width = pct; });
                dom.seekTracks.forEach((el) => el.setAttribute("aria-valuenow", valNow));
            }

            function updatePlayToggleUI() {
                const item = WALLPAPERS[currentIndex];
                const isPhoto = item.type === "photo";
                const paused = isPhoto ? false : userPaused;
                dom.body.classList.toggle("is-paused", paused);
                dom.playButtons.forEach((btn) => {
                    btn.hidden = isPhoto; btn.classList.toggle("is-paused-state", paused);
                    btn.setAttribute("aria-pressed", String(!paused));
                    btn.setAttribute("aria-label", paused ? "Reproduzir vídeo" : "Pausar vídeo");
                });
                dom.playIcons.forEach((icon) => { icon.innerHTML = paused ? ICON_PLAY_SVG : ICON_PAUSE_SVG; });
                dom.playLabels.forEach((el) => { el.textContent = paused ? "PLAY" : "PAUSE"; });
                dom.dockPlayBtn.hidden = isPhoto; dom.dockPlayBtn.classList.toggle("is-paused-state", paused);
                dom.dockPlayIcon.innerHTML = paused ? ICON_PLAY_SVG : ICON_PAUSE_SVG;
                dom.dockPlayBtn.setAttribute("aria-label", paused ? "Reproduzir vídeo" : "Pausar vídeo");
                dom.progressRows.forEach((el) => el.classList.toggle("is-hidden-still", isPhoto));
                dom.dockTipState.textContent = isPhoto ? "PHOTO" : (paused ? "PLAY" : "PAUSE");
                dom.dockTipTitle.textContent = item.title;
                dom.dockTipSub.textContent = `NewJeans · ${item.year}`;
            }

            function updatePlayModeUI() {
                const mode = PLAY_MODES[playModeIndex];
                dom.modeIcons.forEach((icon) => { icon.innerHTML = mode.svg; });
                dom.modeLabels.forEach((el) => { el.textContent = mode.label; });
                dom.modeButtons.forEach((btn) => {
                    btn.setAttribute("aria-pressed", String(mode.id === "loop"));
                    btn.classList.toggle("is-active", mode.id === "loop");
                });
                videos.forEach((v) => { v.loop = mode.id === "loop"; });
                savePref("playMode", mode.id);
            }

            function populatePlaylistContainer(container, onSelect) {
                container.innerHTML = "";
                WALLPAPERS.forEach((item, idx) => {
                    const member = POWERPUFF_MEMBERS[item.memberIndex] || POWERPUFF_MEMBERS[0];
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "playlist-item" + (idx === currentIndex ? " is-current" : "");
                    btn.dataset.index = String(idx);
                    const num = document.createElement("span");
                    num.className = "playlist-item__num"; num.textContent = String(idx + 1).padStart(2, "0");
                    const dot = document.createElement("span");
                    dot.className = "playlist-item__dot"; dot.style.background = member.color;
                    const text = document.createElement("span");
                    text.className = "playlist-item__text";
                    const titleSpan = document.createElement("span");
                    titleSpan.append(buildDualToneFragment(item.titleParts));
                    const sub = document.createElement("span");
                    sub.className = "playlist-item__sub"; sub.textContent = item.subtitle;
                    text.append(titleSpan, sub);
                    const yr = document.createElement("span");
                    yr.className = "playlist-item__year"; yr.textContent = item.year;
                    btn.append(num, dot, text, yr);
                    btn.addEventListener("click", () => { selectWallpaper(idx); if (typeof onSelect === "function") onSelect(); });
                    container.append(btn);
                });
            }

            function buildPlaylists() {
                populatePlaylistContainer(dom.playlistListCard, () => togglePlaylist(false));
                populatePlaylistContainer(dom.playlistListDisco, () => setFlipped(false));
            }

            function highlightPlaylists() {
                document.querySelectorAll(".playlist-item").forEach((el) => {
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
                    while (pick === currentIndex) pick = Math.floor(Math.random() * WALLPAPERS.length);
                    return pick;
                }
                return (currentIndex + dir + WALLPAPERS.length) % WALLPAPERS.length;
            }

            function selectWallpaper(index) {
                currentIndex = ((index % WALLPAPERS.length) + WALLPAPERS.length) % WALLPAPERS.length;
                savePref("wallpaperIndex", currentIndex);
                const item = WALLPAPERS[currentIndex];
                const member = POWERPUFF_MEMBERS[item.memberIndex] || POWERPUFF_MEMBERS[0];
                const num = String(currentIndex + 1).padStart(2, "0");
                const typeLabel = item.type === "photo" ? "PHOTO" : "CLIP";
                const token = ++loadToken;

                dom.videoStatus.hidden = true;
                dom.root.style.setProperty("--clip-accent", item.accent);
                dom.root.style.setProperty("--clip-member-color", member.color);
                if (Array.isArray(item.coverBg)) {
                    dom.root.style.setProperty("--cover-bg-top", item.coverBg[0]);
                    dom.root.style.setProperty("--cover-bg-bottom", item.coverBg[1]);
                }

                dom.clipNumberTop.textContent = num;
                dom.clipNumberLarge.textContent = num;
                dom.obiCatalog.innerHTML = `NJ-${item.year.slice(2)}<br>${num}`;
                dom.dockObiTitle.textContent = item.title;
                dom.obiEdition.textContent = designMode === "jewel" ? "STEREO CD" : "STEREO";
                dom.clipYearBadge.textContent = item.year;
                dom.clipKind.textContent = typeLabel;
                dom.nowPlayingLabel.textContent = item.type === "photo" ? "VIEWING STILL" : "NOW PLAYING";
                dom.mediaTypeBadge.textContent = typeLabel;
                dom.clipSubtitle.textContent = item.subtitle;

                dom.clipTitle.classList.remove(...FONT_CLASSES);
                dom.clipTitle.classList.add(`font-${item.fontStyle}`);
                dom.clipTitle.innerHTML = "";
                dom.clipTitle.append(buildDualToneFragment(item.titleParts));

                dom.obiCode.innerHTML = `NJ-${item.year.slice(2)}<br>${num}`;
                dom.coverObiTitle.textContent = `${item.title.toUpperCase()} · NEWJEANS`;
                dom.coverYearBadge.textContent = item.year;
                dom.stickerKicker.textContent = item.sticker || "FIRST PRESSING";
                dom.stickerMeta.textContent = `${item.year} · ${typeLabel} · ${member.name.toUpperCase()}`;
                dom.editorialSub.textContent = `${item.year} · ${typeLabel} · ${member.name.toUpperCase()}`;
                dom.editorialTitleWrap.innerHTML = "";
                dom.editorialTitleWrap.append(createStylizedTitle(item, "h2", 48));
                dom.coverSubtitle.textContent = item.subtitle;
                window.Encarte?.mostrar(item.type === "clip" ? item.title : "");
                dom.creditCatalog.textContent = item.catalog || `ADOR-NJ${num}`;
                dom.creditMember.textContent = member.name.toUpperCase();

                dom.coverTitleWrap.innerHTML = "";
                dom.coverTitleWrap.append(createStylizedTitle(item, "h1", 58));

                bindPowerpuff(dom.cdMemberImg, item.memberIndex);
                bindPowerpuff(dom.vinylLabelImg, item.memberIndex);
                dom.seekHeroes.forEach((img) => bindPowerpuff(img, item.memberIndex));
                bindCoverArt(item);
                renderClipIntro(item);
                highlightPlaylists();

                if (item.type === "clip") userPaused = false;
                updatePlayToggleUI();

                if (item.type === "photo") {
                    videos.forEach((v) => {
                        v.oncanplay = null; v.onerror = null; v.onended = null;
                        v.classList.remove("is-active"); v.pause(); v.removeAttribute("src"); v.load();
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
                        dom.videoStatus.textContent = `PREVIEW SEM IMAGEM LOCAL · ${item.image}`;
                        dom.videoStatus.hidden = false;
                    };
                    probe.src = encodeURI(item.image);
                    updateSeekUI(0, 0);
                    return;
                }

                const nextSlot = 1 - activeSlot;
                const incoming = videos[nextSlot];
                const outgoing = videos[activeSlot];
                outgoing.onerror = null; outgoing.onended = null;
                outgoing.pause();
                outgoing.currentTime = 0;
                outgoing.removeAttribute("src");
                outgoing.load();
                incoming.oncanplay = null; incoming.onerror = null; incoming.onended = null;
                incoming.loop = PLAY_MODES[playModeIndex].id === "loop";
                incoming.volume = isMuted ? 0 : userVolume;
                incoming.muted = isMuted || userVolume === 0;
                incoming.src = encodeURI(item.src);

                incoming.oncanplay = () => {
                    if (token !== loadToken) return;
                    everLoadedRealVideo = true;
                    dom.bgStill.classList.remove("is-active");
                    incoming.classList.add("is-active");
                    outgoing.classList.remove("is-active");
                    activeSlot = nextSlot;
                    if (!userPaused) {
                        const attempt = incoming.play();
                        if (attempt && typeof attempt.catch === "function") {
                            attempt.catch((err) => {
                                if (err && err.name === "NotAllowedError" && !incoming.muted) {
                                    incoming.muted = true; incoming.play().catch(() => {});
                                }
                            });
                        }
                    }
                };

                incoming.onerror = () => {
                    if (token !== loadToken) return;
                    const code = incoming.error ? incoming.error.code : 0;
                    const reason = (MEDIA_ERROR_NAMES[code] || "erro desconhecido").toUpperCase();
                    dom.videoStatus.textContent = `MODO PREVIEW (${code}): ${reason} · ${item.src}`;
                    dom.videoStatus.hidden = false;
                };

                incoming.onended = () => {
                    if (token !== loadToken) return;
                    if (PLAY_MODES[playModeIndex].id !== "loop") selectWallpaper(getNextIndex(1));
                };
                incoming.load();
            }

            function togglePlayPause() {
                if (WALLPAPERS[currentIndex].type === "photo") return;
                userPaused = !userPaused;
                updatePlayToggleUI();
                const activeVid = videos[activeSlot];
                if (userPaused) activeVid.pause();
                else if (activeVid.getAttribute("src")) {
                    activeVid.play().catch((err) => {
                        if (err && err.name === "NotAllowedError") { activeVid.muted = true; activeVid.play().catch(() => {}); }
                    });
                }
            }

            function attachSeekHandlers(trackEl) {
                const seekAt = (clientX) => {
                    if (WALLPAPERS[currentIndex].type === "photo") return;
                    const rect = trackEl.getBoundingClientRect();
                    if (rect.width <= 0) return;
                    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
                    const v = videos[activeSlot];
                    if (Number.isFinite(v.duration) && v.duration > 0) {
                        v.currentTime = ratio * v.duration; updateSeekUI(v.currentTime, v.duration);
                    }
                };
                trackEl.addEventListener("pointerdown", (e) => {
                    isDraggingSeek = true; trackEl.classList.add("is-dragging");
                    try { trackEl.setPointerCapture(e.pointerId); } catch (err) {}
                    seekAt(e.clientX);
                });
                trackEl.addEventListener("pointermove", (e) => { if (isDraggingSeek) seekAt(e.clientX); });
                const end = () => { isDraggingSeek = false; trackEl.classList.remove("is-dragging"); };
                trackEl.addEventListener("pointerup", end); trackEl.addEventListener("pointercancel", end);
            }
            dom.seekTracks.forEach(attachSeekHandlers);

            function updatePinUI() {
                const label = autoHideEnabled ? "AUTO" : "FIXO";
                const title = autoHideEnabled ? "Auto-recolher ligado — clique para fixar" : "Painel fixo — clique para ativar auto-recolher";
                [dom.pinBtnCard, dom.pinBtnDisco].forEach((btn) => { btn.setAttribute("aria-pressed", String(!autoHideEnabled)); btn.title = title; });
                dom.pinLabels.forEach((el) => { el.textContent = label; });
            }

            function setPanelCollapsed(collapsed) {
                isPanelCollapsed = Boolean(collapsed);
                dom.body.classList.toggle("panel-collapsed", isPanelCollapsed);
                [dom.panelToggleCard, dom.panelToggleDisco].forEach((btn) => btn.setAttribute("aria-expanded", String(!isPanelCollapsed)));
                if (isPanelCollapsed) { togglePlaylist(false); setFlipped(false); }
                else autoHideRemaining = AUTOHIDE_MS;
                resetBarsFlag = true;
                savePref("panelState", isPanelCollapsed ? "collapsed" : "expanded");
            }

            [dom.clockCardEl, dom.albumStage].forEach((el) => {
                el.addEventListener("mouseenter", () => { isHoveringStage = true; });
                el.addEventListener("mouseleave", () => { isHoveringStage = false; autoHideRemaining = AUTOHIDE_MS; });
            });

            const scrollDiscoPlaylist = (e) => {
                if (!isFlipped) return;
                const list = dom.playlistListDisco;
                if (!list) return;
                const atTop = list.scrollTop <= 0;
                const atBottom = list.scrollTop + list.clientHeight >= list.scrollHeight - 1;
                if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) return;
                e.preventDefault();
                e.stopPropagation();
                list.scrollTop += e.deltaY;
            };
            dom.playlistListDisco.addEventListener("wheel", scrollDiscoPlaylist, { passive: false });
            dom.albumStage.addEventListener("wheel", scrollDiscoPlaylist, { passive: false });

            const BAR_COUNT = 32;
            const createBars = (container, className, count) => Array.from({ length: count }, () => {
                const el = document.createElement("span"); el.className = className; container.append(el); return el;
            });
            const barsCard = createBars(dom.barsCardContainer, "audio-visualizer__bar", BAR_COUNT);
            const barsDisco = createBars(dom.barsDiscoContainer, "audio-visualizer__bar", BAR_COUNT);
            const barsDock = Array.from({ length: 8 }, () => {
                const track = document.createElement("span");
                track.className = "obi-bar-track";
                const fill = document.createElement("span");
                fill.className = "obi-bar-fill";
                track.append(fill);
                dom.collapsedBarsContainer.append(track);
                return fill;
            });

            const displayedLevels = new Array(BAR_COUNT).fill(0);
            const spectrumShare = new Array(BAR_COUNT).fill(0.5);
            const lastBarScale = new Array(BAR_COUNT).fill(-1);
            const SOUND_THRESHOLD = 0.003;
            const TREBLE_BOOST = 1.6;
            const SPECTRUM_INFLUENCE = 0.45;
            let spectrumPeak = 0.05;
            let soundLevel = 0;
            let realAudioActive = false;
            let realAudioTimer = null;
            let waveTick = 0;

            function updateAudioVisualizer(audioArray) {
                if (!audioArray || audioArray.length < 128) return;
                let energy = 0;
                for (let i = 0; i < 64; i += 1) energy += (audioArray[i] + audioArray[64 + i]) / 2;
                energy /= 64;
                realAudioActive = Number.isFinite(energy) && energy > SOUND_THRESHOLD;
                soundLevel = Math.min(Math.sqrt(Math.max(energy - SOUND_THRESHOLD, 0) / 0.1), 1);
                window.clearTimeout(realAudioTimer);
                realAudioTimer = window.setTimeout(() => { realAudioActive = false; }, 350);
                if (!realAudioActive) return;

                let framePeak = 0;
                for (let i = 0; i < BAR_COUNT; i += 1) {
                    const f = i * 2;
                    const avg = Math.max(((audioArray[f] + audioArray[f + 1]) + (audioArray[64 + f] + audioArray[65 + f])) / 4, 0);
                    const boost = 1 + (i / (BAR_COUNT - 1)) * (TREBLE_BOOST - 1);
                    const lvl = Math.min(Math.sqrt(Math.max(avg - 0.0025, 0) * 4.6) * boost, 1);
                    displayedLevels[i] = lvl > displayedLevels[i] ? displayedLevels[i] + (lvl - displayedLevels[i]) * 0.65 : displayedLevels[i] * 0.84;
                    framePeak = Math.max(framePeak, displayedLevels[i]);
                }
                spectrumPeak = Math.max(framePeak, spectrumPeak * 0.995, 0.05);
                for (let i = 0; i < BAR_COUNT; i += 1) spectrumShare[i] = Math.min(displayedLevels[i] / spectrumPeak, 1);
            }
            if (typeof window.wallpaperRegisterAudioListener === "function") {
                window.wallpaperRegisterAudioListener(updateAudioVisualizer);
            }

            let lastFrame = performance.now();
            let lastAutohideScale = "";
            function tick(now) {
                const dt = Math.min((now - lastFrame) / 1000, 0.1);
                lastFrame = now;
                const item = WALLPAPERS[currentIndex];
                if (item.type === "clip" && !isDraggingSeek) {
                    const v = videos[activeSlot];
                    if (Number.isFinite(v.duration) && v.duration > 0) updateSeekUI(v.currentTime, v.duration);
                }

                const counting = autoHideEnabled && !isPanelCollapsed && !isHoveringStage && !isPlaylistOpen && !isFlipped;
                if (counting) {
                    autoHideRemaining = Math.max(0, autoHideRemaining - dt * 1000);
                    const scale = `scaleX(${(autoHideRemaining / AUTOHIDE_MS).toFixed(3)})`;
                    dom.autohideProgressCard.classList.add("is-running");
                    dom.autohideProgressDisco.classList.add("is-running");
                    if (scale !== lastAutohideScale) {
                        lastAutohideScale = scale;
                        dom.autohideFillCard.style.transform = scale;
                        dom.autohideFillDisco.style.transform = scale;
                    }
                    if (autoHideRemaining <= 0) setPanelCollapsed(true);
                } else {
                    dom.autohideProgressCard.classList.remove("is-running");
                    dom.autohideProgressDisco.classList.remove("is-running");
                }

                if (!isFlippingNow) {
                    if (resetBarsFlag) { lastBarScale.fill(-1); resetBarsFlag = false; }
                    const useDemoWave = !realAudioActive && !everLoadedRealVideo && !userPaused && item.type === "clip";
                    if (realAudioActive || useDemoWave) waveTick += dt * 3.1;
                    if (!realAudioActive) for (let i = 0; i < BAR_COUNT; i += 1) displayedLevels[i] *= 0.88;
                    const activeBars = isPanelCollapsed ? null : (designMode === "card" ? barsCard : barsDisco);
                    const audioGain = 0.35 + 0.65 * soundLevel;
                    for (let i = 0; i < BAR_COUNT; i += 1) {
                        let scale = 0.08;
                        if (realAudioActive) {
                            const wave = Math.abs(Math.sin(waveTick + i * 0.35) * Math.cos(waveTick * 0.6 - i * 0.15));
                            const shaped = (1 - SPECTRUM_INFLUENCE) + SPECTRUM_INFLUENCE * spectrumShare[i];
                            const blended = Math.max(displayedLevels[i], wave * shaped * audioGain * 0.88);
                            scale = 0.08 + Math.min(blended, 1) * 0.92;
                        } else if (useDemoWave) {
                            const wave = Math.abs(Math.sin(waveTick + i * 0.36) * Math.cos(waveTick * 0.62 - i * 0.18));
                            const center = 1 - Math.abs(i - 15.5) / 20;
                            scale = 0.1 + wave * 0.82 * Math.max(0.35, center);
                        } else if (displayedLevels[i] > 0.01) {
                            scale = 0.08 + displayedLevels[i] * 0.92;
                        }
                        if (Math.abs(scale - lastBarScale[i]) > 0.008) {
                            lastBarScale[i] = scale;
                            const tf = `scaleY(${scale.toFixed(3)})`;
                            if (activeBars) activeBars[i].style.transform = tf;
                            if (isPanelCollapsed && i % 4 === 0) barsDock[i / 4].style.width = `${Math.max(12, scale * 100)}%`;
                        }
                    }
                }
                window.requestAnimationFrame(tick);
            }

            dom.clipBtnTop.addEventListener("click", () => selectWallpaper(getNextIndex(1)));
            dom.designButtons.forEach((btn) => btn.addEventListener("click", () => setDesignMode(btn.dataset.design)));
            dom.nextButtons.forEach((btn) => btn.addEventListener("click", () => selectWallpaper(getNextIndex(1))));
            dom.prevButtons.forEach((btn) => btn.addEventListener("click", () => selectWallpaper(getNextIndex(-1))));
            dom.playButtons.forEach((btn) => btn.addEventListener("click", togglePlayPause));
            dom.dockPlayBtn.addEventListener("click", togglePlayPause);
            dom.discPlaylistBtn.addEventListener("click", () => togglePlaylist());
            dom.playlistBtn.addEventListener("click", () => togglePlaylist());
            dom.playlistCloseBtn.addEventListener("click", () => togglePlaylist(false));
            dom.flipToBBtn.addEventListener("click", () => setFlipped(true));
            dom.flipToABtn.addEventListener("click", () => setFlipped(false));
            dom.vinylPeekBtn.addEventListener("click", () => setFlipped(!isFlipped));
            dom.modeButtons.forEach((btn) => btn.addEventListener("click", () => { playModeIndex = (playModeIndex + 1) % PLAY_MODES.length; updatePlayModeUI(); }));
            dom.muteButtons.forEach((btn) => btn.addEventListener("click", () => {
                isMuted = !isMuted; if (!isMuted && userVolume === 0) userVolume = 0.7;
                savePref("volume", userVolume); savePref("muted", isMuted); applyVolume();
            }));
            dom.volumeSliders.forEach((slider) => slider.addEventListener("input", () => {
                userVolume = Number(slider.value) / 100; isMuted = userVolume === 0;
                slider.style.setProperty("--vol-fill", `${Math.round(userVolume * 100)}%`);
                savePref("volume", userVolume); savePref("muted", isMuted); applyVolume();
            }));
            [dom.pinBtnCard, dom.pinBtnDisco].forEach((btn) => btn.addEventListener("click", () => {
                autoHideEnabled = !autoHideEnabled; savePref("autoHide", autoHideEnabled); updatePinUI(); autoHideRemaining = AUTOHIDE_MS;
            }));
            [dom.panelToggleCard, dom.panelToggleDisco].forEach((btn) => btn.addEventListener("click", () => setPanelCollapsed(true)));
            dom.dockExpandBtn.addEventListener("click", () => setPanelCollapsed(false));
            dom.ticketButtons.forEach((btn) => btn.addEventListener("click", () => {
                ticketMemberIndex = (ticketMemberIndex + 1) % POWERPUFF_MEMBERS.length;
                savePref("ticketMemberIndex", ticketMemberIndex); renderTicketMember();
            }));
            dom.videoStatus.addEventListener("click", () => { dom.videoStatus.hidden = true; });

            function init() {
                buildPlaylists();
                updatePlayModeUI();
                updatePinUI();
                applyVolume();
                renderTicketMember();
                setDesignMode(designMode);
                updateClock(true);
                window.setInterval(() => updateClock(false), 1000);
                if (isPanelCollapsed) setPanelCollapsed(true);
                selectWallpaper(currentIndex);
                window.requestAnimationFrame(tick);
            }

            if (document.readyState === "complete") init();
            else window.addEventListener("load", init);
        })();


/* Rolagem das playlists por arrasto e botões: a roda do mouse não chega ao wallpaper na área de trabalho */
(() => {
    ["playlist-list-disco", "playlist-list-card"].forEach((id) => {
        const list = document.getElementById(id);
        if (!list) return;

        const bar = document.createElement("div");
        bar.className = "list-scroll";
        [[-1, "▲", "Subir lista"], [1, "▼", "Descer lista"]].forEach(([dir, icon, label]) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "pin-btn list-scroll__btn";
            btn.textContent = icon;
            btn.setAttribute("aria-label", label);
            btn.addEventListener("click", () => list.scrollBy({ top: dir * list.clientHeight * 0.7, behavior: "smooth" }));
            bar.append(btn);
        });
        list.after(bar);

        let startY = null, startTop = 0, dragged = false;
        list.addEventListener("mousedown", (e) => {
            if (e.button !== 0) return;
            startY = e.clientY;
            startTop = list.scrollTop;
            dragged = false;
            e.preventDefault();
        });
        window.addEventListener("mousemove", (e) => {
            if (startY === null) return;
            const delta = e.clientY - startY;
            if (Math.abs(delta) > 6) dragged = true;
            if (dragged) list.scrollTop = startTop - delta;
        });
        window.addEventListener("mouseup", () => { startY = null; });
        // Depois de arrastar, não trocar de faixa sem querer
        list.addEventListener("click", (e) => {
            if (!dragged) return;
            dragged = false;
            e.stopPropagation();
            e.preventDefault();
        }, true);
    });
})();

/* Idioma do painel: a opção "English" do Wallpaper Engine chama njSetLanguage */
(() => {
    const EN = {
        "LADO B": "SIDE B", "LADO B ↻": "SIDE B ↻", "LADO B · TRACKLIST": "SIDE B · TRACKLIST", "Lado B / Tracklist": "Side B / Tracklist",
        "FIXO": "PINNED", "RECOLHER": "HIDE", "VOLTAR": "BACK", "FECHAR": "CLOSE", "LISTA": "LIST", "FILA": "QUEUE",
        "FORMATO": "FORMAT", "CATÁLOGO": "CATALOG", "DESTAQUE": "FEATURED", "ACABAMENTO": "FINISH",
        "PLAYLIST · 11 FAIXAS": "PLAYLIST · 11 TRACKS",
        "Informações e relógio": "Info and clock", "Título da faixa": "Track title", "Horário local": "Local time",
        "Horário e data local": "Local time and date", "Time with NewJeans, início": "Time with NewJeans, home",
        "Trocar mídia": "Change media", "Acabamento da capa": "Cover finish", "Trocar acabamento": "Change finish",
        "Painel fixo — clique para ativar auto-recolher": "Panel pinned — click to turn on auto-hide",
        "Auto-recolher ligado — clique para fixar": "Auto-hide on — click to pin",
        "Minimizar painel": "Minimize panel", "Recolher painel": "Hide panel",
        "Alternar integrante do dia no calendário": "Change the member of the day", "Mídia em reprodução": "Now playing",
        "Abrir lista de clipes": "Open clip list", "Abrir playlist": "Open playlist", "Lista de clipes": "Clip list", "Fechar playlist": "Close playlist",
        "Progresso do clipe": "Clip progress", "Clipe anterior": "Previous clip", "Anterior": "Previous", "Próximo clipe": "Next clip", "Próximo": "Next",
        "Pausar vídeo": "Pause video", "Reproduzir vídeo": "Play video", "Reproduzir / Pausar": "Play / Pause",
        "Modo de reprodução: Loop / Fila / Aleatório": "Playback mode: Loop / Queue / Shuffle",
        "Controle de volume": "Volume control", "Silenciar": "Mute", "Volume do clipe": "Clip volume", "Visualizador de áudio": "Audio visualizer",
        "Virar para o Lado B": "Flip to Side B", "Voltar para o Lado A": "Back to Side A", "Clique para ver o Lado B / Playlist": "Click to see Side B / Playlist",
        "Capa de disco NewJeans": "NewJeans album cover", "Adesivo da edição": "Edition sticker", "Faixas do disco": "Album tracks",
        "Expandir capa": "Expand cover", "Lombada OBI minimizada": "Minimized OBI spine", "Clique para ocultar": "Click to hide",
        "Subir lista": "Scroll up",
        "Vinil 12\"": "Vinyl 12\"", "Vinil 12": "Vinyl 12", "VINIL 12\" EDITION": "VINYL 12\" EDITION", "Descer lista": "Scroll down"
    };
    // Textos com partes variáveis
    const PATTERNS = [
        [/^Integrante do dia: (.*) — clique para alternar$/, "Member of the day: $1 — click to change"],
        [/^PREVIEW SEM IMAGEM LOCAL · /, "PREVIEW WITHOUT LOCAL IMAGE · "],
        [/^MODO PREVIEW/, "PREVIEW MODE"],
        [/CARREGAMENTO ABORTADO/, "LOADING ABORTED"], [/ERRO DE REDE\/ARQUIVO/, "NETWORK/FILE ERROR"],
        [/FALHA AO DECODIFICAR/, "DECODING FAILED"], [/FORMATO NÃO SUPORTADO OU ARQUIVO NÃO ENCONTRADO/, "UNSUPPORTED FORMAT OR FILE NOT FOUND"],
        [/ERRO DESCONHECIDO/, "UNKNOWN ERROR"]
    ];
    const ATTRS = ["title", "aria-label"];
    const originals = new Map();
    let english = false;

    const translate = (text) => {
        const key = text.trim();
        if (Object.hasOwn(EN, key)) return text.replace(key, EN[key]);
        return PATTERNS.reduce((out, [from, to]) => out.replace(from, to), text);
    };
    const swap = (node, attr) => {
        const current = attr ? node.getAttribute(attr) : node.nodeValue;
        if (!current) return;
        const next = translate(current);
        if (next === current) return;
        const saved = originals.get(node) || {};
        saved[attr || "text"] = [current, next];
        originals.set(node, saved);
        attr ? node.setAttribute(attr, next) : (node.nodeValue = next);
    };
    const walk = (root) => {
        if (root.nodeType === Node.TEXT_NODE) return swap(root);
        if (root.nodeType !== Node.ELEMENT_NODE) return;
        ATTRS.forEach((attr) => swap(root, attr));
        root.childNodes.forEach(walk);
    };
    const observer = new MutationObserver((changes) => changes.forEach((change) => {
        if (change.type === "childList") change.addedNodes.forEach(walk);
        else swap(change.target, change.attributeName);
    }));

    window.njSetLanguage = (useEnglish) => {
        if (useEnglish === english) return;
        english = useEnglish;
        document.documentElement.lang = english ? "en" : "pt-BR";
        if (english) {
            walk(document.body);
            observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
            return;
        }
        observer.disconnect();
        originals.forEach((saved, node) => Object.entries(saved).forEach(([attr, [from, to]]) => {
            if (attr === "text") { if (node.nodeValue === to) node.nodeValue = from; }
            else if (node.getAttribute(attr) === to) node.setAttribute(attr, from);
        }));
        originals.clear();
    };
})();
