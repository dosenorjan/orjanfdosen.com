// ============================================================
// OVERSETTELSER. Norsk er originalen (står i index.html, verk.js og tegninger.js).
// Mangler en oversettelse, vises det norske. Ingenting går i stykker.
//
// Verk slås opp på NORSK TITTEL. Bytter du en tittel i verk.js, bytt den også her.
// Format:  "Norsk tittel": { en: ["Tittel", "Infosetning", "Kilde (valgfritt)"],
//                            de: ["Titel",  "Infosatz",    "Quelle (optional)"] }
// Flere avsnitt i infosetningen skilles med \n.
// ============================================================

const OVERSETTELSER = {

  // ---------- Faste tekster ----------
  ui: {
    no: {
      se_verk: "Se verket",
      tilbake_arkiv: "Tilbake til arkivet",
      kommersiell_historikk: "Historie",
      historikk_utstilling: "Utstilt",
      historikk_relatert_salg: "Relatert salg",
      fra_arkivet_kicker: "Et historisk utvalg",
      fra_arkivet_h: "Fra arkivet",
      fra_arkivet_p: "Et utvalg tidligere arbeider som dokumenterer ulike perioder, uttrykk og kunstneriske undersøkelser.",
      fra_arkivet_note: "Utvalget publiseres når verkene er valgt."
    },
    en: {
      info: "info",
      se_verk: "View artwork",
      tilbake_arkiv: "Back to the archive",
      kommersiell_historikk: "History",
      historikk_utstilling: "Exhibited",
      historikk_relatert_salg: "Related sale",
      fra_arkivet_kicker: "A historical selection",
      fra_arkivet_h: "From the Archive",
      fra_arkivet_p: "A selection of earlier works documenting different periods, expressions and artistic investigations.",
      fra_arkivet_note: "The selection will be published once the works have been chosen.",
      om_h: "About Ørjan F. Døsen",
      om_p: "The north Norwegian painter Ørjan F. Døsen (b. 1986) holds a master’s degree from Kunstakademie Düsseldorf and works within the European art tradition, with an eclectic expression of his own. He exhibited throughout Germany before making his Norwegian debut as the main exhibitor at Festspillene Helgeland.",
      forlag_h: "Døsen Forlag",
      forlag_p: "Books and publications.",
      forlag_l: "Visit Døsen Forlag",
      off_h: "Announcements",
      kunngjoring: "Publication of «DANNELSESREISEN»",
      don_h: "Donations",
      don_p: "Contributions to future art projects.",
      don_l: "Donate"
    },
    de: {
      info: "Info",
      se_verk: "Werk ansehen",
      tilbake_arkiv: "Zurück zum Archiv",
      kommersiell_historikk: "Geschichte",
      historikk_utstilling: "Ausgestellt",
      historikk_relatert_salg: "Verwandter Verkauf",
      fra_arkivet_kicker: "Eine historische Auswahl",
      fra_arkivet_h: "Aus dem Archiv",
      fra_arkivet_p: "Eine Auswahl früherer Arbeiten, die verschiedene Perioden, Ausdrucksformen und künstlerische Untersuchungen dokumentiert.",
      fra_arkivet_note: "Die Auswahl wird veröffentlicht, sobald die Werke feststehen.",
      om_h: "Über Ørjan F. Døsen",
      om_p: "Der nordnorwegische Maler Ørjan F. Døsen (geb. 1986) hat einen Masterabschluss der Kunstakademie Düsseldorf und arbeitet innerhalb der europäischen Kunsttradition, mit einem eklektischen Ausdruck, der sein eigener ist. Er stellte in ganz Deutschland aus, bevor er in Norwegen als Hauptaussteller bei den Festspillene Helgeland debütierte.",
      forlag_h: "Døsen Forlag",
      forlag_p: "Bücher und Veröffentlichungen.",
      forlag_l: "Døsen Forlag besuchen",
      off_h: "Ankündigungen",
      kunngjoring: "Erscheinen von «DANNELSESREISEN»",
      don_h: "Spenden",
      don_p: "Beiträge zu zukünftigen Kunstprojekten.",
      don_l: "Spenden"
    }
  },

  // ---------- Seksjonsoverskrifter ----------
  sek: {
    "Landskap, stilleben og portretter": { en: "Landscapes, still lifes and portraits", de: "Landschaften, Stillleben und Porträts" },
    "Tidløse ikoner": { en: "Timeless icons", de: "Zeitlose Ikonen" },
    "Tegninger": { en: "Drawings", de: "Zeichnungen" }
  },

  // ---------- Teknikk ----------
  teknikk: {
    "olje": { en: "oil", de: "Öl" },
    "akryl": { en: "acrylic", de: "Acryl" },
    "olje på lin": { en: "oil on linen", de: "Öl auf Leinen" },
    "olje på lerret": { en: "oil on canvas", de: "Öl auf Leinwand" },
    "olje på panel": { en: "oil on panel", de: "Öl auf Holztafel" },
    "olje på stålpanel": { en: "oil on steel panel", de: "Öl auf Stahlplatte" },
    "akryl på bomull": { en: "acrylic on cotton", de: "Acryl auf Baumwolle" },
    "akryl på lerret": { en: "acrylic on canvas", de: "Acryl auf Leinwand" },
    "egg tempera på MDF": { en: "egg tempera on MDF", de: "Eitempera auf MDF" },
    "blekk": { en: "ink", de: "Tusche" },
    "blekk og lavering": { en: "ink wash", de: "Tuschelavierung" },
    "digital (iPad)": { en: "digital (iPad)", de: "digital (iPad)" }
  },

  // ---------- Verk ----------
  verk: {
    "Selvportrett 23": { en: ["Self-Portrait 23", "The artist, 37 years into life."], de: ["Selbstporträt 23", "Der Künstler, 37 Jahre alt."] },
    "Temmer av beist": { en: ["Tamer of the Beast", "Man was given dominion over all creatures."], de: ["Bezwinger der Bestie", "Der Mensch erhielt die Herrschaft über alle Geschöpfe."] },
    "King of the Jews": { en: ["King of the Jews", "“King of the Jews” was meant as mockery. But the words remained."], de: ["King of the Jews", "«King of the Jews» war als Spott gemeint. Doch die Worte blieben stehen."] },
    "Kristus Rex": { en: ["Christus Rex", "A portrait of a random man whom the artist at first took to be Jesus."], de: ["Christus Rex", "Das Porträt eines zufälligen Mannes, den der Künstler zunächst für Jesus hielt."] },
    "Dåpen": { en: ["The Baptism", "All baptised with water. One baptised with the Holy Spirit."], de: ["Die Taufe", "Alle tauften mit Wasser. Einer taufte mit dem Heiligen Geist."] },
    "Livets sirkel": { en: ["Circle of Life", "A pattern that repeats itself in everything from meals to seasons: birth, life, decay, death, transformation."], de: ["Kreislauf des Lebens", "Ein Muster, das sich in allem wiederholt, von Mahlzeiten bis zu Jahreszeiten: Geburt, Leben, Zerfall, Tod, Verwandlung."] },
    "Livets bok": { en: ["The Book of Life", "A reference to the “Book of Life”, in which the names of the saints are written. The figures are taken from Italian painting."], de: ["Das Buch des Lebens", "Ein Verweis auf das «Buch des Lebens», in dem die Namen der Heiligen geschrieben stehen. Die Figuren stammen aus der italienischen Malerei."] },
    "Mine Sko": { en: ["My Shoes", "Every person has their own gait."], de: ["Meine Schuhe", "Jeder Mensch hat seinen eigenen Gang."] },
    "Jesus på Vann": { en: ["Jesus on the Water", "Without faith, you sink."], de: ["Jesus auf dem Wasser", "Ohne Glauben gehst du unter."] },
    "Revelation": {
      en: ["Revelation", "“Take it, and eat it up; and it shall make thy belly bitter, but it shall be in thy mouth sweet as honey.”\n“And I took the little book out of the angel’s hand, and ate it up; and it was in my mouth sweet as honey: and as soon as I had eaten it, my belly was bitter.”", "Revelation 10:9–10 (King James Version)"],
      de: ["Offenbarung", "„Nimm hin und verschling’s; und es wird dir im Bauche Grimmen machen, aber in deinem Munde wird’s süß sein wie Honig.“\n„Und ich nahm das Büchlein von der Hand des Engels und verschlang’s; und es war süß in meinem Munde wie Honig; und da ich’s gegessen hatte, grimmte mich’s im Bauche.“", "Offenbarung 10,9–10 (Luther 1912)"]
    },
    "Kvinnen kledd i solen": { en: ["The Woman Clothed with the Sun", "A man got a rose thorn in his eye. His first reaction was to pray the rosary."], de: ["Die Frau, mit der Sonne bekleidet", "Ein Mann bekam einen Rosendorn ins Auge. Seine erste Reaktion war, den Rosenkranz zu beten."] },
    "Død Jesus": { en: ["Dead Jesus", "A detail from a Carpaccio painting that was not forgotten. It deserved to become a picture of its own."], de: ["Der tote Jesus", "Ein Detail aus einem Carpaccio-Gemälde, das nicht in Vergessenheit geriet. Es verdiente ein eigenes Bild."] },
    "Charlie Kirk": { en: ["Charlie Kirk", "Remembered as a courageous man."], de: ["Charlie Kirk", "In Erinnerung als mutiger Mann."] },

    "Terracina fjell": { en: ["Terracina Mountain", "The temple hill in the city."], de: ["Terracina, Berg", "Der Tempelhügel in der Stadt."] },
    "Terracina trær": { en: ["Terracina Trees", "A cluster of trees towering over a car park."], de: ["Terracina, Bäume", "Eine Baumgruppe, die über einem Parkplatz thront."] },
    "Hule, Terracina": { en: ["Cave, Terracina", "A cave for reflection."], de: ["Höhle, Terracina", "Eine Höhle zur Besinnung."] },
    "Schöneweide landschaft": { en: ["Schöneweide Landscape", "Painted from a bicycle on a summer’s day."], de: ["Schöneweide Landschaft", "Gemalt vom Fahrrad aus an einem Sommertag."] },
    "Død skog": { en: ["Dead Forest", "Dead trees make good firewood."], de: ["Toter Wald", "Tote Bäume geben gutes Brennholz."] },
    "Stilleben, pretzel": { en: ["Still Life, Pretzel", "In a painter’s hard times, his true character is revealed: does he become melancholic or remain light-hearted?"], de: ["Stillleben, Brezel", "In den mageren Tagen eines Malers zeigt sich sein Charakter als schwermütig oder leichtsinnig."] },
    "Stilleben med stokk og stein": { en: ["Still Life with Stick and Stone", "A fine example of a failed still life."], de: ["Stillleben mit Stock und Stein", "Ein gutes Beispiel für ein misslungenes Stillleben."] },
    "Stilleben med tekanne": { en: ["Still Life with Teapot", "With every cup of tea, one grows more sober."], de: ["Stillleben mit Teekanne", "Mit jeder Tasse Tee wird man nüchterner."] },
    "Cowboy i lyset": { en: ["Cowboy in the Light", "Longing for eternity, because it exists."], de: ["Cowboy im Licht", "Sehnsucht nach der Ewigkeit, weil es sie gibt."] },
    "Morten J. Vågen": { en: ["Morten J. Vågen", "The artist from Haugesund: Morten Jensen Vågen."], de: ["Morten J. Vågen", "Der Künstler aus Haugesund: Morten Jensen Vågen."] },
    "Portrett av min far": { en: ["Portrait of My Father", "My father in the studio in Berlin."], de: ["Porträt meines Vaters", "Mein Vater im Atelier in Berlin."] },
    "Selvportrett med Nordlands emblem": { en: ["Self-Portrait with the Emblem of Nordland"], de: ["Selbstporträt mit dem Emblem Nordlands"] },
    "Selvportrett 23-26 stående": { en: ["Self-Portrait 23-26, vertical"], de: ["Selbstporträt 23-26, Hochformat"] },
    "Gardinfoss": { en: ["Gardinfoss"], de: ["Gardinfoss"] },
    "Pensler og pepperbørse": { en: ["Brushes and Pepper Mill"], de: ["Pinsel und Pfeffermühle"] },
    "Studio stilleben": { en: ["Studio Still Life"], de: ["Atelier-Stillleben"] },

    "Maria og barn I": { en: ["Mary and Child I"], de: ["Maria mit Kind I"] },
    "Maria og barn II": { en: ["Mary and Child II"], de: ["Maria mit Kind II"] },
    "Madonna, etter Raphael": { en: ["Madonna, after Raphael"], de: ["Madonna, nach Raphael"] },
    "Jesus sover under stormen": {
      en: ["Jesus Asleep in the Storm", "“And he was in the hinder part of the ship, asleep on a pillow: and they awake him, and say unto him, Master, carest thou not that we perish?”\n“And he arose, and rebuked the wind, and said unto the sea, Peace, be still. And the wind ceased, and there was a great calm.”", "Mark 4:38–39 (King James Version)"],
      de: ["Jesus schläft im Sturm", "„Und er war hinten auf dem Schiff und schlief auf einem Kissen. Und sie weckten ihn auf und sprachen zu ihm: Meister, fragst du nichts danach, daß wir verderben?“\n„Und er stand auf und bedrohte den Wind und sprach zu dem Meer: Schweig und verstumme! Und der Wind legte sich, und es ward eine große Stille.“", "Markus 4,38–39 (Luther 1912)"]
    },
    "Olav den hellige": { en: ["Saint Olaf", "He who Christianised Norway. Forever."], de: ["Der heilige Olav", "Er, der Norwegen christianisierte. Für immer."] },
    "Reis de døde": { en: ["Raise the Dead"], de: ["Erweckt die Toten"] },
    "St. Michael": { en: ["St. Michael"], de: ["Der heilige Michael"] },

    // ---------- Tegninger ----------
    "Erkeengel Michael": { en: ["Archangel Michael"], de: ["Erzengel Michael"] },
    "Dame": { en: ["Lady"], de: ["Dame"] },
    "Den som kaster første stein": { en: ["The One Who Casts the First Stone"], de: ["Wer den ersten Stein wirft"] },
    "Etter Raphael": { en: ["After Raphael"], de: ["Nach Raphael"] },
    "Etter Raphael, siste måltid": { en: ["After Raphael, Last Supper"], de: ["Nach Raphael, Letztes Abendmahl"] },
    "Engel": { en: ["Angel"], de: ["Engel"] },
    "Fjellstein": { en: ["Rock"], de: ["Fels"] },
    "Gipsskulptur I": { en: ["Plaster Sculpture I"], de: ["Gipsskulptur I"] },
    "Gipsskulptur II": { en: ["Plaster Sculpture II"], de: ["Gipsskulptur II"] },
    "Gipsskulptur med detaljer": { en: ["Plaster Sculpture with Details"], de: ["Gipsskulptur mit Details"] },
    "Gjerde": { en: ["Fence"], de: ["Zaun"] },
    "Kolsås toppen": { en: ["Kolsås Summit"], de: ["Kolsås-Gipfel"] },
    "Kolsås toppen (digital)": { en: ["Kolsås Summit (digital)"], de: ["Kolsås-Gipfel (digital)"] },
    "Mor og barn": { en: ["Mother and Child"], de: ["Mutter und Kind"] },
    "Tresnitt": { en: ["Woodcut", "1/20 ed."], de: ["Holzschnitt", "1/20 Ex."] },
    "Relieffstudie": { en: ["Relief Study"], de: ["Reliefstudie"] },
    "Relieffstudie II": { en: ["Relief Study II"], de: ["Reliefstudie II"] },
    "Relieffstudie III": { en: ["Relief Study III"], de: ["Reliefstudie III"] },
    "Skulptur, helfigur": { en: ["Sculpture, Full Figure"], de: ["Skulptur, Ganzfigur"] },
    "Skulpturstudie": { en: ["Sculpture Study"], de: ["Skulpturstudie"] },
    "Studie etter Raphael": { en: ["Study after Raphael"], de: ["Studie nach Raphael"] },
    "Trær ved kilden": { en: ["Trees by the Spring"], de: ["Bäume an der Quelle"] },
    "Tree of life": { en: ["Tree of Life"], de: ["Baum des Lebens"] },
    "Vindusutsikt, Karlshorst": { en: ["Window View, Karlshorst"], de: ["Fensterblick, Karlshorst"] }
  }
};
