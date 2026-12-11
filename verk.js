// ============================================================
// VERKLISTE. Ett verk = én linje: v("fil", "Tittel", "mål h × b", "teknikk", "infosetning", år)
// Valgfritt: kilde, utgave og arkivdata kan legges til som 7., 8. og 9. argument.
// Arkivfeltene er interne data og endrer ikke visningen på nettsiden.
// Bildene ligger i images/Nyttdesign/
// ============================================================

// Verkshistorikk og proveniens registreres først når opplysningene er kjent.
// Tomme lister er bevisst: vi skal aldri fylle arkivet med antakelser.
const lagVerksarkiv = (data = {}) => ({
  utstillinger: data.utstillinger || [],
  kommersiellHistorikk: data.kommersiellHistorikk || [],
  publikasjoner: data.publikasjoner || [],
  dokumentasjon: data.dokumentasjon || [],
  notater: data.notater || []
});

const v = (fil, tittel, mal = "", teknikk = "", info = "", ar = 0, kilde = "", utgave = null, arkiv = null) =>
  ({ fil, tittel, mal, teknikk, info, ar, kilde, utgave, arkiv: lagVerksarkiv(arkiv || {}) });

// Hvert eksemplar har egen status, proveniens og historikk.
// Status kan blant annet være: ukjent, tilgjengelig, solgt, reservert,
// utlånt, ikke_til_salgs eller arkivert. Status settes bare når den er bekreftet.
const lagEksemplarer = (opplag) =>
  Array.from({ length: opplag }, (_, i) => ({
    nummer: i + 1,
    status: "ukjent",
    proveniens: [],
    historikk: []
  }));

const UTGAVE_ORIGINAL_1_1 = {
  type: "original",
  opplag: 1,
  eksemplarer: lagEksemplarer(1)
};

const UTGAVE_TRESNITT_20 = {
  type: "tresnitt",
  opplag: 20,
  eksemplarer: lagEksemplarer(20)
};

// Brukes når et digitalt trykk får fastsatt sitt individuelle opplag.
// La opplag stå null inntil størrelsen er bestemt.
const digitaltTrykkUtgave = (opplag = null) => ({
  type: "digitalt_trykk",
  opplag,
  eksemplarer: Number.isInteger(opplag) && opplag > 0 ? lagEksemplarer(opplag) : []
});

// Tre valører. BYTT disse tre til dine egne fargekoder.
const LYS = "#f2f2f0", MIDDELS = "#d9d9d6", MORK = "#8f8f8c";

