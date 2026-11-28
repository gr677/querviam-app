import { StoryData } from '../types';
import type { EditorialArticle } from './editorialContent';
import type { MultiStoryItem } from './spanishStoriesData';

export const FRENCH_STORIES: MultiStoryItem[] = [
  // 1. A1 - Le matin à Paris
  {
    filename: 'fr_a1_01_le_matin_a_paris.json',
    story: {
      title_target: 'Le matin à Paris',
      title_en: 'Morning in Paris',
      contentType: 'story',
      _meta: {
        prompt: 'A gentle morning routine waking up in a Parisian apartment',
        targetLang: 'French',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Présent de l\'Indicatif',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Chaque matin je me réveille à sept heures et j\'ouvre les grands volets en bois.',
          en: 'Every morning I wake up at seven o\'clock and open the tall wooden shutters.',
          verbs: [
            { infinitive: 'se réveiller', translation: 'to wake up', conjugations: { present: [{ person: 'je', form: 'me réveille' }, { person: 'tu', form: 'te réveilles' }, { person: 'il/elle', form: 'se réveille' }] } },
            { infinitive: 'ouvrir', translation: 'to open', conjugations: { present: [{ person: 'je', form: 'ouvre' }] } },
          ],
        },
        {
          target: 'Le soleil éclaire doucement les toits en zinc gris et les cheminées en brique.',
          en: 'The sun gently illuminates the grey zinc roofs and the brick chimneys.',
          verbs: [{ infinitive: 'éclairer', translation: 'to illuminate / light up', conjugations: { present: [{ person: 'il/elle', form: 'éclaire' }] } }],
        },
        {
          target: 'Je descends l\'escalier en colimaçon et je vais à la boulangerie artisanale du quartier.',
          en: 'I go down the spiral staircase and go to the neighborhood artisan bakery.',
          verbs: [
            { infinitive: 'descendre', translation: 'to go down', conjugations: { present: [{ person: 'je', form: 'descends' }] } },
            { infinitive: 'aller', translation: 'to go', conjugations: { present: [{ person: 'je', form: 'vais' }] } },
          ],
        },
        {
          target: 'Je salue la boulangère avec un grand sourire et j\'achète une baguette tradition bien dorée.',
          en: 'I greet the baker with a big smile and buy a well-golden tradition baguette.',
          verbs: [
            { infinitive: 'saluer', translation: 'to greet', conjugations: { present: [{ person: 'je', form: 'salue' }] } },
            { infinitive: 'acheter', translation: 'to buy', conjugations: { present: [{ person: 'je', form: 'achète' }] } },
          ],
        },
        {
          target: 'L\'odeur du pain chaud et du beurre frais embaume toute la petite rue pavée.',
          en: 'The scent of warm bread and fresh butter perfumes the whole little paved street.',
          verbs: [{ infinitive: 'embaumer', translation: 'to perfume / scent', conjugations: { present: [{ person: 'il/elle', form: 'embaume' }] } }],
        },
        {
          target: 'Paris est une ville magnifique où chaque matin commence avec délice.',
          en: 'Paris is a magnificent city where every morning begins with delight.',
          verbs: [
            { infinitive: 'être', translation: 'to be', conjugations: { present: [{ person: 'il/elle', form: 'est' }] } },
            { infinitive: 'commencer', translation: 'to begin', conjugations: { present: [{ person: 'il/elle', form: 'commence' }] } },
          ],
        },
      ],
    },
    article: {
      slug: 'fr_a1_01_le_matin_a_paris',
      hubSlug: 'french',
      language: 'French',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Présent de l\'Indicatif (-er verbs & reflexives)',
      titleTarget: 'Le matin à Paris',
      titleEn: 'Morning in Paris',
      summary: 'Learn everyday French morning routines, reflexive verbs, and bakery vocabulary against the backdrop of Haussmannian Paris.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'The grey zinc roofs of Paris were introduced during Baron Haussmann\'s 19th-century urban renovation and are currently proposed for UNESCO World Heritage status.',
        'In France, a "baguette de tradition française" is legally protected by a 1993 bread decree requiring pure flour, water, salt, yeast, and long natural fermentation without artificial additives.',
      ],
      grammarSpotlightTitle: 'Reflexive Verbs in the Present Tense (Je me réveille)',
      grammarSpotlightParagraphs: [
        'Reflexive verbs express actions the subject performs on themselves. In the first person, place "me" (or "m\'" before a vowel) between the subject pronoun and verb: je me réveille.',
        'Most French first-group (-er) verbs end with silent -e in the singular present: ouvre, éclaire, salue, embaume, commence.',
      ],
      grammarExamples: [
        { form: 'je me réveille', explanation: 'se réveiller: reflexive pronoun me + present verb' },
        { form: 'j\'achète une baguette', explanation: 'acheter: vowel stem adjustment e → è in present singular' },
        { form: 'je vais à la boulangerie', explanation: 'irregular present tense of aller (je vais)' },
      ],
      vocabulary: [
        { term: 'le volet', pos: 'noun (m.)', meaning: 'window shutter', usageNote: 'Ouvrir les volets = open the shutters.' },
        { term: 'le toit en zinc', pos: 'noun phrase', meaning: 'zinc rooftop', usageNote: 'Classic visual hallmark of Parisian buildings.' },
        { term: 'l\'escalier en colimaçon', pos: 'noun (m.)', meaning: 'spiral staircase', usageNote: 'Traditional wooden spiral stairs in historic flats.' },
        { term: 'doré', pos: 'adj.', meaning: 'golden / golden-brown', usageNote: 'Une baguette bien dorée = well-baked golden crust.' },
        { term: 'embaumer', pos: 'verb', meaning: 'to fill with sweet fragrance / scent', usageNote: 'L\'odeur embaume la pièce.' },
      ],
      comprehensionCheck: [
        { question: 'À quelle heure le personnage se réveille-t-il le matin ?', answer: 'Il se réveille à sept heures.' },
        { question: 'Qu\'achète-t-il à la boulangerie artisanale ?', answer: 'Il achète une baguette tradition bien dorée.' },
      ],
    },
  },

  // 2. A1 - Au marché de Provence
  {
    filename: 'fr_a1_02_au_marche_de_provence.json',
    story: {
      title_target: 'Au marché de Provence',
      title_en: 'At the Provençal Market',
      contentType: 'discussion',
      _meta: {
        prompt: 'Buying goat cheese and lavender at a sunny outdoor market in Provence',
        targetLang: 'French',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Polite Requests & Quantities',
        length: '6',
        contentType: 'discussion',
        isFact: true,
      },
      sentences: [
        {
          target: '—Bonjour madame ! Avez-vous du fromage de chèvre frais aujourd\'hui ?',
          en: '—Good day madam! Do you have fresh goat cheese today?',
          verbs: [{ infinitive: 'avoir', translation: 'to have', conjugations: { present: [{ person: 'vous', form: 'avez-vous' }] } }],
        },
        {
          target: '—Oui, bien sûr, voici nos petits chèvres crémeux fabriqués à la ferme ce matin.',
          en: '—Yes, of course, here are our little creamy goat cheeses made on the farm this morning.',
          verbs: [],
        },
        {
          target: '—Parfait, je voudrais deux petits fromages et un sachet de lavande parfumée.',
          en: '—Perfect, I would like two small cheeses and a sachet of fragrant lavender.',
          verbs: [{ infinitive: 'vouloir', translation: 'to want / would like', conjugations: { conditional: [{ person: 'je', form: 'voudrais' }] } }],
        },
        {
          target: '—Très bien monsieur. Désirez-vous également un pot de miel de thym ?',
          en: '—Very well sir. Would you also like a jar of thyme honey?',
          verbs: [{ infinitive: 'désirer', translation: 'to desire / wish for', conjugations: { present: [{ person: 'vous', form: 'désirez-vous' }] } }],
        },
        {
          target: '—Oui, j\'adore le miel artisanal sur du pain grillé.',
          en: '—Yes, I love artisan honey on toasted bread.',
          verbs: [{ infinitive: 'adorer', translation: 'to love / adore', conjugations: { present: [{ person: 'je', form: 'adore' }] } }],
        },
        {
          target: '—Cela fait douze euros au total. Merci beaucoup et bonne journée en Provence !',
          en: '—That comes to twelve euros in total. Thank you very much and have a good day in Provence!',
          verbs: [{ infinitive: 'faire', translation: 'to do / make / cost', conjugations: { present: [{ person: 'il/elle', form: 'fait' }] } }],
        },
      ],
    },
    article: {
      slug: 'fr_a1_02_au_marche_de_provence',
      hubSlug: 'french',
      language: 'French',
      level: 'Intro (A1)',
      category: 'Dialogue',
      tenseFocus: 'Polite Conditionnel (Je voudrais) & Partitives (Du, De la)',
      titleTarget: 'Au marché de Provence',
      titleEn: 'At the Provençal Market',
      summary: 'Practice polite French shopping phrases and partitive articles at an open-air market in sunny southern France.',
      publishedDate: '2026-11-21',
      updatedDate: '2026-11-28',
      readingMinutes: 3,
      culturalContext: [
        'Weekly open-air markets in Provence have existed since the Middle Ages, offering regional specialties like olive tapenade, lavender, and herbes de Provence.',
        'Goat cheeses in Provence, such as the famous Banon wrapped in chestnut leaves, are seasoned with savory or rosemary.',
      ],
      grammarSpotlightTitle: 'Politeness with "Je voudrais" and Partitive Articles',
      grammarSpotlightParagraphs: [
        'Instead of demanding "je veux" (I want), French etiquette universally favors the polite conditional "je voudrais" (I would like).',
        'Use the partitive article "du" (masculine), "de la" (feminine), or "des" (plural) when asking for an unspecified quantity of food or drink: du fromage (some cheese), du miel (some honey).',
      ],
      grammarExamples: [
        { form: 'avez-vous du fromage ?', explanation: 'inversion question with partitive article du' },
        { form: 'je voudrais deux fromages', explanation: 'polite conditional formula of vouloir' },
        { form: 'cela fait douze euros', explanation: 'idiomatic pricing expression: cela fait + amount' },
      ],
      vocabulary: [
        { term: 'le fromage de chèvre', pos: 'noun (m.)', meaning: 'goat cheese', usageNote: 'Often shortened colloquially to un chèvre.' },
        { term: 'crémeux', pos: 'adj.', meaning: 'creamy', usageNote: 'Feminine: crémeuse.' },
        { term: 'le sachet', pos: 'noun (m.)', meaning: 'small bag / pouch', usageNote: 'Un sachet de lavande = lavender drawer sachet.' },
        { term: 'le thym', pos: 'noun (m.)', meaning: 'thyme', usageNote: 'Pronounced [tɛ̃] with silent th and final m.' },
        { term: 'au total', pos: 'phrase', meaning: 'in total', usageNote: 'Cela fait dix euros au total.' },
      ],
      comprehensionCheck: [
        { question: 'Quel produit parfumé le client achète-t-il en plus du fromage ?', answer: 'Il achète un sachet de lavande parfumée et un pot de miel de thym.' },
        { question: 'Combien coûte la commande au total ?', answer: 'Cela fait douze euros au total.' },
      ],
    },
  },

  // 3. A1 - Le petit café du coin
  {
    filename: 'fr_a1_03_le_petit_cafe_du_coin.json',
    story: {
      title_target: 'Le petit café du coin',
      title_en: 'The Little Corner Café',
      contentType: 'story',
      _meta: {
        prompt: 'Sitting on a terrace at a classic French sidewalk café',
        targetLang: 'French',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Présent de l\'Indicatif & Adjectives',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Je m\'assieds à une petite table ronde sur la terrasse d\'un bistrot parisien.',
          en: 'I sit down at a small round table on the terrace of a Parisian bistro.',
          verbs: [{ infinitive: 's\'asseoir', translation: 'to sit down', conjugations: { present: [{ person: 'je', form: 'm\'assieds' }] } }],
        },
        {
          target: 'Le garçon de café porte un tablier blanc classique et un gilet noir élégant.',
          en: 'The waiter wears a classic white apron and an elegant black vest.',
          verbs: [{ infinitive: 'porter', translation: 'to wear', conjugations: { present: [{ person: 'il/elle', form: 'porte' }] } }],
        },
        {
          target: 'Il pose une tasse de café noir et un verre d\'eau fraîche devant moi.',
          en: 'He places a cup of black coffee and a glass of cool water in front of me.',
          verbs: [{ infinitive: 'poser', translation: 'to place / put down', conjugations: { present: [{ person: 'il/elle', form: 'pose' }] } }],
        },
        {
          target: 'Les passants marchent le long du boulevard avec des journaux sous le bras.',
          en: 'Passersby walk along the boulevard with newspapers under their arms.',
          verbs: [{ infinitive: 'marcher', translation: 'to walk', conjugations: { present: [{ person: 'ils', form: 'marchent' }] } }],
        },
        {
          target: 'J\'écoute les conversations joyeuses et le tintement des petites cuillères.',
          en: 'I listen to the joyful conversations and the clinking of little spoons.',
          verbs: [{ infinitive: 'écouter', translation: 'to listen to', conjugations: { present: [{ person: 'je', form: 'écoute' }] } }],
        },
        {
          target: 'Prendre un café en terrasse est un plaisir simple et essentiel de la vie en France.',
          en: 'Having coffee on a terrace is a simple and essential pleasure of life in France.',
          verbs: [{ infinitive: 'être', translation: 'to be', conjugations: { present: [{ person: 'il/elle', form: 'est' }] } }],
        },
      ],
    },
    article: {
      slug: 'fr_a1_03_le_petit_cafe_du_coin',
      hubSlug: 'french',
      language: 'French',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Bistro Vocabulary & Adjective Agreement',
      titleTarget: 'Le petit café du coin',
      titleEn: 'The Little Corner Café',
      summary: 'Immerse yourself in French café culture while studying adjective placement, agreement, and sensory verbs.',
      publishedDate: '2026-11-22',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'The Parisian café terrace (la terrasse) was famously protected as intangible cultural heritage after 2015 as a symbol of French secular conviviality and freedom.',
        'Traditional Parisian waiters (les garçons de café) have their own historic race, the "Course des Cafés", carrying loaded trays through the streets without spilling.',
      ],
      grammarSpotlightTitle: 'French Adjective Placement and Agreement',
      grammarSpotlightParagraphs: [
        'Most French adjectives follow the noun they modify: table ronde (round table), bistrot parisien (Parisian bistro), eau fraîche (cool water).',
        'A small group of frequent adjectives precede the noun (BANGS rule: Beauty, Age, Number, Goodness, Size): petite table, grand sourire.',
      ],
      grammarExamples: [
        { form: 'petite table ronde', explanation: 'petite precedes (size), ronde follows (shape)' },
        { form: 'eau fraîche', explanation: 'feminine agreement of frais → fraîche' },
        { form: 'conversations joyeuses', explanation: 'feminine plural agreement of joyeux → joyeuses' },
      ],
      vocabulary: [
        { term: 'la terrasse', pos: 'noun (f.)', meaning: 'sidewalk seating / terrace', usageNote: 'Prendre un verre en terrasse.' },
        { term: 'le garçon de café', pos: 'noun (m.)', meaning: 'café waiter', usageNote: 'Historic title for professional French café servers.' },
        { term: 'le tablier', pos: 'noun (m.)', meaning: 'apron', usageNote: 'Un tablier blanc long.' },
        { term: 'le passant', pos: 'noun (m.)', meaning: 'passerby / pedestrian', usageNote: 'Regarder les passants.' },
        { term: 'le tintement', pos: 'noun (m.)', meaning: 'clinking / tinkling sound', usageNote: 'Le tintement des verres et cuillères.' },
      ],
      comprehensionCheck: [
        { question: 'Comment le garçon de café est-il habillé ?', answer: 'Il porte un tablier blanc classique et un gilet noir élégant.' },
        { question: 'Que pose le serveur devant le client ?', answer: 'Il pose une tasse de café noir et un verre d\'eau fraîche.' },
      ],
    },
  },

  // 4. A2 - Une balade le long de la Seine
  {
    filename: 'fr_a2_04_une_balade_le_long_de_la_seine.json',
    story: {
      title_target: 'Une balade le long de la Seine',
      title_en: 'A Stroll Along the Seine',
      contentType: 'story',
      _meta: {
        prompt: 'Walking past riverside bookstalls and bridges in Paris',
        targetLang: 'French',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Passé Composé (Avoir & Être)',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Hier après-midi nous sommes partis à pied depuis l\'île de la Cité.',
          en: 'Yesterday afternoon we set off on foot from the Île de la Cité.',
          verbs: [{ infinitive: 'partir', translation: 'to leave / set off', conjugations: { past: [{ person: 'nous', form: 'sommes partis' }] } }],
        },
        {
          target: 'Nous avons longé les quais sous les grands platanes bordant le fleuve.',
          en: 'We walked along the quays under the tall plane trees lining the river.',
          verbs: [{ infinitive: 'longer', translation: 'to go along', conjugations: { past: [{ person: 'nous', form: 'avons longé' }] } }],
        },
        {
          target: 'Les bouquinistes ont ouvert leurs célèbres boîtes vertes remplies de livres anciens et d\'affiches.',
          en: 'The riverside booksellers opened their famous green boxes filled with antique books and vintage posters.',
          verbs: [{ infinitive: 'ouvrir', translation: 'to open', conjugations: { past: [{ person: 'ils', form: 'ont ouvert' }] } }],
        },
        {
          target: 'J\'ai trouvé une vieille édition de poèmes de Baudelaire pour seulement cinq euros.',
          en: 'I found an old edition of poems by Baudelaire for only five euros.',
          verbs: [{ infinitive: 'trouver', translation: 'to find', conjugations: { past: [{ person: 'je', form: 'ai trouvé' }] } }],
        },
        {
          target: 'Ensuite nous sommes montés sur le Pont des Arts pour admirer le soleil couchant sur le Louvre.',
          en: 'Then we went up onto the Pont des Arts to admire the setting sun over the Louvre.',
          verbs: [{ infinitive: 'monter', translation: 'to go up / climb', conjugations: { past: [{ person: 'nous', form: 'sommes montés' }] } }],
        },
        {
          target: 'Cette promenade au fil de l\'eau nous a offert un moment de calme inoubliable.',
          en: 'This walk along the water offered us an unforgettable moment of calm.',
          verbs: [{ infinitive: 'offrir', translation: 'to offer', conjugations: { past: [{ person: 'elle', form: 'a offert' }] } }],
        },
      ],
    },
    article: {
      slug: 'fr_a2_04_une_balade_le_long_de_la_seine',
      hubSlug: 'french',
      language: 'French',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Passé Composé: Auxiliary Avoir vs. Être',
      titleTarget: 'Une balade le long de la Seine',
      titleEn: 'A Stroll Along the Seine',
      summary: 'Master the auxiliary distinction between avoir and être in the passé composé while exploring riverside Paris and its bouquinistes.',
      publishedDate: '2026-11-23',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'The bouquinistes of Paris have operated along the banks of the Seine since the 16th century and are recognized as UNESCO World Heritage.',
        'Their distinctive dark green metal boxes ("boîtes vert wagon") must conform to precise municipal dimensions.',
      ],
      grammarSpotlightTitle: 'Auxiliary Selection in Passé Composé: Avoir vs. Être',
      grammarSpotlightParagraphs: [
        'Verbs of motion and state change (Dr & Mrs Vandertramp) use "être" as auxiliary, and their past participle agrees in gender and number with the subject: nous sommes partis (masculine plural -s), nous sommes montés.',
        'Most other transitive verbs take "avoir": nous avons longé, ils ont ouvert, j\'ai trouvé.',
      ],
      grammarExamples: [
        { form: 'nous sommes partis', explanation: 'partir takes être; participle partis agrees with subject nous' },
        { form: 'ils ont ouvert', explanation: 'irregular participle of ouvrir (ouvert) with auxiliary ont' },
        { form: 'a offert', explanation: 'irregular participle of offrir (offert) with auxiliary a' },
      ],
      vocabulary: [
        { term: 'le bouquiniste', pos: 'noun (m.)', meaning: 'secondhand bookseller along the Seine', usageNote: 'Historic Parisian profession.' },
        { term: 'le platane', pos: 'noun (m.)', meaning: 'plane tree', usageNote: 'Common tall tree lining French canals and avenues.' },
        { term: 'le fleuve', pos: 'noun (m.)', meaning: 'river flowing into the sea/ocean', usageNote: 'Distinct from une rivière (which flows into another river).' },
        { term: 'au fil de l\'eau', pos: 'idiom', meaning: 'along the water / with the flow', usageNote: 'Une balade au fil de l\'eau.' },
        { term: 'inoubliable', pos: 'adj.', meaning: 'unforgettable', usageNote: 'Un souvenir inoubliable.' },
      ],
      comprehensionCheck: [
        { question: 'Quel livre le narrateur a-t-il trouvé chez les bouquinistes ?', answer: 'Il a trouvé une vieille édition de poèmes de Baudelaire.' },
        { question: 'Sur quel pont sont-ils montés pour admirer le coucher de soleil ?', answer: 'Ils sont montés sur le Pont des Arts.' },
      ],
    },
  },

  // 5. A2 - Un week-end en Normandie
  {
    filename: 'fr_a2_05_un_week_end_en_normandie.json',
    story: {
      title_target: 'Un week-end en Normandie',
      title_en: 'A Weekend in Normandy',
      contentType: 'story',
      _meta: {
        prompt: 'Visiting Mont-Saint-Michel, apple orchards, and tasting cider in Normandy',
        targetLang: 'French',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Imparfait vs. Passé Composé',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Le ciel était couvert de nuages gris lorsque nous sommes arrivés devant la baie du Mont-Saint-Michel.',
          en: 'The sky was covered with grey clouds when we arrived in front of the bay of Mont-Saint-Michel.',
          verbs: [
            { infinitive: 'être', translation: 'to be', conjugations: { imperfect: [{ person: 'il', form: 'était' }] } },
            { infinitive: 'arriver', translation: 'to arrive', conjugations: { past: [{ person: 'nous', form: 'sommes arrivés' }] } },
          ],
        },
        {
          target: 'La marée montait à toute vitesse et entourait majestueusement l\'abbaye médiévale bâtie sur le rocher.',
          en: 'The tide was rising at top speed and majestically encircling the medieval abbey built on the rock.',
          verbs: [
            { infinitive: 'monter', translation: 'to rise', conjugations: { imperfect: [{ person: 'elle', form: 'montait' }] } },
            { infinitive: 'entourer', translation: 'to encircle', conjugations: { imperfect: [{ person: 'elle', form: 'entourait' }] } },
          ],
        },
        {
          target: 'Nous avons grimpé les ruelles médiévales et nous avons dégusté une omelette soufflée traditionnelle.',
          en: 'We climbed the medieval alleys and tasted a traditional fluffy soufflé omelet.',
          verbs: [
            { infinitive: 'grimper', translation: 'to climb', conjugations: { past: [{ person: 'nous', form: 'avons grimpé' }] } },
            { infinitive: 'déguster', translation: 'to savor / taste', conjugations: { past: [{ person: 'nous', form: 'avons dégusté' }] } },
          ],
        },
        {
          target: 'L\'après-midi nous avons visité une cidrerie artisanale située au milieu de pommiers en fleurs.',
          en: 'In the afternoon we visited an artisan cider house located in the middle of blooming apple orchards.',
          verbs: [{ infinitive: 'visiter', translation: 'to visit', conjugations: { past: [{ person: 'nous', form: 'avons visité' }] } }],
        },
        {
          target: 'Le producteur nous a expliqué comment le cidre brut fermente naturellement en fûts de chêne.',
          en: 'The producer explained to us how dry cider ferments naturally in oak barrels.',
          verbs: [
            { infinitive: 'expliquer', translation: 'to explain', conjugations: { past: [{ person: 'il', form: 'a expliqué' }] } },
            { infinitive: 'fermenter', translation: 'to ferment', conjugations: { present: [{ person: 'il', form: 'fermente' }] } },
          ],
        },
        {
          target: 'La Normandie possède un patrimoine historique et gourmand d\'une richesse exceptionnelle.',
          en: 'Normandy possesses a historical and culinary heritage of exceptional richness.',
          verbs: [{ infinitive: 'posséder', translation: 'to possess', conjugations: { present: [{ person: 'elle', form: 'possède' }] } }],
        },
      ],
    },
    article: {
      slug: 'fr_a2_05_un_week_end_en_normandie',
      hubSlug: 'french',
      language: 'French',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Imparfait (Description) vs. Passé Composé (Action)',
      titleTarget: 'Un week-end en Normandie',
      titleEn: 'A Weekend in Normandy',
      summary: 'Learn the core distinction between the imparfait for ongoing weather and surroundings and the passé composé for completed actions.',
      publishedDate: '2026-11-23',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Mont-Saint-Michel experiences the greatest tidal range in continental Europe, rising up to 14 meters (46 feet) like a galloping horse.',
        'Mère Poulard\'s world-famous fluffy omelet has been whipped and cooked in open copper pans over wood fires at Mont-Saint-Michel since 1888.',
      ],
      grammarSpotlightTitle: 'Imparfait for Scenery vs. Passé Composé for Events',
      grammarSpotlightParagraphs: [
        'Use the imparfait to describe weather, background states, and continuous conditions: le ciel était couvert, la marée montait.',
        'Use the passé composé for distinct events that occurred at a specific moment: nous sommes arrivés, nous avons grimpé, le producteur a expliqué.',
      ],
      grammarExamples: [
        { form: 'le ciel était couvert', explanation: 'imperfect of être describing atmospheric background' },
        { form: 'la marée montait', explanation: 'imperfect of monter describing progressive action in progress' },
        { form: 'nous sommes arrivés', explanation: 'passé composé marking arrival moment with être' },
      ],
      vocabulary: [
        { term: 'la marée', pos: 'noun (f.)', meaning: 'ocean tide', usageNote: 'Marée haute (high tide), marée basse (low tide).' },
        { term: 'le fût de chêne', pos: 'noun phrase', meaning: 'oak barrel / cask', usageNote: 'Fûts de chêne for aging cider and wine.' },
        { term: 'le pommier', pos: 'noun (m.)', meaning: 'apple tree', usageNote: 'Pommier (tree), pomme (fruit).' },
        { term: 'la cidrerie', pos: 'noun (f.)', meaning: 'cider mill / cidery', usageNote: 'Where cider is pressed and aged.' },
        { term: 'bâti', pos: 'adj. / past participle', meaning: 'built / constructed', usageNote: 'Une abbaye bâtie sur le rocher.' },
      ],
      comprehensionCheck: [
        { question: 'Quel phénomène naturel entourait l\'abbaye à leur arrivée ?', answer: 'La marée montait à toute vitesse et entourait l\'abbaye.' },
        { question: 'Dans quels récipients le cidre fermente-t-il traditionnellement ?', answer: 'Il fermente en fûts de chêne.' },
      ],
    },
  },

  // 6. A2 - La Fête de la Musique
  {
    filename: 'fr_a2_06_la_fete_de_la_musique.json',
    story: {
      title_target: 'La Fête de la Musique',
      title_en: 'The Music Festival',
      contentType: 'discussion',
      _meta: {
        prompt: 'Planning an evening exploring street concerts during France’s summer solstice festival',
        targetLang: 'French',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Futur Proche (Aller + Infinitif)',
        length: '6',
        contentType: 'discussion',
        isFact: true,
      },
      sentences: [
        {
          target: 'Ce soir c\'est le solstice d\'été et toute la France va célébrer la musique dans les rues.',
          en: 'Tonight is the summer solstice and all of France is going to celebrate music in the streets.',
          verbs: [{ infinitive: 'célébrer', translation: 'to celebrate', conjugations: { near_future: [{ person: 'elle', form: 'va célébrer' }] } }],
        },
        {
          target: 'Nous allons commencer notre parcours place de la République pour écouter une chorale gospel.',
          en: 'We are going to start our route at Place de la République to listen to a gospel choir.',
          verbs: [{ infinitive: 'commencer', translation: 'to begin', conjugations: { near_future: [{ person: 'nous', form: 'allons commencer' }] } }],
        },
        {
          target: 'Ensuite mon amie Camille va jouer de la guitare acoustique avec son groupe dans le quartier du Marais.',
          en: 'Then my friend Camille is going to play acoustic guitar with her band in the Marais district.',
          verbs: [{ infinitive: 'jouer', translation: 'to play', conjugations: { near_future: [{ person: 'elle', form: 'va jouer' }] } }],
        },
        {
          target: 'Des centaines de musiciens amateurs et professionnels vont partager leur passion gratuitement.',
          en: 'Hundreds of amateur and professional musicians are going to share their passion for free.',
          verbs: [{ infinitive: 'partager', translation: 'to share', conjugations: { near_future: [{ person: 'ils', form: 'vont partager' }] } }],
        },
        {
          target: 'Nous allons danser jusqu\'au milieu de la nuit sous la douceur de l\'été.',
          en: 'We are going to dance until the middle of the night under the mild summer air.',
          verbs: [{ infinitive: 'danser', translation: 'to dance', conjugations: { near_future: [{ person: 'nous', form: 'allons danser' }] } }],
        },
        {
          target: 'Cette fête populaire rassemble toutes les générations dans une ambiance festive et solidaire.',
          en: 'This popular festival brings all generations together in a festive and united atmosphere.',
          verbs: [{ infinitive: 'rassembler', translation: 'to bring together', conjugations: { present: [{ person: 'elle', form: 'rassemble' }] } }],
        },
      ],
    },
    article: {
      slug: 'fr_a2_06_la_fete_de_la_musique',
      hubSlug: 'french',
      language: 'French',
      level: 'Beginner (A2)',
      category: 'Dialogue',
      tenseFocus: 'Futur Proche (Aller + Infinitif)',
      titleTarget: 'La Fête de la Musique',
      titleEn: 'The Music Festival',
      summary: 'Learn how to express future plans and immediate intentions using the futur proche during France’s nationwide Fête de la Musique.',
      publishedDate: '2026-11-24',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Created in 1982 by French Minister of Culture Jack Lang under the slogan "Faites de la musique!", the festival occurs every June 21 on the summer solstice.',
        'Anyone is legally permitted to play music in public spaces without special permits, filling streets, courtyards, and plazas with sound until late.',
      ],
      grammarSpotlightTitle: 'The Futur Proche (Aller + Infinitive)',
      grammarSpotlightParagraphs: [
        'The futur proche expresses planned actions, immediate intentions, and anticipated events: conjugate "aller" in the present indicative and follow with the main verb infinitive.',
        'Examples from the story: va célébrer, allons commencer, va jouer, vont partager, allons danser.',
      ],
      grammarExamples: [
        { form: 'va célébrer', explanation: 'aller (il va) + infinitive célébrer' },
        { form: 'nous allons commencer', explanation: 'aller (nous allons) + infinitive commencer' },
        { form: 'vont partager', explanation: 'aller (ils vont) + infinitive partager' },
      ],
      vocabulary: [
        { term: 'le solstice', pos: 'noun (m.)', meaning: 'solstice', usageNote: 'Le solstice d\'été (longest day of the year).' },
        { term: 'la chorale', pos: 'noun (f.)', meaning: 'choir / choral group', usageNote: 'Une chorale gospel.' },
        { term: 'gratuitement', pos: 'adverb', meaning: 'for free / free of charge', usageNote: 'Adverb formed from gratuit + -ment.' },
        { term: 'le parcours', pos: 'noun (m.)', meaning: 'route / itinerary / trail', usageNote: 'Faire un parcours à travers la ville.' },
        { term: 'solidaire', pos: 'adj.', meaning: 'supportive / united / bound in solidarity', usageNote: 'Ambiance festive et solidaire.' },
      ],
      comprehensionCheck: [
        { question: 'À quelle date se déroule la Fête de la Musique ?', answer: 'Elle a lieu le 21 juin, jour du solstice d\'été.' },
        { question: 'Quel instrument Camille va-t-elle jouer avec son groupe ?', answer: 'Elle va jouer de la guitare acoustique.' },
      ],
    },
  },

  // 7. B1 - Les vendanges en Bourgogne
  {
    filename: 'fr_b1_07_les_vendanges_en_bourgogne.json',
    story: {
      title_target: 'Les vendanges en Bourgogne',
      title_en: 'The Grape Harvest in Burgundy',
      contentType: 'story',
      _meta: {
        prompt: 'Working the harvest along Burgundy’s Côte de Nuits and learning about terroir',
        targetLang: 'French',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Gérondif & Vineyard Vocabulary',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Dès l\'aube les vendangeurs s\'équipent d\'un sécateur tranchant et d\'un panier en osier.',
          en: 'At daybreak the grape pickers equip themselves with sharp pruning shears and a wicker basket.',
          verbs: [{ infinitive: 's\'équiper', translation: 'to equip oneself', conjugations: { present: [{ person: 'ils', form: 's\'équipent' }] } }],
        },
        {
          target: 'En coupant délicatement les grappes de pinot noir, nous prenons soin de ne pas abîmer les sarments.',
          en: 'While delicately cutting the bunches of pinot noir, we take care not to damage the vine shoots.',
          verbs: [
            { infinitive: 'couper', translation: 'to cut', conjugations: { gerund: [{ form: 'en coupant' }] } },
            { infinitive: 'prendre soin', translation: 'to take care', conjugations: { present: [{ person: 'nous', form: 'prenons soin' }] } },
          ],
        },
        {
          target: 'Le vigneron nous explique la notion séculaire de climat, où chaque parcelle possède sa propre identité géologique.',
          en: 'The winemaker explains to us the centuries-old concept of "climat", where each plot possesses its own geological identity.',
          verbs: [
            { infinitive: 'expliquer', translation: 'to explain', conjugations: { present: [{ person: 'il', form: 'explique' }] } },
            { infinitive: 'posséder', translation: 'to possess', conjugations: { present: [{ person: 'elle', form: 'possède' }] } },
          ],
        },
        {
          target: 'À midi nous partageons la traditionnelle « paulée », un grand repas convivial célébrant la récolte.',
          en: 'At noon we share the traditional "paulée", a large convivial feast celebrating the harvest.',
          verbs: [{ infinitive: 'partager', translation: 'to share', conjugations: { present: [{ person: 'nous', form: 'partageons' }] } }],
        },
        {
          target: 'Bien que le travail physique soit exigeant, l\'esprit de camaraderie rend cette tâche mémorable.',
          en: 'Although the physical work is demanding, the spirit of camaraderie makes this task memorable.',
          verbs: [
            { infinitive: 'être', translation: 'to be', conjugations: { subjunctive: [{ person: 'il', form: 'soit' }] } },
            { infinitive: 'rendre', translation: 'to render / make', conjugations: { present: [{ person: 'il', form: 'rend' }] } },
          ],
        },
        {
          target: 'La Bourgogne transforme la patience de la terre en vins mondialement réputés pour leur finesse.',
          en: 'Burgundy transforms the patience of the earth into wines world-renowned for their finesse.',
          verbs: [{ infinitive: 'transformer', translation: 'to transform', conjugations: { present: [{ person: 'elle', form: 'transforme' }] } }],
        },
      ],
    },
    article: {
      slug: 'fr_b1_07_les_vendanges_en_bourgogne',
      hubSlug: 'french',
      language: 'French',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Le Gérondif (En + participe présent) & Subjonctif Concessif',
      titleTarget: 'Les vendanges en Bourgogne',
      titleEn: 'The Grape Harvest in Burgundy',
      summary: 'Learn how to form the gérondif to express simultaneous action and explore the UNESCO-listed Climats of Burgundy.',
      publishedDate: '2026-11-24',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'In Burgundy, a "climat" refers not to weather, but to a precisely demarcated vineyard parcel recognized for unique microclimate and soil since Roman times.',
        'La Paulée de Meursault is the world-famous post-harvest banquet where winemakers, cellar masters, and pickers bring cherished bottles to share at communal tables.',
      ],
      grammarSpotlightTitle: 'The French Gérondif (En + Participe Présent)',
      grammarSpotlightParagraphs: [
        'The gérondif is formed with the preposition "en" + present participle (-ant): en coupant (while cutting). It expresses simultaneity (doing something while doing something else) or means/manner.',
        'Conjunctions of concession like "bien que" (although) must be followed by the subjunctive mood: bien que le travail physique soit exigeant.',
      ],
      grammarExamples: [
        { form: 'en coupant les grappes', explanation: 'gérondif expressing simultaneous action' },
        { form: 'bien que le travail soit exigeant', explanation: 'bien que triggers present subjunctive of être (soit)' },
        { form: 'nous prenons soin de ne pas abîmer', explanation: 'prendre soin de + negative infinitive ne pas abîmer' },
      ],
      vocabulary: [
        { term: 'le vendangeur', pos: 'noun (m.)', meaning: 'grape picker / harvester', usageNote: 'Feminine: vendangeuse.' },
        { term: 'le sécateur', pos: 'noun (m.)', meaning: 'pruning shears / secateurs', usageNote: 'Hand tool used to snip grape clusters.' },
        { term: 'le sarment', pos: 'noun (m.)', meaning: 'vine shoot / vine branch', usageNote: 'The woody branch of the grapevine.' },
        { term: 'la paulée', pos: 'noun (f.)', meaning: 'harvest feast in Burgundy', usageNote: 'Traditional festive end-of-harvest banquet.' },
        { term: 'le climat', pos: 'noun (m.)', meaning: 'demarcated vineyard plot (Burgundy term)', usageNote: 'UNESCO-listed Climats du vignoble de Bourgogne.' },
      ],
      comprehensionCheck: [
        { question: 'Quel outil les vendangeurs utilisent-ils pour couper les raisins ?', answer: 'Ils utilisent un sécateur tranchant.' },
        { question: 'Comment appelle-t-on le grand repas festif partagé à la fin des vendanges en Bourgogne ?', answer: 'On l\'appelle la paulée.' },
      ],
    },
  },

  // 8. B1 - Le réseau du métro parisien
  {
    filename: 'fr_b1_08_le_reseau_du_metro_parisien.json',
    story: {
      title_target: 'Le réseau du métro parisien',
      title_en: 'The Paris Metro Network',
      contentType: 'discussion',
      _meta: {
        prompt: 'Guiding a traveler through transfers and tickets in the Paris metro',
        targetLang: 'French',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Polite Conditionnel & Relative Clauses',
        length: '6',
        contentType: 'discussion',
        isFact: true,
      },
      sentences: [
        {
          target: '—Excusez-moi monsieur, pourriez-vous m\'indiquer la correspondance la plus rapide pour aller à Montmartre ?',
          en: '—Excuse me sir, could you show me the fastest transfer to get to Montmartre?',
          verbs: [
            { infinitive: 'pouvoir', translation: 'to be able to / could', conjugations: { conditional: [{ person: 'vous', form: 'pourriez-vous' }] } },
            { infinitive: 'indiquer', translation: 'to indicate / show', conjugations: {} },
          ],
        },
        {
          target: '—Bien sûr, vous devriez prendre la ligne 4 en direction de Porte de Clignancourt.',
          en: '—Of course, you should take line 4 toward Porte de Clignancourt.',
          verbs: [
            { infinitive: 'devoir', translation: 'to have to / should', conjugations: { conditional: [{ person: 'vous', form: 'devriez' }] } },
            { infinitive: 'prendre', translation: 'to take', conjugations: {} },
          ],
        },
        {
          target: '—À quelle station dois-je descendre pour changer de ligne ?',
          en: '—At which station must I get off to change lines?',
          verbs: [
            { infinitive: 'devoir', translation: 'must', conjugations: { present: [{ person: 'je', form: 'dois-je' }] } },
            { infinitive: 'descendre', translation: 'to get off', conjugations: {} },
          ],
        },
        {
          target: '—Changez à Châtelet et suivez les panneaux lumineux qui mènent à la ligne 12.',
          en: '—Change at Châtelet and follow the illuminated signs that lead to line 12.',
          verbs: [
            { infinitive: 'changer', translation: 'to change', conjugations: { imperative: [{ person: 'vous', form: 'changez' }] } },
            { infinitive: 'suivre', translation: 'to follow', conjugations: { imperative: [{ person: 'vous', form: 'suivez' }] } },
            { infinitive: 'mener', translation: 'to lead', conjugations: { present: [{ person: 'ils', form: 'mènent' }] } },
          ],
        },
        {
          target: 'Vous descendrez à Abbesses, où se trouve le plus profond ascenseur du réseau souterrain.',
          en: 'You will get off at Abbesses, where the deepest elevator in the underground network is located.',
          verbs: [
            { infinitive: 'descendre', translation: 'to get off', conjugations: { future: [{ person: 'vous', form: 'descendrez' }] } },
            { infinitive: 'se trouver', translation: 'to be located', conjugations: { present: [{ person: 'il', form: 'se trouve' }] } },
          ],
        },
        {
          target: 'Le métro parisien transporte quotidiennement des millions d\'usagers avec une efficacité remarquable.',
          en: 'The Paris metro transports millions of passengers daily with remarkable efficiency.',
          verbs: [{ infinitive: 'transporter', translation: 'to transport', conjugations: { present: [{ person: 'il', form: 'transporte' }] } }],
        },
      ],
    },
    article: {
      slug: 'fr_b1_08_le_reseau_du_metro_parisien',
      hubSlug: 'french',
      language: 'French',
      level: 'Intermediate (B1)',
      category: 'Dialogue',
      tenseFocus: 'Polite Conditionnel (Pourriez-vous, Devriez) & Directions',
      titleTarget: 'Le réseau du métro parisien',
      titleEn: 'The Paris Metro Network',
      summary: 'Learn navigational French, public transit vocabulary, and polite advice using the conditional mood in the Paris metro.',
      publishedDate: '2026-11-25',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Inaugurated for the 1900 Universal Exhibition, the Paris Métro is famous for its Art Nouveau cast-iron entrances designed by Hector Guimard.',
        'Abbesses station on line 12 is the deepest station in Paris, sitting 36 meters (118 feet) underground beneath the hill of Montmartre.',
      ],
      grammarSpotlightTitle: 'Polite Requests and Recommendations with the Conditionnel',
      grammarSpotlightParagraphs: [
        'To ask questions or give recommendations with refinement, use the conditional: "Pourriez-vous m\'indiquer..." (Could you point out...) and "Vous devriez prendre..." (You should take...).',
        'Inversion of pronoun and verb in polite questions requires a hyphen: pourriez-vous, dois-je.',
      ],
      grammarExamples: [
        { form: 'pourriez-vous m\'indiquer ?', explanation: 'conditional of pouvoir + direct object pronoun m\' + infinitive' },
        { form: 'vous devriez prendre', explanation: 'conditional of devoir expressing recommendation' },
        { form: 'qui mènent à la ligne 12', explanation: 'relative pronoun qui acting as subject of mènent' },
      ],
      vocabulary: [
        { term: 'la correspondance', pos: 'noun (f.)', meaning: 'transfer / connection', usageNote: 'Changer de correspondance = switch trains.' },
        { term: 'le panneau lumineux', pos: 'noun (m.)', meaning: 'illuminated sign / directional display', usageNote: 'Suivre les panneaux.' },
        { term: 'l\'usager', pos: 'noun (m.)', meaning: 'user / commuter / transit passenger', usageNote: 'Les usagers du réseau public.' },
        { term: 'le quai', pos: 'noun (m.)', meaning: 'train platform / riverside quay', usageNote: 'Attendre sur le quai.' },
        { term: 'quotidiennement', pos: 'adverb', meaning: 'daily / on a daily basis', usageNote: 'From quotidien + -ment.' },
      ],
      comprehensionCheck: [
        { question: 'À quelle station le voyageur doit-il effectuer sa correspondance ?', answer: 'Il doit changer à la station Châtelet.' },
        { question: 'Quelle est la particularité de la station Abbesses ?', answer: 'Elle possède le plus profond ascenseur du réseau (36 mètres sous terre).' },
      ],
    },
  },

  // 9. B1 - Un dîner gastronomique à Lyon
  {
    filename: 'fr_b1_09_un_diner_gastronomique_a_lyon.json',
    story: {
      title_target: 'Un dîner gastronomique à Lyon',
      title_en: 'A Gastronomic Dinner in Lyon',
      contentType: 'story',
      _meta: {
        prompt: 'Savoring authentic Lyonnais cuisine in a traditional bouchon',
        targetLang: 'French',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Pronoms Relatifs (Qui, Que, Dont)',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Lyon est universellement reconnue comme la capitale gastronomique incontestée de la France.',
          en: 'Lyon is universally recognized as the undisputed gastronomic capital of France.',
          verbs: [{ infinitive: 'être', translation: 'to be', conjugations: { present: [{ person: 'elle', form: 'est' }] } }],
        },
        {
          target: 'Ce soir nous avons réservé une table dans un bouchon authentique dont la réputation attire les gourmets du monde entier.',
          en: 'Tonight we booked a table in an authentic bouchon whose reputation attracts food lovers from the entire world.',
          verbs: [
            { infinitive: 'avoir réservé', translation: 'to have booked', conjugations: { past: [{ person: 'nous', form: 'avons réservé' }] } },
            { infinitive: 'attirer', translation: 'to attract', conjugations: { present: [{ person: 'elle', form: 'attire' }] } },
          ],
        },
        {
          target: 'La serveuse nous apporte des quenelles de brochet nappées d\'une sauce Nantua que le chef prépare chaque matin.',
          en: 'The waitress brings us pike quenelles coated with a Nantua crayfish sauce that the chef prepares each morning.',
          verbs: [
            { infinitive: 'apporter', translation: 'to bring', conjugations: { present: [{ person: 'elle', form: 'apporte' }] } },
            { infinitive: 'préparer', translation: 'to prepare', conjugations: { present: [{ person: 'il', form: 'prépare' }] } },
          ],
        },
        {
          target: 'La texture aérienne de la quenelle contraste délicieusement avec la richesse onctueuse du velouté d\'écrevisses.',
          en: 'The airy texture of the quenelle deliciously contrasts with the velvety richness of the crayfish soup.',
          verbs: [{ infinitive: 'contraster', translation: 'to contrast', conjugations: { present: [{ person: 'elle', form: 'contraste' }] } }],
        },
        {
          target: 'Pour terminer ce festin, nous savourons une tarte aux pralines roses croustillante qui enchante nos papilles.',
          en: 'To finish this feast, we savor a crispy pink praline tart that enchants our tastebuds.',
          verbs: [
            { infinitive: 'savourer', translation: 'to savor', conjugations: { present: [{ person: 'nous', form: 'savourons' }] } },
            { infinitive: 'enchanter', translation: 'to enchant', conjugations: { present: [{ person: 'elle', form: 'enchante' }] } },
          ],
        },
        {
          target: 'Les mères lyonnaises ont légué un savoir-faire culinaire admirable où la générosité prime avant tout.',
          en: 'The "Mères lyonnaises" bequeathed an admirable culinary know-how where generosity takes precedence above all.',
          verbs: [
            { infinitive: 'léguer', translation: 'to bequeath / pass down', conjugations: { past: [{ person: 'elles', form: 'ont légué' }] } },
            { infinitive: 'primer', translation: 'to take precedence', conjugations: { present: [{ person: 'elle', form: 'prime' }] } },
          ],
        },
      ],
    },
    article: {
      slug: 'fr_b1_09_un_diner_gastronomique_a_lyon',
      hubSlug: 'french',
      language: 'French',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Relative Pronouns: Qui, Que, and Dont',
      titleTarget: 'Un dîner gastronomique à Lyon',
      titleEn: 'A Gastronomic Dinner in Lyon',
      summary: 'Explore the nuances of French relative pronouns (qui as subject, que as direct object, dont as possessive/de complement) through Lyonnais culinary heritage.',
      publishedDate: '2026-11-25',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'A "bouchon" is a specific traditional bistro in Lyon certified by the association "Les Bouchons Lyonnais", serving hearty regional dishes with Beaujolais wine.',
        'The culinary heritage of Lyon was created by the "Mères lyonnaises" (female cooks who left bourgeois households to open bistros celebrating simple, masterfully crafted terroir).',
      ],
      grammarSpotlightTitle: 'Mastering the Relative Pronouns: Qui, Que, and Dont',
      grammarSpotlightParagraphs: [
        '"Qui" acts as the grammatical subject of the following verb: une tarte qui enchante nos papilles (the tart that enchants).',
        '"Que" (or "qu\'") acts as the direct object: une sauce que le chef prépare (a sauce that the chef prepares).',
        '"Dont" replaces nouns preceded by the preposition "de" (reputation of which): un bouchon dont la réputation attire les gourmets.',
      ],
      grammarExamples: [
        { form: 'un bouchon dont la réputation', explanation: 'dont replaces la réputation de ce bouchon' },
        { form: 'une sauce que le chef prépare', explanation: 'que functions as direct object of prépare' },
        { form: 'une tarte qui enchante', explanation: 'qui functions as grammatical subject of enchante' },
      ],
      vocabulary: [
        { term: 'le bouchon', pos: 'noun (m.)', meaning: 'traditional Lyonnais bistro', usageNote: 'Certified historic dining establishment in Lyon.' },
        { term: 'la quenelle', pos: 'noun (f.)', meaning: 'fluffy poached dumpling of cream and pike', usageNote: 'Quenelle de brochet sauce Nantua.' },
        { term: 'la praline rose', pos: 'noun (f.)', meaning: 'pink sugar-coated almond candy', usageNote: 'Signature Lyonnais confection.' },
        { term: 'onctueux', pos: 'adj.', meaning: 'velvety / smooth / unctuous', usageNote: 'Feminine: onctueuse.' },
        { term: 'le savoir-faire', pos: 'noun (m.)', meaning: 'know-how / craftsmanship', usageNote: 'Savoir-faire culinaire ancestral.' },
      ],
      comprehensionCheck: [
        { question: 'Quel plat emblématique de Lyon est nappé de sauce Nantua ?', answer: 'Les quenelles de brochet.' },
        { question: 'Quel dessert croustillant aux amandes enrobées de sucre rose clôture le repas ?', answer: 'La tarte aux pralines roses.' },
      ],
    },
  },

  // 10. B2 - Le château de Versailles et son histoire
  {
    filename: 'fr_b2_10_le_chateau_de_versailles_et_son_histoire.json',
    story: {
      title_target: 'Le château de Versailles et le pouvoir royal',
      title_en: 'The Palace of Versailles and Royal Power',
      contentType: 'story',
      _meta: {
        prompt: 'Architectural analysis of Versailles as an instrument of absolute monarchy under Louis XIV',
        targetLang: 'French',
        baseLang: 'English',
        difficulty: 'Upper-Intermediate (B2)',
        tense: 'Subjonctif Présent & Formal Registers',
        length: '7',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Il est indéniable que Louis XIV ait conçu Versailles non pas comme une simple résidence d\'agrément, mais comme un instrument politique d\'assujettissement de la noblesse.',
          en: 'It is undeniable that Louis XIV conceived Versailles not as a simple pleasure residence, but as a political instrument for subjugating the nobility.',
          verbs: [
            { infinitive: 'concevoir', translation: 'to conceive', conjugations: { subjunctive_past: [{ person: 'il', form: 'ait conçu' }] } },
          ],
        },
        {
          target: 'Le Roi-Soleil exigeait que les courtisans se soumissent à une étiquette cérémonielle rigide pour obtenir faveurs et pensions.',
          en: 'The Sun King required that courtiers submit themselves to a rigid ceremonial etiquette in order to obtain favors and pensions.',
          verbs: [
            { infinitive: 'exiger', translation: 'to require / demand', conjugations: { imperfect: [{ person: 'il', form: 'exigeait' }] } },
            { infinitive: 'se soumettre', translation: 'to submit oneself', conjugations: { subjunctive_past: [{ person: 'ils', form: 'se soumissent' }] } },
          ],
        },
        {
          target: 'Dans la galerie des Glaces, conçue par Jules Hardouin-Mansart, dix-sept fenêtres monumentales font face à dix-sept arcades ornées de miroirs étincelants.',
          en: 'In the Hall of Mirrors, designed by Jules Hardouin-Mansart, seventeen monumental windows face seventeen arcades adorned with sparkling mirrors.',
          verbs: [{ infinitive: 'faire face', translation: 'to face', conjugations: { present: [{ person: 'elles', form: 'font face' }] } }],
        },
        {
          target: 'Bien que les dépenses colossales de la construction aient pesé lourdement sur les finances du royaume, le palais a imposé le classicisme français à toute l\'Europe.',
          en: 'Although the colossal expenses of construction weighed heavily on the kingdom\'s finances, the palace imposed French classicism upon all of Europe.',
          verbs: [
            { infinitive: 'peser', translation: 'to weigh', conjugations: { subjunctive_past: [{ person: 'elles', form: 'aient pesé' }] } },
            { infinitive: 'imposer', translation: 'to impose', conjugations: { past: [{ person: 'il', form: 'a imposé' }] } },
          ],
        },
        {
          target: 'Les jardins géométriques dessinés par André Le Nôtre démontrent la prétention humaine de soumettre la nature aux lois de la raison cartésienne.',
          en: 'The geometric gardens designed by André Le Nôtre demonstrate the human ambition to submit nature to the laws of Cartesian reason.',
          verbs: [{ infinitive: 'démontrer', translation: 'to demonstrate', conjugations: { present: [{ person: 'ils', form: 'démontrent' }] } }],
        },
        {
          target: 'Il importe que nous comprenions cette scénographie théâtrale pour appréhender la genèse de l\'État moderne centralisé.',
          en: 'It is important that we understand this theatrical scenography in order to grasp the genesis of the centralized modern state.',
          verbs: [
            { infinitive: 'importer', translation: 'to matter / be important', conjugations: { present: [{ person: 'il', form: 'importe' }] } },
            { infinitive: 'comprendre', translation: 'to understand', conjugations: { subjunctive: [{ person: 'nous', form: 'comprenions' }] } },
          ],
        },
        {
          target: 'Versailles demeure ainsi le témoignage grandiose de l\'apogée et des paradoxes de l\'absolutisme monarchique.',
          en: 'Versailles thus remains the grandiose testament to the climax and paradoxes of monarchical absolutism.',
          verbs: [{ infinitive: 'demeurer', translation: 'to remain', conjugations: { present: [{ person: 'il', form: 'demeure' }] } }],
        },
      ],
    },
    article: {
      slug: 'fr_b2_10_le_chateau_de_versailles_et_son_histoire',
      hubSlug: 'french',
      language: 'French',
      level: 'Upper-Intermediate (B2)',
      category: 'Cultural Essay',
      tenseFocus: 'Subjonctif Présent & Passé in Formal Impersonal Structures',
      titleTarget: 'Le château de Versailles et le pouvoir royal',
      titleEn: 'The Palace of Versailles and Royal Power',
      summary: 'Analyze the architectural symbolism and political stagecraft of Versailles under Louis XIV while practicing past and present subjunctive clauses.',
      publishedDate: '2026-11-26',
      updatedDate: '2026-11-28',
      readingMinutes: 6,
      culturalContext: [
        'At its height in the late 17th century, Versailles housed up to 10,000 royals, aristocrats, servants, and administrators under one roof.',
        'André Le Nôtre\'s "jardin à la française" (formal French garden) utilized forced perspectives and optical geometry to convey the monarch\'s absolute mastery.',
      ],
      grammarSpotlightTitle: 'The Subjunctive in Formal Impersonal Constructions',
      grammarSpotlightParagraphs: [
        'Impersonal formulas expressing necessity or valuation trigger the subjunctive: "Il importe que nous comprenions..." (It is vital that we understand).',
        'Concessive conjunctions like "bien que" require the subjunctive: "bien que les dépenses... aient pesé" (past subjunctive with auxiliary avoir in subjunctive: aient pesé).',
      ],
      grammarExamples: [
        { form: 'il importe que nous comprenions', explanation: 'impersonal formula triggering present subjunctive of comprendre' },
        { form: 'bien que les dépenses aient pesé', explanation: 'past subjunctive composed of subjunctive aient + past participle pesé' },
        { form: 'exigeait que les courtisans se soumissent', explanation: 'classical literary imperfect subjunctive of se soumettre' },
      ],
      vocabulary: [
        { term: 'l\'assujettissement', pos: 'noun (m.)', meaning: 'subjugation / subjection', usageNote: 'Assujettissement de la noblesse au pouvoir central.' },
        { term: 'l\'arcade', pos: 'noun (f.)', meaning: 'arch / arcade', usageNote: 'Dix-sept arcades de miroirs.' },
        { term: 'la scénographie', pos: 'noun (f.)', meaning: 'stagecraft / scenography', usageNote: 'Scénographie politique du pouvoir.' },
        { term: 'l\'apogée', pos: 'noun (m.)', meaning: 'apex / zenith / height', usageNote: 'Masculine in French: l\'apogée de la monarchie.' },
        { term: 'étincelant', pos: 'adj.', meaning: 'sparkling / glistening', usageNote: 'Miroirs étincelants.' },
      ],
      comprehensionCheck: [
        { question: 'Combien d\'arcades ornées de miroirs composent la galerie des Glaces ?', answer: 'Dix-sept arcades ornées de miroirs étincelants.' },
        { question: 'Quel était l\'objectif politique de Louis XIV en installant la cour à Versailles ?', answer: 'Assujettir la noblesse par une étiquette cérémonielle stricte pour prévenir toute révolte.' },
      ],
    },
  },

  // 11. B2 - La préservation de la langue française
  {
    filename: 'fr_b2_11_la_preservation_de_la_langue_francaise.json',
    story: {
      title_target: 'L\'Académie française et l\'évolution linguistique',
      title_en: 'The Académie Française and Linguistic Evolution',
      contentType: 'story',
      _meta: {
        prompt: 'Debating language protectionism, Anglicisms, and modernization in modern French society',
        targetLang: 'French',
        baseLang: 'English',
        difficulty: 'Upper-Intermediate (B2)',
        tense: 'Argumentative Connectors & Conditional Hypotheses',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Fondée en 1635 par le cardinal de Richelieu, l\'Académie française veille avec autorité sur la pureté et la clarté de la langue nationale.',
          en: 'Founded in 1635 by Cardinal Richelieu, the Académie Française watches with authority over the purity and clarity of the national language.',
          verbs: [{ infinitive: 'veiller', translation: 'to watch over / guard', conjugations: { present: [{ person: 'elle', form: 'veille' }] } }],
        },
        {
          target: 'Si l\'institution ne proposait pas d\'équivalents francophones aux emprunts technologiques anglais, notre vocabulaire s\'appauvrirait considérablement.',
          en: 'If the institution did not propose Francophone equivalents to English technological borrowings, our vocabulary would be considerably impoverished.',
          verbs: [
            { infinitive: 'proposer', translation: 'to propose', conjugations: { imperfect: [{ person: 'elle', form: 'proposait' }] } },
            { infinitive: 's\'appauvrir', translation: 'to become impoverished', conjugations: { conditional: [{ person: 'il', form: 's\'appauvrirait' }] } },
          ],
        },
        {
          target: 'Des créations lexicales telles que « courriel », « logiciel » ou « infonuagique » démontrent la remarquable vitalité inventive du français.',
          en: 'Lexical creations such as "courriel", "logiciel", or "infonuagique" demonstrate the remarkable inventive vitality of French.',
          verbs: [{ infinitive: 'démontrer', translation: 'to demonstrate', conjugations: { present: [{ person: 'elles', form: 'démontrent' }] } }],
        },
        {
          target: 'Néanmoins certains linguistes soutiennent qu\'une langue vivante doit accueillir naturellement les influences extérieures sans contrainte artificielle.',
          en: 'Nevertheless, certain linguists maintain that a living language must welcome external influences naturally without artificial constraints.',
          verbs: [
            { infinitive: 'soutenir', translation: 'to maintain / support', conjugations: { present: [{ person: 'ils', form: 'soutiennent' }] } },
            { infinitive: 'devoir', translation: 'must', conjugations: { present: [{ person: 'elle', form: 'doit' }] } },
          ],
        },
        {
          target: 'Entre fidélité aux racines classiques et créativité cosmopolite, le français contemporain oscille continuellement.',
          en: 'Between fidelity to classical roots and cosmopolitan creativity, contemporary French continually oscillates.',
          verbs: [{ infinitive: 'osciller', translation: 'to oscillate', conjugations: { present: [{ person: 'il', form: 'oscille' }] } }],
        },
        {
          target: 'Cette vigilance linguistique témoigne de l\'attachement viscéral des Français à leur patrimoine d\'expression.',
          en: 'This linguistic vigilance testifies to the visceral attachment of the French to their heritage of expression.',
          verbs: [{ infinitive: 'témoigner', translation: 'to testify / bear witness', conjugations: { present: [{ person: 'elle', form: 'témoigne' }] } }],
        },
      ],
    },
    article: {
      slug: 'fr_b2_11_la_preservation_de_la_langue_francaise',
      hubSlug: 'french',
      language: 'French',
      level: 'Upper-Intermediate (B2)',
      category: 'Cultural Essay',
      tenseFocus: 'Conditional Hypotheses (Si + Imparfait → Conditionnel)',
      titleTarget: 'L\'Académie française et l\'évolution linguistique',
      titleEn: 'The Académie Française and Linguistic Evolution',
      summary: 'Explore French cultural debates on language policy, neologisms, and Anglicisms while mastering hypothetical conditional structures.',
      publishedDate: '2026-11-26',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'The forty members of the Académie française are known as "les immortels", named after the motto on their founding seal: "À l\'immortalité".',
        'Quebec\'s Office québécois de la langue française was pioneer in creating celebrated French neologisms like "courriel" (email) and "divulgâcher" (to spoil a plot).',
      ],
      grammarSpotlightTitle: 'Second Conditional Hypotheses (Si + Imparfait → Conditionnel)',
      grammarSpotlightParagraphs: [
        'To express hypothetical situations contrary to present fact, use "si" + verb in the imparfait followed by the result clause in the conditionnel présent.',
        'Example from text: "Si l\'institution ne proposait pas (imparfait)... notre vocabulaire s\'appauvrirait (conditionnel)". Never use the conditional after "si" in standard French.',
      ],
      grammarExamples: [
        { form: 'si elle ne proposait pas... s\'appauvrirait', explanation: 'si + imperfect followed by conditional result' },
        { form: 'soutiennent qu\'une langue doit accueillir', explanation: 'indicative indicative complement after factual verb of statement soutenir' },
        { form: 'entre fidélité et créativité', explanation: 'prepositional antithesis structuring formal academic discourse' },
      ],
      vocabulary: [
        { term: 'l\'emprunt', pos: 'noun (m.)', meaning: 'linguistic loanword / borrowing', usageNote: 'Emprunts linguistiques à l\'anglais.' },
        { term: 'le courriel', pos: 'noun (m.)', meaning: 'email / electronic mail', usageNote: 'Blend of courrier + électronique.' },
        { term: 'l\'infonuagique', pos: 'noun (f.)', meaning: 'cloud computing', usageNote: 'French Canadian neologism: info + nuage.' },
        { term: 's\'appauvrir', pos: 'verb', meaning: 'to grow poor / be impoverished', usageNote: 'S\'appauvrir au fil des années.' },
        { term: 'viscéral', pos: 'adj.', meaning: 'visceral / deep-seated / gut-level', usageNote: 'Un attachement viscéral.' },
      ],
      comprehensionCheck: [
        { question: 'Par qui et en quelle année l\'Académie française a-t-elle été fondée ?', answer: 'Elle a été fondée en 1635 par le cardinal de Richelieu.' },
        { question: 'Quels exemples de créations lexicales francophones sont cités dans le texte ?', answer: '« Courriel », « logiciel » et « infonuagique ».' },
      ],
    },
  },

  // 12. C1 - La philosophie des Lumières
  {
    filename: 'fr_c1_12_la_philosophie_des_lumieres.json',
    story: {
      title_target: 'Les salons parisiens et l\'esprit des Lumières',
      title_en: 'Parisian Salons and the Spirit of Enlightenment',
      contentType: 'story',
      _meta: {
        prompt: 'The intellectual revolution of Voltaire, Diderot, and Rousseau in 18th-century Parisian salons',
        targetLang: 'French',
        baseLang: 'English',
        difficulty: 'Advanced (C1)',
        tense: 'Philosophical Register & Literary Inversion',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Au dix-huitième siècle, les salons littéraires tenus par des femmes d\'esprit telles que Madame Geoffrin devinrent le creuset de la pensée émancipatrice.',
          en: 'In the eighteenth century, literary salons hosted by women of wit such as Madame Geoffrin became the crucible of emancipatory thought.',
          verbs: [{ infinitive: 'devenir', translation: 'to become', conjugations: { literary_past: [{ person: 'ils', form: 'devinrent' }] } }],
        },
        {
          target: 'Loin d\'être de simples réceptions mondaines, ces cercles favorisaient la confrontation audacieuse des doctrines philosophiques et scientifiques.',
          en: 'Far from being simple worldly receptions, these circles favored the daring confrontation of philosophical and scientific doctrines.',
          verbs: [{ infinitive: 'favoriser', translation: 'to favor', conjugations: { imperfect: [{ person: 'ils', form: 'favorisaient' }] } }],
        },
        {
          target: 'Denis Diderot et Jean Le Rond d\'Alembert y forgèrent le titanesque projet de l\'Encyclopédie, visant à vulgariser l\'ensemble des connaissances humaines.',
          en: 'Denis Diderot and Jean Le Rond d\'Alembert forged there the titanic project of the Encyclopédie, aiming to popularize the entirety of human knowledge.',
          verbs: [{ infinitive: 'forger', translation: 'to forge', conjugations: { literary_past: [{ person: 'ils', form: 'forgèrent' }] } }],
        },
        {
          target: 'Voltaire y brandissait l\'ironie cinglante contre le fanatisme religieux, tandis que Rousseau interrogeait les fondements moraux du contrat social.',
          en: 'Voltaire wielded biting irony against religious fanaticism there, while Rousseau questioned the moral foundations of the social contract.',
          verbs: [
            { infinitive: 'brandir', translation: 'to wield / brandish', conjugations: { imperfect: [{ person: 'il', form: 'brandissait' }] } },
            { infinitive: 'interroger', translation: 'to question / interrogate', conjugations: { imperfect: [{ person: 'il', form: 'interrogeait' }] } },
          ],
        },
        {
          target: 'En proclamant l\'autonomie souveraine de la raison critique, les Lumières ébranlèrent irrémédiablement l\'ordre politique de l\'Ancien Régime.',
          en: 'By proclaiming the sovereign autonomy of critical reason, the Enlightenment irremediably shook the political order of the Ancien Régime.',
          verbs: [{ infinitive: 'ébranler', translation: 'to shake / undermine', conjugations: { literary_past: [{ person: 'elles', form: 'ébranlèrent' }] } }],
        },
        {
          target: 'Cet héritage intellectuel fonde encore aujourd\'hui la conception républicaine de la laïcité et des droits universels de l\'homme.',
          en: 'This intellectual legacy still today grounds the republican conception of secularism and universal human rights.',
          verbs: [{ infinitive: 'fonder', translation: 'to ground / establish', conjugations: { present: [{ person: 'il', form: 'fonde' }] } }],
        },
      ],
    },
    article: {
      slug: 'fr_c1_12_la_philosophie_des_lumieres',
      hubSlug: 'french',
      language: 'French',
      level: 'Advanced (C1)',
      category: 'Cultural Essay',
      tenseFocus: 'Passé Simple & High Literary Prose Register',
      titleTarget: 'Les salons parisiens et l\'esprit des Lumières',
      titleEn: 'Parisian Salons and the Spirit of Enlightenment',
      summary: 'Analyze the philosophical crucible of 18th-century France with Diderot, Voltaire, and Rousseau while studying literary passé simple and elevated rhetoric.',
      publishedDate: '2026-11-27',
      updatedDate: '2026-11-28',
      readingMinutes: 6,
      culturalContext: [
        'The Parisian salons of the Enlightenment were led by prominent intellectual hostesses like Madame Geoffrin, Julie de Lespinasse, and Madame Necker.',
        'The Encyclopédie (published between 1751 and 1772) was officially censored by the Royal Council and the Catholic Church for undermining absolute divine right.',
      ],
      grammarSpotlightTitle: 'The Literary Passé Simple in Historical Exposition',
      grammarSpotlightParagraphs: [
        'The passé simple is reserved exclusively for formal written French and historical treatises: devinrent (devenir), forgèrent (forger), ébranlèrent (ébranler).',
        'Complex adverbial constructions such as "loin d\'être..." (far from being) and participial clauses ("En proclamant...") provide seamless rhythm in argumentative prose.',
      ],
      grammarExamples: [
        { form: 'devinrent le creuset', explanation: 'third person plural passé simple of irregular verb devenir' },
        { form: 'forgèrent le titanesque projet', explanation: 'passé simple of first-conjugation verb forger' },
        { form: 'en proclamant l\'autonomie', explanation: 'participial gerund expressing means and catalyst' },
      ],
      vocabulary: [
        { term: 'le creuset', pos: 'noun (m.)', meaning: 'crucible / melting pot of ideas', usageNote: 'Le creuset de la pensée moderne.' },
        { term: 'émancipateur', pos: 'adj.', meaning: 'emancipatory / liberating', usageNote: 'Feminine: émancipatrice.' },
        { term: 'cinglant', pos: 'adj.', meaning: 'biting / cutting / stinging', usageNote: 'Une ironie cinglante.' },
        { term: 'ébranler', pos: 'verb', meaning: 'to shake / undermine / destabilize', usageNote: 'Ébranler les fondations de l\'ordre établi.' },
        { term: 'la laïcité', pos: 'noun (f.)', meaning: 'secularism / state neutrality regarding religions', usageNote: 'Cornerstone principle of the French Republic.' },
      ],
      comprehensionCheck: [
        { question: 'Quel rôle crucial les femmes d\'esprit ont-elles joué dans la diffusion des Lumières ?', answer: 'Elles ont tenu les salons littéraires qui favorisaient les débats philosophiques et protégeaient les penseurs.' },
        { question: 'Quel ouvrage colossal Denis Diderot et d\'Alembert ont-ils dirigé ?', answer: 'L\'Encyclopédie, ou Dictionnaire raisonné des sciences, des arts et des métiers.' },
      ],
    },
  },
];
