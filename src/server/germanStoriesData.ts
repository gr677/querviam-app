import { StoryData } from '../types';
import type { EditorialArticle } from './editorialContent';
import type { MultiStoryItem } from './spanishStoriesData';

export const GERMAN_STORIES: MultiStoryItem[] = [
  // 1. A1 - Ein Morgen in Berlin
  {
    filename: 'de_a1_01_ein_morgen_in_berlin.json',
    story: {
      title_target: 'Ein Morgen in Berlin',
      title_en: 'A Morning in Berlin',
      contentType: 'story',
      _meta: {
        prompt: 'A simple morning routine in a Berlin neighborhood with bakery visit',
        targetLang: 'German',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Präsens (Present Tense)',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Jeden Morgen stehe ich um sieben Uhr auf und öffne das Fenster zu meinem Balkon.',
          en: 'Every morning I get up at seven o\'clock and open the window to my balcony.',
          verbs: [
            { infinitive: 'aufstehen', translation: 'to get up', conjugations: { present: [{ person: 'ich', form: 'stehe auf' }, { person: 'du', form: 'stehst auf' }, { person: 'er/sie', form: 'steht auf' }] } },
            { infinitive: 'öffnen', translation: 'to open', conjugations: { present: [{ person: 'ich', form: 'öffne' }] } },
          ],
        },
        {
          target: 'Die kühle Morgenluft strömt herein und ich höre die gelbe Straßenbahn in der Ferne.',
          en: 'The cool morning air streams in and I hear the yellow tram in the distance.',
          verbs: [
            { infinitive: 'strömen', translation: 'to stream / flow', conjugations: { present: [{ person: 'er/sie', form: 'strömt' }] } },
            { infinitive: 'hören', translation: 'to hear', conjugations: { present: [{ person: 'ich', form: 'höre' }] } },
          ],
        },
        {
          target: 'Ich gehe die Treppe hinunter zur kleinen Bäckerei an der Straßenecke.',
          en: 'I go down the stairs to the little bakery on the street corner.',
          verbs: [{ infinitive: 'gehen', translation: 'to go / walk', conjugations: { present: [{ person: 'ich', form: 'gehe' }] } }],
        },
        {
          target: 'Ich grüße die Verkäuferin freundlich und bestelle zwei frische Schrippen und ein Croissant.',
          en: 'I greet the saleswoman kindly and order two fresh rolls and a croissant.',
          verbs: [
            { infinitive: 'grüßen', translation: 'to greet', conjugations: { present: [{ person: 'ich', form: 'grüße' }] } },
            { infinitive: 'bestellen', translation: 'to order', conjugations: { present: [{ person: 'ich', form: 'bestelle' }] } },
          ],
        },
        {
          target: 'Der warme Duft von frisch gebackenem Roggenbrot erfüllt den ganzen Laden.',
          en: 'The warm scent of freshly baked rye bread fills the entire shop.',
          verbs: [{ infinitive: 'erfüllen', translation: 'to fill', conjugations: { present: [{ person: 'er/sie', form: 'erfüllt' }] } }],
        },
        {
          target: 'Berlin erwacht langsam und ein neuer sonniger Tag beginnt.',
          en: 'Berlin awakens slowly and a new sunny day begins.',
          verbs: [
            { infinitive: 'erwachen', translation: 'to awaken', conjugations: { present: [{ person: 'er/sie', form: 'erwacht' }] } },
            { infinitive: 'beginnen', translation: 'to begin', conjugations: { present: [{ person: 'er/sie', form: 'beginnt' }] } },
          ],
        },
      ],
    },
    article: {
      slug: 'de_a1_01_ein_morgen_in_berlin',
      hubSlug: 'german',
      language: 'German',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Präsens & Separable Verbs (Aufstehen)',
      titleTarget: 'Ein Morgen in Berlin',
      titleEn: 'A Morning in Berlin',
      summary: 'Practice German present tense verb conjugation, V2 main clause word order, and local Berlin morning terms like "Schrippe".',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'In Berlin, bread rolls are famously called "Schrippen" (derived from the slit cut into the dough before baking), whereas in Munich they are "Semmeln" and in the west "Brötchen".',
        'Berlin\'s historic yellow trams (die Tram) have operated in the eastern parts of the city continuously since 1865.',
      ],
      grammarSpotlightTitle: 'German Verb-Second (V2) Rule and Separable Verbs',
      grammarSpotlightParagraphs: [
        'In standard German main clauses, the conjugated verb MUST occupy the second grammatical position: "Jeden Morgen (Position 1) stehe (Position 2) ich auf...".',
        'Separable prefix verbs (trennbare Verben) like "aufstehen" split in the present tense: the prefix "auf" moves to the absolute end of the clause.',
      ],
      grammarExamples: [
        { form: 'stehe ich um sieben Uhr auf', explanation: 'aufstehen splits: stem stehe in position 2, prefix auf at sentence end' },
        { form: 'bestelle zwei Schrippen', explanation: 'ich bestelle: regular -e ending for first person present' },
        { form: 'erfüllt den ganzen Laden', explanation: 'erfüllen takes accusative masculine object: den ganzen Laden' },
      ],
      vocabulary: [
        { term: 'die Schrippe', pos: 'noun (f.)', meaning: 'bread roll (Berlin regional dialect)', usageNote: 'Plural: die Schrippen. Equivalent to Brötchen or Semmel.' },
        { term: 'die Straßenbahn', pos: 'noun (f.)', meaning: 'tram / streetcar', usageNote: 'Often shortened colloquially to die Tram.' },
        { term: 'der Roggen', pos: 'noun (m.)', meaning: 'rye (grain)', usageNote: 'Roggenbrot = rye bread, Germany\'s staple hearty loaf.' },
        { term: 'erwachen', pos: 'verb', meaning: 'to awaken / wake up', usageNote: 'Die Stadt erwacht = the city wakes up.' },
        { term: 'die Straßenecke', pos: 'noun (f.)', meaning: 'street corner', usageNote: 'An der Straßenecke = on the corner.' },
      ],
      comprehensionCheck: [
        { question: 'Wie nennt man in Berlin die traditionellen Brötchen?', answer: 'Man nennt sie Schrippen.' },
        { question: 'Um wie viel Uhr steht der Erzähler jeden Morgen auf?', answer: 'Er steht jeden Morgen um sieben Uhr auf.' },
      ],
    },
  },

  // 2. A1 - Auf dem Wochenmarkt
  {
    filename: 'de_a1_02_auf_dem_wochenmarkt.json',
    story: {
      title_target: 'Auf dem Wochenmarkt',
      title_en: 'At the Weekly Market',
      contentType: 'discussion',
      _meta: {
        prompt: 'Buying fresh fruit and cheese at a German Saturday market',
        targetLang: 'German',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Akkusativ & Höfliche Bitten (Ich möchte)',
        length: '6',
        contentType: 'discussion',
        isFact: true,
      },
      sentences: [
        {
          target: '—Guten Morgen! Haben Sie heute frische Äpfel aus dem Alten Land?',
          en: '—Good morning! Do you have fresh apples from the Altes Land today?',
          verbs: [{ infinitive: 'haben', translation: 'to have', conjugations: { present: [{ person: 'Sie', form: 'haben Sie' }] } }],
        },
        {
          target: '—Ja, natürlich, diese roten Elstar-Äpfel sind besonders saftig und süß.',
          en: '—Yes, of course, these red Elstar apples are especially juicy and sweet.',
          verbs: [{ infinitive: 'sein', translation: 'to be', conjugations: { present: [{ person: 'sie (pl)', form: 'sind' }] } }],
        },
        {
          target: '—Wunderbar, ich möchte bitte zwei Kilo Äpfel und ein Pfund Erdbeeren.',
          en: '—Wonderful, I would like two kilos of apples and a pound of strawberries, please.',
          verbs: [{ infinitive: 'möchten', translation: 'would like', conjugations: { present: [{ person: 'ich', form: 'möchte' }] } }],
        },
        {
          target: '—Sehr gerne. Brauchen Sie auch ein Stück würzigen Bergkäse?',
          en: '—With pleasure. Do you also need a piece of spicy mountain cheese?',
          verbs: [{ infinitive: 'brauchen', translation: 'to need', conjugations: { present: [{ person: 'Sie', form: 'brauchen Sie' }] } }],
        },
        {
          target: '—Ja, bitte zweihundert Gramm von dem Allgäuer Käse.',
          en: '—Yes, please two hundred grams of the Allgäu cheese.',
          verbs: [],
        },
        {
          target: '—Das macht zusammen elf Euro fünfzig. Vielen Dank und schönes Wochenende!',
          en: '—That makes eleven euros fifty altogether. Thank you very much and have a nice weekend!',
          verbs: [{ infinitive: 'machen', translation: 'to make / cost', conjugations: { present: [{ person: 'es', form: 'macht' }] } }],
        },
      ],
    },
    article: {
      slug: 'de_a1_02_auf_dem_wochenmarkt',
      hubSlug: 'german',
      language: 'German',
      level: 'Intro (A1)',
      category: 'Dialogue',
      tenseFocus: 'Polite Requests (Ich möchte) & Quantities (Pfund, Kilo, Gramm)',
      titleTarget: 'Auf dem Wochenmarkt',
      titleEn: 'At the Weekly Market',
      summary: 'Learn essential German shopping dialogues, weight units like "Pfund", and polite requests at a regional Saturday farmer’s market.',
      publishedDate: '2026-11-21',
      updatedDate: '2026-11-28',
      readingMinutes: 3,
      culturalContext: [
        'In Germany, "ein Pfund" is officially standardized as exactly 500 grams (half a kilogram), commonly used when ordering meat, produce, or fruit at butcher counters and markets.',
        'The "Altes Land" south of the Elbe river near Hamburg is the largest contiguous fruit-growing region in Northern Europe, renowned for heirloom apple orchards.',
      ],
      grammarSpotlightTitle: 'Polite Requests with "Ich möchte" and Weights',
      grammarSpotlightParagraphs: [
        'To express wishes politely in German, use the Konjunktiv form "ich möchte" (I would like) rather than the blunt "ich will" (I want).',
        'Nouns expressing quantities (Kilo, Gramm, Pfund, Stück) do not take a plural ending when followed by a noun: zwei Kilo Äpfel, zweihundert Gramm Käse.',
      ],
      grammarExamples: [
        { form: 'ich möchte bitte zwei Kilo', explanation: 'polite request formula with invariant measure word Kilo' },
        { form: 'brauchen Sie auch ein Stück ?', explanation: 'formal address Sie with question inversion' },
        { form: 'das macht zusammen elf Euro', explanation: 'idiomatic cashier formula: das macht zusammen...' },
      ],
      vocabulary: [
        { term: 'der Wochenmarkt', pos: 'noun (m.)', meaning: 'weekly open-air farmer\'s market', usageNote: 'Plural: die Wochenmärkte.' },
        { term: 'das Pfund', pos: 'noun (n.)', meaning: 'pound (specifically 500 grams in Germany)', usageNote: 'Ein Pfund Kirschen = 500g of cherries.' },
        { term: 'saftig', pos: 'adj.', meaning: 'juicy', usageNote: 'Saftige Äpfel = juicy apples.' },
        { term: 'würzig', pos: 'adj.', meaning: 'savory / spicy / aromatic (cheese/wine)', usageNote: 'Würziger Bergkäse.' },
        { term: 'sehr gerne', pos: 'phrase', meaning: 'with great pleasure / certainly', usageNote: 'Everyday polite German customer service affirmation.' },
      ],
      comprehensionCheck: [
        { question: 'Wie viel Gramm entspricht «ein Pfund» in Deutschland?', answer: 'Ein Pfund entspricht genau 500 Gramm.' },
        { question: 'Aus welcher berühmten norddeutschen Obstregion stammen die Äpfel?', answer: 'Sie stammen aus dem Alten Land.' },
      ],
    },
  },

  // 3. A1 - Meine Wohnung in Hamburg
  {
    filename: 'de_a1_03_meine_wohnung_in_hamburg.json',
    story: {
      title_target: 'Meine Wohnung in Hamburg',
      title_en: 'My Apartment in Hamburg',
      contentType: 'story',
      _meta: {
        prompt: 'Describing a bright apartment near Hamburg harbor with dative prepositions',
        targetLang: 'German',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Dativ Präpositionen & Wohnungs-Vokabular',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Ich wohne in einer hellen Altbauwohnung im Hamburger Stadtteil Altona.',
          en: 'I live in a bright historic apartment in the Hamburg district of Altona.',
          verbs: [{ infinitive: 'wohnen', translation: 'to live / reside', conjugations: { present: [{ person: 'ich', form: 'wohne' }] } }],
        },
        {
          target: 'Die Decken sind hoch mit weißem Stuck und der Holzboden knarrt leise unter den Schritten.',
          en: 'The ceilings are high with white stucco and the wooden floor creaks quietly under footsteps.',
          verbs: [
            { infinitive: 'sein', translation: 'to be', conjugations: { present: [{ person: 'sie (pl)', form: 'sind' }] } },
            { infinitive: 'knarren', translation: 'to creak', conjugations: { present: [{ person: 'er', form: 'knarrt' }] } },
          ],
        },
        {
          target: 'In der gemütlichen Küche steht ein großer Holztisch mit vier bequemen Stühlen.',
          en: 'In the cozy kitchen stands a large wooden table with four comfortable chairs.',
          verbs: [{ infinitive: 'stehen', translation: 'to stand', conjugations: { present: [{ person: 'er', form: 'steht' }] } }],
        },
        {
          target: 'Aus dem Wohnzimmerfenster sehe ich die großen Kräne im Hafen und die Elbe.',
          en: 'From the living room window I see the large cranes in the harbor and the Elbe river.',
          verbs: [{ infinitive: 'sehen', translation: 'to see', conjugations: { present: [{ person: 'ich', form: 'sehe' }] } }],
        },
        {
          target: 'Am Wochenende trinke ich gern Tee auf dem kleinen Balkon und lese ein Buch.',
          en: 'On the weekend I like drinking tea on the little balcony and reading a book.',
          verbs: [
            { infinitive: 'trinken', translation: 'to drink', conjugations: { present: [{ person: 'ich', form: 'trinke' }] } },
            { infinitive: 'lesen', translation: 'to read', conjugations: { present: [{ person: 'ich', form: 'lese' }] } },
          ],
        },
        {
          target: 'Hamburg ist eine stolze Hansestadt mit viel Wasser und maritimem Charme.',
          en: 'Hamburg is a proud Hanseatic city with plenty of water and maritime charm.',
          verbs: [{ infinitive: 'sein', translation: 'to be', conjugations: { present: [{ person: 'sie', form: 'ist' }] } }],
        },
      ],
    },
    article: {
      slug: 'de_a1_03_meine_wohnung_in_hamburg',
      hubSlug: 'german',
      language: 'German',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Two-Way Prepositions with Dative (Location)',
      titleTarget: 'Meine Wohnung in Hamburg',
      titleEn: 'My Apartment in Hamburg',
      summary: 'Learn German home descriptions, two-way prepositions expressing location (Dativ), and Hanseatic maritime culture in Hamburg.',
      publishedDate: '2026-11-22',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'An "Altbauwohnung" (pre-1949 historic building apartment) with high ceilings, decorative plasterwork (Stuck), and parquet floors is the most sought-after housing style in German cities.',
        'Hamburg is officially named "Freie und Hansestadt Hamburg", celebrating its medieval merchant league heritage and status as Europe\'s third-largest port.',
      ],
      grammarSpotlightTitle: 'Two-Way Prepositions (Wechselpräpositionen) with Dative',
      grammarSpotlightParagraphs: [
        'Prepositions of place (in, an, auf, unter, vor, hinter, neben) take the DATIVE case when describing a static location answering the question "Wo?" (Where?).',
        'Examples from the story: in einer hellen Wohnung (feminine dative einer), in der Küche (feminine dative der), auf dem Balkon (masculine dative dem).',
      ],
      grammarExamples: [
        { form: 'in einer hellen Altbauwohnung', explanation: 'in + dative feminine: eine → einer' },
        { form: 'steht ein Holztisch', explanation: 'stehen describes static upright position' },
        { form: 'auf dem kleinen Balkon', explanation: 'auf + dative masculine: der Balkon → dem Balkon' },
      ],
      vocabulary: [
        { term: 'der Altbau', pos: 'noun (m.)', meaning: 'historic period building (pre-WWII)', usageNote: 'Altbauwohnung = historic character apartment.' },
        { term: 'der Stuck', pos: 'noun (m.)', meaning: 'stucco / ornate decorative ceiling plaster', usageNote: 'Hohe Decken mit Stuck.' },
        { term: 'knarren', pos: 'verb', meaning: 'to creak', usageNote: 'Der Holzboden knarrt.' },
        { term: 'der Kran', pos: 'noun (m.)', meaning: 'crane (industrial hoisting crane)', usageNote: 'Plural: die Kräne.' },
        { term: 'die Hansestadt', pos: 'noun (f.)', meaning: 'Hanseatic city (historic merchant port)', usageNote: 'License plates in Hamburg start with HH (Hansestadt Hamburg).' },
      ],
      comprehensionCheck: [
        { question: 'In welchem Hamburger Stadtteil liegt die Altbauwohnung?', answer: 'Sie liegt im Hamburger Stadtteil Altona.' },
        { question: 'Was sieht der Erzähler aus dem Wohnzimmerfenster?', answer: 'Er sieht die Kräne im Hafen und die Elbe.' },
      ],
    },
  },

  // 4. A2 - Ein Spaziergang im Englischen Garten
  {
    filename: 'de_a2_04_ein_spaziergang_im_englischen_garten.json',
    story: {
      title_target: 'Ein Spaziergang im Englischen Garten',
      title_en: 'A Walk in the English Garden',
      contentType: 'story',
      _meta: {
        prompt: 'Walking through Munich’s famous park past the Eisbach surfers',
        targetLang: 'German',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Modalverben & Trennbare Verben',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'An einem sonnigen Nachmittag spazieren wir durch den weitläufigen Englischen Garten in München.',
          en: 'On a sunny afternoon we stroll through the expansive English Garden in Munich.',
          verbs: [{ infinitive: 'spazieren', translation: 'to stroll', conjugations: { present: [{ person: 'wir', form: 'spazieren' }] } }],
        },
        {
          target: 'An der Eisbachwelle bleiben viele neugierige Zuschauer stehen und schauen den mutigen Surfern zu.',
          en: 'At the Eisbach wave many curious spectators stop and watch the brave surfers.',
          verbs: [
            { infinitive: 'stehen bleiben', translation: 'to stop / pause', conjugations: { present: [{ person: 'sie', form: 'bleiben stehen' }] } },
            { infinitive: 'zuschauen', translation: 'to watch', conjugations: { present: [{ person: 'sie', form: 'schauen zu' }] } },
          ],
        },
        {
          target: 'Mitten in der Stadt kann man auf der kalten Flusswelle zu jeder Jahreszeit surfen.',
          en: 'In the middle of the city one can surf on the cold river wave at any time of year.',
          verbs: [
            { infinitive: 'können', translation: 'can / to be able to', conjugations: { present: [{ person: 'man', form: 'kann' }] } },
            { infinitive: 'surfen', translation: 'to surf', conjugations: {} },
          ],
        },
        {
          target: 'Wir laufen weiter hinauf zum Monopteros und genießen den herrlichen Panoramablick über die Parkwiesen.',
          en: 'We walk further up to the Monopteros and enjoy the magnificent panoramic view over the park meadows.',
          verbs: [
            { infinitive: 'hinauflaufen', translation: 'to walk up', conjugations: { present: [{ person: 'wir', form: 'laufen hinauf' }] } },
            { infinitive: 'genießen', translation: 'to enjoy', conjugations: { present: [{ person: 'wir', form: 'genießen' }] } },
          ],
        },
        {
          target: 'Am Chinesischen Turm setzen wir uns in den Biergarten und bestellen eine Brezel mit Obazda.',
          en: 'At the Chinese Tower we sit down in the beer garden and order a pretzel with Obazda cheese dip.',
          verbs: [
            { infinitive: 'sich setzen', translation: 'to sit down', conjugations: { present: [{ person: 'wir', form: 'setzen uns' }] } },
            { infinitive: 'bestellen', translation: 'to order', conjugations: { present: [{ person: 'wir', form: 'bestellen' }] } },
          ],
        },
        {
          target: 'Die bayerische Gemütlichkeit unter den schattigen Kastanienbäumen ist einfach ansteckend.',
          en: 'The Bavarian coziness under the shady chestnut trees is simply contagious.',
          verbs: [{ infinitive: 'sein', translation: 'to be', conjugations: { present: [{ person: 'sie', form: 'ist' }] } }],
        },
      ],
    },
    article: {
      slug: 'de_a2_04_ein_spaziergang_im_englischen_garten',
      hubSlug: 'german',
      language: 'German',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Modal Verbs (Können) & Separable Verbs (Zuschauen)',
      titleTarget: 'Ein Spaziergang im Englischen Garten',
      titleEn: 'A Walk in the English Garden',
      summary: 'Practice German modal verbs and separable prefixes while exploring Munich’s iconic Englischer Garten, Eisbach river surfing, and beer gardens.',
      publishedDate: '2026-11-23',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Created in 1789, Munich\'s Englischer Garten is larger than New York\'s Central Park or London\'s Hyde Park.',
        'The standing river wave on the Eisbach has attracted international river surfers since the 1970s, operating 365 days a year even in freezing winter snow.',
        'Obazda is Bavaria\'s classic beer garden cheese spread, made from ripe Camembert, butter, sweet paprika, onions, and a splash of wheat beer.',
      ],
      grammarSpotlightTitle: 'Modal Verbs and the Sentence Bracket (Satzklammer)',
      grammarSpotlightParagraphs: [
        'When a modal verb like "können" is used, it takes second position while the main infinitive is pushed to the very end of the clause: "Mitten in der Stadt KANN man... SURFEN."',
        'Separable verbs in present tense send their prefix to the sentence end: zuschauen → "schauen den Surfern ZU".',
      ],
      grammarExamples: [
        { form: 'kann man surfen', explanation: 'modal verb kann in position 2, infinitive surfen at end of clause' },
        { form: 'schauen den Surfern zu', explanation: 'zuschauen: stem schauen + prefix zu at clause end' },
        { form: 'setzen wir uns', explanation: 'reflexive sich setzen: verb + subject wir + reflexive pronoun uns' },
      ],
      vocabulary: [
        { term: 'der Englische Garten', pos: 'proper noun', meaning: 'English Garden (Munich\'s central park)', usageNote: 'Named after the informal English landscape style.' },
        { term: 'die Welle', pos: 'noun (f.)', meaning: 'wave', usageNote: 'Die Eisbachwelle = famous river wave.' },
        { term: 'die Brezel', pos: 'noun (f.)', meaning: 'Bavarian soft lye pretzel', usageNote: 'Spelled Breze or Brezn in Bavaria.' },
        { term: 'der Obazda', pos: 'noun (m.)', meaning: 'Bavarian spiced Camembert cheese spread', usageNote: 'Protected geographical indication in the EU.' },
        { term: 'die Gemütlichkeit', pos: 'noun (f.)', meaning: 'coziness / warm hospitality / unhurried comfort', usageNote: 'Untranslatable German cultural concept.' },
      ],
      comprehensionCheck: [
        { question: 'Was machen mutige Sportler auf dem Eisbach mitten in München?', answer: 'Sie surfen auf der kalten Flusswelle.' },
        { question: 'Welche bayerische Spezialität essen die Spaziergänger am Chinesischen Turm?', answer: 'Sie essen eine Brezel mit Obazda im Biergarten.' },
      ],
    },
  },

  // 5. A2 - Die Zugfahrt an den Bodensee
  {
    filename: 'de_a2_05_die_zugfahrt_an_den_bodensee.json',
    story: {
      title_target: 'Die Zugfahrt an den Bodensee',
      title_en: 'The Train Trip to Lake Constance',
      contentType: 'story',
      _meta: {
        prompt: 'Traveling by train south to Lake Constance and visiting the island of Lindau',
        targetLang: 'German',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Perfekt (Haben vs. Sein)',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Am Freitagmorgen sind wir früh mit dem Intercity-Express nach Süden gefahren.',
          en: 'On Friday morning we traveled south early by Intercity Express train.',
          verbs: [{ infinitive: 'fahren', translation: 'to travel / drive', conjugations: { perfect: [{ person: 'wir', form: 'sind gefahren' }] } }],
        },
        {
          target: 'Während der Fahrt haben wir die sanften Hügel und Apfelplantagen Oberschwabens bewundert.',
          en: 'During the journey we admired the gentle hills and apple orchards of Upper Swabia.',
          verbs: [{ infinitive: 'bewundern', translation: 'to admire', conjugations: { perfect: [{ person: 'wir', form: 'haben bewundert' }] } }],
        },
        {
          target: 'Gegen Mittag sind wir auf der malerischen Insel Lindau angekommen.',
          en: 'Toward noon we arrived on the picturesque island of Lindau.',
          verbs: [{ infinitive: 'ankommen', translation: 'to arrive', conjugations: { perfect: [{ person: 'wir', form: 'sind angekommen' }] } }],
        },
        {
          target: 'Im Hafen haben wir den berühmten bayerischen Löwen und den historischen Leuchtturm fotografiert.',
          en: 'In the harbor we photographed the famous Bavarian lion and the historic lighthouse.',
          verbs: [{ infinitive: 'fotografieren', translation: 'to photograph', conjugations: { perfect: [{ person: 'wir', form: 'haben fotografiert' }] } }],
        },
        {
          target: 'Über dem weiten blauen Wasser haben die schneebedeckten Schweizer Alpen majestätisch geleuchtet.',
          en: 'Above the vast blue water the snow-covered Swiss Alps shone majestically.',
          verbs: [{ infinitive: 'leuchten', translation: 'to shine / glow', conjugations: { perfect: [{ person: 'sie', form: 'haben geleuchtet' }] } }],
        },
        {
          target: 'Der Bodensee verbindet drei Länder in einer einzigartigen Naturlandschaft.',
          en: 'Lake Constance connects three countries in a unique natural landscape.',
          verbs: [{ infinitive: 'verbinden', translation: 'to connect', conjugations: { present: [{ person: 'er', form: 'verbindet' }] } }],
        },
      ],
    },
    article: {
      slug: 'de_a2_05_die_zugfahrt_an_den_bodensee',
      hubSlug: 'german',
      language: 'German',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Das Perfekt: Hilfsverb Haben vs. Sein',
      titleTarget: 'Die Zugfahrt an den Bodensee',
      titleEn: 'The Train Trip to Lake Constance',
      summary: 'Master conversational German past tense (Perfekt) with sein for motion and haben for transitive verbs on a journey to Lake Constance.',
      publishedDate: '2026-11-23',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Lake Constance (der Bodensee) is Western Europe\'s third-largest lake, bordered by Germany, Switzerland, and Austria without an official international border treaty.',
        'Lindau\'s harbor entrance in Bavaria is guarded by a massive six-meter stone Bavarian Lion carved in 1856 and the New Lighthouse.',
      ],
      grammarSpotlightTitle: 'The Perfekt Tense: Choosing Sein or Haben',
      grammarSpotlightParagraphs: [
        'Verbs indicating movement from point A to point B or state changes take "sein" in the Perfekt: sind gefahren (fahren), sind angekommen (ankommen).',
        'Most other verbs, especially those taking an accusative object, take "haben": haben bewundert, haben fotografiert, haben geleuchtet.',
      ],
      grammarExamples: [
        { form: 'sind nach Süden gefahren', explanation: 'fahren (motion) takes sein: wir sind gefahren' },
        { form: 'haben die Hügel bewundert', explanation: 'transitive bewundern takes haben: haben bewundert' },
        { form: 'sind angekommen', explanation: 'separable prefix an- + ge- + stem + en: an-ge-kommen with sein' },
      ],
      vocabulary: [
        { term: 'der Bodensee', pos: 'proper noun', meaning: 'Lake Constance', usageNote: 'Der See (lake, m.) vs. die See (sea/ocean, f.).' },
        { term: 'der Löwe', pos: 'noun (m.)', meaning: 'lion', usageNote: 'Weak N-noun: den bayerischen Löwen (accusative).' },
        { term: 'der Leuchtturm', pos: 'noun (m.)', meaning: 'lighthouse', usageNote: 'Compound: leuchten (to shine) + Turm (tower).' },
        { term: 'schneebedeckt', pos: 'adj.', meaning: 'snow-covered', usageNote: 'Schneebedeckte Alpengipfel.' },
        { term: 'die Insel', pos: 'noun (f.)', meaning: 'island', usageNote: 'Auf der Insel Lindau (dative location).' },
      ],
      comprehensionCheck: [
        { question: 'Welche drei Länder grenzen an den Bodensee?', answer: 'Deutschland, die Schweiz und Österreich.' },
        { question: 'Welches steinerne Wahrzeichen bewacht die Hafeneinfahrt von Lindau?', answer: 'Der sechs Meter hohe bayerische Löwe.' },
      ],
    },
  },

  // 6. A2 - Der Weihnachtsmarkt in Nürnberg
  {
    filename: 'de_a2_06_der_weihnachtsmarkt_in_nuernberg.json',
    story: {
      title_target: 'Der Weihnachtsmarkt in Nürnberg',
      title_en: 'The Christmas Market in Nuremberg',
      contentType: 'story',
      _meta: {
        prompt: 'Experiencing the historic Christkindlesmarkt, gingerbread, and mulled wine',
        targetLang: 'German',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Adjektivdeklination & Winter-Vokabular',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Im kalten Dezember besuchen wir den weltberühmten Nürnberger Christkindlesmarkt auf dem Hauptmarkt.',
          en: 'In cold December we visit the world-famous Nuremberg Christkindlesmarkt on the main market square.',
          verbs: [{ infinitive: 'besuchen', translation: 'to visit', conjugations: { present: [{ person: 'wir', form: 'besuchen' }] } }],
        },
        {
          target: 'Hunderte rot-weiße Holzbuden bieten traditionellen Weihnachtsschmuck und handgemachtes Holzspielzeug an.',
          en: 'Hundreds of red-and-white wooden stalls offer traditional Christmas decorations and handmade wooden toys.',
          verbs: [{ infinitive: 'anbieten', translation: 'to offer', conjugations: { present: [{ person: 'sie', form: 'bieten an' }] } }],
        },
        {
          target: 'In der Luft liegt der köstliche Duft von würzigem Glühwein, gebrannten Mandeln und Nürnberger Lebkuchen.',
          en: 'In the air lies the delicious scent of spiced mulled wine, roasted almonds, and Nuremberg gingerbread.',
          verbs: [{ infinitive: 'liegen', translation: 'to lie / be situated', conjugations: { present: [{ person: 'er', form: 'liegt' }] } }],
        },
        {
          target: 'Wir wärmen unsere kalten Hände an einer dampfenden Tasse Heidelbeer-Glühwein.',
          en: 'We warm our cold hands on a steaming cup of blueberry mulled wine.',
          verbs: [{ infinitive: 'wärmen', translation: 'to warm', conjugations: { present: [{ person: 'wir', form: 'wärmen' }] } }],
        },
        {
          target: 'Drei kleine Nürnberger Rostbratwürste im knusprigen Brötchen schmecken einfach unvergleichlich.',
          en: 'Three small Nuremberg grilled sausages in a crispy roll taste simply incomparable.',
          verbs: [{ infinitive: 'schmecken', translation: 'to taste', conjugations: { present: [{ person: 'sie', form: 'schmecken' }] } }],
        },
        {
          target: 'Die festliche Beleuchtung verwandelt die mittelalterliche Altstadt in ein wahres Wintermärchen.',
          en: 'The festive illumination transforms the medieval old town into a true winter fairy tale.',
          verbs: [{ infinitive: 'verwandeln', translation: 'to transform', conjugations: { present: [{ person: 'sie', form: 'verwandelt' }] } }],
        },
      ],
    },
    article: {
      slug: 'de_a2_06_der_weihnachtsmarkt_in_nuernberg',
      hubSlug: 'german',
      language: 'German',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Weak and Mixed Adjective Declensions (Adjektivdeklination)',
      titleTarget: 'Der Weihnachtsmarkt in Nürnberg',
      titleEn: 'The Christmas Market in Nuremberg',
      summary: 'Explore adjective declensions in accusative and dative while discovering the aromas, crafts, and history of Germany’s iconic Christkindlesmarkt.',
      publishedDate: '2026-11-24',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'First documented in 1628, the Nuremberg Christkindlesmarkt is one of the oldest Christmas markets in the world, opened each Advent by the youth chosen as the Christkind.',
        '"Nürnberger Rostbratwürste" are finger-thick grilled pork sausages with marjoram, protected by EU law and traditionally ordered as "Drei im Weggla" (three in a bun).',
      ],
      grammarSpotlightTitle: 'Adjective Endings After Definite and Indefinite Articles',
      grammarSpotlightParagraphs: [
        'After the definite article in accusative masculine, adjectives take -en: den weltberühmten Nürnberger Christkindlesmarkt.',
        'After dative masculine/neuter, adjectives always take -en: im kalten Dezember, an einer dampfenden Tasse.',
      ],
      grammarExamples: [
        { form: 'den weltberühmten Markt', explanation: 'accusative masculine after definite article: adjective takes -en' },
        { form: 'an einer dampfenden Tasse', explanation: 'dative feminine after indefinite article: adjective takes -en' },
        { form: 'in ein wahres Wintermärchen', explanation: 'accusative neuter after ein: adjective takes -es' },
      ],
      vocabulary: [
        { term: 'der Christkindlesmarkt', pos: 'noun (m.)', meaning: 'Christkind Christmas market (Nuremberg name)', usageNote: 'Historic Franconian term for Weihnachtsmarkt.' },
        { term: 'der Glühwein', pos: 'noun (m.)', meaning: 'mulled wine (spiced warm red wine)', usageNote: 'Traditional winter drink with cinnamon and cloves.' },
        { term: 'der Lebkuchen', pos: 'noun (m.)', meaning: 'gingerbread / spiced honey cake', usageNote: 'Nürnberger Elisenlebkuchen contain rich nuts with little flour.' },
        { term: 'die Holzbude', pos: 'noun (f.)', meaning: 'wooden stall / market booth', usageNote: 'Plural: die Holzbuden.' },
        { term: 'das Brötchen', pos: 'noun (n.)', meaning: 'bread roll (Franconian: Weggla)', usageNote: 'Drei im Weggla = 3 sausages in a bun.' },
      ],
      comprehensionCheck: [
        { question: 'Wie nennt man in Nürnberg die beliebte Mahlzeit aus drei Würstchen im Brötchen?', answer: 'Man nennt sie «Drei im Weggla».' },
        { question: 'Welche aromatischen Gewürze und Gerüche liegen auf dem Markt in der Luft?', answer: 'Der Duft von Glühwein, gebrannten Mandeln und Nürnberger Lebkuchen.' },
      ],
    },
  },

  // 7. B1 - Die Wanderung im Schwarzwald
  {
    filename: 'de_b1_07_die_wanderung_im_schwarzwald.json',
    story: {
      title_target: 'Die Wanderung im Schwarzwald',
      title_en: 'The Hike in the Black Forest',
      contentType: 'story',
      _meta: {
        prompt: 'Trekking along mist-shrouded fir trees and waterfalls in the Black Forest',
        targetLang: 'German',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Subordinate Clauses (weil, dass, obwohl)',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Wir brechen früh am Morgen auf, weil wir vor dem Mittagessen den Gipfel des Feldbergs erreichen wollen.',
          en: 'We set out early in the morning because we want to reach the summit of the Feldberg before lunch.',
          verbs: [
            { infinitive: 'aufbrechen', translation: 'to set out', conjugations: { present: [{ person: 'wir', form: 'brechen auf' }] } },
            { infinitive: 'wollen', translation: 'to want', conjugations: { present: [{ person: 'wir', form: 'wollen' }] } },
          ],
        },
        {
          target: 'Dichter Frühnebel liegt zwischen den uralten Tannen, sodass die Landschaft geheimnisvoll und verwunschen wirkt.',
          en: 'Dense morning mist lies between the ancient firs, so that the landscape appears mysterious and enchanted.',
          verbs: [
            { infinitive: 'liegen', translation: 'to lie', conjugations: { present: [{ person: 'er', form: 'liegt' }] } },
            { infinitive: 'wirken', translation: 'to appear / seem', conjugations: { present: [{ person: 'sie', form: 'wirkt' }] } },
          ],
        },
        {
          target: 'Obwohl der Pfad stellenweise steil und steinig ist, wandern alle Teilnehmer gut gelaunt weiter.',
          en: 'Although the path is steep and stony in places, all participants hike on in high spirits.',
          verbs: [
            { infinitive: 'sein', translation: 'to be', conjugations: { present: [{ person: 'er', form: 'ist' }] } },
            { infinitive: 'weiterwandern', translation: 'to hike on', conjugations: { present: [{ person: 'sie', form: 'wandern weiter' }] } },
          ],
        },
        {
          target: 'An einem tosenden Wasserfall rasten wir und trinken kühles Quellwasser direkt aus dem Felsen.',
          en: 'At a roaring waterfall we take a rest and drink cool spring water directly from the rock.',
          verbs: [
            { infinitive: 'rasten', translation: 'to rest', conjugations: { present: [{ person: 'wir', form: 'rasten' }] } },
            { infinitive: 'trinken', translation: 'to drink', conjugations: { present: [{ person: 'wir', form: 'trinken' }] } },
          ],
        },
        {
          target: 'In einer urigen Berghütte kehren wir ein, wo uns die Wirtin echte Schwarzwälder Kirschtorte serviert.',
          en: 'In a rustic mountain hut we stop in, where the hostess serves us authentic Black Forest cake.',
          verbs: [
            { infinitive: 'einkehren', translation: 'to stop in / call at an inn', conjugations: { present: [{ person: 'wir', form: 'kehren ein' }] } },
            { infinitive: 'servieren', translation: 'to serve', conjugations: { present: [{ person: 'sie', form: 'serviert' }] } },
          ],
        },
        {
          target: 'Der Schwarzwald beweist, dass Naturerlebnisse und kulinarische Traditionen harmonisch zusammengehören.',
          en: 'The Black Forest proves that nature experiences and culinary traditions harmoniously belong together.',
          verbs: [
            { infinitive: 'beweisen', translation: 'to prove', conjugations: { present: [{ person: 'er', form: 'beweist' }] } },
            { infinitive: 'zusammengehören', translation: 'to belong together', conjugations: { present: [{ person: 'sie', form: 'zusammengehören' }] } },
          ],
        },
      ],
    },
    article: {
      slug: 'de_b1_07_die_wanderung_im_schwarzwald',
      hubSlug: 'german',
      language: 'German',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Subordinating Conjunctions: Verb-Final Word Order',
      titleTarget: 'Die Wanderung im Schwarzwald',
      titleEn: 'The Hike in the Black Forest',
      summary: 'Master German subordinate clause word order with conjunctions like "weil", "obwohl", "sodass", and "dass" in the Black Forest highlands.',
      publishedDate: '2026-11-24',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'The Feldberg at 1,493 meters (4,898 feet) is the highest mountain in Germany outside of the Alps.',
        'Schwarzwälder Kirschtorte (Black Forest cherry torte) legally requires Schwarzwälder Kirschwasser (clear double-distilled cherry schnapps) produced from regional sour cherries.',
      ],
      grammarSpotlightTitle: 'Verb-Final Position in Subordinate Clauses (Nebensätze)',
      grammarSpotlightParagraphs: [
        'Subordinating conjunctions (weil, obwohl, dass, sodass, wenn) kick the conjugated verb to the absolute end of the subordinate clause.',
        'Examples from the story: "weil wir... erreichen wollen" (modal verb at end), "obwohl der Pfad... steinig ist", "dass Naturerlebnisse... zusammengehören".',
      ],
      grammarExamples: [
        { form: 'weil wir den Gipfel erreichen wollen', explanation: 'weil pushes conjugated modal wollen to clause-final position' },
        { form: 'obwohl der Pfad steil ist', explanation: 'obwohl (although) requires verb ist at clause end' },
        { form: 'dass Traditionen zusammengehören', explanation: 'dass clause with separable verb staying unified at clause end' },
      ],
      vocabulary: [
        { term: 'der Schwarzwald', pos: 'proper noun', meaning: 'the Black Forest (mountain range in southwest Germany)', usageNote: 'Im Schwarzwald wandern.' },
        { term: 'die Tanne', pos: 'noun (f.)', meaning: 'fir tree', usageNote: 'Plural: die Tannen. Distinct from die Fichte (spruce).' },
        { term: 'verwunschen', pos: 'adj.', meaning: 'enchanted / spellbound', usageNote: 'Ein verwunschener Wald = enchanted forest.' },
        { term: 'einkehren', pos: 'verb', meaning: 'to stop at an inn / tavern for refreshments', usageNote: 'In einer Berghütte einkehren.' },
        { term: 'das Kirschwasser', pos: 'noun (n.)', meaning: 'clear sour cherry brandy', usageNote: 'Essential flavor in authentic Black Forest cake.' },
      ],
      comprehensionCheck: [
        { question: 'Welchen Gipfel wollen die Wanderer vor dem Mittagessen erreichen?', answer: 'Sie wollen den Gipfel des Feldbergs erreichen.' },
        { question: 'Welche weltberühmte Spezialität serviert die Wirtin in der Berghütte?', answer: 'Sie serviert echte Schwarzwälder Kirschtorte.' },
      ],
    },
  },

  // 8. B1 - Das Leben in der Studenten-WG
  {
    filename: 'de_b1_08_das_leben_in_der_studenten_wg.json',
    story: {
      title_target: 'Das Leben in der Studenten-WG',
      title_en: 'Life in a Student Flatshare',
      contentType: 'discussion',
      _meta: {
        prompt: 'Negotiating chores and cooking in a shared flat (Wohngemeinschaft) in Leipzig',
        targetLang: 'German',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Modalpartikeln & Kompromiss-Vokabular',
        length: '6',
        contentType: 'discussion',
        isFact: true,
      },
      sentences: [
        {
          target: '—Hallo Jonas, hast du heute Abend schon Zeit für unsere wöchentliche WG-Besprechung?',
          en: '—Hello Jonas, do you already have time tonight for our weekly flat meeting?',
          verbs: [{ infinitive: 'haben', translation: 'to have', conjugations: { present: [{ person: 'du', form: 'hast du' }] } }],
        },
        {
          target: '—Klar, wir müssen nämlich dringend den Putzplan für das Badezimmer und die Küche besprechen.',
          en: '—Sure, because we urgently need to discuss the cleaning schedule for the bathroom and the kitchen.',
          verbs: [
            { infinitive: 'müssen', translation: 'must / to have to', conjugations: { present: [{ person: 'wir', form: 'müssen' }] } },
            { infinitive: 'besprechen', translation: 'to discuss', conjugations: {} },
          ],
        },
        {
          target: '—Stimmt, letzte Woche war doch Lukas dran, aber er hatte leider Prüfungsstress.',
          en: '—True, last week it was Lukas\'s turn after all, but he unfortunately had exam stress.',
          verbs: [
            { infinitive: 'stimmen', translation: 'to be correct / true', conjugations: { present: [{ person: 'es', form: 'stimmt' }] } },
            { infinitive: 'sein', translation: 'to be', conjugations: { past: [{ person: 'er', form: 'war' }] } },
            { infinitive: 'haben', translation: 'to have', conjugations: { past: [{ person: 'er', form: 'hatte' }] } },
          ],
        },
        {
          target: '—Kein Problem, wenn wir zusammen kochen, können wir das ja ganz entspannt regeln.',
          en: '—No problem, if we cook together, we can easily sort that out in a relaxed way.',
          verbs: [
            { infinitive: 'kochen', translation: 'to cook', conjugations: { present: [{ person: 'wir', form: 'kochen' }] } },
            { infinitive: 'können', translation: 'can', conjugations: { present: [{ person: 'wir', form: 'können' }] } },
            { infinitive: 'regeln', translation: 'to settle / regulate', conjugations: {} },
          ],
        },
        {
          target: 'Ich bringe frische Pasta mit und du machst deine berühmte Tomatensauce.',
          en: 'I will bring fresh pasta along and you make your famous tomato sauce.',
          verbs: [
            { infinitive: 'mitbringen', translation: 'to bring along', conjugations: { present: [{ person: 'ich', form: 'bringe mit' }] } },
            { infinitive: 'machen', translation: 'to make', conjugations: { present: [{ person: 'du', form: 'machst' }] } },
          ],
        },
        {
          target: 'Das Zusammenleben in einer Wohngemeinschaft schult gegenseitige Rücksichtnahme und Toleranz.',
          en: 'Living together in a flatshare trains mutual consideration and tolerance.',
          verbs: [{ infinitive: 'schulen', translation: 'to train / educate', conjugations: { present: [{ person: 'es', form: 'schult' }] } }],
        },
      ],
    },
    article: {
      slug: 'de_b1_08_das_leben_in_der_studenten_wg.json',
      hubSlug: 'german',
      language: 'German',
      level: 'Intermediate (B1)',
      category: 'Dialogue',
      tenseFocus: 'German Modal Particles (doch, ja, nämlich) & Präteritum of Haben/Sein',
      titleTarget: 'Das Leben in der Studenten-WG',
      titleEn: 'Life in a Student Flatshare',
      summary: 'Learn how Germans naturally express shared assumptions, explanations, and compromises using modal particles like "doch" and "ja".',
      publishedDate: '2026-11-25',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'A "WG" (Wohngemeinschaft) is the standard living arrangement for German university students and young professionals, sharing kitchens and bathrooms to split rent.',
        'Applicants for vacant rooms undergo "WG-Castings" where existing flatmates interview candidates over tea or beer to assess social chemistry.',
      ],
      grammarSpotlightTitle: 'Nuance Through German Modal Particles (Abtönungspartikeln)',
      grammarSpotlightParagraphs: [
        '"Doch" reminds the listener of a shared, known fact: "war doch Lukas dran" (Lukas was supposed to be next, as you know).',
        '"Ja" signals that the proposition is obvious, self-evident, or easily agreeable: "können wir das ja regeln".',
        '"Nämlich" provides a reason explaining the preceding statement: "wir müssen nämlich..." (that is because we must...).',
      ],
      grammarExamples: [
        { form: 'wir müssen nämlich besprechen', explanation: 'nämlich explains the reason for the meeting' },
        { form: 'war doch Lukas dran', explanation: 'dran sein (to be one\'s turn) with reminder particle doch' },
        { form: 'können wir das ja regeln', explanation: 'particle ja softens the proposal to sound friendly and uncontroversial' },
      ],
      vocabulary: [
        { term: 'die Wohngemeinschaft (WG)', pos: 'noun (f.)', meaning: 'shared flat / flatshare', usageNote: 'In einer WG wohnen.' },
        { term: 'der Putzplan', pos: 'noun (m.)', meaning: 'cleaning schedule / rota', usageNote: 'Sacred institution in German shared flats.' },
        { term: 'dran sein', pos: 'idiom', meaning: 'to be one\'s turn', usageNote: 'Wer ist dran? = Whose turn is it?' },
        { term: 'die Rücksichtnahme', pos: 'noun (f.)', meaning: 'consideration / respect for others', usageNote: 'Gegenseitige Rücksichtnahme = mutual respect.' },
        { term: 'entspannt', pos: 'adj.', meaning: 'relaxed / chill', usageNote: 'Ganz entspannt regeln = resolve smoothly.' },
      ],
      comprehensionCheck: [
        { question: 'Warum konnte Lukas in der letzten Woche seinen Putzdienst nicht machen?', answer: 'Er hatte Prüfungsstress an der Universität.' },
        { question: 'Was bedeutet die Abkürzung «WG» im Deutschen?', answer: 'Sie steht für «Wohngemeinschaft» (shared apartment).' },
      ],
    },
  },

  // 9. B1 - Die deutsche Brotkultur
  {
    filename: 'de_b1_09_die_deutsche_brotkultur.json',
    story: {
      title_target: 'Die deutsche Brotkultur',
      title_en: 'German Bread Culture',
      contentType: 'story',
      _meta: {
        prompt: 'The UNESCO-recognized heritage of German sourdough and grain diversity',
        targetLang: 'German',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Vorgangspassiv (Werden + Partizip II)',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'In Deutschland werden über dreitausend verschiedene Brotspezialitäten täglich frisch gebacken.',
          en: 'In Germany over three thousand different bread specialties are freshly baked every day.',
          verbs: [{ infinitive: 'backen', translation: 'to bake', conjugations: { passive: [{ person: 'sie', form: 'werden gebacken' }] } }],
        },
        {
          target: 'Echtes handwerkliches Brot wird mit natürlichem Sauerteig und langer Teigruhe zubereitet.',
          en: 'Genuine artisan bread is prepared with natural sourdough and long dough resting periods.',
          verbs: [{ infinitive: 'zubereiten', translation: 'to prepare', conjugations: { passive: [{ person: 'es', form: 'wird zubereitet' }] } }],
        },
        {
          target: 'Im Jahr 2014 wurde die deutsche Brotkultur von der UNESCO als immaterielles Kulturerbe anerkannt.',
          en: 'In the year 2014 German bread culture was recognized by UNESCO as intangible cultural heritage.',
          verbs: [{ infinitive: 'anerkennen', translation: 'to recognize', conjugations: { passive_past: [{ person: 'sie', form: 'wurde anerkannt' }] } }],
        },
        {
          target: 'Vollkornbrote, Pumpernickel und Saatenbrote werden wegen ihres Nährwerts und kräftigen Geschmacks geschätzt.',
          en: 'Whole-grain breads, pumpernickel, and seed loaves are prized for their nutritional value and robust flavor.',
          verbs: [{ infinitive: 'schätzen', translation: 'to prize / appreciate', conjugations: { passive: [{ person: 'sie', form: 'werden geschätzt' }] } }],
        },
        {
          target: 'Zum traditionellen Abendbrot werden verschiedene Brotscheiben mit Butter, Käse und Schinken serviert.',
          en: 'For the traditional "Abendbrot", various slices of bread are served with butter, cheese, and ham.',
          verbs: [{ infinitive: 'servieren', translation: 'to serve', conjugations: { passive: [{ person: 'sie', form: 'werden serviert' }] } }],
        },
        {
          target: 'Dieses kulinarische Handwerk verbindet jahrhundertealtes Wissen mit lebendiger Alltagskultur.',
          en: 'This culinary craft connects centuries-old knowledge with living everyday culture.',
          verbs: [{ infinitive: 'verbinden', translation: 'to connect', conjugations: { present: [{ person: 'es', form: 'verbindet' }] } }],
        },
      ],
    },
    article: {
      slug: 'de_b1_09_die_deutsche_brotkultur',
      hubSlug: 'german',
      language: 'German',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Vorgangspassiv in Present (Werden) and Past (Wurde)',
      titleTarget: 'Die deutsche Brotkultur',
      titleEn: 'German Bread Culture',
      summary: 'Learn how to form the German process passive (Vorgangspassiv) while exploring Germany\'s UNESCO-recognized sourdough and bread heritage.',
      publishedDate: '2026-11-25',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'Germany\'s official Bread Registry (Deutsches Brotinstitut) catalogs over 3,200 distinct bread varieties.',
        'The German ritual of "Abendbrot" literally means "evening bread", substituting a warm dinner with sliced sourdough, cheeses, pickles, and cold cuts.',
      ],
      grammarSpotlightTitle: 'The Process Passive (Vorgangspassiv)',
      grammarSpotlightParagraphs: [
        'The Vorgangspassiv focuses on an action being performed rather than the agent performing it: present = "werden" (conjugated) + past participle (Partizip II) at sentence end: "werden... frisch gebacken".',
        'Past passive uses "wurde" (Präteritum of werden): "wurde von der UNESCO anerkannt".',
      ],
      grammarExamples: [
        { form: 'werden täglich frisch gebacken', explanation: 'present passive: werden + clause-final participle gebacken' },
        { form: 'wird mit Sauerteig zubereitet', explanation: 'third person singular passive: wird + zubereitet' },
        { form: 'wurde als Kulturerbe anerkannt', explanation: 'past passive: wurde + anerkannt' },
      ],
      vocabulary: [
        { term: 'der Sauerteig', pos: 'noun (m.)', meaning: 'sourdough starter / ferment', usageNote: 'Traditional natural leavening agent for rye.' },
        { term: 'das Abendbrot', pos: 'noun (n.)', meaning: 'traditional cold evening meal consisting of bread and toppings', usageNote: 'Abendbrot essen = have evening bread meal.' },
        { term: 'die Teigruhe', pos: 'noun (f.)', meaning: 'dough resting / fermentation time', usageNote: 'Lange Teigruhe ensures digestibility.' },
        { term: 'das Kulturerbe', pos: 'noun (n.)', meaning: 'cultural heritage', usageNote: 'Immaterielles Kulturerbe der UNESCO.' },
        { term: 'der Pumpernickel', pos: 'noun (m.)', meaning: 'Westphalian slow-baked dark rye bread', usageNote: 'Baked gently in steam for up to 24 hours.' },
      ],
      comprehensionCheck: [
        { question: 'In welchem Jahr erkannte die UNESCO die deutsche Brotkultur als immaterielles Kulturerbe an?', answer: 'Im Jahr 2014.' },
        { question: 'Was versteht man unter dem traditionellen deutschen «Abendbrot»?', answer: 'Eine kalte Mahlzeit am Abend mit Brotscheiben, Butter, Käse und Schinken.' },
      ],
    },
  },

  // 10. B2 - Die Erfindung des Buchdrucks
  {
    filename: 'de_b2_10_die_erfindung_des_buchdrucks.json',
    story: {
      title_target: 'Johannes Gutenberg und der Buchdruck',
      title_en: 'Johannes Gutenberg and the Printing Press',
      contentType: 'story',
      _meta: {
        prompt: 'How Gutenberg’s movable metal type in Mainz triggered an information revolution',
        targetLang: 'German',
        baseLang: 'English',
        difficulty: 'Upper-Intermediate (B2)',
        tense: 'Präteritum & Relativsätze mit Präpositionen',
        length: '7',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Um das Jahr 1450 revolutionierte der Mainzer Goldschmied Johannes Gutenberg die Vervielfältigung von Texten für immer.',
          en: 'Around the year 1450 the Mainz goldsmith Johannes Gutenberg revolutionized the reproduction of texts forever.',
          verbs: [{ infinitive: 'revolutionieren', translation: 'to revolutionize', conjugations: { past: [{ person: 'er', form: 'revolutionierte' }] } }],
        },
        {
          target: 'Bis zu jenem Zeitpunkt mussten Bücher von Mönchen in monatelanger Handarbeit Buchstabe für Buchstabe abgeschrieben werden.',
          en: 'Up to that point books had to be copied by hand by monks in months-long manual labor letter by letter.',
          verbs: [
            { infinitive: 'müssen', translation: 'had to', conjugations: { past: [{ person: 'sie', form: 'mussten' }] } },
            { infinitive: 'abschreiben', translation: 'to copy by hand', conjugations: {} },
          ],
        },
        {
          target: 'Gutenberg erfand bewegliche Metalllettern aus einer speziellen Legierung aus Blei, Zinn und Antimon, die wiederholt verwendet werden konnten.',
          en: 'Gutenberg invented movable metal letters from a special alloy of lead, tin, and antimony that could be used repeatedly.',
          verbs: [
            { infinitive: 'erfinden', translation: 'to invent', conjugations: { past: [{ person: 'er', form: 'erfand' }] } },
            { infinitive: 'können', translation: 'could', conjugations: { past: [{ person: 'sie', form: 'konnten' }] } },
          ],
        },
        {
          target: 'Zusätzlich entwickelte er eine ölhaltige Druckerschwärze sowie eine mechanische Spindelpresse, mit der Papier gleichmäßig bedruckt werden konnte.',
          en: 'In addition he developed an oil-based printing ink as well as a mechanical screw press with which paper could be evenly printed.',
          verbs: [
            { infinitive: 'entwickeln', translation: 'to develop', conjugations: { past: [{ person: 'er', form: 'entwickelte' }] } },
            { infinitive: 'können', translation: 'could', conjugations: { past: [{ person: 'es', form: 'konnte' }] } },
          ],
        },
        {
          target: 'Sein Meisterwerk war die weltberühmte zweiundvierzigzeilige Gutenberg-Bibel, deren typografische Eleganz bis heute Bewunderung erregt.',
          en: 'His masterpiece was the world-famous forty-two-line Gutenberg Bible, whose typographical elegance arouses admiration to this day.',
          verbs: [
            { infinitive: 'sein', translation: 'to be', conjugations: { past: [{ person: 'es', form: 'war' }] } },
            { infinitive: 'erregen', translation: 'to arouse / excite', conjugations: { present: [{ person: 'sie', form: 'erregt' }] } },
          ],
        },
        {
          target: 'Durch die rasante Verbreitung von Schriften brach das Wissensmonopol der Kirche zusammen und die europäische Renaissance gewann an Dynamik.',
          en: 'Through the rapid spread of printed works the knowledge monopoly of the Church collapsed and the European Renaissance gained momentum.',
          verbs: [
            { infinitive: 'zusammenbrechen', translation: 'to collapse', conjugations: { past: [{ person: 'es', form: 'brach zusammen' }] } },
            { infinitive: 'gewinnen', translation: 'to gain', conjugations: { past: [{ person: 'sie', form: 'gewann' }] } },
          ],
        },
        {
          target: 'Gutenbergs Genie legte das fundamentale Fundament für die moderne Informationsgesellschaft.',
          en: 'Gutenberg\'s genius laid the fundamental foundation for the modern information society.',
          verbs: [{ infinitive: 'legen', translation: 'to lay', conjugations: { past: [{ person: 'es', form: 'legte' }] } }],
        },
      ],
    },
    article: {
      slug: 'de_b2_10_die_erfindung_des_buchdrucks',
      hubSlug: 'german',
      language: 'German',
      level: 'Upper-Intermediate (B2)',
      category: 'Cultural Essay',
      tenseFocus: 'Präteritum in Historical Exposition & Genitive Relatives (Deren)',
      titleTarget: 'Johannes Gutenberg und der Buchdruck',
      titleEn: 'Johannes Gutenberg and the Printing Press',
      summary: 'Analyze the historical impact of movable metal type while practicing German simple past (Präteritum) and genitive relative clauses with "deren".',
      publishedDate: '2026-11-26',
      updatedDate: '2026-11-28',
      readingMinutes: 6,
      culturalContext: [
        'Johannes Gutenberg was chosen by Time-Life magazine in 1997 as the most influential figure of the second millennium.',
        'Only 49 copies of the original 42-line Gutenberg Bible survive today, recognized as the dawn of modern mass media.',
      ],
      grammarSpotlightTitle: 'The Genitive Relative Pronoun (Dessen / Deren)',
      grammarSpotlightParagraphs: [
        'To express possession within a relative clause ("whose"), German uses "dessen" for masculine/neuter antecedents and "deren" for feminine and plural antecedents.',
        'Example from text: "die Gutenberg-Bibel (feminine), deren typografische Eleganz bis heute Bewunderung erregt".',
      ],
      grammarExamples: [
        { form: 'deren typografische Eleganz', explanation: 'genitive relative pronoun deren referring back to feminine Bibel' },
        { form: 'mit der Papier bedruckt werden konnte', explanation: 'relative clause with preposition mit + dative feminine relative pronoun der' },
        { form: 'brach das Wissensmonopol zusammen', explanation: 'Präteritum of strong separable verb zusammenbrechen: brach... zusammen' },
      ],
      vocabulary: [
        { term: 'die Metallletter', pos: 'noun (f.)', meaning: 'movable metal type letter', usageNote: 'Plural: die Metalllettern.' },
        { term: 'die Druckerschwärze', pos: 'noun (f.)', meaning: 'printer\'s ink (oil-based black ink)', usageNote: 'Special ink developed for metal type.' },
        { term: 'die Spindelpresse', pos: 'noun (f.)', meaning: 'screw press (adapted from wine presses)', usageNote: 'Gutenberg adapted wooden wine presses.' },
        { term: 'das Wissensmonopol', pos: 'noun (n.)', meaning: 'monopoly on knowledge', usageNote: 'Befreiung vom Wissensmonopol.' },
        { term: 'die Vervielfältigung', pos: 'noun (f.)', meaning: 'duplication / reproduction of texts', usageNote: 'Mechanische Vervielfältigung.' },
      ],
      comprehensionCheck: [
        { question: 'Aus welchen drei Metallen schuf Gutenberg seine Legierung für die Lettern?', answer: 'Aus Blei, Zinn und Antimon.' },
        { question: 'Wie hieß Gutenbergs berühmtestes zweibändiges Druckerzeugnis?', answer: 'Die zweiundvierzigzeilige Gutenberg-Bibel.' },
      ],
    },
  },

  // 11. B2 - Die Energiewende und Nachhaltigkeit
  {
    filename: 'de_b2_11_die_energiewende_und_nachhaltigkeit.json',
    story: {
      title_target: 'Die Energiewende und moderne Nachhaltigkeit',
      title_en: 'The Energy Transition and Modern Sustainability',
      contentType: 'story',
      _meta: {
        prompt: 'Debating green transformation, wind power, and climate targets in Germany',
        targetLang: 'German',
        baseLang: 'English',
        difficulty: 'Upper-Intermediate (B2)',
        tense: 'Konjunktiv II & Argumentative Connectors',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Wenn Deutschland seine ehrgeizigen Klimaziele rechtzeitig erreichen will, müsste der Ausbau der Windkraft deutlich beschleunigt werden.',
          en: 'If Germany wants to reach its ambitious climate goals in time, the expansion of wind power would have to be significantly accelerated.',
          verbs: [
            { infinitive: 'wollen', translation: 'to want', conjugations: { present: [{ person: 'es', form: 'will' }] } },
            { infinitive: 'müssen', translation: 'would have to', conjugations: { subjunctive: [{ person: 'er', form: 'müsste' }] } },
          ],
        },
        {
          target: 'Befürworter argumentieren, dass erneuerbare Energien nicht nur das Klima schützen, sondern auch zukunftssichere Arbeitsplätze schaffen würden.',
          en: 'Supporters argue that renewable energies would not only protect the climate, but would also create future-proof jobs.',
          verbs: [
            { infinitive: 'argumentieren', translation: 'to argue', conjugations: { present: [{ person: 'sie', form: 'argumentieren' }] } },
            { infinitive: 'schützen', translation: 'to protect', conjugations: { present: [{ person: 'sie', form: 'schützen' }] } },
            { infinitive: 'schaffen', translation: 'would create', conjugations: { subjunctive: [{ person: 'sie', form: 'schaffen würden' }] } },
          ],
        },
        {
          target: 'Kritiker weisen jedoch darauf hin, dass die Speicherung von Solar- und Windstrom gewaltige technische Investitionen in das Stromnetz erfordere.',
          en: 'Critics point out, however, that the storage of solar and wind power requires tremendous technical investments in the power grid.',
          verbs: [
            { infinitive: 'hinweisen', translation: 'to point out', conjugations: { present: [{ person: 'sie', form: 'weisen hin' }] } },
            { infinitive: 'erfordern', translation: 'to require', conjugations: { subjunctive_i: [{ person: 'sie', form: 'erfordere' }] } },
          ],
        },
        {
          target: 'Ohne moderne Wasserstofftechnologie ließe sich die Schwerindustrie kaum vollständig dekarbonisieren.',
          en: 'Without modern hydrogen technology, heavy industry could hardly be completely decarbonized.',
          verbs: [{ infinitive: 'lassen', translation: 'could be / allows', conjugations: { subjunctive: [{ person: 'sie', form: 'ließe sich' }] } }],
        },
        {
          target: 'Die Transformation unserer Industriegesellschaft erfordert einen klugen Ausgleich zwischen ökologischer Vernunft und wirtschaftlicher Wettbewerbsfähigkeit.',
          en: 'The transformation of our industrial society requires a wise balance between ecological sense and economic competitiveness.',
          verbs: [{ infinitive: 'erfordern', translation: 'to require', conjugations: { present: [{ person: 'sie', form: 'erfordert' }] } }],
        },
        {
          target: 'Die Energiewende bleibt damit eine der anspruchsvollsten generationenübergreifenden Herausforderungen des 21. Jahrhunderts.',
          en: 'The energy transition thus remains one of the most demanding intergenerational challenges of the 21st century.',
          verbs: [{ infinitive: 'bleiben', translation: 'to remain', conjugations: { present: [{ person: 'sie', form: 'bleibt' }] } }],
        },
      ],
    },
    article: {
      slug: 'de_b2_11_die_energiewende_und_nachhaltigkeit',
      hubSlug: 'german',
      language: 'German',
      level: 'Upper-Intermediate (B2)',
      category: 'Cultural Essay',
      tenseFocus: 'Konjunktiv II (Hypotheticals) & Konjunktiv I (Indirect Speech)',
      titleTarget: 'Die Energiewende und moderne Nachhaltigkeit',
      titleEn: 'The Energy Transition and Modern Sustainability',
      summary: 'Explore environmental and economic debates on Germany’s "Energiewende" while mastering Konjunktiv II (müsste, würde schaffen) and reported speech.',
      publishedDate: '2026-11-26',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'The German term "Energiewende" (energy transition) was coined in 1980 by the Freiburg Öko-Institut and has become an internationally recognized loanword.',
        'Germany officially closed its final three nuclear power plants in April 2023, accelerating investments into offshore wind farms in the North and Baltic Seas.',
      ],
      grammarSpotlightTitle: 'Konjunktiv II for Hypotheticals and Recommendations',
      grammarSpotlightParagraphs: [
        'Konjunktiv II forms like "müsste" (would have to) and "ließe sich" (could be) express necessity or potential feasibility under conditions.',
        'The construction "würde + infinitive" (schaffen würden) is standard for most verbs in contemporary analytical discourse.',
      ],
      grammarExamples: [
        { form: 'müsste beschleunigt werden', explanation: 'passive with Konjunktiv II modal: müsste + participle + werden' },
        { form: 'schaffen würden', explanation: 'analytical Konjunktiv II with würden + infinitive' },
        { form: 'ließe sich kaum dekarbonisieren', explanation: 'idiomatic reflexive sich lassen + infinitive expressing passive possibility' },
      ],
      vocabulary: [
        { term: 'die Energiewende', pos: 'noun (f.)', meaning: 'transition to renewable energy', usageNote: 'Key pillar of German environmental policy.' },
        { term: 'die Windkraft', pos: 'noun (f.)', meaning: 'wind energy / wind power', usageNote: 'Ausbau der Windkraft = expansion of wind farms.' },
        { term: 'die Speicherung', pos: 'noun (f.)', meaning: 'storage (energy/data)', usageNote: 'Speicherung von erneuerbarem Strom.' },
        { term: 'zukunftssicher', pos: 'adj.', meaning: 'future-proof / resilient', usageNote: 'Zukunftssichere Arbeitsplätze.' },
        { term: 'die Wettbewerbsfähigkeit', pos: 'noun (f.)', meaning: 'competitiveness', usageNote: 'Wirtschaftliche Wettbewerbsfähigkeit auf dem Weltmarkt.' },
      ],
      comprehensionCheck: [
        { question: 'Welcher Begriff bezeichnet in Deutschland den Übergang zu erneuerbaren Energien?', answer: 'Der Begriff «Energiewende».' },
        { question: 'Welche Technologie gilt laut Text als unverzichtbar für die Dekarbonisierung der Schwerindustrie?', answer: 'Die moderne Wasserstofftechnologie.' },
      ],
    },
  },

  // 12. C1 - Goethes Faust und die deutsche Klassik
  {
    filename: 'de_c1_12_goethes_faust_und_die_deutsche_klassik.json',
    story: {
      title_target: 'Goethes Faust und das rastlose Streben',
      title_en: 'Goethe’s Faust and Restless Striving',
      contentType: 'story',
      _meta: {
        prompt: 'Literary analysis of Johann Wolfgang von Goethe’s Faust and Weimar Classicism',
        targetLang: 'German',
        baseLang: 'English',
        difficulty: 'Advanced (C1)',
        tense: 'Gehobene Schriftsprache & Partizipialattribute',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'In seinem monumentalen Drama «Faust» verdichtete Johann Wolfgang von Goethe das existenzielle Grunddilemma des neuzeitlichen Menschen zu zeitloser Dichtung.',
          en: 'In his monumental drama "Faust", Johann Wolfgang von Goethe condensed the existential dilemma of modern humanity into timeless poetry.',
          verbs: [{ infinitive: 'verdichten', translation: 'to condense / concentrate', conjugations: { past: [{ person: 'er', form: 'verdichtete' }] } }],
        },
        {
          target: 'Getrieben von einer unstillbaren Sehnsucht nach allumfassender Erkenntnis, schließt der Gelehrte einen verhängnisvollen Pakt mit dem Dämon Mephistopheles.',
          en: 'Driven by an unquenchable yearning for all-encompassing knowledge, the scholar concludes a fateful pact with the demon Mephistopheles.',
          verbs: [{ infinitive: 'schließen', translation: 'to conclude / close', conjugations: { present: [{ person: 'er', form: 'schließt' }] } }],
        },
        {
          target: 'Die berühmte Wette verlangt, dass Faust niemals zum flüchtigen Augenblick sagen dürfe: «Verweile doch, du bist so schön!».',
          en: 'The famous wager demands that Faust must never say to the fleeting moment: "Linger on, thou art so fair!".',
          verbs: [
            { infinitive: 'verlangen', translation: 'to demand', conjugations: { present: [{ person: 'sie', form: 'verlangt' }] } },
            { infinitive: 'dürfen', translation: 'may / to be permitted', conjugations: { subjunctive_i: [{ person: 'er', form: 'dürfe' }] } },
          ],
        },
        {
          target: 'Dieses rastlose, das Individuum über alle moralischen Schranken hinwegtreibende Streben bildet den Wesenskern des faustischen Geistes.',
          en: 'This restless striving, driving the individual beyond all moral boundaries, forms the essential core of the Faustian spirit.',
          verbs: [{ infinitive: 'bilden', translation: 'to form', conjugations: { present: [{ person: 'es', form: 'bildet' }] } }],
        },
        {
          target: 'In der Epoche der Weimarer Klassik suchte Goethe gemeinsam mit Friedrich Schiller nach einer harmonischen Synthese von Vernunft, Leidenschaft und sittlicher Humanität.',
          en: 'In the era of Weimar Classicism, Goethe sought together with Friedrich Schiller a harmonious synthesis of reason, passion, and moral humanity.',
          verbs: [{ infinitive: 'suchen', translation: 'to seek', conjugations: { past: [{ person: 'er', form: 'suchte' }] } }],
        },
        {
          target: 'Faust bleibt ein unverzichtbarer Spiegel der europäischen Geistesgeschichte zwischen Hybris, Tragik und Erlösung.',
          en: 'Faust remains an indispensable mirror of European intellectual history between hubris, tragedy, and redemption.',
          verbs: [{ infinitive: 'bleiben', translation: 'to remain', conjugations: { present: [{ person: 'er', form: 'bleibt' }] } }],
        },
      ],
    },
    article: {
      slug: 'de_c1_12_goethes_faust_und_die_deutsche_klassik',
      hubSlug: 'german',
      language: 'German',
      level: 'Advanced (C1)',
      category: 'Cultural Essay',
      tenseFocus: 'Extended Participial Attributes (Erweiterte Partizipialattribute)',
      titleTarget: 'Goethes Faust und das rastlose Streben',
      titleEn: 'Goethe’s Faust and Restless Striving',
      summary: 'Delve into the literary summit of the German language through Goethe’s Faust while mastering extended participial modifiers and elevated academic prose.',
      publishedDate: '2026-11-27',
      updatedDate: '2026-11-28',
      readingMinutes: 6,
      culturalContext: [
        'Johann Wolfgang von Goethe worked on his Faust drama for over sixty years, publishing Part I in 1808 and sealing Part II shortly before his death in 1832.',
        'Weimar Classicism (Weimarer Klassik) flourished under the philosophical partnership of Goethe and Schiller, advocating the ideal of "schöne Seele" (the beautiful soul).',
      ],
      grammarSpotlightTitle: 'Extended Participial Attributes (Erweiterte Partizipialattribute)',
      grammarSpotlightParagraphs: [
        'In elevated academic and literary German, descriptive phrases are embedded directly between the article and the noun using present or past participles.',
        'Example: "Dieses rastlose, [das Individuum über alle moralischen Schranken hinwegtreibende] Streben" — the participle "hinwegtreibende" and its prepositional complements modify "Streben".',
      ],
      grammarExamples: [
        { form: 'getrieben von unstillbarer Sehnsucht', explanation: 'introductory past participial phrase modifying subject der Gelehrte' },
        { form: 'nicht sagen dürfe', explanation: 'Konjunktiv I of modal dürfen in indirect requirement clause' },
        { form: 'das hinwegtreibende Streben', explanation: 'extended present participial attribute modifying Streben' },
      ],
      vocabulary: [
        { term: 'das Streben', pos: 'noun (n.)', meaning: 'striving / aspiration / pursuit', usageNote: 'Faustisches Streben = restless Faustian ambition.' },
        { term: 'die Erkenntnis', pos: 'noun (f.)', meaning: 'insight / philosophical knowledge / perception', usageNote: 'Sehnsucht nach Erkenntnis.' },
        { term: 'verhängnisvoll', pos: 'adj.', meaning: 'fateful / disastrous / ruinous', usageNote: 'Ein verhängnisvoller Pakt.' },
        { term: 'verweilen', pos: 'verb', meaning: 'to linger / abide / tarry', usageNote: 'Famous line: «Verweile doch, du bist so schön!».' },
        { term: 'die Hybris', pos: 'noun (f.)', meaning: 'hubris / excessive pride', usageNote: 'Menschliche Hybris gegenüber den Naturgesetzen.' },
      ],
      comprehensionCheck: [
        { question: 'Welchen berühmten Satz darf Faust laut Wette niemals zum Augenblick sagen?', answer: '«Verweile doch, du bist so schön!». ' },
        { question: 'Mit welchem anderen Dichterfürsten begründete Goethe die Epoche der Weimarer Klassik?', answer: 'Mit Friedrich Schiller in Weimar.' },
      ],
    },
  },
];