// ---------- HOVEDLØPET (den kirkelige arkitekturen) ----------
// inngang: ett verk under signaturen
// x:       trio = [side, MIDT, side], par = [venstre, høyre] (begge valgfrie)
// mellomrom: to verk side om side
const HOVEDLOP = [
  { type: "inngang", bg: LYS, verk: [
    v("selvportrett-23-framed-obsidian-steel-brass-lip.jpg", "Selvportrett 23", "30 × 40", "olje", "Kunstneren, 37 år inn i livet.", 0, "", null, { kommersiellHistorikk: [{ type: "utstilling", ar: 2024, institusjon: "Mosjøen Kunstforening", sted: "Nordland" }] })
  ]},

  { type: "x", bg: LYS,
    trio: [
      v("ridder-framed-venetian-mecca-silver.jpg", "Temmer av beist", "48 × 61", "olje", "Mann fikk herredømme over alle skapningene.", 0, "", null, { kommersiellHistorikk: [{ type: "utstilling", ar: 2024, institusjon: "Mosjøen Kunstforening", sted: "Nordland" }] }),
      v("king-of-the-jews-framed-dutch-baroque-ebony.jpg", "King of the Jews", "100 × 120", "olje", "«King of the Jews» var ment som hån. Men ordene ble stående."),
      v("kristus-rex-framed-matte-slate-charcoal-mat.jpg", "Kristus Rex", "40 × 50", "olje", "Et portrett av en tilfeldig mann som kunstneren først trodde var Jesus.")
    ],
    par: [
      v("da-pen-framed-florentine-23k-gold-leaf.jpg", "Dåpen", "77 × 50", "olje", "Alle døpte med vann. Én døpte med Den hellige ånd."),
      v("livets-sirkel-framed-verdigris-oxidized-bronze.jpg", "Livets sirkel", "80 × 71", "olje", "Et mønster som gjentar seg i alt fra matretter til årstider: fødsel, liv, nedbrytning, død, forvandling.")
    ]},

  { type: "mellomrom", bg: MIDDELS, verk: [
    v("livets-bok-22-framed-florentine-23k-gold-leaf.jpg", "Livets bok", "38 × 29", "olje", "En referanse til «Livets bok», der navnene til de hellige står skrevet. Figurene er hentet fra italiensk maleri."),
    v("minesko-framed-atelier-brass-riveted-bronze.jpg", "Mine Sko", "140 × 150", "olje", "Hvert menneske har sitt eget ganglag.")
  ]},

  { type: "x", to: true, bg: LYS,
    trio: [
      v("jesus-pa-vann-framed-ebonized-ash-floater.jpg", "Jesus på Vann", "60 × 80", "olje", "Uten tro synker du."),
      v("revelation-framed-dutch-baroque-ebony.jpg", "Revelation", "150 × 120", "olje",
        "«Ta bokrullen og spis den! Den vil svi i magen din, men i munnen din skal den være søt som honning.»\n«Så tok jeg den lille bokrullen av engelens hånd og spiste den, og i munnen var den søt som honning. Men da jeg hadde svelget den, sved det i magen.»",
        0, "Johannes' åpenbaring 10:9–10"),
      v("jomfrumaria03-framed-florentine-23k-gold-leaf.jpg", "Kvinnen kledd i solen", "60 × 80", "olje", "En mann fikk en rosetorn i øyet. Hans første reaksjon var å be rosenkransen.")
    ],
    par: [
      v("d-d-jesus-framed-venetian-mecca-silver.jpg", "Død Jesus", "80 × 61", "akryl", "En detalj fra et Carpaccio-maleri som ikke ble glemt. Den fortjente å bli et eget bilde."),
    ]},
];

