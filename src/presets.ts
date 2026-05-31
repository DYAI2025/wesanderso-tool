/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StandardFormatPreset } from './types';

export const PRESETS: Record<string, StandardFormatPreset> = {
  renovierungs_doku: {
    label: 'Renovierungs-Dokumentation',
    defaultLocation: 'Altbauzimmer, Nordseite (14.2 m²)',
    defaultChaos: 'Blättrige Raufasertapete und unstrukturierte Dübellöcher von 1994',
    defaultCore: 'Die mühsame Wiederherstellung einer symmetrischen Struktur nach einem Beziehungsende',
    suggestedColors: ['Senfgelb', 'Mattes Entenblau', 'Gealtertes Rostrot'],
    colorHexs: ['#E6AD12', '#4A6B82', '#A34E36'],
    suggestedProps: ['Wasserwaage (Holz)', 'Stahlspachtel', 'Analoger Bleistift', 'Zollstock (Holz)'],
    exampleDirtyText: 'Oh mein Gott Leute, schaut euch diese katastrophale Bude an! Ich kriege echt die Krise, aber wir reißen jetzt diese eklige Wand raus und machen das mega cool!',
    exampleDryText: 'Protokoll 04: Der Abriss. Die tragende Ziegelmauer von 1954 weicht einer statischen Stahlstütze. Das Eigengewicht beträgt einhundertzweiundvierzig Kilogramm. Die Raumtemperatur beträgt 17.8 Grad Celsius.',
    startingShots: [
      {
        id: 'ren-1',
        panelNum: 1,
        framing: 'Centred Wide',
        brennweite: '35mm',
        bewegung: 'Statisch, Stativ exakt parallel zur Hauptwand',
        blocking: 'Figur tritt von links ein, stellt Werkzeugkiste mittig ab und blickt frontal in die Kamera (3 Sekunden)',
        objektfokus: 'Die hölzerne Werkzeugkiste (Abgenutzt)',
        offtext: 'Kapitel 1: Die Bestandsaufnahme. Objektbezeichnung: Altbauzimmer 04.',
        dauer: 4.5,
        emotion: 'Erhöhte Melancholie vor Beginn der geordneten Tätigkeit'
      },
      {
        id: 'ren-2',
        panelNum: 2,
        framing: 'Birds-Eye Knolling',
        brennweite: '50mm',
        bewegung: 'Vertikale Aufsicht von oben (90 Grad), Statisch',
        blocking: 'Zwei Hände ordnen einen Hammer, einen Meißel und eine Spachtel im exakten 90-Grad-Raster an',
        objektfokus: 'Das handgeschriebene Inventarbuch aus grauem Karton',
        offtext: 'Vorgang 02: Die Werkzeugaufstellung. Alle Werkzeuge wurden gesäubert und im Winkel justiert.',
        dauer: 3.5,
        emotion: 'Sicherheit spendendes Sortieren materieller Gegenstände'
      },
      {
        id: 'ren-3',
        panelNum: 3,
        framing: 'Ultra-Close Detail',
        brennweite: '85mm (Makro)',
        bewegung: 'Statisch auf Stativ, extreme Detailtiefe',
        blocking: 'Eine Spachtel fährt langsam unter die Tapete. Ein einzelner Streifen löst sich senkrecht ab.',
        objektfokus: 'Die Staubpartikel im einfallenden Sonnenlicht',
        offtext: 'Arbeitsschritt 12: Tapetenentfernung. Dauer: Vier Stunden und zwölf Minuten.',
        dauer: 2.5,
        emotion: 'Befreiung von Schichten der Vergangenheit'
      },
      {
        id: 'ren-4',
        panelNum: 4,
        framing: 'Planimetric Medium',
        brennweite: '50mm',
        bewegung: 'Kurzer, mechanischer Dolly-Schwenk von links nach rechts',
        blocking: 'Die gestrichene Wand steht im Bild. Rechts im goldenen Schnitt blickt eine kleine schiefe Steckdose hervor.',
        objektfokus: 'Die schiefe Steckdose (Menschlicher Makel)',
        offtext: 'Ergebnis: Die Symmetrie wurde zu 98 Prozent erreicht. Ein Winkelversatz von zwei Grad verbleibt.',
        dauer: 5.0,
        emotion: 'Akzeptanz der unvollkommenen Wirklichkeit'
      }
    ]
  },
  koch_tutorial: {
    label: 'Koch- & Zubereitungs-Ritual',
    defaultLocation: 'Zweizeilige Holzküche, zentrierter Fliesenspiegel',
    defaultChaos: 'Asymmetrisch verteilte Kaffeebohnen und unkontrollierbare Wassertemperatur',
    defaultCore: 'Die Beruhigung einer inneren Unruhe durch die Einhaltung eines mathematischen Rezeptes',
    suggestedColors: ['Sandbeige', 'Gedämpftes Olivgrün', 'Staubiges Terrakotta'],
    colorHexs: ['#D1C7BD', '#556B2F', '#C08A76'],
    suggestedProps: ['Analoge Küchenwaage', 'Emaille-Wasserkocher', 'Präzises Gemüsemesser', 'Eieruhr (Messing)'],
    exampleDirtyText: 'OMG Leute, ich bin heute so durch! Guckt mal wie süß das hier alles aussieht! Wir machen jetzt den heftigsten Espresso-Drip ever, also bleibt unbedingt dran!!',
    exampleDryText: 'Prozedur 01: Die Infusion. Zifferblatt zeigt sieben Uhr dreiundvierzig. Wassertemperatur: Zweiundneunzig Grad Celsius. Sechsundzwanzig Gramm Kaffeemehl werden benetzt.',
    startingShots: [
      {
        id: 'koch-1',
        panelNum: 1,
        framing: 'Birds-Eye Knolling',
        brennweite: '50mm',
        bewegung: 'Vollkommen statische Vogelperspektive',
        blocking: 'Das Mahlgut liegt in einem weißen Porzellanteller, zerschnitten in exakte Segmente.',
        objektfokus: 'Das Keramikgefäß und die Bohnensymmetrie',
        offtext: 'Schritt 1: Das Wägen. Gewicht: Sechsundzwanzig Gramm Rohware.',
        dauer: 3.0,
        emotion: 'Mathematische Reinheit der Zutaten'
      },
      {
        id: 'koch-2',
        panelNum: 2,
        framing: 'Centred Wide',
        brennweite: '35mm',
        bewegung: 'Statisch, Kamera auf Höhe der Tischplatte aufgestellt',
        blocking: 'Der Emaille-Kocher steht genau in der Bildmitte. Ein einzelner Dampffaden steigt lotrecht auf.',
        objektfokus: 'Der aufsteigende Wasserdampf',
        offtext: 'Schritt 2: Die Erhitzung. Dauer: Drei Minuten, siebenundvierzig Sekunden.',
        dauer: 4.0,
        emotion: 'Die tröstliche Vorhersagbarkeit physikalischer Gesetze'
      },
      {
        id: 'koch-3',
        panelNum: 3,
        framing: '90-Degree Whip-Pan',
        brennweite: '35mm',
        bewegung: 'Schneller Schwenk (Whip-Pan) nach rechts, endet exakt scharf',
        blocking: 'Der Kaffee tropft gleichmäßig in die wartende Glastasse.',
        objektfokus: 'Das schwarze Konzentrat im Glas',
        offtext: 'Schritt 3: Das Filtrieren. Durchlaufgeschwindigkeit: Ein Milliliter pro Sekunde.',
        dauer: 2.0,
        emotion: 'Mechanische Bewegung und Rhythmus'
      },
      {
        id: 'koch-4',
        panelNum: 4,
        framing: 'Planimetric Medium',
        brennweite: '50mm',
        bewegung: 'Statisch, flacher Blickwinkel frontal',
        blocking: 'Eine einzelne Kaffeebohne liegt verloren neben dem perfekt gereinigten Filterteller.',
        objektfokus: 'Die vergessene Bohne (Bruch des Rituals)',
        offtext: 'Schlussbemerkung: Das Destillat schmeckt leicht säuerlich. Ein Teelöffel Zucker wird nicht hinzugefügt.',
        dauer: 4.5,
        emotion: 'Feier des unperfekten Endzustands'
      }
    ]
  },
  alltags_rekonstruktion: {
    label: 'Alltags- oder Sachgutrekonstruktion',
    defaultLocation: 'Schreibsekretär mit grünem Filzbezug',
    defaultChaos: 'Verschollenheit des Kellerschlüssels und unstrukturierte Notizzettel',
    defaultCore: 'Der Versuch, die eigene Vergesslichkeit durch ein akribisches Suchprotokoll zu besiegen',
    suggestedColors: ['Salbeigrün', 'Teerschwarz', 'Warmes Elfenbein'],
    colorHexs: ['#8F9779', '#1C1B1A', '#F2EFE9'],
    suggestedProps: ['Lupe mit Horngriff', 'Archivordner mit Fadenheftung', 'Füllfederhalter', 'Kardasches Messinglineal'],
    exampleDirtyText: 'Leute, ich habe echt den Schlüssel verloren und bin so verpeilt! Wer kennts? Wir durchsuchen jetzt das ganze Haus und hoffentlich finden wir den Schlüssel, drückt mir die Daumen!',
    exampleDryText: 'Protokoll 89-B: Die Rekonstruktion des Verlustes. Zeitfenster: Gestern, vierzehn Uhr dreizehn bis fünfzehn Uhr. Verlustobjekt: Eisenschlüssel.',
    startingShots: [
      {
        id: 'alt-1',
        panelNum: 1,
        framing: 'Planimetric Medium',
        brennweite: '50mm',
        bewegung: 'Statisch, flacher Achswinkel',
        blocking: 'Figur sitzt stocksteif am Schreibtisch. Vor ihr liegt ein weißes Blatt Papier, darauf ein einzelner Bleistift.',
        objektfokus: 'Die Bleistiftspitze (Frisch geschärft)',
        offtext: 'Schlüsselsuche. Versuch 12. Die Rekonstruktion basiert auf den Aussagen der Nachbarin.',
        dauer: 4.0,
        emotion: 'Verbissenheit im Kampf gegen das Altern und Vergessen'
      },
      {
        id: 'alt-2',
        panelNum: 2,
        framing: 'Birds-Eye Knolling',
        brennweite: '50mm',
        bewegung: 'Statisch, flach von oben',
        blocking: 'Ein Paar Hände breitet drei alte Postkarten, eine Brille und ein Lederetui absolut parallel aus.',
        objektfokus: 'Das lederne Brillenetui',
        offtext: 'Untersuchte Repertoires: Erster Fundort: Die Schublade für nicht-zustellbare Briefpost.',
        dauer: 3.5,
        emotion: 'Erforschung einer vergangenen Ordnung'
      },
      {
        id: 'alt-3',
        panelNum: 3,
        framing: 'Ultra-Close Detail',
        brennweite: '100mm (Makro)',
        bewegung: 'Minimaler, extrem langsamer vertikaler Schwenk (Tilt)',
        blocking: 'Der Zeigefinger fährt die Kanten eines verrosteten Kastenschlosses nach.',
        objektfokus: 'Die Struktur des verrosteten Metalls',
        offtext: 'Ergebnis: Negativ. Das Schloss bleibt verschlossen. Ein Werkzeug zur Überwindung fehlt.',
        dauer: 3.0,
        emotion: 'Die unnachgiebige Härte unbelebter Objekte'
      }
    ]
  },
  kurzfilm: {
    label: 'Kurzfilm / Narratives Segment',
    defaultLocation: 'Fahrkartenschalter einer stillgelegten Nebenbahn',
    defaultChaos: 'Ein Zug, der Verspätung hat, und zwei Fremde ohne Gesprächsthema',
    defaultCore: 'Zwei introvertierte Menschen, die über Fahrkartenpreise sprechen, um nicht über ihre Einsamkeit weinen zu müssen',
    suggestedColors: ['Telegrau', 'Staubrose', 'Smaragdgrün'],
    colorHexs: ['#7A8182', '#D3A4B0', '#1F4E37'],
    suggestedProps: ['Fahrkarte aus Pappe', 'Mechanische Stoppuhr', 'Zweiseitiges Notizbuch', 'Koffer aus Vulkanfiber'],
    exampleDirtyText: 'Hey! Ich stehe hier voll gelangweilt am Bahnhof und treffe diesen super komischen Typen! Er guckt mich so seltsam an, es ist voll die awkward Situation, haha!',
    exampleDryText: 'Szenario: Der Schalterberater. Registrierte Distanz: Ein Meter achtzig. Das Ticket nach Oelde kostet vier Mark siebenzig. Keine Ermäßigungen verfügbar.',
    startingShots: [
      {
        id: 'kurz-1',
        panelNum: 1,
        framing: 'Centred Wide',
        brennweite: '35mm',
        bewegung: 'Statisch, perfekt mittig auf den Fahrkartenschalter blickend',
        blocking: 'Zwei Personen sitzen auf getrennten Holzstühlen links und rechts der Bildmitte. Sie starren stur nach vorne.',
        objektfokus: 'Die zentrierte Bahnhofsuhr (Tickt hörbar)',
        offtext: 'Wartezeit: Zweiundvierzig Minuten. Die Abweichung vom Fahrplan beträgt siebeneinhalb Minuten.',
        dauer: 5.0,
        emotion: 'Geometrisch geordnete Isolation'
      },
      {
        id: 'kurz-2',
        panelNum: 2,
        framing: 'Planimetric Medium',
        brennweite: '50mm',
        bewegung: 'Statisch, Ein-Schuss frontal auf Person A',
        blocking: 'Person A klappt mechanisch ein Brillenetui auf, setzt die Brille auf und schaut direkt in die Linse.',
        objektfokus: 'Die kreisrunde Brille der Hauptfigur',
        offtext: 'Frage: Fährt der Sonderzug auch an ungeraden Samstagen?',
        dauer: 3.0,
        emotion: 'Das Bedürfnis nach präziser Information im Vakuum'
      },
      {
        id: 'kurz-3',
        panelNum: 3,
        framing: 'Planimetric Medium',
        brennweite: '50mm',
        bewegung: 'Statisch, identische Kadrage frontal auf Person B (Gegenschuss-Prinzip)',
        blocking: 'Person B liest in einem gelben Kursbuch und antwortet, ohne den Blick zu heben.',
        objektfokus: 'Das gelb-schwarze Fahrplanbuch',
        offtext: 'Antwort: Nur bei trockenem Wetter und Vorlage des roten Passes.',
        dauer: 3.0,
        emotion: 'Kommunikation über Hilfskonstruktionen'
      }
    ]
  },
  social_reel: {
    label: 'Social Reel / Stilvolles Kurzportrait',
    defaultLocation: 'Gewächshaus mit geometrischer Sprossung',
    defaultChaos: 'Wilde Kakteenzucht und unregelmäßiges Gießkannen-Tröpfeln',
    defaultCore: 'Die Sehnsucht des Gärtners nach einer perfekten Wachstumsgeschwindigkeit seiner Flora',
    suggestedColors: ['Kaktusgrün', 'Puder-Rosa', 'Ton-Weiß'],
    colorHexs: ['#3A5F43', '#E8C5C8', '#F5F5F0'],
    suggestedProps: ['Kupfer-Gießkanne', 'Präzisions-Pinzette', 'Holzschilder', 'Frottee-Tuch (weiß)'],
    exampleDirtyText: 'Leute, seht euch meine süßen Kakteen an! Sie wachsen endlich, ich freue mich so hart! Hier ist mein mega ästhetischer Morgen-Routinen-Vlog!',
    exampleDryText: 'Protokoll: Die Sukkulenten-Pflege. Wässerungsschritt: Sieben Tropfen pro Gefäß. Registrierte Trieblänge: Vier Millimeter seit März.',
    startingShots: [
      {
        id: 'soc-1',
        panelNum: 1,
        framing: 'Birds-Eye Knolling',
        brennweite: '50mm',
        bewegung: 'Statisch von oben',
        blocking: 'Fünf weiße Tontöpfe sind als perfekte Gerade aufgereiht. Eine Hand pflanzt mit einer Pinzette ein neues Schild ein.',
        objektfokus: 'Die geometrische Aufreihung der Tontöpfe',
        offtext: 'Flora-Prozess 07. Das Gliedern der Gymnocalycium-Zucht. Gussmenge: Sparsam.',
        dauer: 3.0,
        emotion: 'Akkurate Kontrolle über ein fragiles Lebewesen'
      },
      {
        id: 'soc-2',
        panelNum: 2,
        framing: 'Planimetric Medium',
        brennweite: '35mm',
        bewegung: 'Sehr flüssiger, horizontaler Kameraschwenk (Pan)',
        blocking: 'Die Hand führt eine kupferne Kanne. Der Guss erfolgt exakt beim Passieren des Bildzentrums.',
        objektfokus: 'Gießkannenausguss (Kupferglanz)',
        offtext: 'Routine: Montag, Mittwoch und Samstag. Zwischen sechs und sieben Uhr morgens.',
        dauer: 2.5,
        emotion: 'Rhythmische Wiederholung als Lebensinhalt'
      }
    ]
  },
  creative_portrait: {
    label: 'Kreatives Künstler-Portrait',
    defaultLocation: 'Atelier mit exakt ausgerichteten Farbtuben',
    defaultChaos: 'Unberechenbare Pinselstrukturen und flüchtige kreative Inspiration',
    defaultCore: 'Der schöpferische Akt, der das Chaos des Geistes in ein streng geometrisches Format zwingt',
    suggestedColors: ['Kobaltblau', 'Eidottergelb', 'Aschengrau'],
    colorHexs: ['#0047AB', '#FFCC00', '#666666'],
    suggestedProps: ['Klassische Holzpalette', 'Präzisionsspachtel', 'Skizzenbuch mit Rindsleder', 'Flachpinsel Nr. 12'],
    exampleDirtyText: 'Hi ihr Lieben! Ich sitze heute in meinem Chaos-Atelier und male einfach mal drauf los! Ich lasse mich voll treiben, mal sehen was am Ende rauskommt!',
    exampleDryText: 'Bericht: Das Auftragen von Farbe. Projektnummer: Sieben. Material: Acryl auf Leinen. Verhältnis der Symmetrieachsen: Eins zu Eins.',
    startingShots: [
      {
        id: 'port-1',
        panelNum: 1,
        framing: 'Centred Wide',
        brennweite: '35mm',
        bewegung: 'Statisch parallel',
        blocking: 'Die Künstlerin steht zentriert vor einer weißen Riesen-Leinwand. Sie rührt unbewegt ein Senfgelb auf einer Palette an.',
        objektfokus: 'Die unbemalte Riesen-Leinwand',
        offtext: 'Kapitel 1: Der erste Pinselstrich. Vorbereitung der Leinwandfläche: Drei Tage.',
        dauer: 4.0,
        emotion: 'Angst und Sehnsucht vor der ersten asymmetrischen Zerstörung der weißen Fläche'
      },
      {
        id: 'port-2',
        panelNum: 2,
        framing: 'Birds-Eye Knolling',
        brennweite: '50mm',
        bewegung: 'Statisch, senkrechter Kamerastand',
        blocking: 'Alle Pinsel sind nach Breite sortiert von l. n. r. aufgereiht.',
        objektfokus: 'Die Borstenlänge von Pinsel Nr. 8',
        offtext: 'Inventur: Sieben Flachpinsel, zwei Rindshaar-Pinsel, eine unbenutzte Präzisionsfeder.',
        dauer: 3.0,
        emotion: 'Trost durch technische Bereitschaft'
      }
    ]
  }
};
