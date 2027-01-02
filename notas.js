/* Notas do encarte (modelo 3, editorial).

   Música nova: acrescente um bloco em NOTAS usando o MESMO title do script.js,
   ou chame de qualquer lugar:

   Encarte.adicionar("Nome da música", [
       { categoria: "Créditos", texto: "Texto com <em>destaque</em>.", creditos: ["UM", "DOIS"],
         en: { categoria: "Credits", texto: "Text.", creditos: ["ONE", "TWO"] } }
   ]);
*/
(() => {
    "use strict";

    const TROCA_MS = 14000; // tempo de cada nota

    const NOTAS = {
        "How Sweet": [
            {
                categoria: "Som & Lançamento",
                texto: "Faixa-título do 2º single album (24 de maio de 2024), marcando o retorno do grupo 10 meses após Get Up. Mistura Miami bass e sintetizadores eletro, com letra coescrita por Danielle; Hyein ficou fora das promoções na Coreia por lesão no pé.",
                creditos: ["PROD. 250", "LETRA DANIELLE, GIGI & CO."],
                en: {
                    categoria: "Sound & Release",
                    texto: "Title track of the 2nd single album (May 24, 2024), marking the group's return 10 months after Get Up. It blends Miami bass with electro synths, with lyrics co-written by Danielle; Hyein sat out the Korean promotions due to a foot injury.",
                    creditos: ["PROD. 250", "LYRICS DANIELLE, GIGI & CO."]
                }
            },
            {
                categoria: "Bastidores do Clipe",
                texto: "Apesar da vibe Miami bass, o clipe dirigido por Heewon Shin foi filmado em Taiwan, passando por locações reais como a passagem de nível de Jiaoxi (em Yilan), a passarela circular de Huajiang e a rua Fujin, em Taipei.",
                creditos: ["DIR. HEEWON SHIN", "LOC. TAIWAN (2024)"],
                en: {
                    categoria: "Behind the MV",
                    texto: "Despite the Miami bass vibe, the video directed by Heewon Shin was shot in Taiwan, at real locations such as the Jiaoxi level crossing (in Yilan), the Huajiang circular footbridge and Fujin Street in Taipei.",
                    creditos: ["DIR. HEEWON SHIN", "LOC. TAIWAN (2024)"]
                }
            }
        ],

        "Right Now": [
            {
                categoria: "Som & Versão",
                texto: "Lado B do single japonês Supernatural (2024), combinando pop leve com ritmos de drum & bass e sambass. A versão Jazz tocada aqui vem do palco do 2024 MBC Gayo Daejejeon (gravado em 31/12/2024 e exibido em 29/01/2025).",
                creditos: ["PROD. FRNK (PARK JIN-SU)", "LETRA GIGI, LOLO ZOUAÏ & SATOMOKA"],
                en: {
                    categoria: "Sound & Version",
                    texto: "B-side of the Japanese single Supernatural (2024), combining light pop with drum & bass and sambass rhythms. The Jazz version played here comes from the 2024 MBC Gayo Daejejeon stage (recorded 12/31/2024, aired 01/29/2025).",
                    creditos: ["PROD. FRNK (PARK JIN-SU)", "LYRICS GIGI, LOLO ZOUAÏ & SATOMOKA"]
                }
            },
            {
                categoria: "Arte & Parceria",
                texto: "O videoclipe dirigido por Yeongeum Lee foi feito em colaboração oficial com o artista japonês Takashi Murakami (via Kaikai Kiki), que também criou as ilustrações e personagens da edição física do álbum.",
                creditos: ["DIR. YEONGEUM LEE", "ARTE TAKASHI MURAKAMI"],
                en: {
                    categoria: "Art & Collaboration",
                    texto: "The music video directed by Yeongeum Lee was made in official collaboration with Japanese artist Takashi Murakami (via Kaikai Kiki), who also created the illustrations and characters for the physical album.",
                    creditos: ["DIR. YEONGEUM LEE", "ART TAKASHI MURAKAMI"]
                }
            }
        ],

        "Attention": [
            {
                categoria: "Estreia Surpresa",
                texto: "Lançada em 22 de julho de 2022 sem teasers nem apresentação prévia das integrantes. Chegou ao #1 do Circle Digital Chart na Coreia e abriu o caminho para New Jeans, o primeiro EP de estreia de um girl group de K-pop a passar de 1 milhão de cópias.",
                creditos: ["LANÇ. 22/07/2022", "#1 CIRCLE DIGITAL CHART"],
                en: {
                    categoria: "Surprise Debut",
                    texto: "Released on July 22, 2022, with no teasers or prior introduction of the members. It reached #1 on Korea's Circle Digital Chart and paved the way for New Jeans, the first debut EP by a K-pop girl group to pass 1 million copies.",
                    creditos: ["RELEASED 07/22/2022", "#1 CIRCLE DIGITAL CHART"]
                }
            },
            {
                categoria: "Som & Créditos",
                texto: "R&B minimalista inspirado nos anos 2000, marcado pela troca entre acordes maiores e menores. A produção é de 250 (composição com Duckbay) e a letra traz créditos de Danielle, Duckbay e Gigi.",
                creditos: ["PROD. 250", "DIR. HEEWON SHIN", "LETRA DANIELLE & CO."],
                en: {
                    categoria: "Sound & Credits",
                    texto: "Minimalist R&B inspired by the 2000s, marked by shifts between major and minor chords. Produced by 250 (co-composed with Duckbay), with lyric credits for Danielle, Duckbay and Gigi.",
                    creditos: ["PROD. 250", "DIR. HEEWON SHIN", "LYRICS DANIELLE & CO."]
                }
            }
        ],

        "Hurt": [
            {
                categoria: "Som & Créditos",
                texto: "Faixa que encerra o EP de estreia New Jeans, com clipe divulgado em 25 de julho de 2022. É um R&B suave apoiado em bateria com groove, escrito por Gigi e Amanda Lundstedt sob produção de 250.",
                creditos: ["PROD. 250", "DIR. HEEWON SHIN", "LETRA GIGI & A. LUNDSTEDT"],
                en: {
                    categoria: "Sound & Credits",
                    texto: "Closing track of the debut EP New Jeans, with its video released on July 25, 2022. A smooth R&B song built on a grooving drum beat, written by Gigi and Amanda Lundstedt and produced by 250.",
                    creditos: ["PROD. 250", "DIR. HEEWON SHIN", "LYRICS GIGI & A. LUNDSTEDT"]
                }
            },
            {
                categoria: "Remix Inusitado",
                texto: "No álbum NJWMX (dezembro de 2023), 250 reimaginou a balada original (2min57) em um arranjo bluegrass americano (3min44). A versão foi destacada pela Pitchfork entre os melhores lançamentos da semana.",
                creditos: ["HURT (250 REMIX)", "NJWMX (2023)"],
                en: {
                    categoria: "An Unusual Remix",
                    texto: "On the NJWMX album (December 2023), 250 reimagined the original ballad (2:57) as an American bluegrass arrangement (3:44). Pitchfork highlighted the version among the best releases of the week.",
                    creditos: ["HURT (250 REMIX)", "NJWMX (2023)"]
                }
            }
        ],

        "Ditto": [
            {
                categoria: "Recorde & Som",
                texto: "Pré-lançada em 19 de dezembro de 2022 antes do single OMG, une Baltimore club e UK garage com estética nostálgica de inverno. Liderou o Circle Digital Chart por inéditas 13 semanas e deu ao grupo suas primeiras entradas na Billboard Hot 100 (#82).",
                creditos: ["PROD. 250", "#1 POR 13 SEMANAS (CIRCLE CHART)"],
                en: {
                    categoria: "Record & Sound",
                    texto: "Pre-released on December 19, 2022, ahead of the OMG single, it joins Baltimore club and UK garage with a nostalgic winter feel. It topped the Circle Digital Chart for an unprecedented 13 weeks and gave the group its first Billboard Hot 100 entries (#82).",
                    creditos: ["PROD. 250", "#1 FOR 13 WEEKS (CIRCLE CHART)"]
                }
            },
            {
                categoria: "Narrativa & Letra",
                texto: "O clipe duplo (Side A e Side B), de Shin Wooseok, apresenta a personagem Ban Heesoo como metáfora da relação entre fãs e ídolos. A letra une Minji aos artistas indie coreanos Cho Hyu-il (The Black Skirts) e Oohyo.",
                creditos: ["DIR. SHIN WOOSEOK", "LETRA MINJI, CHO HYU-IL, OOHYO & Y. DIMBERG"],
                en: {
                    categoria: "Story & Lyrics",
                    texto: "The two-part video (Side A and Side B) by Shin Wooseok introduces Ban Heesoo as a metaphor for the bond between fans and idols. The lyrics bring Minji together with Korean indie artists Cho Hyu-il (The Black Skirts) and Oohyo.",
                    creditos: ["DIR. SHIN WOOSEOK", "LYRICS MINJI, CHO HYU-IL, OOHYO & Y. DIMBERG"]
                }
            }
        ],

        "Get Up": [
            {
                categoria: "Interlúdio",
                texto: "Apesar de dar nome ao 2º EP (julho de 2023), a faixa tem apenas 36 segundos. Funciona como uma ponte etérea de R&B vocal entre o clima denso de Cool With You e a leveza de ASAP.",
                creditos: ["DURAÇÃO 0:36", "2ND EP GET UP (2023)"],
                en: {
                    categoria: "Interlude",
                    texto: "Although it gives the 2nd EP its name (July 2023), the track is only 36 seconds long. It works as an ethereal vocal R&B bridge between the dense mood of Cool With You and the lightness of ASAP.",
                    creditos: ["LENGTH 0:36", "2ND EP GET UP (2023)"]
                }
            },
            {
                categoria: "Créditos & Clipe",
                texto: "Composta e produzida por 250 junto do duo freekind (Sara Ester Gredelj e Nina Korošak Serčič). No final do clipe Side B de Cool With You, rodado em Barcelona, ela toca enquanto Cupido observa as integrantes dançando.",
                creditos: ["PROD. 250 & FREEKIND", "DIR. SHIN WOOSEOK"],
                en: {
                    categoria: "Credits & MV",
                    texto: "Composed and produced by 250 with the duo freekind (Sara Ester Gredelj and Nina Korošak Serčič). At the end of the Cool With You Side B video, shot in Barcelona, it plays as Cupid watches the members dancing.",
                    creditos: ["PROD. 250 & FREEKIND", "DIR. SHIN WOOSEOK"]
                }
            }
        ],

        "NewJeans": [
            {
                categoria: "Parceria 25 Anos",
                texto: "Faixa de abertura do EP Get Up (7 de julho de 2023), com clipe dirigido por Youngeum Lee em parceria oficial com As Meninas Superpoderosas pelos 25 anos da série. O light stick do grupo (Binky Bong) transforma as cinco em animações de estilos variados.",
                creditos: ["DIR. YOUNGEUM LEE", "COLLAB POWERPUFF GIRLS"],
                en: {
                    categoria: "25th Anniversary Collab",
                    texto: "Opening track of the Get Up EP (July 7, 2023), with a video directed by Youngeum Lee in official partnership with The Powerpuff Girls for the series' 25th anniversary. The group's light stick (Binky Bong) turns all five into animations in various styles.",
                    creditos: ["DIR. YOUNGEUM LEE", "COLLAB POWERPUFF GIRLS"]
                }
            },
            {
                categoria: "Som & Referência",
                texto: "Alterna entre UK garage e Jersey club, produzida por FRNK e Frankie Scoca. A letra coescrita por Haerin cita \"So fresh, so clean\", referência direta ao clássico de 2001 da dupla Outkast.",
                creditos: ["PROD. FRNK & FRANKIE SCOCA", "LETRA HAERIN, GIGI & CO."],
                en: {
                    categoria: "Sound & Reference",
                    texto: "It switches between UK garage and Jersey club, produced by FRNK and Frankie Scoca. The lyrics, co-written by Haerin, quote \"So fresh, so clean\", a direct nod to Outkast's 2001 classic.",
                    creditos: ["PROD. FRNK & FRANKIE SCOCA", "LYRICS HAERIN, GIGI & CO."]
                }
            }
        ],

        "Supernatural": [
            {
                categoria: "Sample & Produção",
                texto: "Estreia japonesa do grupo (21 de junho de 2024) em estilo new jack swing. Usa sample de Back of My Mind (2009), de Manami e Pharrell Williams, que também divide os créditos com 250, Ylva Dimberg, Gigi e Minji.",
                creditos: ["PROD. 250", "SAMPLE PHARRELL WILLIAMS & MANAMI (2009)"],
                en: {
                    categoria: "Sample & Production",
                    texto: "The group's Japanese debut (June 21, 2024) in new jack swing style. It samples Back of My Mind (2009) by Manami and Pharrell Williams, who also shares the credits with 250, Ylva Dimberg, Gigi and Minji.",
                    creditos: ["PROD. 250", "SAMPLE PHARRELL WILLIAMS & MANAMI (2009)"]
                }
            },
            {
                categoria: "Duas Partes & Crítica",
                texto: "Ganhou clipe em duas partes sob direção de Dongle Shin — a japonesa (Part 1) e a coreana (Part 2, 5 de julho, marcando o retorno de Hyein). Jon Caramanica, do New York Times, elegeu a faixa como a 3ª melhor música de 2024.",
                creditos: ["DIR. DONGLE SHIN", "#3 THE NEW YORK TIMES (2024)"],
                en: {
                    categoria: "Two Parts & Critics",
                    texto: "Its video came in two parts directed by Dongle Shin: the Japanese one (Part 1) and the Korean one (Part 2, July 5, marking Hyein's return). Jon Caramanica of The New York Times ranked it the 3rd best song of 2024.",
                    creditos: ["DIR. DONGLE SHIN", "#3 THE NEW YORK TIMES (2024)"]
                }
            }
        ],

        "Bubble Gum": [
            {
                categoria: "Lançamento & Comercial",
                texto: "Embora apareça listada solo no player, a faixa integra o double single How Sweet (24 de maio de 2024). Seu clipe saiu antes, em 27 de abril (passou de 6 milhões de views em 15 horas), semanas após um trecho da versão japonesa estrear em comerciais da linha de xampus Essential (Kao) e no programa Mezamashi 8.",
                creditos: ["MV 27/04/2024", "SINGLE ALBUM HOW SWEET"],
                en: {
                    categoria: "Release & Commercial",
                    texto: "Though listed on its own in the player, the track is part of the How Sweet double single (May 24, 2024). Its video came out earlier, on April 27 (over 6 million views in 15 hours), weeks after a snippet of the Japanese version debuted in ads for the Essential (Kao) shampoo line and on the show Mezamashi 8.",
                    creditos: ["MV 04/27/2024", "SINGLE ALBUM HOW SWEET"]
                }
            },
            {
                categoria: "Produção & Polêmica",
                texto: "Pop/R&B produzido por 250 (com Oscar Bell e Sophie Simmons) e clipe nostálgico de verão dirigido por Yeongeum Lee. Em julho de 2024, a banda britânica Shakatak alegou semelhança com Easier Said Than Done (1981), mas a ADOR negou com base em análises musicológicas independentes.",
                creditos: ["PROD. 250", "DIR. YEONGEUM LEE", "LETRA GIGI, O. BELL & S. SIMMONS"],
                en: {
                    categoria: "Production & Controversy",
                    texto: "Pop/R&B produced by 250 (with Oscar Bell and Sophie Simmons), with a nostalgic summer video directed by Yeongeum Lee. In July 2024, British band Shakatak alleged a similarity to Easier Said Than Done (1981), but ADOR denied it, citing independent musicological analyses.",
                    creditos: ["PROD. 250", "DIR. YEONGEUM LEE", "LYRICS GIGI, O. BELL & S. SIMMONS"]
                }
            }
        ],

        "Cool With You": [
            {
                categoria: "Mito Grego em Barcelona",
                texto: "Filmado em Barcelona por Shin Wooseok e lançado em duas partes (Side A e Side B, 19 de julho de 2023), o clipe reinterpreta o mito de Eros (Cupido) e Psique. É estrelado por Hoyeon (Round 6) e Micol Vela, terminando diretamente em Get Up.",
                creditos: ["DIR. SHIN WOOSEOK", "LOC. BARCELONA (2023)"],
                en: {
                    categoria: "A Greek Myth in Barcelona",
                    texto: "Shot in Barcelona by Shin Wooseok and released in two parts (Side A and Side B, July 19, 2023), the video reinterprets the myth of Eros (Cupid) and Psyche. It stars Hoyeon (Squid Game) and Micol Vela, leading straight into Get Up.",
                    creditos: ["DIR. SHIN WOOSEOK", "LOC. BARCELONA (2023)"]
                }
            },
            {
                categoria: "Participação & Créditos",
                texto: "O ator Tony Leung aparece de surpresa no Side B sem cobrar cachê — à GQ Korea, disse ter sido um presente aos fãs coreanos. Guiada por UK garage e falsetes suaves, a música foi produzida por FRNK e Frankie Scoca e tem letra coescrita por Danielle.",
                creditos: ["PROD. FRNK & FRANKIE SCOCA", "LETRA DANIELLE & CO."],
                en: {
                    categoria: "Cameo & Credits",
                    texto: "Actor Tony Leung makes a surprise appearance in Side B without charging a fee; he told GQ Korea it was a gift to Korean fans. Driven by UK garage and soft falsettos, the song was produced by FRNK and Frankie Scoca, with lyrics co-written by Danielle.",
                    creditos: ["PROD. FRNK & FRANKIE SCOCA", "LYRICS DANIELLE & CO."]
                }
            }
        ],

        "OMG": [
            {
                categoria: "Som & Recorde",
                texto: "Lançada em 2 de janeiro de 2023, mistura R&B, hip-hop, trap e UK garage. Com produção de FRNK e letra coescrita por Hanni, Gigi e Ylva Dimberg, atingiu #74 na Billboard Hot 100, #10 no Global 200 e é a faixa mais tocada do grupo no Spotify.",
                creditos: ["PROD. FRNK (PARK JIN-SU)", "LETRA HANNI, GIGI & Y. DIMBERG"],
                en: {
                    categoria: "Sound & Record",
                    texto: "Released on January 2, 2023, it mixes R&B, hip-hop, trap and UK garage. Produced by FRNK, with lyrics co-written by Hanni, Gigi and Ylva Dimberg, it reached #74 on the Billboard Hot 100 and #10 on the Global 200, and is the group's most-streamed track on Spotify.",
                    creditos: ["PROD. FRNK (PARK JIN-SU)", "LYRICS HANNI, GIGI & Y. DIMBERG"]
                }
            },
            {
                categoria: "Metalinguagem do Clipe",
                texto: "Dirigido por Shin Wooseok em uma clínica psiquiátrica — com participações do ator Kim Joo-hun e do cartunista Lee Mal-nyeon —, o clipe mostra Hanni acreditando ser a Siri (em visual à la Steve Jobs). É um contraponto metaficcional a Ditto, refletindo sobre identidade e o olhar do público.",
                creditos: ["DIR. SHIN WOOSEOK", "DOLPHINERS FILMS (2023)"],
                en: {
                    categoria: "The MV's Meta Layer",
                    texto: "Directed by Shin Wooseok and set in a psychiatric clinic, with appearances by actor Kim Joo-hun and cartoonist Lee Mal-nyeon, the video shows Hanni believing she is Siri (in a Steve Jobs-style look). A metafictional counterpoint to Ditto, it reflects on identity and the audience's gaze.",
                    creditos: ["DIR. SHIN WOOSEOK", "DOLPHINERS FILMS (2023)"]
                }
            }
        ]
    };

    let titulo = "", indice = 0, timer = null, caixa = null;

    const criar = (tag, classe, texto) => {
        const el = document.createElement(tag);
        el.className = classe;
        if (texto !== undefined) el.textContent = texto;
        return el;
    };
    const dois = (n) => String(n).padStart(2, "0");

    function montar(notas) {
        caixa.innerHTML = "";
        notas.forEach((original, i) => {
            // opção "English" do Wallpaper Engine (sem "en", fica em português)
            const nota = document.documentElement.lang === "en" && original.en ? original.en : original;
            const pagina = criar("div", "encarte__nota");
            const topo = criar("div", "encarte__topo");
            topo.append(
                criar("span", "encarte__categoria", "✦ " + (nota.categoria || "Nota")),
                criar("span", "encarte__contador", `${dois(i + 1)} / ${dois(notas.length)}`)
            );
            const texto = criar("p", "encarte__texto");
            texto.innerHTML = nota.texto || "";
            const creditos = criar("p", "encarte__creditos", (nota.creditos || []).join("  ·  "));
            const pontos = criar("div", "encarte__pontos");
            if (notas.length > 1) notas.forEach((_, p) => pontos.append(criar("span", p === i ? "is-ativo" : "")));
            pagina.append(topo, texto, creditos, pontos);
            caixa.append(pagina);
        });
    }

    function ativar(i) {
        indice = i;
        Array.from(caixa.children).forEach((el, n) => el.classList.toggle("is-ativa", n === i));
    }

    function mostrar(nome) {
        caixa = caixa || document.getElementById("encarte");
        if (!caixa) return;
        titulo = nome;
        window.clearInterval(timer);

        const notas = NOTAS[nome] || [];
        caixa.hidden = notas.length === 0;
        montar(notas);
        if (!notas.length) return;
        ativar(0);

        if (notas.length > 1) {
            timer = window.setInterval(() => {
                // só avança com o painel maximizado
                if (!document.body.classList.contains("panel-collapsed")) ativar((indice + 1) % notas.length);
            }, TROCA_MS);
        }
    }

    function adicionar(nome, notas) {
        NOTAS[nome] = notas;
        if (nome === titulo) mostrar(nome);
    }

    // o script.js muda o lang da página ao trocar de idioma: redesenha na mesma nota
    new MutationObserver(() => {
        if (!caixa || !NOTAS[titulo]?.length) return;
        montar(NOTAS[titulo]);
        ativar(indice);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

    window.Encarte = { mostrar, adicionar };
})();