// ---------- RUTENETT-SEKSJONER ----------
// Legg til et nytt maleri: én linje i listen under. Flytt en linje for å endre rekkefølge.
const SEKSJONER = [
  { tittel: "Landskap, stilleben og portretter", bg: LYS, verk: [
    v("terracina-fjell-framed-venetian-mecca-silver.jpg", "Terracina fjell", "49 × 45", "olje på lin", "Tempelhøyden i byen.", 2026),
    v("terracina-tr-r-framed-nordic-quarter-sawn-oak.jpg", "Terracina trær", "60 × 50", "olje på lin", "En treklynge som troner over en parkeringsplass.", 2026),
    v("hule-terracina-framed-empire-gilt-charcoal-liner.jpg", "Hule, Terracina", "60 × 50", "akryl på bomull", "En hule for refleksjon.", 2026),
    v("gardinfoss-40x60-olje-pa-lin-2026.jpg", "Gardinfoss", "40 × 60", "olje på lin", "", 2026),
    v("scho-neweide-landschaft-framed-architectural-satin-brass.jpg", "Schöneweide landschaft", "40 × 60", "olje på lin", "Malt fra sykkel på en sommerdag.", 2025),
    v("d-skog-framed-burnished-bronze-tray.jpg", "Død skog", "30 × 24", "akryl på lerret", "Døde trær er god brennsel.", 2026),
    v("stilleben-med-pretzel-framed-ebonized-ash-floater.jpg", "Stilleben, pretzel", "40 × 30", "olje på lerret", "I en malers fattige dager avsløres hans karakter som tungsindig eller lettsindig.", 2024, "", null, { kommersiellHistorikk: [{ type: "utstilling", ar: 2024, institusjon: "Mosjøen Kunstforening", sted: "Nordland" }] }),
    v("stokk-stilleben-jpg-framed-burnished-bronze-tray.jpg", "Stilleben med stokk og stein", "40 × 30", "olje på lerret", "Et godt eksempel på et mislykket stilleben.", 2024),
    v("tekanne-still-framed-blackened-hot-rolled-steel.jpg", "Stilleben med tekanne", "40 × 30", "olje på lerret", "For hver kopp te blir man mer edru.", 2024, "", null, { kommersiellHistorikk: [{ type: "utstilling", ar: 2024, institusjon: "Mosjøen Kunstforening", sted: "Nordland" }] }),
    v("pensler-og-pepperborse-60x80-olje-pa-lin.jpg", "Pensler og pepperbørse", "60 × 80", "olje på lin", "", 2023),
    v("studio-stilleben-40x30-olje-pa-staalpanel.jpg", "Studio stilleben", "40 × 30", "olje på stålpanel", "", 2023, "", null, { kommersiellHistorikk: [{ type: "utstilling", ar: 2024, institusjon: "Mosjøen Kunstforening", sted: "Nordland" }] }),
    v("cowboy-i-lyset-framed-blackened-hot-rolled-steel.jpg", "Cowboy i lyset", "60 × 40", "olje på lin", "Lengsel etter evigheten, fordi den finnes.", 2024),
    v("morten-va-gen-framed-nordic-quarter-sawn-oak.jpg", "Morten J. Vågen", "49 × 50", "olje på lin", "Kunstneren fra Haugesund: Morten Jensen Vågen.", 2025),
    v("einar-furnes-framed-burnished-bronze-tray.jpg", "Portrett av min far", "60 × 40", "olje på lin", "Min far på studioet i Berlin.", 2026),
    v("selvportrett-akryl-framed-burnished-bronze-tray.jpg", "Selvportrett med Nordlands emblem", "24 × 30", "akryl på bomull", "", 2026),
    v("selvportrett-23-26-staende-100x60-olje-pa-lin.jpg", "Selvportrett 23-26 stående", "100 × 60", "olje på lin", "", "2023–2026"),
  ]},
  { tittel: "Tidløse ikoner", bg: MIDDELS, verk: [
    v("maria-og-barn-04-framed-blackened-hot-rolled-steel.jpg", "Maria og barn I", "55 × 84", "egg tempera på MDF", "", 2023),
    v("jomfrumadonna01-framed-architectural-satin-brass.jpg", "Maria og barn II", "55 × 84", "egg tempera på MDF", "", 2023),
    v("madonna-etter-raphael-30x40-olje-pa-panel.jpg", "Madonna, etter Raphael", "30 × 40", "olje på panel", "", 2023, "", null, { kommersiellHistorikk: [{ type: "utstilling", ar: 2024, institusjon: "Mosjøen Kunstforening", sted: "Nordland" }] }),
    v("jesus-sover-i-ba-ten-framed-nordic-quarter-sawn-oak.jpg", "Jesus sover under stormen", "60 × 50", "akryl på bomull", "Jesus lå og sov på en pute bak i båten. De vekket ham og sa til ham: «Mester, bryr du deg ikke om at vi går under?»\nDa reiste han seg, truet vinden og sa til sjøen: «Ti, vær stille!» Så la vinden seg, og det ble blikk stille.", 2026, "Markus 4,38–39"),
    v("olav-den-hellige-50x70-akryl-pa-lerrett-2026.jpg", "Olav den hellige", "50 × 70", "akryl på lerret", "Han som kristnet Norge. For alltid.", 2026),
    v("reis-de-dode-50x70-akryl-pa-lerrett.jpg", "Reis de døde", "50 × 70", "akryl på lerret", "", 2026),
    v("st-michael-50x70-akryl-pa-lerrett.jpg", "St. Michael", "50 × 70", "akryl på lerret", "", 2026),
    v("charlie-kirk-the-martyr-framed-barbizon-walnut-gold-bead.jpg", "Charlie Kirk", "40 × 60", "olje", "Husket som en modig mann."),
  ]},
];

// Tegninger ligger i tegninger.js (lages av lag_tegninger.py)


// Søkbare motivkategorier. Flere kategorier kan knyttes til samme verk.
// Søkeordene er metadata, ikke synlig tekst i presentasjonen.
const KATEGORIER = {
  "terracina-fjell-framed-venetian-mecca-silver.jpg": ["landskap", "landscape", "landschaft", "natur", "nature"],
  "terracina-tr-r-framed-nordic-quarter-sawn-oak.jpg": ["landskap", "landscape", "landschaft", "natur", "nature", "trær", "trees"],
  "hule-terracina-framed-empire-gilt-charcoal-liner.jpg": ["landskap", "landscape", "landschaft", "natur", "nature"],
  "gardinfoss-40x60-olje-pa-lin-2026.jpg": ["landskap", "landscape", "landschaft", "natur", "nature", "foss", "waterfall"],
  "scho-neweide-landschaft-framed-architectural-satin-brass.jpg": ["landskap", "landscape", "landschaft", "natur", "nature", "bylandskap", "urban landscape"],
  "d-skog-framed-burnished-bronze-tray.jpg": ["landskap", "landscape", "landschaft", "natur", "nature", "skog", "forest"],
  "stilleben-med-pretzel-framed-ebonized-ash-floater.jpg": ["stilleben", "stilleben", "still life", "objekt", "objects"],
  "stokk-stilleben-jpg-framed-burnished-bronze-tray.jpg": ["stilleben", "still life", "objekt", "objects"],
  "tekanne-still-framed-blackened-hot-rolled-steel.jpg": ["stilleben", "still life", "objekt", "objects"],
  "pensler-og-pepperborse-60x80-olje-pa-lin.jpg": ["stilleben", "still life", "objekt", "objects"],
  "studio-stilleben-40x30-olje-pa-staalpanel.jpg": ["stilleben", "still life", "objekt", "objects"],
  "cowboy-i-lyset-framed-blackened-hot-rolled-steel.jpg": ["figur", "figure", "menneske", "human figure"],
  "morten-va-gen-framed-nordic-quarter-sawn-oak.jpg": ["portrett", "portrait", "porträt", "menneske", "person"],
  "einar-furnes-framed-burnished-bronze-tray.jpg": ["portrett", "portrait", "porträt", "familie", "family"],
  "selvportrett-akryl-framed-burnished-bronze-tray.jpg": ["portrett", "portrait", "porträt", "selvportrett", "self-portrait", "selbstporträt"],
  "selvportrett-23-framed-obsidian-steel-brass-lip.jpg": ["portrett", "portrait", "porträt", "selvportrett", "self-portrait", "selbstporträt"],
  "selvportrett-23-26-staende-100x60-olje-pa-lin.jpg": ["portrett", "portrait", "porträt", "selvportrett", "self-portrait", "selbstporträt"],
  "ridder-framed-venetian-mecca-silver.jpg": ["figur", "figure", "dyr", "animal", "symbolsk", "symbolic"],
  "king-of-the-jews-framed-dutch-baroque-ebony.jpg": ["christendom", "christentum", "jesus", "kristus", "christ", "messias", "messiah", "bibelsk", "biblical", "religiøst motiv", "religious art", "christliche kunst", "kristendom", "christianity", "figur", "figure"],
  "kristus-rex-framed-matte-slate-charcoal-mat.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "portrett", "portrait"],
  "da-pen-framed-florentine-23k-gold-leaf.jpg": ["christendom", "christentum", "religiøst motiv", "religious art", "christliche kunst", "kristendom", "christianity"],
  "livets-sirkel-framed-verdigris-oxidized-bronze.jpg": ["natur", "nature", "symbolsk", "symbolic"],
  "minesko-framed-atelier-brass-riveted-bronze.jpg": ["stilleben", "still life", "objekt", "objects"],
  "livets-bok-22-framed-florentine-23k-gold-leaf.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "figur", "figure"],
  "jesus-pa-vann-framed-ebonized-ash-floater.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "bibelsk", "biblical"],
  "revelation-framed-dutch-baroque-ebony.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "bibelsk", "biblical"],
  "jomfrumaria03-framed-florentine-23k-gold-leaf.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "portrett", "portrait"],
  "d-d-jesus-framed-venetian-mecca-silver.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "figur", "figure"],
  "jesus-sover-i-ba-ten-framed-nordic-quarter-sawn-oak.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "bibelsk", "biblical"],
  "maria-og-barn-04-framed-blackened-hot-rolled-steel.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "figur", "figure"],
  "jomfrumadonna01-framed-architectural-satin-brass.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "figur", "figure"],
  "madonna-etter-raphael-30x40-olje-pa-panel.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "portrett", "portrait"],
  "olav-den-hellige-50x70-akryl-pa-lerrett-2026.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "portrett", "portrait"],
  "reis-de-dode-50x70-akryl-pa-lerrett.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "bibelsk", "biblical"],
  "st-michael-50x70-akryl-pa-lerrett.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "figur", "figure"],
  "charlie-kirk-the-martyr-framed-barbizon-walnut-gold-bead.jpg": ["portrett", "portrait", "porträt", "menneske", "person"],
  "gjerde27-5x21cm-framed-matte-ebony-parchment-mat.jpg": ["objekt", "objects", "hverdagsmotiv", "everyday subject"],
  "adleys-27-5x21cm-framed-ebonized-ash-floater.jpg": ["arkitektur", "architecture", "architektur", "bylandskap", "urban landscape"],
  "arkengel-michael-framed-gallery-alabaster-linen.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "figur", "figure"],
  "berliner-dom-2-31x21-5cm-framed-ebonized-ash-floater.jpg": ["arkitektur", "architecture", "architektur", "kirke", "church"],
  "dame-ink-16-8x23cm-framed-smoked-walnut-ivory-mat.jpg": ["portrett", "portrait", "porträt", "menneske", "person"],
  "den-som-kaster-f-rste-stein-32-5x24cm-framed-smoked-walnut-ivory-mat.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "bibelsk", "biblical"],
  "eld-sen-etter-raphael-21x31cm-framed-matte-ebony-parchment-mat.jpg": ["figur", "figure", "kunsthistorie", "art history"],
  "engel-inkwash-18x23-3cm-framed-ebonized-ash-floater.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "figur", "figure"],
  "engel_ipad.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "figur", "figure"],
  "etter-raphael-last-meal-41x27cm-framed-splined-walnut-brass-keys.jpg": ["christendom", "kristendom", "christianity", "christentum", "religiøst motiv", "religious art", "christliche kunst", "bibelsk", "biblical"],
  "fjellstein-31x21-5cm-framed-smoked-walnut-ivory-mat.jpg": ["landskap", "landscape", "landschaft", "natur", "nature"],
  "gipsskulptur-ipad-framed-smoked-walnut-ivory-mat.jpg": ["skulptur", "sculpture", "skulpturstudie"],
  "gipsskulptur-ipad03-framed-smoked-walnut-ivory-mat.jpg": ["skulptur", "sculpture", "skulpturstudie"],
  "gipsskulptur-med-detaljer-framed-smoked-walnut-ivory-mat.jpg": ["skulptur", "sculpture", "skulpturstudie"],
  "kolsa-s-toppen-32-5x24-cm-framed-white-oiled-oak-ivory-mat.jpg": ["landskap", "landscape", "landschaft", "natur", "nature", "fjell", "mountain"],
  "kolsa-stoppen-ipad-framed-natural-ash-cotton-rag.jpg": ["landskap", "landscape", "landschaft", "natur", "nature", "fjell", "mountain"],
  "mor-og-barn-ink-15x23cm-framed-burnished-bronze-tray.jpg": ["portrett", "portrait", "porträt", "familie", "family", "figur", "figure"],
  "print01-framed-gallery-alabaster-linen.jpg": ["grafikk", "print", "trykk", "tresnitt", "woodcut"],
  "relief-study-ipad-framed-architectural-satin-brass.jpg": ["skulptur", "sculpture", "relieff", "relief"],
  "reliefstudy-ipad02-framed-ebonized-ash-floater.jpg": ["skulptur", "sculpture", "relieff", "relief"],
  "reliefstudy-ipad03-framed-matte-slate-charcoal-mat.jpg": ["skulptur", "sculpture", "relieff", "relief"],
  "sculpture-fullfigure-19-5x23-5cm-framed-smoked-walnut-ivory-mat.jpg": ["skulptur", "sculpture", "figur", "figure"],
  "studie-etter-raphael-inkwash-32x23-2cm-framed-matte-slate-charcoal-mat.jpg": ["figur", "figure", "kunsthistorie", "art history"],
  "tr-r-ved-kilden-26-5x17-5cm-framed-ebonized-ash-floater.jpg": ["landskap", "landscape", "landschaft", "natur", "nature", "trær", "trees"],
  "tree-of-life-23-5x-15-5cm-framed-ebonized-ash-floater.jpg": ["natur", "nature", "livets tre", "tree of life", "symbolsk", "symbolic"],
  "unbenanntes-projekt-framed-smoked-walnut-ivory-mat.jpg": ["skulptur", "sculpture", "figur", "figure"],
  "vindusutsikt-karlshorst-ipad-framed-smoked-walnut-ivory-mat.jpg": ["landskap", "landscape", "landschaft", "bylandskap", "urban landscape", "arkitektur", "architecture"]
};
