import { StoryData } from '../types';
import type { EditorialArticle } from './editorialContent';

export interface ItalianStoryItem {
  filename: string;
  story: StoryData;
  article: EditorialArticle;
}

export const ITALIAN_STORIES_A1_B1: ItalianStoryItem[] = [
  // 1. A1 - La mia giornata a Roma
  {
    filename: 'it_a1_01_la_mia_giornata_a_roma.json',
    story: {
      title_target: 'La mia giornata a Roma',
      title_en: 'My Day in Rome',
      contentType: 'story',
      _meta: {
        prompt: 'A simple day in Rome for beginners',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Present Tense',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Ogni mattina mi sveglio alle sette e apro la finestra della mia stanza.',
          en: 'Every morning I wake up at seven and open the window of my room.',
          verbs: [{ infinitive: 'svegliarsi', translation: 'to wake up', conjugations: { present: [{ person: 'io', form: 'mi sveglio' }, { person: 'tu', form: 'ti svegli' }, { person: 'lui/lei', form: 'si sveglia' }] } }],
        },
        {
          target: 'Il sole illumina i tetti antichi e la cupola della basilica in lontananza.',
          en: 'The sun illuminates the ancient roofs and the dome of the basilica in the distance.',
          verbs: [{ infinitive: 'illuminare', translation: 'to illuminate', conjugations: { present: [{ person: 'lui/lei', form: 'illumina' }] } }],
        },
        {
          target: 'Scendo in strada e vado al piccolo bar all\'angolo per bere un espresso.',
          en: 'I go down to the street and go to the little café on the corner to drink an espresso.',
          verbs: [{ infinitive: 'scendere', translation: 'to go down', conjugations: { present: [{ person: 'io', form: 'scendo' }] } }, { infinitive: 'andare', translation: 'to go', conjugations: { present: [{ person: 'io', form: 'vado' }] } }],
        },
        {
          target: 'Saluto il barista con un sorriso cordiale e ordino un cornetto caldo.',
          en: 'I greet the barista with a friendly smile and order a warm croissant.',
          verbs: [{ infinitive: 'salutare', translation: 'to greet', conjugations: { present: [{ person: 'io', form: 'saluto' }] } }, { infinitive: 'ordinare', translation: 'to order', conjugations: { present: [{ person: 'io', form: 'ordino' }] } }],
        },
        {
          target: 'Cammino piano verso Piazza Navona mentre la città comincia a svegliarsi.',
          en: 'I walk slowly toward Piazza Navona while the city begins to wake up.',
          verbs: [{ infinitive: 'camminare', translation: 'to walk', conjugations: { present: [{ person: 'io', form: 'cammino' }] } }, { infinitive: 'cominciare', translation: 'to begin', conjugations: { present: [{ person: 'lui/lei', form: 'comincia' }] } }],
        },
        {
          target: 'Roma è una città meravigliosa e piena di storia in ogni angolo.',
          en: 'Rome is a wonderful city full of history in every corner.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a1_01_la_mia_giornata_a_roma',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Present Tense & Routine',
      titleTarget: 'La mia giornata a Roma',
      titleEn: 'My Day in Rome',
      summary: 'A simple, engaging beginner story describing a morning routine in historic Rome, practicing present tense regular verbs and daily vocabulary.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Rome wakes up at the coffee bar. Rather than sitting at home, most Romans start their day with a quick standing espresso and a pastry at their local neighborhood bar.',
        'Piazza Navona was built over the ancient Stadium of Domitian and preserves the shape of the Roman athletics arena beneath its baroque fountains.',
      ],
      grammarSpotlightTitle: 'First Person Present Tense (-o endings)',
      grammarSpotlightParagraphs: [
        'Notice how first-person present verbs in Italian consistently end with the vowel -o: mi sveglio, apro, scendo, vado, saluto, ordino, cammino.',
        'Subject pronouns like "io" are usually omitted in natural Italian because the verb ending already makes the subject crystal clear.',
      ],
      grammarExamples: [
        { form: 'scendo in strada', explanation: 'io scendo (scendere): I go down / descend' },
        { form: 'vado al bar', explanation: 'irregular present of andare: io vado' },
        { form: 'cammino piano', explanation: 'camminare + adverb piano (slowly)' },
      ],
      vocabulary: [
        { term: 'il bar', pos: 'noun (m.)', meaning: 'café / coffee shop', usageNote: 'Where Italians drink morning espresso.' },
        { term: 'il cornetto', pos: 'noun (m.)', meaning: 'Italian breakfast croissant', usageNote: 'Often filled with cream, jam, or chocolate.' },
        { term: 'la finestra', pos: 'noun (f.)', meaning: 'window', usageNote: 'Plural: le finestre.' },
        { term: 'i tetti', pos: 'noun (m. pl.)', meaning: 'roofs', usageNote: 'Singular: il tetto.' },
        { term: 'piano', pos: 'adverb', meaning: 'slowly / gently', usageNote: 'Opposite of forte or veloce.' },
      ],
      comprehensionCheck: [
        { question: 'A che ora si sveglia il protagonista?', answer: 'Si sveglia alle sette di mattina.' },
        { question: 'Che cosa ordina al bar?', answer: 'Ordina un espresso e un cornetto caldo.' },
      ],
    },
  },

  // 2. A1 - Al mercato di San Lorenzo
  {
    filename: 'it_a1_02_al_mercato_di_firenze.json',
    story: {
      title_target: 'Al mercato di San Lorenzo',
      title_en: 'At the San Lorenzo Market',
      contentType: 'story',
      _meta: {
        prompt: 'Buying fresh food at the market in Florence',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Present Tense',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Oggi vado al mercato centrale di San Lorenzo a Firenze per fare la spesa.',
          en: 'Today I go to the central market of San Lorenzo in Florence to do the grocery shopping.',
          verbs: [{ infinitive: 'andare', translation: 'to go', conjugations: { present: [{ person: 'io', form: 'vado' }] } }, { infinitive: 'fare', translation: 'to do / make', conjugations: { present: [{ person: 'io', form: 'faccio' }] } }],
        },
        {
          target: 'I banchi dei venditori sono pieni di pomodori rossi, formaggio fresco e pane toscano.',
          en: 'The sellers\' stalls are full of red tomatoes, fresh cheese, and Tuscan bread.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'loro', form: 'sono' }] } }],
        },
        {
          target: 'Chiedo al fruttivendolo: "Quanto costano questi pomodori maturi al chilo?"',
          en: 'I ask the greengrocer: "How much do these ripe tomatoes cost per kilo?"',
          verbs: [{ infinitive: 'chiedere', translation: 'to ask', conjugations: { present: [{ person: 'io', form: 'chiedo' }] } }, { infinitive: 'costare', translation: 'to cost', conjugations: { present: [{ person: 'loro', form: 'costano' }] } }],
        },
        {
          target: 'Lui risponde con gentilezza: "Costano solo due euro e cinquanta centesimi."',
          en: 'He answers with kindness: "They cost only two euros and fifty cents."',
          verbs: [{ infinitive: 'rispondere', translation: 'to answer', conjugations: { present: [{ person: 'lui/lei', form: 'risponde' }] } }],
        },
        {
          target: 'Compro anche del buon basilico profumato per preparare una pasta gustosa.',
          en: 'I also buy some good fragrant basil to prepare a tasty pasta.',
          verbs: [{ infinitive: 'comprare', translation: 'to buy', conjugations: { present: [{ person: 'io', form: 'compro' }] } }, { infinitive: 'preparare', translation: 'to prepare', conjugations: { present: [{ person: 'io', form: 'preparo' }] } }],
        },
        {
          target: 'Pago alla cassa, ringrazio con calore e torno a casa contento.',
          en: 'I pay at the register, thank with warmth, and return home happy.',
          verbs: [{ infinitive: 'pagare', translation: 'to pay', conjugations: { present: [{ person: 'io', form: 'pago' }] } }, { infinitive: 'ringraziare', translation: 'to thank', conjugations: { present: [{ person: 'io', form: 'ringrazio' }] } }, { infinitive: 'tornare', translation: 'to return', conjugations: { present: [{ person: 'io', form: 'torno' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a1_02_al_mercato_di_firenze',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Shopping & Asking Prices',
      titleTarget: 'Al mercato di San Lorenzo',
      titleEn: 'At the San Lorenzo Market',
      summary: 'Practice asking prices and buying fresh produce at Florence\'s historic central market using essential numbers and market phrases.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Mercato Centrale in the San Lorenzo district of Florence was designed by Giuseppe Mengoni, the same architect who built Milan\'s famous Galleria Vittorio Emanuele II.',
        'Traditional Tuscan bread ("pane toscano") is traditionally baked without salt ("sciocco"), a medieval tradition that pairs perfectly with salty Tuscan prosciutto and pecorino.',
      ],
      grammarSpotlightTitle: 'Asking Prices: Quanto costa vs. Quanto costano',
      grammarSpotlightParagraphs: [
        'Use "Quanto costa...?" when asking the price of a single singular item (e.g. "Quanto costa questo formaggio?").',
        'Use "Quanto costano...?" when asking about plural items (e.g. "Quanto costano questi pomodori?").',
      ],
      grammarExamples: [
        { form: 'Quanto costano...?', explanation: '3rd person plural of costare for plural nouns' },
        { form: 'del buon basilico', explanation: 'partitive article del (some)' },
        { form: 'fare la spesa', explanation: 'idiomatic collocation meaning grocery shopping' },
      ],
      vocabulary: [
        { term: 'il mercato', pos: 'noun (m.)', meaning: 'market', usageNote: 'Mercato coperto = indoor market.' },
        { term: 'il pomodoro', pos: 'noun (m.)', meaning: 'tomato', usageNote: 'Plural: i pomodori.' },
        { term: 'il fruttivendolo', pos: 'noun (m.)', meaning: 'greengrocer', usageNote: 'Seller of fruit and vegetables.' },
        { term: 'il basilico', pos: 'noun (m.)', meaning: 'basil', usageNote: 'Essential herb in Italian cooking.' },
        { term: 'la cassa', pos: 'noun (f.)', meaning: 'cash register / checkout', usageNote: 'Pagare alla cassa = pay at the till.' },
      ],
      comprehensionCheck: [
        { question: 'Quanto costano i pomodori al chilo?', answer: 'Costano due euro e cinquanta centesimi al chilo.' },
        { question: 'Cosa compra il protagonista oltre ai pomodori?', answer: 'Compra anche del basilico profumato.' },
      ],
    },
  },

  // 3. A1 - La mia famiglia a Napoli
  {
    filename: 'it_a1_03_la_mia_famiglia_a_napoli.json',
    story: {
      title_target: 'La mia famiglia a Napoli',
      title_en: 'My Family in Naples',
      contentType: 'story',
      _meta: {
        prompt: 'Describing family members and professions in Naples',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Present Tense',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Mi chiamo Sofia e vivo con la mia famiglia in una grande casa a Napoli.',
          en: 'My name is Sofia and I live with my family in a big house in Naples.',
          verbs: [{ infinitive: 'chiamarsi', translation: 'to be named', conjugations: { present: [{ person: 'io', form: 'mi chiamo' }] } }, { infinitive: 'vivere', translation: 'to live', conjugations: { present: [{ person: 'io', form: 'vivo' }] } }],
        },
        {
          target: 'Mio padre si chiama Antonio ed è un professore di storia appassionato.',
          en: 'My father is named Antonio and is a passionate history teacher.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è' }] } }],
        },
        {
          target: 'Mia madre si chiama Elena e lavora come medico in un ospedale vicino al mare.',
          en: 'My mother is named Elena and works as a doctor in a hospital near the sea.',
          verbs: [{ infinitive: 'lavorare', translation: 'to work', conjugations: { present: [{ person: 'lui/lei', form: 'lavora' }] } }],
        },
        {
          target: 'Ho un fratello minore che si chiama Marco e ama giocare a calcio ogni giorno.',
          en: 'I have a younger brother named Marco who loves playing soccer every day.',
          verbs: [{ infinitive: 'avere', translation: 'to have', conjugations: { present: [{ person: 'io', form: 'ho' }] } }, { infinitive: 'amare', translation: 'to love', conjugations: { present: [{ person: 'lui/lei', form: 'ama' }] } }, { infinitive: 'giocare', translation: 'to play', conjugations: { present: [{ person: 'lui/lei', form: 'gioca' }] } }],
        },
        {
          target: 'La sera ceniamo tutti insieme a tavola e parliamo delle nostre giornate.',
          en: 'In the evening we all dine together at the table and talk about our days.',
          verbs: [{ infinitive: 'cenare', translation: 'to have dinner', conjugations: { present: [{ person: 'noi', form: 'ceniamo' }] } }, { infinitive: 'parlare', translation: 'to speak', conjugations: { present: [{ person: 'noi', form: 'parliamo' }] } }],
        },
        {
          target: 'La mia famiglia è molto affettuosa e unita nelle piccole cose quotidiane.',
          en: 'My family is very affectionate and close-knit in small everyday things.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a1_03_la_mia_famiglia_a_napoli',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Family & Possessive Pronouns',
      titleTarget: 'La mia famiglia a Napoli',
      titleEn: 'My Family in Naples',
      summary: 'Learn how to introduce family members, professions, and personal relationships in Italian without confusing possessive adjectives.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'In Southern Italy, shared family meals remain a sacred anchor of social life. Gathering around the table ("a tavola") is an event where everyone converses without rushing.',
        'Family ties often extend across multiple generations living in close quarters or sharing the same apartment building.',
      ],
      grammarSpotlightTitle: 'Possessives with Singular Family Members',
      grammarSpotlightParagraphs: [
        'In Italian, singular, unmodified family members drop the definite article: "mio padre" (not "il mio padre"), "mia madre" (not "la mia madre").',
        'However, if the family member is plural ("i miei fratelli") or modified by an adjective, the article returns ("la mia cara nonna").',
      ],
      grammarExamples: [
        { form: 'mio padre', explanation: 'singular family member: no article needed' },
        { form: 'mia madre', explanation: 'singular family member: no article needed' },
        { form: 'la mia famiglia', explanation: 'famiglia is a collective noun, so it keeps the article la' },
      ],
      vocabulary: [
        { term: 'il padre', pos: 'noun (m.)', meaning: 'father', usageNote: 'Informal: il papà.' },
        { term: 'la madre', pos: 'noun (f.)', meaning: 'mother', usageNote: 'Informal: la mamma.' },
        { term: 'il fratello', pos: 'noun (m.)', meaning: 'brother', usageNote: 'Fratello minore = younger brother.' },
        { term: 'cenare', pos: 'verb', meaning: 'to have dinner', usageNote: 'Specific Italian verb for the evening meal.' },
        { term: 'unita', pos: 'adj. (f.)', meaning: 'close-knit / united', usageNote: 'Used for tight families.' },
      ],
      comprehensionCheck: [
        { question: 'Che lavoro fa il padre di Sofia?', answer: 'È un professore di storia.' },
        { question: 'Cosa ama fare il fratello minore?', answer: 'Ama giocare a calcio ogni giorno.' },
      ],
    },
  },

  // 4. A1 - La colazione al bar centrale
  {
    filename: 'it_a1_04_la_colazione_al_bar.json',
    story: {
      title_target: 'La colazione al bar centrale',
      title_en: 'Breakfast at the Central Bar',
      contentType: 'discussion',
      _meta: {
        prompt: 'Morning ordering conversation at an Italian café',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Present Tense',
        length: '6',
        contentType: 'discussion',
        isFact: true,
      },
      sentences: [
        {
          speaker: 'A',
          target: 'Buongiorno! Vorrei un cappuccino ben caldo e un cornetto alla marmellata.',
          en: 'Good morning! I would like a nice hot cappuccino and an apricot jam croissant.',
          verbs: [{ infinitive: 'volere', translation: 'to want', conjugations: { present: [{ person: 'io', form: 'vorrei (conditional)' }] } }],
        },
        {
          speaker: 'B',
          target: 'Certamente! Preferisce il cornetto all\'albicocca o ai frutti di bosco?',
          en: 'Certainly! Do you prefer apricot or wild berry croissant?',
          verbs: [{ infinitive: 'preferire', translation: 'to prefer', conjugations: { present: [{ person: 'lui/lei (polite)', form: 'preferisce' }] } }],
        },
        {
          speaker: 'A',
          target: 'All\'albicocca, grazie mille, e con poco zucchero sopra se possibile.',
          en: 'Apricot, thanks very much, and with little sugar on top if possible.',
        },
        {
          speaker: 'B',
          target: 'Subito! Ecco a Lei il cappuccino con una bella schiuma soffice.',
          en: 'Right away! Here is your cappuccino with a lovely fluffy foam.',
        },
        {
          speaker: 'A',
          target: 'Sembra delizioso. Posso pagare con la carta contactless o preferisce contanti?',
          en: 'It looks delicious. Can I pay with contactless card or do you prefer cash?',
          verbs: [{ infinitive: 'sembrare', translation: 'to seem', conjugations: { present: [{ person: 'lui/lei', form: 'sembra' }] } }, { infinitive: 'potere', translation: 'can / to be able', conjugations: { present: [{ person: 'io', form: 'posso' }] } }, { infinitive: 'pagare', translation: 'to pay', conjugations: { present: [{ person: 'io', form: 'pago' }] } }],
        },
        {
          speaker: 'B',
          target: 'La carta va benissimo. Sono due euro e ottanta centesimi in totale.',
          en: 'Card is great. It is two euros and eighty cents in total.',
          verbs: [{ infinitive: 'andare', translation: 'to go', conjugations: { present: [{ person: 'lui/lei', form: 'va' }] } }, { infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'loro', form: 'sono' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a1_04_la_colazione_al_bar',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intro (A1)',
      category: 'Dialogue',
      tenseFocus: 'Polite Requests & Café Language',
      titleTarget: 'La colazione al bar centrale',
      titleEn: 'Breakfast at the Central Bar',
      summary: 'Learn the real phrases Italians use when ordering morning breakfast at the bar counter, from cappuccino foam to payment methods.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Italians take coffee foam seriously. A properly frothed cappuccino has microfoam ("schiuma soffice") rather than dry large bubbles.',
        'Contactless payments ("pagamenti contactless") are now accepted by law at almost all Italian businesses, even for a single espresso.',
      ],
      grammarSpotlightTitle: 'Vorrei vs. Voglio & Preferisce',
      grammarSpotlightParagraphs: [
        'Always use "Vorrei..." (I would like) rather than "Voglio..." (I want) when ordering food or drinks in Italy. It conveys natural respect.',
        'Notice how the barista addresses the customer with the polite third-person form "Lei": "Preferisce...?" and "Ecco a Lei".',
      ],
      grammarExamples: [
        { form: 'Vorrei un cappuccino', explanation: 'polite conditional of volere' },
        { form: 'Preferisce...?', explanation: 'polite third-person formal of preferire (-isc- verb)' },
        { form: 'Ecco a Lei', explanation: 'formal presentation formula: "Here you are"' },
      ],
      vocabulary: [
        { term: 'la schiuma', pos: 'noun (f.)', meaning: 'foam / froth', usageNote: 'Crucial for a good cappuccino.' },
        { term: 'l\'albicocca', pos: 'noun (f.)', meaning: 'apricot', usageNote: 'Most popular Italian croissant jam filling.' },
        { term: 'contanti', pos: 'noun (m. pl.)', meaning: 'cash', usageNote: 'In contanti = in cash.' },
        { term: 'subito', pos: 'adverb', meaning: 'right away / immediately', usageNote: 'Common barista response.' },
        { term: 'in totale', pos: 'prep. phrase', meaning: 'in total', usageNote: 'Used when stating prices.' },
      ],
      comprehensionCheck: [
        { question: 'Quale tipo di cornetto sceglie il cliente?', answer: 'Sceglie un cornetto alla marmellata di albicocca.' },
        { question: 'Quanto costa la colazione in totale?', answer: 'Costa due euro e ottanta centesimi.' },
      ],
    },
  },

  // 5. A1 - Un sabato sera in pizzeria
  {
    filename: 'it_a1_05_un_sabato_in_pizzeria.json',
    story: {
      title_target: 'Un sabato sera in pizzeria',
      title_en: 'Saturday Evening at the Pizzeria',
      contentType: 'story',
      _meta: {
        prompt: 'Friends eating pizza on a Saturday night',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Present Tense',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Il sabato sera è il momento perfetto per mangiare una buona pizza con gli amici.',
          en: 'Saturday evening is the perfect moment to eat a good pizza with friends.',
          verbs: [{ infinitive: 'mangiare', translation: 'to eat', conjugations: { present: [{ person: 'io', form: 'mangio' }] } }],
        },
        {
          target: 'Entriamo nella pizzeria del quartiere dove il forno a legna è già molto caldo.',
          en: 'We enter the neighborhood pizzeria where the wood-fired oven is already very hot.',
          verbs: [{ infinitive: 'entrare', translation: 'to enter', conjugations: { present: [{ person: 'noi', form: 'entriamo' }] } }, { infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è' }] } }],
        },
        {
          target: 'Il cameriere ci accompagna a un tavolo vicino alla finestra e porta il menù.',
          en: 'The waiter accompanies us to a table near the window and brings the menu.',
          verbs: [{ infinitive: 'accompagnare', translation: 'to accompany', conjugations: { present: [{ person: 'lui/lei', form: 'accompagna' }] } }, { infinitive: 'portare', translation: 'to bring', conjugations: { present: [{ person: 'lui/lei', form: 'porta' }] } }],
        },
        {
          target: 'Io ordino una pizza Margherita tradizionale con mozzarella di bufala e basilico fresco.',
          en: 'I order a traditional Margherita pizza with buffalo mozzarella and fresh basil.',
          verbs: [{ infinitive: 'ordinare', translation: 'to order', conjugations: { present: [{ person: 'io', form: 'ordino' }] } }],
        },
        {
          target: 'I miei amici scelgono una pizza con verdure grigliate e una con funghi saporiti.',
          en: 'My friends choose one pizza with grilled vegetables and one with flavorful mushrooms.',
          verbs: [{ infinitive: 'scegliere', translation: 'to choose', conjugations: { present: [{ person: 'loro', form: 'scelgono' }] } }],
        },
        {
          target: 'Brindiamo con acqua frizzante e birra artigianale a una serata indimenticabile.',
          en: 'We toast with sparkling water and craft beer to an unforgettable evening.',
          verbs: [{ infinitive: 'brindare', translation: 'to toast', conjugations: { present: [{ person: 'noi', form: 'brindiamo' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a1_05_un_sabato_in_pizzeria',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Food & Group Dining',
      titleTarget: 'Un sabato sera in pizzeria',
      titleEn: 'Saturday Evening at the Pizzeria',
      summary: 'Explore vocabulary for pizza toppings, wood-fired ovens, and restaurant dining with friends on a lively Saturday night in Italy.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'In Italy, a pizza is almost always an individual meal rather than a large shared pie. Each diner orders their own whole pizza.',
        'A true traditional Neapolitan pizza must be baked in a wood-fired oven ("forno a legna") at around 450-480°C for only 60 to 90 seconds.',
      ],
      grammarSpotlightTitle: 'First Person Plural (-iamo endings)',
      grammarSpotlightParagraphs: [
        'Notice how first-person plural verbs in Italian always end in -iamo, regardless of verb conjugation (-are, -ere, -ire): entriamo, brindiamo, ordiniamo.',
        'The preposition "con" (with) combines with the plural definite article "gli": "con gli amici".',
      ],
      grammarExamples: [
        { form: 'entriamo', explanation: 'noi entriamo (entrare)' },
        { form: 'brindiamo', explanation: 'noi brindiamo (brindare a = to toast to)' },
        { form: 'con gli amici', explanation: 'preposition con + plural masculine article gli' },
      ],
      vocabulary: [
        { term: 'il forno a legna', pos: 'noun phrase', meaning: 'wood-fired oven', usageNote: 'Traditional oven for authentic Italian pizza.' },
        { term: 'il cameriere', pos: 'noun (m.)', meaning: 'waiter', usageNote: 'Feminine: la cameriera.' },
        { term: 'frizzante', pos: 'adj.', meaning: 'sparkling / fizzy', usageNote: 'Acqua frizzante vs. acqua naturale (still water).' },
        { term: 'i funghi', pos: 'noun (m. pl.)', meaning: 'mushrooms', usageNote: 'Singular: il fungo.' },
        { term: 'brindare', pos: 'verb', meaning: 'to toast / clink glasses', usageNote: 'Used with "a": brindare a un compleanno.' },
      ],
      comprehensionCheck: [
        { question: 'Quale pizza ordina il protagonista?', answer: 'Ordina una pizza Margherita con mozzarella di bufala e basilico.' },
        { question: 'Come viene cotta la pizza nella pizzeria?', answer: 'Viene cotta in un forno a legna molto caldo.' },
      ],
    },
  },

  // 6. A1 - La mia casa a Milano
  {
    filename: 'it_a1_06_la_mia_casa_a_milano.json',
    story: {
      title_target: 'La mia casa a Milano',
      title_en: 'My Home in Milan',
      contentType: 'story',
      _meta: {
        prompt: 'Describing an apartment and furniture in Milan',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Present Tense',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Il mio appartamento si trova al terzo piano di un palazzo moderno a Milano.',
          en: 'My apartment is located on the third floor of a modern building in Milan.',
          verbs: [{ infinitive: 'trovarsi', translation: 'to be located', conjugations: { present: [{ person: 'lui/lei', form: 'si trova' }] } }],
        },
        {
          target: 'Il soggiorno è luminoso grazie a una grande porta che porta sul balcone.',
          en: 'The living room is bright thanks to a large door that leads onto the balcony.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è' }] } }, { infinitive: 'portare', translation: 'to lead / carry', conjugations: { present: [{ person: 'lui/lei', form: 'porta' }] } }],
        },
        {
          target: 'In salotto c\'è un comodo divano grigio davanti a una libreria piena di romanzi.',
          en: 'In the living room there is a comfortable gray sofa in front of a bookcase full of novels.',
          verbs: [{ infinitive: 'esserci', translation: 'there to be', conjugations: { present: [{ person: 'sing.', form: 'c\'è' }] } }],
        },
        {
          target: 'La cucina è piccola ma ha tutto il necessario per cucinare ottimi piatti.',
          en: 'The kitchen is small but has everything necessary to cook great dishes.',
          verbs: [{ infinitive: 'avere', translation: 'to have', conjugations: { present: [{ person: 'lui/lei', form: 'ha' }] } }, { infinitive: 'cucinare', translation: 'to cook', conjugations: { present: [{ person: 'io', form: 'cucino' }] } }],
        },
        {
          target: 'Nella camera da letto c\'è un letto matrimoniale con due cuscini morbidi.',
          en: 'In the bedroom there is a double bed with two soft pillows.',
          verbs: [{ infinitive: 'esserci', translation: 'there to be', conjugations: { present: [{ person: 'sing.', form: 'c\'è' }] } }],
        },
        {
          target: 'Amo la mia casa perché è accogliente e silenziosa dopo una giornata intensa.',
          en: 'I love my home because it is welcoming and quiet after a busy day.',
          verbs: [{ infinitive: 'amare', translation: 'to love', conjugations: { present: [{ person: 'io', form: 'amo' }] } }, { infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a1_06_la_mia_casa_a_milano',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'House & Prepositions of Place',
      titleTarget: 'La mia casa a Milano',
      titleEn: 'My Home in Milan',
      summary: 'Master room names, furniture, and location prepositions (in, su, davanti a) through a tour of a contemporary Milanese apartment.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Apartment living is the standard in Italian metropolitan centers like Milan and Rome. Italian floor numbering starts with the ground floor ("piano terra"), so the "primo piano" is what Americans call the second floor.',
        'A balcony ("il balcone") is prized in Italian cities as a private spot to grow basil and flowers and enjoy fresh air.',
      ],
      grammarSpotlightTitle: 'C\'è vs. Ci sono (There is / There are)',
      grammarSpotlightParagraphs: [
        'Use "c\'è" (contraction of ci è) when indicating that one singular object or person exists: "c\'è un divano".',
        'Use "ci sono" when indicating that two or more plural objects or people exist: "ci sono due cuscini".',
      ],
      grammarExamples: [
        { form: 'c\'è un comodo divano', explanation: 'c\'è + singular noun' },
        { form: 'ci sono due cuscini', explanation: 'ci sono + plural noun' },
        { form: 'davanti a', explanation: 'compound preposition of place ("in front of")' },
      ],
      vocabulary: [
        { term: 'il soggiorno', pos: 'noun (m.)', meaning: 'living room / lounge', usageNote: 'Also called il salotto.' },
        { term: 'il balcone', pos: 'noun (m.)', meaning: 'balcony', usageNote: 'Sul balcone = on the balcony.' },
        { term: 'il divano', pos: 'noun (m.)', meaning: 'sofa / couch', usageNote: 'Un divano a due posti = two-seater sofa.' },
        { term: 'il cuscino', pos: 'noun (m.)', meaning: 'pillow / cushion', usageNote: 'Plural: i cuscini.' },
        { term: 'accogliente', pos: 'adj.', meaning: 'cozy / welcoming', usageNote: 'Used for both homes and hospitable people.' },
      ],
      comprehensionCheck: [
        { question: 'A quale piano si trova l\'appartamento?', answer: 'Si trova al terzo piano di un palazzo moderno.' },
        { question: 'Perché il soggiorno è molto luminoso?', answer: 'Perché ha una grande porta che porta sul balcone.' },
      ],
    },
  },

  // 7. A1 - I colori di Venezia
  {
    filename: 'it_a1_07_i_colori_di_venezia.json',
    story: {
      title_target: 'I colori di Venezia',
      title_en: 'The Colors of Venice',
      contentType: 'story',
      _meta: {
        prompt: 'Walking along the canals and bridges of Venice',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Present Tense',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Venezia è una città magica costruita sull\'acqua della laguna veneta.',
          en: 'Venice is a magical city built on the water of the Venetian lagoon.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è' }] } }],
        },
        {
          target: 'Non ci sono automobili nelle strade, ma solo barche e ponti di pietra.',
          en: 'There are no cars in the streets, but only boats and stone bridges.',
          verbs: [{ infinitive: 'esserci', translation: 'there to be', conjugations: { present: [{ person: 'plur.', form: 'ci sono' }] } }],
        },
        {
          target: 'Le gondole nere scivolano silenziose lungo i canali stretti e antichi.',
          en: 'The black gondolas glide silent along the narrow and ancient canals.',
          verbs: [{ infinitive: 'scivolare', translation: 'to glide / slide', conjugations: { present: [{ person: 'loro', form: 'scivolano' }] } }],
        },
        {
          target: 'I palazzi hanno facciate di marmo bianco, finestre eleganti e decorazioni dorate.',
          en: 'The palaces have white marble facades, elegant windows, and golden decorations.',
          verbs: [{ infinitive: 'avere', translation: 'to have', conjugations: { present: [{ person: 'loro', form: 'hanno' }] } }],
        },
        {
          target: 'Attraverso il ponte di Rialto e ammiro il riflesso del tramonto nell\'acqua.',
          en: 'I cross the Rialto Bridge and admire the reflection of the sunset in the water.',
          verbs: [{ infinitive: 'attraversare', translation: 'to cross', conjugations: { present: [{ person: 'io', form: 'attraverso' }] } }, { infinitive: 'ammirare', translation: 'to admire', conjugations: { present: [{ person: 'io', form: 'ammiro' }] } }],
        },
        {
          target: 'Ogni angolo di questa città sembra un dipinto vivo e indimenticabile.',
          en: 'Every corner of this city seems like a living and unforgettable painting.',
          verbs: [{ infinitive: 'sembrare', translation: 'to seem', conjugations: { present: [{ person: 'lui/lei', form: 'sembra' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a1_07_i_colori_di_venezia',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Adjective Agreement & Descriptions',
      titleTarget: 'I colori di Venezia',
      titleEn: 'The Colors of Venice',
      summary: 'Learn descriptive adjectives, gender and number agreement, and Venetian geography through an evocative canal walk.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'All official Venetian gondolas are painted black by ancient decree dating back to the 16th century, when sumptuary laws were enacted to prevent wealthy families from ostentatiously outdoing one another with extravagant boat decorations.',
        'The Rialto Bridge was the first permanent stone bridge built across the Grand Canal, completed in 1591.',
      ],
      grammarSpotlightTitle: 'Adjective Agreement in Gender and Number',
      grammarSpotlightParagraphs: [
        'In Italian, adjectives must agree in gender (masculine/feminine) and number (singular/plural) with the noun they describe.',
        'Observe: città magica (f. sing.), canali stretti (m. pl.), gondole nere (f. pl.), dipinto vivo (m. sing.).',
      ],
      grammarExamples: [
        { form: 'gondole nere', explanation: 'feminine plural noun + feminine plural adjective (-e ending)' },
        { form: 'canali stretti', explanation: 'masculine plural noun + masculine plural adjective (-i ending)' },
        { form: 'non ci sono', explanation: 'negative form of ci sono (there are not)' },
      ],
      vocabulary: [
        { term: 'la gondola', pos: 'noun (f.)', meaning: 'gondola', usageNote: 'Traditional flat-bottomed Venetian rowing boat.' },
        { term: 'il ponte', pos: 'noun (m.)', meaning: 'bridge', usageNote: 'Plural: i ponti (over 400 in Venice).' },
        { term: 'la laguna', pos: 'noun (f.)', meaning: 'lagoon', usageNote: 'The enclosed bay surrounding Venice.' },
        { term: 'il marmo', pos: 'noun (m.)', meaning: 'marble', usageNote: 'Used widely in Venetian palace architecture.' },
        { term: 'il tramonto', pos: 'noun (m.)', meaning: 'sunset', usageNote: 'Al tramonto = at sunset.' },
      ],
      comprehensionCheck: [
        { question: 'Ci sono automobili a Venezia?', answer: 'No, a Venezia non ci sono automobili, solo barche e ponti.' },
        { question: 'Di che colore sono le gondole tradizionali?', answer: 'Le gondole veneziane sono nere.' },
      ],
    },
  },

  // 8. A1 - Le quattro stagioni in Italia
  {
    filename: 'it_a1_08_le_quattro_stagioni.json',
    story: {
      title_target: 'Le quattro stagioni in Italia',
      title_en: 'The Four Seasons in Italy',
      contentType: 'story',
      _meta: {
        prompt: 'Weather and seasons across the Italian peninsula',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Present Tense',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'In primavera gli alberi fioriscono e le giornate diventano più lunghe e luminose.',
          en: 'In spring the trees bloom and the days become longer and brighter.',
          verbs: [{ infinitive: 'fiorire', translation: 'to bloom', conjugations: { present: [{ person: 'loro', form: 'fioriscono' }] } }, { infinitive: 'diventare', translation: 'to become', conjugations: { present: [{ person: 'loro', form: 'diventano' }] } }],
        },
        {
          target: 'In estate fa molto caldo in Sicilia e la gente cerca il fresco sulle spiagge dorate.',
          en: 'In summer it is very hot in Sicily and people seek the cool breeze on golden beaches.',
          verbs: [{ infinitive: 'fare', translation: 'to do / make', conjugations: { present: [{ person: 'lui/lei', form: 'fa caldo' }] } }, { infinitive: 'cercare', translation: 'to seek / look for', conjugations: { present: [{ person: 'lui/lei', form: 'cerca' }] } }],
        },
        {
          target: 'In autunno le foglie cambiano colore e nei boschi toscani si raccolgono funghi e castagne.',
          en: 'In autumn the leaves change color and in Tuscan woods mushrooms and chestnuts are gathered.',
          verbs: [{ infinitive: 'cambiare', translation: 'to change', conjugations: { present: [{ person: 'loro', form: 'cambiano' }] } }, { infinitive: 'raccogliere', translation: 'to gather', conjugations: { present: [{ person: 'loro', form: 'si raccolgono' }] } }],
        },
        {
          target: 'In inverno sulle Alpi nevica spesso e le montagne si coprono di un manto bianco.',
          en: 'In winter it often snows on the Alps and the mountains cover themselves with a white blanket.',
          verbs: [{ infinitive: 'nevicare', translation: 'to snow', conjugations: { present: [{ person: 'impers.', form: 'nevica' }] } }, { infinitive: 'coprirsi', translation: 'to cover oneself', conjugations: { present: [{ person: 'loro', form: 'si coprono' }] } }],
        },
        {
          target: 'Ogni stagione offre profumi, colori e cibi deliziosi da gustare.',
          en: 'Every season offers aromas, colors, and delicious foods to enjoy.',
          verbs: [{ infinitive: 'offrire', translation: 'to offer', conjugations: { present: [{ person: 'lui/lei', form: 'offre' }] } }, { infinitive: 'gustare', translation: 'to taste / enjoy', conjugations: { present: [{ person: 'io', form: 'gusto' }] } }],
        },
        {
          target: 'L\'Italia ha un clima vario che rende ogni viaggio interessante.',
          en: 'Italy has a varied climate that makes every journey interesting.',
          verbs: [{ infinitive: 'avere', translation: 'to have', conjugations: { present: [{ person: 'lui/lei', form: 'ha' }] } }, { infinitive: 'rendere', translation: 'to make / render', conjugations: { present: [{ person: 'lui/lei', form: 'rende' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a1_08_le_quattro_stagioni',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Weather & Seasons',
      titleTarget: 'Le quattro stagioni in Italia',
      titleEn: 'The Four Seasons in Italy',
      summary: 'Learn the seasons, weather idioms ("fa caldo", "nevica"), and seasonal Italian food vocabulary across Sicily, Tuscany, and the Alps.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Antonio Vivaldi composed his world-renowned violin concertos "Le quattro stagioni" in Venice in 1723, inspired by the seasonal shifts of the Italian countryside.',
        'Seasonal eating ("mangiare di stagione") is fundamental to Italian culinary identity: strawberries in spring, tomatoes in summer, chestnuts in autumn, and citrus in winter.',
      ],
      grammarSpotlightTitle: 'Weather Expressions with Fare & Impersonal Verbs',
      grammarSpotlightParagraphs: [
        'Italian expresses temperature using the verb fare: "fa caldo" (it is hot), "fa freddo" (it is cold), "fa bel tempo" (the weather is nice).',
        'Precipitation uses impersonal single verbs: "piove" (it rains), "nevica" (it snows).',
      ],
      grammarExamples: [
        { form: 'fa molto caldo', explanation: 'fare + noun caldo to express atmospheric heat' },
        { form: 'nevica spesso', explanation: 'impersonal verb nevicare' },
        { form: 'in primavera / in estate', explanation: 'preposition in + season names' },
      ],
      vocabulary: [
        { term: 'la primavera', pos: 'noun (f.)', meaning: 'spring', usageNote: 'In primavera = in spring.' },
        { term: 'l\'estate', pos: 'noun (f.)', meaning: 'summer', usageNote: 'In estate = in summer.' },
        { term: 'l\'autunno', pos: 'noun (m.)', meaning: 'autumn / fall', usageNote: 'In autunno = in autumn.' },
        { term: 'l\'inverno', pos: 'noun (m.)', meaning: 'winter', usageNote: 'In inverno = in winter.' },
        { term: 'la castagna', pos: 'noun (f.)', meaning: 'chestnut', usageNote: 'Roasted on winter streets as caldarroste.' },
      ],
      comprehensionCheck: [
        { question: 'Che tempo fa in Sicilia durante l\'estate?', answer: 'In Sicilia in estate fa molto caldo.' },
        { question: 'Cosa succede sulle Alpi in inverno?', answer: 'In inverno sulle Alpi nevica spesso e le montagne si coprono di neve.' },
      ],
    },
  },

  // 9. A2 - Un viaggio in treno per Bologna
  {
    filename: 'it_a2_09_viaggio_in_treno_bologna.json',
    story: {
      title_target: 'Un viaggio in treno per Bologna',
      title_en: 'A Train Journey to Bologna',
      contentType: 'story',
      _meta: {
        prompt: 'Taking a Frecciarossa high-speed train to Bologna',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Passato Prossimo & Travel',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Stamattina sono andato alla stazione di Milano Centrale per prendere il treno ad alta velocità.',
          en: 'This morning I went to Milan Central station to catch the high-speed train.',
          verbs: [{ infinitive: 'andare', translation: 'to go', conjugations: { present: [{ person: 'io', form: 'vado' }] } }],
        },
        {
          target: 'Ho acquistato il biglietto con l\'applicazione sul telefono e ho trovato subito il mio posto.',
          en: 'I purchased the ticket with the app on my phone and found my seat right away.',
          verbs: [{ infinitive: 'acquistare', translation: 'to purchase', conjugations: { present: [{ person: 'io', form: 'acquisto' }] } }, { infinitive: 'trovare', translation: 'to find', conjugations: { present: [{ person: 'io', form: 'trovo' }] } }],
        },
        {
          target: 'Il Frecciarossa è partito con perfetta puntualità dal binario numero sette.',
          en: 'The Frecciarossa departed with perfect punctuality from platform number seven.',
          verbs: [{ infinitive: 'partire', translation: 'to depart', conjugations: { present: [{ person: 'lui/lei', form: 'parte' }] } }],
        },
        {
          target: 'Durante il viaggio ho guardato la campagna della pianura padana e ho letto una guida turistica.',
          en: 'During the trip I looked at the Po Valley countryside and read a travel guidebook.',
          verbs: [{ infinitive: 'guardare', translation: 'to look at', conjugations: { present: [{ person: 'io', form: 'guardo' }] } }, { infinitive: 'leggere', translation: 'to read', conjugations: { present: [{ person: 'io', form: 'leggo' }] } }],
        },
        {
          target: 'In meno di un\'ora sono arrivato alla stazione sotterranea di Bologna Centrale.',
          en: 'In less than an hour I arrived at the underground station of Bologna Central.',
          verbs: [{ infinitive: 'arrivare', translation: 'to arrive', conjugations: { present: [{ person: 'io', form: 'arrivo' }] } }],
        },
        {
          target: 'Sono uscito dalla stazione pronto per scoprire i famosi portici e assaggiare i tortellini.',
          en: 'I came out of the station ready to discover the famous porticoes and taste the tortellini.',
          verbs: [{ infinitive: 'uscire', translation: 'to exit / go out', conjugations: { present: [{ person: 'io', form: 'esco' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a2_09_viaggio_in_treno_bologna',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Passato Prossimo with Essere vs. Avere',
      titleTarget: 'Un viaggio in treno per Bologna',
      titleEn: 'A Train Journey to Bologna',
      summary: 'Practice past tense verbs of movement with essere (sono andato, è partito, sono arrivato) versus transitive verbs with avere on Italy\'s high-speed rail.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'Italy\'s high-speed rail network ("alta velocità") connects Milan, Bologna, Florence, Rome, and Naples in record time, transforming Bologna into a major transit hub just 60 minutes from Milan.',
        'Bologna is known as "La Grassa" (The Fat One, for its cuisine), "La Dotta" (The Learned One, for its 1088 AD university), and "La Rossa" (The Red One, for its terracotta rooftops).',
      ],
      grammarSpotlightTitle: 'Auxiliary Verbs: Essere vs. Avere in Passato Prossimo',
      grammarSpotlightParagraphs: [
        'Verbs of movement and state of being take "essere" as their auxiliary: sono andato, è partito, sono arrivato, sono uscito. The past participle agrees in gender and number with the subject (e.g. sono andata if female).',
        'Transitive verbs taking a direct object take "avere": ho acquistato, ho trovato, ho guardato, ho letto.',
      ],
      grammarExamples: [
        { form: 'sono andato / andata', explanation: 'movement verb andare takes essere; participle agrees with subject' },
        { form: 'ho acquistato', explanation: 'transitive verb acquistare takes avere' },
        { form: 'è partito', explanation: 'intransitive departure verb partire takes essere' },
      ],
      vocabulary: [
        { term: 'il binario', pos: 'noun (m.)', meaning: 'train platform / track', usageNote: 'Binario 7 = Platform 7.' },
        { term: 'il biglietto', pos: 'noun (m.)', meaning: 'ticket', usageNote: 'Biglietto di andata e ritorno = round-trip ticket.' },
        { term: 'l\'alta velocità', pos: 'noun phrase', meaning: 'high-speed rail (Frecciarossa/Italo)', usageNote: 'Abbreviated AV.' },
        { term: 'la puntualità', pos: 'noun (f.)', meaning: 'punctuality', usageNote: 'In orario = on time.' },
        { term: 'il portico', pos: 'noun (m.)', meaning: 'portico / covered arcade', usageNote: 'Plural: i portici (Bologna has 38 km of UNESCO-listed porticoes).' },
      ],
      comprehensionCheck: [
        { question: 'Quanto tempo dura il viaggio da Milano a Bologna col Frecciarossa?', answer: 'Dura meno di un\'ora.' },
        { question: 'Perché i verbi "andare", "partire" e "arrivare" usano l\'ausiliare essere?', answer: 'Perché sono verbi intransitivi di movimento.' },
      ],
    },
  },

  // 10. A2 - La spesa del sabato mattina
  {
    filename: 'it_a2_10_la_spesa_del_sabato_mattina.json',
    story: {
      title_target: 'La spesa del sabato mattina',
      title_en: 'Saturday Morning Grocery Shopping',
      contentType: 'story',
      _meta: {
        prompt: 'Buying groceries and deli items at the alimentari',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Present & Quantities',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Il sabato mattina vado sempre alla bottega sotto casa per comprare prodotti freschi.',
          en: 'On Saturday morning I always go to the little grocery shop downstairs to buy fresh products.',
          verbs: [{ infinitive: 'andare', translation: 'to go', conjugations: { present: [{ person: 'io', form: 'vado' }] } }],
        },
        {
          target: 'Al banco della gastronomia chiedo due etti di prosciutto crudo di Parma tagliato sottile.',
          en: 'At the deli counter I ask for two hundred grams of Parma prosciutto sliced thin.',
          verbs: [{ infinitive: 'chiedere', translation: 'to ask', conjugations: { present: [{ person: 'io', form: 'chiedo' }] } }],
        },
        {
          target: 'La signora Maria pesa con precisione un pezzo di parmigiano reggiano stagionato ventiquattro mesi.',
          en: 'Signora Maria precisely weighs a piece of Parmigiano Reggiano aged twenty-four months.',
          verbs: [{ infinitive: 'pesare', translation: 'to weigh', conjugations: { present: [{ person: 'lui/lei', form: 'pesa' }] } }],
        },
        {
          target: 'Aggiungo anche mezzo chilo di pasta artigianale e una bottiglia di olio extravergine d\'oliva.',
          en: 'I also add half a kilo of artisanal pasta and a bottle of extra virgin olive oil.',
          verbs: [{ infinitive: 'aggiungere', translation: 'to add', conjugations: { present: [{ person: 'io', form: 'aggiungo' }] } }],
        },
        {
          target: 'I profumi della bottega ricordano le tradizioni genuine della cucina italiana di famiglia.',
          en: 'The scents of the shop recall the wholesome traditions of family Italian cooking.',
          verbs: [{ infinitive: 'ricordare', translation: 'to recall / remember', conjugations: { present: [{ person: 'loro', form: 'ricordano' }] } }],
        },
        {
          target: 'Torno a casa con la borsa piena e la soddisfazione di aver scelto ingredienti di qualità.',
          en: 'I return home with a full bag and the satisfaction of having chosen quality ingredients.',
          verbs: [{ infinitive: 'tornare', translation: 'to return', conjugations: { present: [{ person: 'io', form: 'torno' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a2_10_la_spesa_del_sabato_mattina',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Food Quantities & Weights',
      titleTarget: 'La spesa del sabato mattina',
      titleEn: 'Saturday Morning Grocery Shopping',
      summary: 'Learn how Italians order meats, cheeses, and staple groceries using the metric weight system (etto, chilo) and deli counter vocabulary.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'In Italy, an "etto" (short for ettogrammo) is 100 grams. Asking for "due etti di prosciutto" (200 grams) is standard across every salumeria.',
        'Parmigiano Reggiano has strict European Protected Designation of Origin (DOP) regulations: the rind must display the dotted stamp and age (18, 24, or 36 months).',
      ],
      grammarSpotlightTitle: 'Weights and Measures in Italian Shopping',
      grammarSpotlightParagraphs: [
        'Expressions of quantity in Italian are followed by the preposition "di": un etto di prosciutto, mezzo chilo di pasta, una bottiglia di olio.',
        'Notice how adjectives follow the noun: "parmigiano stagionato", "pasta artigianale", "olio extravergine".',
      ],
      grammarExamples: [
        { form: 'due etti di prosciutto', explanation: 'etto = 100g, due etti = 200g + di' },
        { form: 'mezzo chilo di...', explanation: 'mezzo chilo = 500 grams + di' },
        { form: 'tagliato sottile', explanation: 'participle as adverb: sliced thinly' },
      ],
      vocabulary: [
        { term: 'l\'etto', pos: 'noun (m.)', meaning: '100 grams', usageNote: 'Universal Italian unit for sliced cured meats and cheese.' },
        { term: 'la bottega', pos: 'noun (f.)', meaning: 'traditional small shop', usageNote: 'Bottega di quartiere = neighborhood shop.' },
        { term: 'il prosciutto crudo', pos: 'noun (m.)', meaning: 'cured raw ham (Prosciutto)', usageNote: 'Contrasts with prosciutto cotto (cooked ham).' },
        { term: 'stagionato', pos: 'adj.', meaning: 'aged / matured', usageNote: 'Applied to cheeses and cured meats.' },
        { term: 'l\'olio extravergine', pos: 'noun (m.)', meaning: 'extra virgin olive oil', usageNote: 'High-quality cold-pressed olive oil.' },
      ],
      comprehensionCheck: [
        { question: 'Che cos\'è un "etto" in Italia?', answer: 'È un\'unità di misura pari a 100 grammi.' },
        { question: 'Quanto è stagionato il parmigiano comprato dal protagonista?', answer: 'È stagionato ventiquattro mesi.' },
      ],
    },
  },

  // 11. A2 - Chiedere la strada a Torino
  {
    filename: 'it_a2_11_chiedere_la_strada_a_torino.json',
    story: {
      title_target: 'Chiedere la strada a Torino',
      title_en: 'Asking Directions in Turin',
      contentType: 'discussion',
      _meta: {
        prompt: 'Dialogue asking directions to the Mole Antonelliana in Turin',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Formal Imperative & Directions',
        length: '6',
        contentType: 'discussion',
        isFact: true,
      },
      sentences: [
        {
          speaker: 'A',
          target: 'Mi scusi, buongiorno! Saprebbe indicarmi la strada per raggiungere la Mole Antonelliana?',
          en: 'Excuse me, good morning! Would you be able to point out the way to reach the Mole Antonelliana?',
          verbs: [{ infinitive: 'sapere', translation: 'to know', conjugations: { present: [{ person: 'lui/lei (polite)', form: 'saprebbe (cond.)' }] } }, { infinitive: 'raggiungere', translation: 'to reach', conjugations: { present: [{ person: 'io', form: 'raggiungo' }] } }],
        },
        {
          speaker: 'B',
          target: 'Certamente! Non è lontano da qui. Vada dritto lungo questa via pedonale fino al semaforo.',
          en: 'Certainly! It is not far from here. Go straight along this pedestrian street until the traffic light.',
          verbs: [{ infinitive: 'andare', translation: 'to go', conjugations: { present: [{ person: 'Lei (polite imp.)', form: 'vada' }] } }],
        },
        {
          speaker: 'A',
          target: 'Perfetto, e poi al semaforo devo girare a destra o a sinistra?',
          en: 'Perfect, and then at the traffic light must I turn right or left?',
          verbs: [{ infinitive: 'dovere', translation: 'must / have to', conjugations: { present: [{ person: 'io', form: 'devo' }] } }, { infinitive: 'girare', translation: 'to turn', conjugations: { present: [{ person: 'io', form: 'giro' }] } }],
        },
        {
          speaker: 'B',
          target: 'Al semaforo giri a destra in Via Montebello e continui a camminare per circa duecento metri.',
          en: 'At the traffic light turn right into Via Montebello and keep walking for about two hundred meters.',
          verbs: [{ infinitive: 'girare', translation: 'to turn', conjugations: { present: [{ person: 'Lei (polite imp.)', form: 'giri' }] } }, { infinitive: 'continuare', translation: 'to continue', conjugations: { present: [{ person: 'Lei (polite imp.)', form: 'continui' }] } }],
        },
        {
          speaker: 'A',
          target: 'Si vede facilmente l\'alta cupola dell\'edificio da quella via?',
          en: 'Can the tall dome of the building be easily seen from that street?',
          verbs: [{ infinitive: 'vedere', translation: 'to see', conjugations: { present: [{ person: 'impers.', form: 'si vede' }] } }],
        },
        {
          speaker: 'B',
          target: 'Sì, la vedrà subito svettare verso il cielo. È la sede del celebre Museo Nazionale del Cinema!',
          en: 'Yes, you will see it right away soaring toward the sky. It is the home of the famous National Cinema Museum!',
          verbs: [{ infinitive: 'vedere', translation: 'to see', conjugations: { present: [{ person: 'Lei (future)', form: 'vedrà' }] } }, { infinitive: 'svettare', translation: 'to soar / tower', conjugations: { present: [{ person: 'lui/lei', form: 'svetta' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a2_11_chiedere_la_strada_a_torino',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Beginner (A2)',
      category: 'Dialogue',
      tenseFocus: 'Formal Directions & Street Navigation',
      titleTarget: 'Chiedere la strada a Torino',
      titleEn: 'Asking Directions in Turin',
      summary: 'Learn polite formal directions in Italian (vada dritto, giri a destra, continui) while navigating toward Turin\'s iconic Mole Antonelliana.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'The Mole Antonelliana was designed by architect Alessandro Antonelli in 1863 as a synagogue, but was acquired by the city of Turin and now houses the National Cinema Museum.',
        'Turin features an orthogonal grid layout inherited from its ancient Roman military camp roots (Julia Augusta Taurinorum), making navigation remarkably straightforward compared to winding medieval towns.',
      ],
      grammarSpotlightTitle: 'Formal Imperative for Directions (Lei form)',
      grammarSpotlightParagraphs: [
        'When giving polite directions to a stranger, Italian uses the subjunctive-based formal imperative for the Lei form.',
        'Verbs in -are end in -i: "giri a destra" (turn right), "continui dritto" (continue straight). Verbs in -ere and -ire end in -a: "vada" (go), "prenda" (take).',
      ],
      grammarExamples: [
        { form: 'vada dritto', explanation: 'formal imperative of andare: go straight' },
        { form: 'giri a destra', explanation: 'formal imperative of girare: turn right' },
        { form: 'fino al semaforo', explanation: 'fino a + il semaforo: until the traffic light' },
      ],
      vocabulary: [
        { term: 'il semaforo', pos: 'noun (m.)', meaning: 'traffic light', usageNote: 'Al semaforo = at the traffic light.' },
        { term: 'dritto', pos: 'adverb', meaning: 'straight ahead', usageNote: 'Andare dritto = go straight.' },
        { term: 'la via pedonale', pos: 'noun phrase', meaning: 'pedestrian street', usageNote: 'Streets restricted to foot traffic.' },
        { term: 'svettare', pos: 'verb', meaning: 'to soar / tower over', usageNote: 'Used for towers, spires, and mountain peaks.' },
        { term: 'la sede', pos: 'noun (f.)', meaning: 'headquarters / home / venue', usageNote: 'La sede del museo = the home of the museum.' },
      ],
      comprehensionCheck: [
        { question: 'Che cosa ospita oggi la Mole Antonelliana a Torino?', answer: 'Ospita la sede del celebre Museo Nazionale del Cinema.' },
        { question: 'Come si dice formalmente "Turn right" in italiano?', answer: 'Si dice "Giri a destra".' },
      ],
    },
  },

  // 12. A2 - Il tiramisù della domenica
  {
    filename: 'it_a2_12_la_ricetta_del_tiramisu.json',
    story: {
      title_target: 'Il tiramisù della domenica',
      title_en: 'Sunday Tiramisu Recipe',
      contentType: 'story',
      _meta: {
        prompt: 'Preparing homemade tiramisu for Sunday family lunch',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Present & Recipe Instructions',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'La domenica mattina preparo il dolce preferito di tutta la mia famiglia: il tiramisù tradizionale.',
          en: 'On Sunday morning I prepare the favorite dessert of my whole family: traditional tiramisu.',
          verbs: [{ infinitive: 'preparare', translation: 'to prepare', conjugations: { present: [{ person: 'io', form: 'preparo' }] } }],
        },
        {
          target: 'Prima preparo una moka grande di caffè forte e lo lascio raffreddare in una ciotola.',
          en: 'First I prepare a large moka pot of strong coffee and let it cool down in a bowl.',
          verbs: [{ infinitive: 'lasciare', translation: 'to leave / let', conjugations: { present: [{ person: 'io', form: 'lascio' }] } }, { infinitive: 'raffreddare', translation: 'to cool down', conjugations: { present: [{ person: 'lui/lei', form: 'raffredda' }] } }],
        },
        {
          target: 'In una terrina lavoro i tuorli delle uova con lo zucchero fino a ottenere una crema chiara.',
          en: 'In an earthenware bowl I work the egg yolks with sugar until obtaining a pale cream.',
          verbs: [{ infinitive: 'lavorare', translation: 'to work / beat', conjugations: { present: [{ person: 'io', form: 'lavoro' }] } }, { infinitive: 'ottenere', translation: 'to obtain', conjugations: { present: [{ person: 'io', form: 'ottengo' }] } }],
        },
        {
          target: 'Incorporo il mascarpone morbido e mescolo con delicatezza dal basso verso l\'alto.',
          en: 'I fold in the soft mascarpone and stir gently from bottom to top.',
          verbs: [{ infinitive: 'incorporare', translation: 'to fold in / incorporate', conjugations: { present: [{ person: 'io', form: 'incorporo' }] } }, { infinitive: 'mescolare', translation: 'to stir / mix', conjugations: { present: [{ person: 'io', form: 'mescolo' }] } }],
        },
        {
          target: 'Immergo rapidamente i savoiardi nel caffè amaro e creo gli strati nella pirofila di vetro.',
          en: 'I quickly dip the ladyfingers into the unsweetened coffee and create the layers in the glass dish.',
          verbs: [{ infinitive: 'immergere', translation: 'to dip / immerse', conjugations: { present: [{ person: 'io', form: 'immergo' }] } }, { infinitive: 'creare', translation: 'to create', conjugations: { present: [{ person: 'io', form: 'creo' }] } }],
        },
        {
          target: 'Spolvero con cacao amaro prima di servire questo capolavoro della pasticceria veneta.',
          en: 'I dust with unsweetened cocoa powder before serving this masterpiece of Venetian pastry.',
          verbs: [{ infinitive: 'spolverare', translation: 'to dust / sprinkle', conjugations: { present: [{ person: 'io', form: 'spolvero' }] } }, { infinitive: 'servire', translation: 'to serve', conjugations: { present: [{ person: 'io', form: 'servo' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a2_12_la_ricetta_del_tiramisu',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Culinary Verbs & Sequential Adverbs',
      titleTarget: 'Il tiramisù della domenica',
      titleEn: 'Sunday Tiramisu Recipe',
      summary: 'Learn sequential cooking verbs (lavorare, incorporare, immergere, spolverare) through Italy\'s most beloved dessert from Treviso.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'Tiramisù originated in Treviso in the Veneto region during the 1960s. The name literally translates to "pick me up" or "pull me up," referring to the energy provided by espresso and eggs.',
        'Authentic Italian tiramisu uses savoiardi (ladyfingers) and never whipped cream: the rich texture comes exclusively from fresh mascarpone and whipped eggs.',
      ],
      grammarSpotlightTitle: 'Direct Object Pronouns in Recipe Steps',
      grammarSpotlightParagraphs: [
        'Notice how the pronoun "lo" replaces masculine singular nouns: "preparo il caffè e lo lascio raffreddare" (I prepare the coffee and let it cool).',
        'Sequential markers organize instructions: prima (first), poi (then), prima di + infinitive (before doing).',
      ],
      grammarExamples: [
        { form: 'lo lascio raffreddare', explanation: 'direct object pronoun lo (it) precedes the verb lascio' },
        { form: 'dal basso verso l\'alto', explanation: 'direction phrase: from the bottom towards the top' },
        { form: 'prima di servire', explanation: 'prima di + infinitive: before serving' },
      ],
      vocabulary: [
        { term: 'i savoiardi', pos: 'noun (m. pl.)', meaning: 'ladyfinger biscuits', usageNote: 'Porous sweet biscuits originating in Savoy.' },
        { term: 'il tuorlo', pos: 'noun (m.)', meaning: 'egg yolk', usageNote: 'Contrasts with l\'albume (egg white).' },
        { term: 'la pirofila', pos: 'noun (f.)', meaning: 'baking dish / casserole dish', usageNote: 'Ovenproof glass or ceramic dish.' },
        { term: 'il cacao amaro', pos: 'noun phrase', meaning: 'unsweetened cocoa powder', usageNote: 'Dusted over the top layer.' },
        { term: 'lo strato', pos: 'noun (m.)', meaning: 'layer', usageNote: 'A strati = in layers.' },
      ],
      comprehensionCheck: [
        { question: 'Da quale regione italiana proviene la ricetta originale del tiramisù?', answer: 'Proviene dalla regione del Veneto, in particolare da Treviso.' },
        { question: 'Perché il caffè deve essere freddo quando si immergono i savoiardi?', answer: 'Perché se il caffè fosse caldo, i savoiardi si scioglierebbero troppo in fretta.' },
      ],
    },
  },

  // 13. A2 - Una giornata al mare a Rimini
  {
    filename: 'it_a2_13_una_giornata_al_mare_a_rimini.json',
    story: {
      title_target: 'Una giornata al mare a Rimini',
      title_en: 'A Beach Day in Rimini',
      contentType: 'story',
      _meta: {
        prompt: 'Spending a summer day at an Italian beach resort in Romagna',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Reflexive Verbs & Past Events',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'L\'estate scorsa siamo andati in Romagna per trascorrere qualche giorno di vacanza a Rimini.',
          en: 'Last summer we went to Romagna to spend a few vacation days in Rimini.',
          verbs: [{ infinitive: 'andare', translation: 'to go', conjugations: { present: [{ person: 'noi', form: 'siamo andati' }] } }, { infinitive: 'trascorrere', translation: 'to spend (time)', conjugations: { present: [{ person: 'io', form: 'trascorro' }] } }],
        },
        {
          target: 'La mattina ci siamo svegliati presto e abbiamo camminato fino allo stabilimento balneare.',
          en: 'In the morning we woke up early and walked to the beach resort.',
          verbs: [{ infinitive: 'svegliarsi', translation: 'to wake up', conjugations: { present: [{ person: 'noi', form: 'ci siamo svegliati' }] } }, { infinitive: 'camminare', translation: 'to walk', conjugations: { present: [{ person: 'noi', form: 'abbiamo camminato' }] } }],
        },
        {
          target: 'Abbiamo noleggiato due lettini comodi e un ombrellone colorato vicino alla riva del mare.',
          en: 'We rented two comfortable sun loungers and a colorful beach umbrella near the shore.',
          verbs: [{ infinitive: 'noleggiare', translation: 'to rent', conjugations: { present: [{ person: 'noi', form: 'abbiamo noleggiato' }] } }],
        },
        {
          target: 'Dopo una bella nuotata nell\'acqua calma ci siamo rilassati al sole ascoltando le onde.',
          en: 'After a nice swim in the calm water we relaxed in the sun listening to the waves.',
          verbs: [{ infinitive: 'rilassarsi', translation: 'to relax', conjugations: { present: [{ person: 'noi', form: 'ci siamo rilassati' }] } }],
        },
        {
          target: 'A mezzogiorno abbiamo mangiato una piadina calda ripiena di squacquerone e rucola fresca.',
          en: 'At noon we ate a warm piadina filled with squacquerone cheese and fresh arugula.',
          verbs: [{ infinitive: 'mangiare', translation: 'to eat', conjugations: { present: [{ person: 'noi', form: 'abbiamo mangiato' }] } }],
        },
        {
          target: 'La sera ci siamo divertiti passeggiando sul lungomare illuminato dalle luci dei negozi.',
          en: 'In the evening we enjoyed ourselves strolling along the promenade lit by shop lights.',
          verbs: [{ infinitive: 'divertirsi', translation: 'to have fun / enjoy oneself', conjugations: { present: [{ person: 'noi', form: 'ci siamo divertiti' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a2_13_una_giornata_al_mare_a_rimini',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Reflexive Passato Prossimo',
      titleTarget: 'Una giornata al mare a Rimini',
      titleEn: 'A Beach Day in Rimini',
      summary: 'Practice plural reflexive verbs in the past tense (ci siamo svegliati, ci siamo rilassati, ci siamo divertiti) through an Italian seaside holiday in Romagna.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'The Italian beach establishment ("stabilimento balneare" or "bagno") offers rows of numbered umbrellas, sunbeds, hot showers, bars, and beach volleyball courts, defining Italian summer beach culture.',
        'The "piadina romagnola" is an ancient flatbread cooked on a terracotta or cast-iron plate, traditionally filled with soft Squacquerone DOP cheese, prosciutto crudo, and arugula.',
      ],
      grammarSpotlightTitle: 'Reflexive Verbs in the Past Tense Always Take Essere',
      grammarSpotlightParagraphs: [
        'All reflexive verbs in Italian use "essere" in the passato prossimo, which means the past participle must agree with the subject in gender and number.',
        'With "noi" masculine or mixed: ci siamo svegliati, ci siamo rilassati, ci siamo divertiti (ending in -i).',
      ],
      grammarExamples: [
        { form: 'ci siamo svegliati', explanation: 'noi + reflexive pronoun ci + siamo + svegliati' },
        { form: 'ci siamo divertiti', explanation: 'divertirsi in passato prossimo with masculine plural agreement' },
        { form: 'qualche giorno', explanation: 'qualche is always followed by a singular noun but has a plural meaning' },
      ],
      vocabulary: [
        { term: 'lo stabilimento balneare', pos: 'noun phrase', meaning: 'beach resort / lido', usageNote: 'Provides rented umbrella and sunbeds.' },
        { term: 'il lettino', pos: 'noun (m.)', meaning: 'sun lounger', usageNote: 'Foldable lounger used on Italian beaches.' },
        { term: 'l\'ombrellone', pos: 'noun (m.)', meaning: 'large beach umbrella', usageNote: 'Plural: gli ombrelloni.' },
        { term: 'la piadina', pos: 'noun (f.)', meaning: 'flatbread from Romagna', usageNote: 'Filled with cold cuts, cheese, or vegetables.' },
        { term: 'il lungomare', pos: 'noun (m.)', meaning: 'seafront promenade', usageNote: 'Popular for the evening passeggiata.' },
      ],
      comprehensionCheck: [
        { question: 'Quale tipico cibo romagnolo hanno mangiato a mezzogiorno?', answer: 'Hanno mangiato una piadina calda ripiena di squacquerone e rucola.' },
        { question: 'Quale ausiliare usano sempre i verbi riflessivi nel passato prossimo?', answer: 'Usano sempre l\'ausiliare essere, con accordo del participio passato.' },
      ],
    },
  },

  // 14. A2 - Visita ai Musei Vaticani
  {
    filename: 'it_a2_14_visita_ai_musei_vaticani.json',
    story: {
      title_target: 'Visita ai Musei Vaticani',
      title_en: 'Visit to the Vatican Museums',
      contentType: 'story',
      _meta: {
        prompt: 'Exploring the Sistine Chapel and art galleries in Rome',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Passato Prossimo & Art',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Ieri mattina abbiamo prenotato i biglietti online per visitare i grandiosi Musei Vaticani.',
          en: 'Yesterday morning we booked tickets online to visit the magnificent Vatican Museums.',
          verbs: [{ infinitive: 'prenotare', translation: 'to book', conjugations: { present: [{ person: 'noi', form: 'abbiamo prenotato' }] } }, { infinitive: 'visitare', translation: 'to visit', conjugations: { present: [{ person: 'io', form: 'visito' }] } }],
        },
        {
          target: 'Abbiamo evitato la lunga fila all\'ingresso e siamo entrati direttamente nel cortile della Pigna.',
          en: 'We avoided the long line at the entrance and entered directly into the Courtyard of the Pinecone.',
          verbs: [{ infinitive: 'evitare', translation: 'to avoid', conjugations: { present: [{ person: 'noi', form: 'abbiamo evitato' }] } }, { infinitive: 'entrare', translation: 'to enter', conjugations: { present: [{ person: 'noi', form: 'siamo entrati' }] } }],
        },
        {
          target: 'Abbiamo ammirato le statue antiche nella Galleria dei Candelabri e gli arazzi fiamminghi.',
          en: 'We admired the ancient statues in the Gallery of the Candelabra and the Flemish tapestries.',
          verbs: [{ infinitive: 'ammirare', translation: 'to admire', conjugations: { present: [{ person: 'noi', form: 'abbiamo ammirato' }] } }],
        },
        {
          target: 'Nella Galleria delle Carte Geografiche abbiamo osservato con stupore le mappe storiche d\'Italia.',
          en: 'In the Gallery of Geographical Maps we observed with amazement the historical maps of Italy.',
          verbs: [{ infinitive: 'osservare', translation: 'to observe', conjugations: { present: [{ person: 'noi', form: 'abbiamo osservato' }] } }],
        },
        {
          target: 'Infine siamo arrivati nella Cappella Sistina dove abbiamo contemplato gli affreschi di Michelangelo.',
          en: 'Finally we arrived in the Sistine Chapel where we contemplated the frescoes of Michelangelo.',
          verbs: [{ infinitive: 'arrivare', translation: 'to arrive', conjugations: { present: [{ person: 'noi', form: 'siamo arrivati' }] } }, { infinitive: 'contemplare', translation: 'to contemplate', conjugations: { present: [{ person: 'noi', form: 'abbiamo contemplato' }] } }],
        },
        {
          target: 'È stata un\'esperienza culturale indimenticabile che ha superato ogni nostra aspettativa.',
          en: 'It was an unforgettable cultural experience that exceeded all our expectations.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è stata' }] } }, { infinitive: 'superare', translation: 'to exceed', conjugations: { present: [{ person: 'lui/lei', form: 'ha superato' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a2_14_visita_ai_musei_vaticani',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Art History & Past Experiences',
      titleTarget: 'Visita ai Musei Vaticani',
      titleEn: 'Visit to the Vatican Museums',
      summary: 'Explore museum, gallery, and art vocabulary while practicing alternating past tenses with essere (siamo entrati, siamo arrivati) and avere (abbiamo ammirato).',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'The Sistine Chapel ceiling was painted by Michelangelo Buonarroti between 1508 and 1512, standing upright on custom scaffolding rather than lying on his back as popular myth suggests.',
        'The Gallery of Maps ("Galleria delle Carte Geografiche") contains forty large topographical frescoes painted in 1580-1583 depicting the entire Italian peninsula with striking geographic precision.',
      ],
      grammarSpotlightTitle: 'Irregular Past Participles of Common Verbs',
      grammarSpotlightParagraphs: [
        'Notice the past participle of essere: "è stata" (it was, feminine agreeing with esperienza).',
        'Time sequence words like "ieri mattina" (yesterday morning), "infine" (finally), and "dopo" (after) help link past events smoothly.',
      ],
      grammarExamples: [
        { form: 'è stata un\'esperienza', explanation: 'passato prossimo of essere: è stato/stata' },
        { form: 'siamo entrati', explanation: 'entrare takes essere; participle ends in -i for masculine/mixed plural' },
        { form: 'abbiamo evitato', explanation: 'evitare takes avere; participle ends in invariant -o' },
      ],
      vocabulary: [
        { term: 'l\'affresco', pos: 'noun (m.)', meaning: 'fresco', usageNote: 'Plural: gli affreschi (c- to ch- spelling rule).' },
        { term: 'l\'arazzo', pos: 'noun (m.)', meaning: 'tapestry', usageNote: 'Plural: gli arazzi.' },
        { term: 'la fila', pos: 'noun (f.)', meaning: 'line / queue', usageNote: 'Fare la fila = to wait in line.' },
        { term: 'lo stupore', pos: 'noun (m.)', meaning: 'amazement / wonder', usageNote: 'Con stupore = with wonder.' },
        { term: 'la cappella', pos: 'noun (f.)', meaning: 'chapel', usageNote: 'La Cappella Sistina.' },
      ],
      comprehensionCheck: [
        { question: 'Chi ha dipinto i celebri affreschi della Cappella Sistina?', answer: 'Li ha dipinti Michelangelo Buonarroti.' },
        { question: 'Come hanno fatto i visitatori a evitare la lunga fila?', answer: 'Hanno prenotato i biglietti online in anticipo.' },
      ],
    },
  },

  // 15. A2 - La festa di compleanno di Giulia
  {
    filename: 'it_a2_15_la_festa_di_compleanno.json',
    story: {
      title_target: 'La festa di compleanno di Giulia',
      title_en: 'Giulia\'s Birthday Party',
      contentType: 'story',
      _meta: {
        prompt: 'A birthday celebration with friends and direct object pronouns',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Direct Object Pronouns & Past',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Sabato scorso è stato il venticinquesimo compleanno della mia cara amica Giulia.',
          en: 'Last Saturday was the twenty-fifth birthday of my dear friend Giulia.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è stato' }] } }],
        },
        {
          target: 'I suoi amici hanno organizzato una festa a sorpresa e l\'hanno invitata con una scusa.',
          en: 'Her friends organized a surprise party and invited her with an excuse.',
          verbs: [{ infinitive: 'organizzare', translation: 'to organize', conjugations: { present: [{ person: 'loro', form: 'hanno organizzato' }] } }, { infinitive: 'invitare', translation: 'to invite', conjugations: { present: [{ person: 'loro', form: 'l\'hanno invitata' }] } }],
        },
        {
          target: 'Io le ho comprato un libro d\'arte e l\'ho incartato con una bella carta argentata.',
          en: 'I bought her an art book and wrapped it with lovely silver paper.',
          verbs: [{ infinitive: 'comprare', translation: 'to buy', conjugations: { present: [{ person: 'io', form: 'ho comprato' }] } }, { infinitive: 'incartare', translation: 'to wrap', conjugations: { present: [{ person: 'io', form: 'l\'ho incartato' }] } }],
        },
        {
          target: 'Quando Giulia è entrata nella stanza buia, tutti hanno gridato: "Buon compleanno!"',
          en: 'When Giulia entered the dark room, everyone shouted: "Happy birthday!"',
          verbs: [{ infinitive: 'entrare', translation: 'to enter', conjugations: { present: [{ person: 'lui/lei', form: 'è entrata' }] } }, { infinitive: 'gridare', translation: 'to shout', conjugations: { present: [{ person: 'loro', form: 'hanno gridato' }] } }],
        },
        {
          target: 'Lei si è commossa dalla gioia e ci ha abbracciati uno per uno con grande affetto.',
          en: 'She was moved by joy and embraced us one by one with great affection.',
          verbs: [{ infinitive: 'commuoversi', translation: 'to be moved', conjugations: { present: [{ person: 'lui/lei', form: 'si è commossa' }] } }, { infinitive: 'abbracciare', translation: 'to embrace', conjugations: { present: [{ person: 'lui/lei', form: 'ci ha abbracciati' }] } }],
        },
        {
          target: 'Abbiamo cantato, mangiato la torta al cioccolato e ballato fino a notte fonda.',
          en: 'We sang, ate the chocolate cake, and danced until late at night.',
          verbs: [{ infinitive: 'cantare', translation: 'to sing', conjugations: { present: [{ person: 'noi', form: 'abbiamo cantato' }] } }, { infinitive: 'ballare', translation: 'to dance', conjugations: { present: [{ person: 'noi', form: 'abbiamo ballato' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a2_15_la_festa_di_compleanno',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Pronoun Agreement in Passato Prossimo',
      titleTarget: 'La festa di compleanno di Giulia',
      titleEn: 'Giulia\'s Birthday Party',
      summary: 'Learn direct and indirect object pronouns in context (l\'hanno invitata, le ho comprato, l\'ho incartato, ci ha abbracciati) during a surprise birthday celebration.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'Birthday celebrations in Italy traditionally involve the birthday celebrant treating their friends (or providing the cake and prosecco), rather than friends paying for the celebrant.',
        'The Italian birthday song uses the melody of "Happy Birthday" but with the lyrics "Tanti auguri a te, tanti auguri a te!".',
      ],
      grammarSpotlightTitle: 'Direct Object Pronouns Trigger Past Participle Agreement',
      grammarSpotlightParagraphs: [
        'When a direct object pronoun (lo, la, li, le) precedes a verb conjugated with avere, the past participle MUST agree with the pronoun in gender and number.',
        'Observe: "l\'hanno invitata" (invited her, ending in -a because l\' = Giulia), "l\'ho incartato" (wrapped it, ending in -o because l\' = il libro), "ci ha abbracciati" (embraced us, ending in -i).',
      ],
      grammarExamples: [
        { form: 'l\'hanno invitata', explanation: 'l\' (la = Giulia) causes participle invitata to agree in feminine singular' },
        { form: 'le ho comprato', explanation: 'indirect pronoun le (to her) does NOT trigger participle agreement' },
        { form: 'l\'ho incartato', explanation: 'l\' (lo = il libro) causes incartato to agree in masculine singular' },
      ],
      vocabulary: [
        { term: 'la festa a sorpresa', pos: 'noun phrase', meaning: 'surprise party', usageNote: 'Organizzare una festa a sorpresa.' },
        { term: 'incartare', pos: 'verb', meaning: 'to wrap (a gift)', usageNote: 'Incartare un regalo con la carta.' },
        { term: 'commuoversi', pos: 'verb', meaning: 'to be moved / touched emotionally', usageNote: 'Passato prossimo: mi sono commosso/a.' },
        { term: 'fino a notte fonda', pos: 'idiom', meaning: 'until late at night / wee hours', usageNote: 'Common phrase for lively celebrations.' },
        { term: 'gli auguri', pos: 'noun (m. pl.)', meaning: 'best wishes / congratulations', usageNote: 'Fare gli auguri = to wish happy birthday.' },
      ],
      comprehensionCheck: [
        { question: 'Perché il participio in "l\'hanno invitata" termina con la vocale -a?', answer: 'Perché il pronome diretto precede il verbo e si riferisce a Giulia (femminile singolare).' },
        { question: 'Cosa ha regalato il protagonista a Giulia?', answer: 'Le ha regalato un libro d\'arte incartato con carta argentata.' },
      ],
    },
  },

  // 16. A2 - Il cane del quartiere Trastevere
  {
    filename: 'it_a2_16_il_cane_di_trastevere.json',
    story: {
      title_target: 'Il cane del quartiere Trastevere',
      title_en: 'The Dog of the Trastevere Neighborhood',
      contentType: 'story',
      _meta: {
        prompt: 'A friendly golden retriever adored by Roman shopkeepers',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Present & Past Habitual',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Nel rione di Trastevere a Roma vive un cane dorato di nome Leo, amato da tutti i vicini.',
          en: 'In the Trastevere district of Rome lives a golden dog named Leo, beloved by all neighbors.',
          verbs: [{ infinitive: 'vivere', translation: 'to live', conjugations: { present: [{ person: 'lui/lei', form: 'vive' }] } }],
        },
        {
          target: 'Ogni mattina Leo esce con il suo padrone e fa il giro dei negozianti storici della via.',
          en: 'Every morning Leo goes out with his owner and does the rounds of the street\'s historic shopkeepers.',
          verbs: [{ infinitive: 'uscire', translation: 'to go out', conjugations: { present: [{ person: 'lui/lei', form: 'esce' }] } }, { infinitive: 'fare', translation: 'to do', conjugations: { present: [{ person: 'lui/lei', form: 'fa' }] } }],
        },
        {
          target: 'Il macellaio gli regala sempre un pezzetto di carne saporita e gli accarezza la testa.',
          en: 'The butcher always gifts him a tasty little piece of meat and strokes his head.',
          verbs: [{ infinitive: 'regalare', translation: 'to give as a gift', conjugations: { present: [{ person: 'lui/lei', form: 'regala' }] } }, { infinitive: 'accarezzare', translation: 'to stroke / pet', conjugations: { present: [{ person: 'lui/lei', form: 'accarezza' }] } }],
        },
        {
          target: 'Il fornaio vicino gli porge un crostino di pane croccante che Leo sgranocchia con gioia.',
          en: 'The nearby baker hands him a crunchy bread crust that Leo munches with joy.',
          verbs: [{ infinitive: 'porgere', translation: 'to hand / offer', conjugations: { present: [{ person: 'lui/lei', form: 'porge' }] } }, { infinitive: 'sgranocchiare', translation: 'to crunch / munch', conjugations: { present: [{ person: 'lui/lei', form: 'sgranocchia' }] } }],
        },
        {
          target: 'I bambini che vanno a scuola si fermano sempre per salutarlo e scattare una foto.',
          en: 'The children going to school always stop to greet him and snap a picture.',
          verbs: [{ infinitive: 'fermarsi', translation: 'to stop', conjugations: { present: [{ person: 'loro', form: 'si fermano' }] } }, { infinitive: 'scattare', translation: 'to snap / take a photo', conjugations: { present: [{ person: 'loro', form: 'scattano' }] } }],
        },
        {
          target: 'Leo è diventato una vera mascotte e il simbolo dell\'amicizia nel quartiere.',
          en: 'Leo has become a true mascot and the symbol of friendship in the neighborhood.',
          verbs: [{ infinitive: 'diventare', translation: 'to become', conjugations: { present: [{ person: 'lui/lei', form: 'è diventato' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a2_16_il_cane_di_trastevere',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Indirect Pronouns (gli) & Community Life',
      titleTarget: 'Il cane del quartiere Trastevere',
      titleEn: 'The Dog of the Trastevere Neighborhood',
      summary: 'Learn indirect object pronoun usage ("gli regala", "gli porge") while exploring the cobblestone alleys and warm community spirit of Rome\'s Trastevere.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'Trastevere (from Latin "trans Tiberim", across the Tiber) maintains a distinct village identity within Rome, characterized by ivy-draped ochre buildings and close neighbor relationships.',
        'Roman neighborhood shopkeepers ("bottegai") often form personal bonds with local residents and their pets that span decades.',
      ],
      grammarSpotlightTitle: 'The Indirect Pronoun "Gli" (To Him / To It)',
      grammarSpotlightParagraphs: [
        'The indirect object pronoun "gli" means "to him" or "to it": "il macellaio gli regala" (the butcher gives to him).',
        'Notice how pronoun position works: it sits immediately before the conjugated verb.',
      ],
      grammarExamples: [
        { form: 'gli regala un pezzetto', explanation: 'gli = a lui (to him); precedes the verb regala' },
        { form: 'gli porge un crostino', explanation: 'gli = a lui (to him); precedes the verb porge' },
        { form: 'per salutarlo', explanation: 'salutare + lo: pronoun attaches to infinitive' },
      ],
      vocabulary: [
        { term: 'il rione', pos: 'noun (m.)', meaning: 'historic district of Rome', usageNote: 'Rome has 22 official rioni.' },
        { term: 'il macellaio', pos: 'noun (m.)', meaning: 'butcher', usageNote: 'Shop: la macelleria.' },
        { term: 'il fornaio', pos: 'noun (m.)', meaning: 'baker', usageNote: 'Shop: il forno or la panetteria.' },
        { term: 'sgranocchiare', pos: 'verb', meaning: 'to crunch / munch noisily', usageNote: 'Evocative onomatopoeic Italian verb.' },
        { term: 'il padrone', pos: 'noun (m.)', meaning: 'owner / master', usageNote: 'Padrone di casa = landlord; padrone del cane = dog owner.' },
      ],
      comprehensionCheck: [
        { question: 'In quale rione di Roma vive il cane Leo?', answer: 'Vive nel caratteristico rione di Trastevere.' },
        { question: 'Cosa significa il pronome "gli" nelle frasi "gli regala" e "gli porge"?', answer: 'Significa "a lui" (a Leo).' },
      ],
    },
  },

  // 17. A2 - Un pomeriggio in libreria a Padova
  {
    filename: 'it_a2_17_un_pomeriggio_in_libreria.json',
    story: {
      title_target: 'Un pomeriggio in libreria a Padova',
      title_en: 'An Afternoon in a Bookstore in Padua',
      contentType: 'story',
      _meta: {
        prompt: 'Browsing Italian literature in historic Padua',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Present & Reading Vocabulary',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Quando piove a Padova mi piace rifugiarmi in una libreria indipendente vicino a Piazza delle Erbe.',
          en: 'When it rains in Padua I like taking refuge in an independent bookstore near Piazza delle Erbe.',
          verbs: [{ infinitive: 'piovere', translation: 'to rain', conjugations: { present: [{ person: 'impers.', form: 'piove' }] } }, { infinitive: 'piacere', translation: 'to please / like', conjugations: { present: [{ person: 'mi', form: 'mi piace' }] } }],
        },
        {
          target: 'L\'odore della carta stampata e il silenzio calmo creano un\'atmosfera accogliente per leggere.',
          en: 'The scent of printed paper and the calm silence create a welcoming atmosphere for reading.',
          verbs: [{ infinitive: 'creare', translation: 'to create', conjugations: { present: [{ person: 'loro', form: 'creano' }] } }],
        },
        {
          target: 'Cammino tra gli scaffali di legno scuro e osservo le copertine colorate dei romanzi italiani.',
          en: 'I walk among the dark wooden shelves and observe the colorful covers of Italian novels.',
          verbs: [{ infinitive: 'camminare', translation: 'to walk', conjugations: { present: [{ person: 'io', form: 'cammino' }] } }, { infinitive: 'osservare', translation: 'to observe', conjugations: { present: [{ person: 'io', form: 'osservo' }] } }],
        },
        {
          target: 'Il libraio mi consiglia un libro di racconti brevi perfetto per studenti di lingua italiana.',
          en: 'The bookseller recommends to me a book of short stories perfect for students of the Italian language.',
          verbs: [{ infinitive: 'consigliare', translation: 'to recommend', conjugations: { present: [{ person: 'lui/lei', form: 'consiglia' }] } }],
        },
        {
          target: 'Mi siedo su una poltrona di velluto rosso e leggo il primo capitolo con grande curiosità.',
          en: 'I sit on a red velvet armchair and read the first chapter with great curiosity.',
          verbs: [{ infinitive: 'sedersi', translation: 'to sit down', conjugations: { present: [{ person: 'io', form: 'mi siedo' }] } }, { infinitive: 'leggere', translation: 'to read', conjugations: { present: [{ person: 'io', form: 'leggo' }] } }],
        },
        {
          target: 'Decido di comprarlo per arricchire il mio vocabolario e migliorare la mia comprensione ogni giorno.',
          en: 'I decide to buy it to enrich my vocabulary and improve my comprehension every day.',
          verbs: [{ infinitive: 'decidere', translation: 'to decide', conjugations: { present: [{ person: 'io', form: 'decido' }] } }, { infinitive: 'arricchire', translation: 'to enrich', conjugations: { present: [{ person: 'io', form: 'arricchisco' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a2_17_un_pomeriggio_in_libreria',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Reading Habits & Book Vocabulary',
      titleTarget: 'Un pomeriggio in libreria a Padova',
      titleEn: 'An Afternoon in a Bookstore in Padua',
      summary: 'Learn literary, bookstore, and study vocabulary (scaffale, copertina, capitolo, libraio) set in the university city of Padua.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'Padua (Padova) is home to one of the world\'s oldest universities, founded in 1222, where Galileo Galilei taught mathematics and astronomy.',
        'Piazza delle Erbe has hosted fresh produce and book markets for over eight centuries beneath the porticoes of the medieval Palazzo della Ragione.',
      ],
      grammarSpotlightTitle: 'Verbs Followed by "Di" + Infinitive',
      grammarSpotlightParagraphs: [
        'Many Italian verbs of intention and mental action require the preposition "di" before another infinitive: "decido di comprare" (I decide to buy), "finisco di leggere" (I finish reading).',
        'Notice the indirect pronoun with piacere: "mi piace rifugiarmi" (it pleases me to take refuge).',
      ],
      grammarExamples: [
        { form: 'decido di comprarlo', explanation: 'decidere + di + infinitive with attached pronoun lo' },
        { form: 'mi consiglia un libro', explanation: 'indirect pronoun mi (to me) before consiglia' },
        { form: 'mi piace rifugiarmi', explanation: 'piacere + reflexive infinitive' },
      ],
      vocabulary: [
        { term: 'lo scaffale', pos: 'noun (m.)', meaning: 'bookshelf', usageNote: 'Plural: gli scaffali.' },
        { term: 'la copertina', pos: 'noun (f.)', meaning: 'book cover', usageNote: 'Copertina rigida = hardcover; copertina flessibile = paperback.' },
        { term: 'il libraio', pos: 'noun (m.)', meaning: 'bookseller', usageNote: 'Contrasts with la biblioteca (library).' },
        { term: 'il racconto', pos: 'noun (m.)', meaning: 'short story / tale', usageNote: 'Racconti brevi = short stories.' },
        { term: 'la poltrona', pos: 'noun (f.)', meaning: 'armchair', usageNote: 'Different from la sedia (dining chair).' },
      ],
      comprehensionCheck: [
        { question: 'Quale tipo di libro consiglia il libraio allo studente?', answer: 'Consiglia un libro di racconti brevi per studenti di italiano.' },
        { question: 'Quale preposizione regge il verbo "decidere" prima di un infinito?', answer: 'Regge la preposizione "di" (decido di comprare).' },
      ],
    },
  },

  // 18. A2 - Fine settimana sul Lago di Como
  {
    filename: 'it_a2_18_fine_settimana_sul_lago_di_como.json',
    story: {
      title_target: 'Fine settimana sul Lago di Como',
      title_en: 'Weekend on Lake Como',
      contentType: 'story',
      _meta: {
        prompt: 'A weekend boat excursion to Bellagio and Varenna on Lake Como',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Passato Prossimo & Travel Descriptions',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Lo scorso fine settimana abbiamo fatto una gita meravigliosa sul Lago di Como con il battello.',
          en: 'Last weekend we took a wonderful excursion on Lake Como by boat.',
          verbs: [{ infinitive: 'fare', translation: 'to do / make', conjugations: { present: [{ person: 'noi', form: 'abbiamo fatto' }] } }],
        },
        {
          target: 'Siamo saliti a bordo a Como e abbiamo navigato verso il centro del lago ammirando le ville storiche.',
          en: 'We boarded in Como and sailed toward the center of the lake admiring the historic villas.',
          verbs: [{ infinitive: 'salire', translation: 'to go up / board', conjugations: { present: [{ person: 'noi', form: 'siamo saliti' }] } }, { infinitive: 'navigare', translation: 'to sail / navigate', conjugations: { present: [{ person: 'noi', form: 'abbiamo navigato' }] } }],
        },
        {
          target: 'Siamo scesi a Bellagio, dove le ripide stradine di ciottoli salgono verso splendidi giardini fioriti.',
          en: 'We got off at Bellagio, where steep cobblestone alleys climb toward splendid blooming gardens.',
          verbs: [{ infinitive: 'scendere', translation: 'to get off / descend', conjugations: { present: [{ person: 'noi', form: 'siamo scesi' }] } }, { infinitive: 'salire', translation: 'to climb', conjugations: { present: [{ person: 'loro', form: 'salgono' }] } }],
        },
        {
          target: 'Abbiamo pranzato su una terrazza affacciata sull\'acqua e abbiamo gustato il risotto al pesce persico.',
          en: 'We had lunch on a terrace overlooking the water and tasted perch risotto.',
          verbs: [{ infinitive: 'pranzare', translation: 'to have lunch', conjugations: { present: [{ person: 'noi', form: 'abbiamo pranzato' }] } }, { infinitive: 'gustare', translation: 'to taste', conjugations: { present: [{ person: 'noi', form: 'abbiamo gustato' }] } }],
        },
        {
          target: 'Nel pomeriggio abbiamo preso un traghetto veloce per visitare il borgo pittoresco di Varenna.',
          en: 'In the afternoon we took a fast ferry to visit the picturesque village of Varenna.',
          verbs: [{ infinitive: 'prendere', translation: 'to take', conjugations: { present: [{ person: 'noi', form: 'abbiamo preso' }] } }],
        },
        {
          target: 'I riflessi del tramonto sulle acque profonde del lago hanno regalato emozioni indescrivibili.',
          en: 'The sunset reflections on the deep lake waters gave indescribable emotions.',
          verbs: [{ infinitive: 'regalare', translation: 'to give / gift', conjugations: { present: [{ person: 'loro', form: 'hanno regalato' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_a2_18_fine_settimana_sul_lago_di_como',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Transportation Verbs with Essere',
      titleTarget: 'Fine settimana sul Lago di Como',
      titleEn: 'Weekend on Lake Como',
      summary: 'Learn boarding, disembarking, and scenic lake vocabulary (salire a bordo, scendere, battello, traghetto, borgo) along the shores of Lake Como.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'Lake Como (Lago di Como or Lario) is shaped like an inverted "Y", with Bellagio situated precisely at the junction of the three branches.',
        'Risotto con filetto di pesce persico (perch fillet risotto) is the traditional specialty of Lake Como, celebrating the local freshwater fishery.',
      ],
      grammarSpotlightTitle: 'Salire and Scendere with Essere',
      grammarSpotlightParagraphs: [
        'Both salire (to go up / get on) and scendere (to go down / get off) take "essere" when describing personal movement without a direct object.',
        'Observe: "siamo saliti a bordo" (we got on board), "siamo scesi a Bellagio" (we got off at Bellagio).',
      ],
      grammarExamples: [
        { form: 'siamo saliti a bordo', explanation: 'salire + essere in passato prossimo with masculine plural agreement' },
        { form: 'siamo scesi', explanation: 'irregular past participle of scendere: sceso/scesi' },
        { form: 'affacciata sull\'acqua', explanation: 'participle agreeing with terrazza (feminine singular)' },
      ],
      vocabulary: [
        { term: 'il battello', pos: 'noun (m.)', meaning: 'passenger boat / ferry', usageNote: 'Used for public lake navigation.' },
        { term: 'il traghetto', pos: 'noun (m.)', meaning: 'car or passenger ferry', usageNote: 'Traghetto veloce = fast ferry / hydrofoil.' },
        { term: 'il borgo', pos: 'noun (m.)', meaning: 'historic village / hamlet', usageNote: 'Plural: i borghi.' },
        { term: 'i ciottoli', pos: 'noun (m. pl.)', meaning: 'cobblestones / pebbles', usageNote: 'Strade di ciottoli = cobblestone lanes.' },
        { term: 'affacciato su', pos: 'adj. phrase', meaning: 'overlooking', usageNote: 'Una camera affacciata sul mare.' },
      ],
      comprehensionCheck: [
        { question: 'Quale piatto tipico del Lago di Como hanno mangiato a pranzo?', answer: 'Hanno mangiato il risotto con filetto di pesce persico.' },
        { question: 'Quale borgo hanno visitato nel pomeriggio prendendo un traghetto veloce?', answer: 'Hanno visitato il borgo di Varenna.' },
      ],
    },
  },

  // 19. B1 - Il mistero del dipinto a Siena
  {
    filename: 'it_b1_19_il_mistero_del_dipinto_a_siena.json',
    story: {
      title_target: 'Il mistero del dipinto a Siena',
      title_en: 'The Mystery of the Painting in Siena',
      contentType: 'story',
      _meta: {
        prompt: 'An art mystery in Siena contrasting imperfetto and passato prossimo',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Passato Prossimo vs. Imperfetto',
        length: '7',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Era un pomeriggio piovoso d\'autunno quando la dottoressa Rossi lavorava nell\'archivio storico di Siena.',
          en: 'It was a rainy autumn afternoon when Dr. Rossi was working in the historical archives of Siena.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'era (imp.)' }] } }, { infinitive: 'lavorare', translation: 'to work', conjugations: { present: [{ person: 'lui/lei', form: 'lavorava (imp.)' }] } }],
        },
        {
          target: 'Mentre esaminava un antico manoscritto del Trecento, notò improvvisamente una piega insolita nella pergamena.',
          en: 'While she was examining an ancient 14th-century manuscript, she suddenly noticed an unusual fold in the parchment.',
          verbs: [{ infinitive: 'esaminare', translation: 'to examine', conjugations: { present: [{ person: 'lui/lei', form: 'esaminava (imp.)' }] } }, { infinitive: 'notare', translation: 'to notice', conjugations: { present: [{ person: 'lui/lei', form: 'notò (pass. rem.)' }] } }],
        },
        {
          target: 'Con grande cura sollevò il lembo ingiallito e scoprì un piccolo disegno nascosto sotto il testo.',
          en: 'With great care she lifted the yellowed edge and discovered a small drawing hidden under the text.',
          verbs: [{ infinitive: 'sollevare', translation: 'to lift', conjugations: { present: [{ person: 'lui/lei', form: 'sollevò' }] } }, { infinitive: 'scoprire', translation: 'to discover', conjugations: { present: [{ person: 'lui/lei', form: 'scoprì' }] } }],
        },
        {
          target: 'Il disegno raffigurava la Torre del Mangia con un dettaglio architettonico che oggi non esiste più.',
          en: 'The drawing depicted the Torre del Mangia with an architectural detail that no longer exists today.',
          verbs: [{ infinitive: 'raffigurare', translation: 'to depict', conjugations: { present: [{ person: 'lui/lei', form: 'raffigurava (imp.)' }] } }, { infinitive: 'esistere', translation: 'to exist', conjugations: { present: [{ person: 'lui/lei', form: 'esiste' }] } }],
        },
        {
          target: 'La restauratrice capì subito di trovarsi di fronte a una testimonianza inedita della Siena medievale.',
          en: 'The restorer understood immediately that she was in front of an unpublished testimony of medieval Siena.',
          verbs: [{ infinitive: 'capire', translation: 'to understand', conjugations: { present: [{ person: 'lui/lei', form: 'capì' }] } }],
        },
        {
          target: 'Chiamò il direttore del museo, il quale confermò l\'autenticità straordinaria del ritrovamento.',
          en: 'She called the museum director, who confirmed the extraordinary authenticity of the find.',
          verbs: [{ infinitive: 'chiamare', translation: 'to call', conjugations: { present: [{ person: 'lui/lei', form: 'chiamò' }] } }, { infinitive: 'confermare', translation: 'to confirm', conjugations: { present: [{ person: 'lui/lei', form: 'confermò' }] } }],
        },
        {
          target: 'Quella scoperta fortunata cambiò per sempre la comprensione della piazza più celebre della Toscana.',
          en: 'That fortunate discovery changed forever the understanding of Tuscany\'s most famous piazza.',
          verbs: [{ infinitive: 'cambiare', translation: 'to change', conjugations: { present: [{ person: 'lui/lei', form: 'cambiò' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_b1_19_il_mistero_del_dipinto_a_siena',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Narrative Past: Imperfetto & Completed Action',
      titleTarget: 'Il mistero del dipinto a Siena',
      titleEn: 'The Mystery of the Painting in Siena',
      summary: 'Master the fundamental Italian past-tense narrative dynamic: imperfetto for setting ongoing background vs. completed actions interrupting the scene.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 6,
      culturalContext: [
        'The Torre del Mangia stands 87 meters tall above Piazza del Campo in Siena. Built between 1325 and 1348, it was designed to be exactly the same height as the Siena Cathedral to signify equality between church and civic state.',
        'Siena\'s municipal archives contain centuries of untouched parchment records dating back to the Republic of Siena, written in early Tuscan vernacular and Latin.',
      ],
      grammarSpotlightTitle: 'Imperfetto for Background vs. Sudden Completed Actions',
      grammarSpotlightParagraphs: [
        'Notice how setting conditions use the imperfetto: "Era un pomeriggio piovoso", "lavorava nell\'archivio", "Mentre esaminava".',
        'When a specific action interrupts or advances the plot, Italian shifts to a punctual completed past tense: "notò", "sollevò", "scoprì", "capì", "chiamò".',
      ],
      grammarExamples: [
        { form: 'Mentre esaminava... notò', explanation: 'mentre + imperfetto (ongoing) interrupted by sudden action' },
        { form: 'raffigurava', explanation: 'imperfetto describing what the drawing showed permanently' },
        { form: 'di trovarsi di fronte a', explanation: 'trovarsi di fronte a = to find oneself facing' },
      ],
      vocabulary: [
        { term: 'la pergamena', pos: 'noun (f.)', meaning: 'parchment / vellum', usageNote: 'Animal skin used for medieval manuscripts.' },
        { term: 'il lembo', pos: 'noun (m.)', meaning: 'flap / edge / border', usageNote: 'Il lembo della veste o del foglio.' },
        { term: 'inedito', pos: 'adj.', meaning: 'unpublished / unreleased', usageNote: 'Un testo inedito = an unpublished text.' },
        { term: 'il ritrovamento', pos: 'noun (m.)', meaning: 'discovery / find', usageNote: 'Used in archaeology and archival work.' },
        { term: 'il Trecento', pos: 'noun (m.)', meaning: 'the 1300s (14th century)', usageNote: 'Italians capitalize centuries: il Trecento, il Quattrocento.' },
      ],
      comprehensionCheck: [
        { question: 'Che cosa stava facendo la dottoressa quando ha notato la piega?', answer: 'Stava esaminando un antico manoscritto del Trecento nell\'archivio.' },
        { question: 'Che cosa raffigurava il disegno nascosto sotto la pergamena?', answer: 'Raffigurava la Torre del Mangia con un dettaglio architettonico inedito.' },
      ],
    },
  },

  // 20. B1 - La passione del Palio di Siena
  {
    filename: 'it_b1_20_la_passione_del_palio.json',
    story: {
      title_target: 'La passione del Palio di Siena',
      title_en: 'The Passion of the Palio of Siena',
      contentType: 'story',
      _meta: {
        prompt: 'Contrade, horse blessing, and civic rivalry at the Palio of Siena',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Present & Historical Customs',
        length: '7',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Il Palio di Siena non è una semplice corsa di cavalli per i turisti, ma l\'anima viva della città.',
          en: 'The Palio of Siena is not a simple horse race for tourists, but the living soul of the city.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è' }] } }],
        },
        {
          target: 'Siena è divisa in diciassette contrade storiche, ciascuna con i propri colori, stemmi e inni secolari.',
          en: 'Siena is divided into seventeen historical contrade, each with its own colors, crests, and centuries-old anthems.',
          verbs: [{ infinitive: 'dividere', translation: 'to divide', conjugations: { present: [{ person: 'lui/lei', form: 'è divisa' }] } }],
        },
        {
          target: 'Il giorno della corsa il cavallo di ogni contrada viene condotto in chiesa per la solenne benedizione.',
          en: 'On the day of the race each contrada\'s horse is led into the church for the solemn blessing.',
          verbs: [{ infinitive: 'condurre', translation: 'to lead', conjugations: { present: [{ person: 'lui/lei', form: 'viene condotto' }] } }],
        },
        {
          target: 'Il sacerdote conclude la preghiera pronunciando le parole tradizionali: "Va\' e torna vincitore!".',
          en: 'The priest concludes the prayer by pronouncing the traditional words: "Go and return victorious!".',
          verbs: [{ infinitive: 'concludere', translation: 'to conclude', conjugations: { present: [{ person: 'lui/lei', form: 'conclude' }] } }, { infinitive: 'pronunciare', translation: 'to pronounce', conjugations: { present: [{ person: 'gerund', form: 'pronunciando' }] } }],
        },
        {
          target: 'Migliaia di contradaioli gremiscono Piazza del Campo cantando con ardore sotto il sole cocente.',
          en: 'Thousands of district members pack Piazza del Campo singing with passion under the scorching sun.',
          verbs: [{ infinitive: 'gremire', translation: 'to pack / crowd', conjugations: { present: [{ person: 'loro', form: 'gremiscono' }] } }, { infinitive: 'cantare', translation: 'to sing', conjugations: { present: [{ person: 'gerund', form: 'cantando' }] } }],
        },
        {
          target: 'La gara dura appena novanta secondi, ma l\'emozione della vittoria viene celebrata per mesi interi.',
          en: 'The race lasts barely ninety seconds, but the thrill of victory is celebrated for entire months.',
          verbs: [{ infinitive: 'durare', translation: 'to last', conjugations: { present: [{ person: 'lui/lei', form: 'dura' }] } }, { infinitive: 'celebrare', translation: 'to celebrate', conjugations: { present: [{ person: 'lui/lei', form: 'viene celebrata' }] } }],
        },
        {
          target: 'Appartenere a una contrada significa condividere un senso profondo di identità e solidarietà comunitaria.',
          en: 'Belonging to a contrada means sharing a profound sense of identity and community solidarity.',
          verbs: [{ infinitive: 'appartenere', translation: 'to belong', conjugations: { present: [{ person: 'infinitive', form: 'appartenere' }] } }, { infinitive: 'significare', translation: 'to mean', conjugations: { present: [{ person: 'lui/lei', form: 'significa' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_b1_20_la_passione_del_palio',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Passive Voice (venire) & Gerunds',
      titleTarget: 'La passione del Palio di Siena',
      titleEn: 'The Passion of the Palio of Siena',
      summary: 'Explore the 17 contrade of Siena, the sacred horse blessing ritual, and civic passion using passive structures with venire and gerunds.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 6,
      culturalContext: [
        'The Palio is run twice a year: on July 2 (in honor of the Madonna of Provenzano) and on August 16 (in honor of the Assumption of the Virgin Mary).',
        'A horse can win the Palio "scosso" (riderless), meaning that if the jockey falls off, the horse itself crosses the finish line and wins the Drappellone banner for the contrada.',
      ],
      grammarSpotlightTitle: 'Passive Voice with "Venire" in Descriptive Italian',
      grammarSpotlightParagraphs: [
        'In Italian present and imperfect tenses, "venire" is often used instead of "essere" to form the dynamic passive voice: "viene condotto" (is led), "viene celebrata" (is celebrated).',
        'Notice gerunds used to express manner or concurrent action: "pronunciando" (by pronouncing), "cantando" (singing).',
      ],
      grammarExamples: [
        { form: 'viene condotto', explanation: 'passive with venire: is led / conducted' },
        { form: 'viene celebrata', explanation: 'passive with venire agreeing with la vittoria' },
        { form: 'cantando con ardore', explanation: 'present gerund expressing accompanying action' },
      ],
      vocabulary: [
        { term: 'la contrada', pos: 'noun (f.)', meaning: 'historic district of Siena', usageNote: 'Each of the 17 has its own museum, church, and banner.' },
        { term: 'il contradaiolo', pos: 'noun (m.)', meaning: 'member / resident of a contrada', usageNote: 'Identifies deeply with their contrada from birth.' },
        { term: 'gremire', pos: 'verb', meaning: 'to pack / crowd to capacity', usageNote: '-isc- verb: gremiscono la piazza.' },
        { term: 'il manto', pos: 'noun (m.)', meaning: 'cloak / horse coat', usageNote: 'Used both for garments and horses.' },
        { term: 'secolare', pos: 'adj.', meaning: 'centuries-old / secular', usageNote: 'Tradizioni secolari = traditions lasting centuries.' },
      ],
      comprehensionCheck: [
        { question: 'In quante contrade è divisa la città di Siena?', answer: 'È divisa in diciassette contrade storiche.' },
        { question: 'Cosa dice il sacerdote durante la benedizione del cavallo?', answer: 'Pronuncia la formula: "Va\' e torna vincitore!".' },
      ],
    },
  },

  // 21. B1 - Il segreto del pesto genovese
  {
    filename: 'it_b1_21_il_segreto_del_pesto_genovese.json',
    story: {
      title_target: 'Il segreto del pesto genovese',
      title_en: 'The Secret of Genoese Pesto',
      contentType: 'story',
      _meta: {
        prompt: 'Preparing authentic Genoese pesto in a marble mortar with basilico DOP',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Present & Food Chemistry',
        length: '7',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'In Liguria il vero pesto si prepara ancora secondo la tradizione nel mortaio di marmo con il pestello di legno.',
          en: 'In Liguria true pesto is still prepared according to tradition in a marble mortar with a wooden pestle.',
          verbs: [{ infinitive: 'prepararsi', translation: 'to be prepared', conjugations: { present: [{ person: 'si', form: 'si prepara' }] } }],
        },
        {
          target: 'I maestri culinari spiegano che le lame di metallo del frullatore scaldano il basilico e ne ossidano il colore brillante.',
          en: 'Culinary masters explain that the metal blades of the blender heat the basil and oxidize its brilliant color.',
          verbs: [{ infinitive: 'spiegare', translation: 'to explain', conjugations: { present: [{ person: 'loro', form: 'spiegano' }] } }, { infinitive: 'scaldare', translation: 'to heat', conjugations: { present: [{ person: 'loro', form: 'scaldano' }] } }, { infinitive: 'ossidare', translation: 'to oxidize', conjugations: { present: [{ person: 'loro', form: 'ne ossidano' }] } }],
        },
        {
          target: 'Si comincia pestando uno spicchio d\'aglio dolce di Vessalico insieme a un pizzico di sale grosso marino.',
          en: 'One begins by pounding a clove of sweet Vessalico garlic together with a pinch of coarse sea salt.',
          verbs: [{ infinitive: 'cominciare', translation: 'to begin', conjugations: { present: [{ person: 'si', form: 'si comincia' }] } }, { infinitive: 'pestare', translation: 'to pound / grind', conjugations: { present: [{ person: 'gerund', form: 'pestando' }] } }],
        },
        {
          target: 'Si aggiungono i pinoli toscani e poi le tenere foglie di basilico genovese DOP, lavate e asciugate con delicatezza.',
          en: 'Tuscan pine nuts are added and then the tender leaves of Genoese DOP basil, washed and dried gently.',
          verbs: [{ infinitive: 'aggiungere', translation: 'to add', conjugations: { present: [{ person: 'si', form: 'si aggiungono' }] } }],
        },
        {
          target: 'Con un movimento rotatorio e continuo, il pestello frantuma le foglie sprigionando gli oli essenziali più aromatici.',
          en: 'With a continuous rotary motion, the pestle crushes the leaves releasing the most aromatic essential oils.',
          verbs: [{ infinitive: 'frantumare', translation: 'to crush / shatter', conjugations: { present: [{ person: 'lui/lei', form: 'frantuma' }] } }, { infinitive: 'sprigionare', translation: 'to release / give off', conjugations: { present: [{ person: 'gerund', form: 'sprigionando' }] } }],
        },
        {
          target: 'Infine si uniscono il parmigiano reggiano, il pecorino sardo e un filo generoso di olio extravergine ligure.',
          en: 'Finally Parmigiano Reggiano, Sardinian pecorino, and a generous drizzle of Ligurian extra virgin olive oil are joined.',
          verbs: [{ infinitive: 'unirsi', translation: 'to join together', conjugations: { present: [{ person: 'si', form: 'si uniscono' }] } }],
        },
        {
          target: 'Il risultato è una salsa vellutata e profumatissima, perfetta per condire le tradizionali trofie liguri.',
          en: 'The result is a velvety and intensely fragrant sauce, perfect for dressing traditional Ligurian trofie.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_b1_21_il_segreto_del_pesto_genovese',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Impersonal "Si" & Partitive Pronoun "Ne"',
      titleTarget: 'Il segreto del pesto genovese',
      titleEn: 'The Secret of Genoese Pesto',
      summary: 'Explore culinary tradition, mortar chemistry, and Ligurian heritage while mastering the impersonal "si" and the partitive pronoun "ne".',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 6,
      culturalContext: [
        'Basilico Genovese DOP is grown in hillside greenhouses along the Ligurian Riviera, especially in Pra\'. The sea breezes and unique soil prevent the basil from developing a minty flavor.',
        'Trofie are small, rolled pasta twists traditionally boiled together with chopped green beans ("fagiolini") and diced potatoes, which are then tossed with fresh pesto.',
      ],
      grammarSpotlightTitle: 'Impersonal "Si" & The Pronoun "Ne"',
      grammarSpotlightParagraphs: [
        'The impersonal/passivizing "si" creates passive or general statements: "si prepara" (one prepares / is prepared), "si aggiungono i pinoli" (pine nuts are added, plural agreement).',
        'The particle "ne" replaces phrases with di: "ne ossidano il colore" (oxidize the color of it / of the basil).',
      ],
      grammarExamples: [
        { form: 'si prepara', explanation: 'impersonal/passive si with singular verb' },
        { form: 'si aggiungono i pinoli', explanation: 'si passivante with plural agreement with i pinoli' },
        { form: 'ne ossidano il colore', explanation: 'ne = del basilico (of it)' },
      ],
      vocabulary: [
        { term: 'il mortaio', pos: 'noun (m.)', meaning: 'mortar', usageNote: 'Traditional mortar is made of white Carrara marble.' },
        { term: 'il pestello', pos: 'noun (m.)', meaning: 'pestle', usageNote: 'Made of beechwood or boxwood.' },
        { term: 'i pinoli', pos: 'noun (m. pl.)', meaning: 'pine nuts', usageNote: 'Singular: il pinolo.' },
        { term: 'sprigionare', pos: 'verb', meaning: 'to release / unleash (scents, energy)', usageNote: 'Sprigionare aromi = release aromas.' },
        { term: 'le trofie', pos: 'noun (f. pl.)', meaning: 'twisted Ligurian pasta', usageNote: 'Classic pairing with pesto.' },
      ],
      comprehensionCheck: [
        { question: 'Perché i maestri liguri sconsigliano il frullatore con lame di metallo?', answer: 'Perché le lame di metallo scaldano il basilico e ne ossidano il colore verde brillante.' },
        { question: 'Quali due formaggi compongono il pesto tradizionale?', answer: 'Il parmigiano reggiano e il pecorino sardo.' },
      ],
    },
  },

  // 22. B1 - Piani per il futuro a Milano
  {
    filename: 'it_b1_22_piani_per_il_futuro_a_milano.json',
    story: {
      title_target: 'Piani per il futuro a Milano',
      title_en: 'Plans for the Future in Milan',
      contentType: 'story',
      _meta: {
        prompt: 'University graduate making career and living plans in Milan',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Futuro Semplice',
        length: '7',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Il mese prossimo Lorenzo terminerà gli studi universitari in economia al Politecnico di Milano.',
          en: 'Next month Lorenzo will finish his university studies in economics at the Polytechnic of Milan.',
          verbs: [{ infinitive: 'terminare', translation: 'to finish', conjugations: { present: [{ person: 'lui/lei (future)', form: 'terminerà' }] } }],
        },
        {
          target: 'Dopo la laurea inizierà un tirocinio formativo presso una rinomata società internazionale di consulenza.',
          en: 'After graduation he will begin an educational internship at a renowned international consulting firm.',
          verbs: [{ infinitive: 'iniziare', translation: 'to begin', conjugations: { present: [{ person: 'lui/lei (future)', form: 'inizierà' }] } }],
        },
        {
          target: 'Cercherà un appartamento in condivisione nel quartiere Isola per essere vicino agli uffici e alla metropolitana.',
          en: 'He will look for a shared apartment in the Isola district to be close to the offices and the subway.',
          verbs: [{ infinitive: 'cercare', translation: 'to look for', conjugations: { present: [{ person: 'lui/lei (future)', form: 'cercherà' }] } }],
        },
        {
          target: 'Nei fine settimana viaggerà per scoprire i borghi storici della Lombardia e fare escursioni in montagna.',
          en: 'On weekends he will travel to discover the historic hamlets of Lombardy and go hiking in the mountains.',
          verbs: [{ infinitive: 'viaggiare', translation: 'to travel', conjugations: { present: [{ person: 'lui/lei (future)', form: 'viaggerà' }] } }],
        },
        {
          target: 'Continuerà a studiare le lingue straniere perché saprà che saranno fondamentali per la sua carriera.',
          en: 'He will continue studying foreign languages because he will know they will be fundamental for his career.',
          verbs: [{ infinitive: 'continuare', translation: 'to continue', conjugations: { present: [{ person: 'lui/lei (future)', form: 'continuerà' }] } }, { infinitive: 'sapere', translation: 'to know', conjugations: { present: [{ person: 'lui/lei (future)', form: 'saprà' }] } }, { infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'loro (future)', form: 'saranno' }] } }],
        },
        {
          target: 'Tra qualche anno spera che potrà avviare un\'impresa propria nel settore della tecnologia sostenibile.',
          en: 'In a few years he hopes that he will be able to launch his own enterprise in the sustainable technology sector.',
          verbs: [{ infinitive: 'sperare', translation: 'to hope', conjugations: { present: [{ person: 'lui/lei', form: 'spera' }] } }, { infinitive: 'potere', translation: 'can / to be able', conjugations: { present: [{ person: 'lui/lei (future)', form: 'potrà' }] } }, { infinitive: 'avviare', translation: 'to launch', conjugations: { present: [{ person: 'io', form: 'avvio' }] } }],
        },
        {
          target: 'Guarda al domani con entusiasmo, sapendo che l\'impegno costante porterà a traguardi straordinari.',
          en: 'He looks to tomorrow with enthusiasm, knowing that steady dedication will lead to extraordinary milestones.',
          verbs: [{ infinitive: 'guardare', translation: 'to look', conjugations: { present: [{ person: 'lui/lei', form: 'guarda' }] } }, { infinitive: 'portare', translation: 'to bring / lead', conjugations: { present: [{ person: 'lui/lei (future)', form: 'porterà' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_b1_22_piani_per_il_futuro_a_milano',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Future Tense (Futuro Semplice)',
      titleTarget: 'Piani per il futuro a Milano',
      titleEn: 'Plans for the Future in Milan',
      summary: 'Practice regular and irregular future tense verbs (terminerà, cercherà, saprà, saranno, potrà) through a young graduate\'s career aspirations in Milan.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 6,
      culturalContext: [
        'Milan is Italy\'s financial, design, and business capital. Neighborhoods like Isola and Porta Nuova, surrounding the Bosco Verticale towers, represent the modern architectural renewal of the city.',
        'The Italian university degree culmination involves a formal public thesis defense ("discussione della tesi"), followed by festive laurel wreaths ("corona d\'alloro") worn by the graduate.',
      ],
      grammarSpotlightTitle: 'Formation of the Futuro Semplice',
      grammarSpotlightParagraphs: [
        'For -are verbs, the thematic vowel changes from a to e: terminare -> terminerà, cercare -> cercherà (with h to keep hard c sound).',
        'Irregular future stems drop vowels: potere -> potrà, sapere -> saprà, essere -> sarà / saranno.',
      ],
      grammarExamples: [
        { form: 'terminerà', explanation: '3rd person singular future of terminare (-erà ending)' },
        { form: 'cercherà', explanation: 'spelling change: -ch- inserted to preserve hard /k/ sound' },
        { form: 'saprà / potrà', explanation: 'contracted future stems of sapere and potere' },
      ],
      vocabulary: [
        { term: 'la laurea', pos: 'noun (f.)', meaning: 'university graduation / degree', usageNote: 'Laurea triennale (Bachelor\'s) or magistrale (Master\'s).' },
        { term: 'il tirocinio', pos: 'noun (m.)', meaning: 'internship / traineeship', usageNote: 'Also called stage (from French).' },
        { term: 'l\'appartamento in condivisione', pos: 'noun phrase', meaning: 'shared apartment / flatshare', usageNote: 'Standard student living arrangement.' },
        { term: 'il traguardo', pos: 'noun (m.)', meaning: 'finish line / milestone / goal', usageNote: 'Tagliare il traguardo = reach the goal.' },
        { term: 'l\'impegno', pos: 'noun (m.)', meaning: 'dedication / commitment', usageNote: 'Con impegno = with dedication.' },
      ],
      comprehensionCheck: [
        { question: 'Dove svolgerà il suo tirocinio Lorenzo dopo la laurea?', answer: 'Lo svolgerà presso una società internazionale di consulenza.' },
        { question: 'Come cambia la vocale tematica dei verbi in -are nel futuro semplice?', answer: 'La vocale tematica cambia da -a- a -e- (terminare -> terminerà).' },
      ],
    },
  },

  // 23. B1 - L'artigiano del cuoio a Firenze
  {
    filename: 'it_b1_23_l_artigiano_del_cuoio_a_firenze.json',
    story: {
      title_target: 'L\'artigiano del cuoio a Firenze',
      title_en: 'The Leather Artisan in Florence',
      contentType: 'story',
      _meta: {
        prompt: 'Traditional Florentine leather craftsmanship in Santa Croce',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Imperfect & Artisan Vocabulary',
        length: '7',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Nel quartiere di Santa Croce a Firenze, maestro Bernardo lavora il cuoio nella stessa bottega da quarant\'anni.',
          en: 'In the Santa Croce district in Florence, Master Bernardo has been working leather in the same workshop for forty years.',
          verbs: [{ infinitive: 'lavorare', translation: 'to work', conjugations: { present: [{ person: 'lui/lei', form: 'lavora' }] } }],
        },
        {
          target: 'Quando era ragazzo imparava i segreti del mestiere osservando attentamente i movimenti esperti di suo nonno.',
          en: 'When he was a boy he used to learn the secrets of the trade by observing closely his grandfather\'s expert movements.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'era (imp.)' }] } }, { infinitive: 'imparare', translation: 'to learn', conjugations: { present: [{ person: 'lui/lei', form: 'imparava (imp.)' }] } }],
        },
        {
          target: 'Sceglieva sempre pelli conciate al vegetale in Toscana, famose per la loro robustezza e morbidezza naturale.',
          en: 'He always chose vegetable-tanned hides in Tuscany, famous for their durability and natural softness.',
          verbs: [{ infinitive: 'scegliere', translation: 'to choose', conjugations: { present: [{ person: 'lui/lei', form: 'sceglieva (imp.)' }] } }],
        },
        {
          target: 'Oggi taglia il pellame a mano con una lama affilata e incide decorazioni d\'oro con ferri riscaldati sul fuoco.',
          en: 'Today he cuts the leather by hand with a sharpened blade and engraves gold decorations with irons heated on fire.',
          verbs: [{ infinitive: 'tagliare', translation: 'to cut', conjugations: { present: [{ person: 'lui/lei', form: 'taglia' }] } }, { infinitive: 'incidere', translation: 'to engrave', conjugations: { present: [{ person: 'lui/lei', form: 'incide' }] } }],
        },
        {
          target: 'Mentre cuce i bordi di una borsa con filo cerato, racconta aneddoti affascinanti ai turisti curiosi.',
          en: 'While he stitches the edges of a bag with waxed thread, he tells fascinating anecdotes to curious tourists.',
          verbs: [{ infinitive: 'cucire', translation: 'to sew / stitch', conjugations: { present: [{ person: 'lui/lei', form: 'cuce' }] } }, { infinitive: 'raccontare', translation: 'to tell', conjugations: { present: [{ person: 'lui/lei', form: 'racconta' }] } }],
        },
        {
          target: 'Spiega che ogni borsa artigianale è un pezzo unico che racchiude ore di pazienza e passione.',
          en: 'He explains that each handmade bag is a unique piece that holds hours of patience and passion.',
          verbs: [{ infinitive: 'spiegare', translation: 'to explain', conjugations: { present: [{ person: 'lui/lei', form: 'spiega' }] } }, { infinitive: 'racchiudere', translation: 'to hold / enclose', conjugations: { present: [{ person: 'lui/lei', form: 'racchiude' }] } }],
        },
        {
          target: 'Grazie a maestri come lui, l\'autentico artigianato fiorentino continua a resistere alla produzione industriale.',
          en: 'Thanks to masters like him, authentic Florentine craftsmanship continues to resist industrial mass production.',
          verbs: [{ infinitive: 'continuare', translation: 'to continue', conjugations: { present: [{ person: 'lui/lei', form: 'continua' }] } }, { infinitive: 'resistere', translation: 'to resist', conjugations: { present: [{ person: 'lui/lei', form: 'resiste' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_b1_23_l_artigiano_del_cuoio_a_firenze',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Habitual Past (Imperfetto) vs. Present',
      titleTarget: 'L\'artigiano del cuoio a Firenze',
      titleEn: 'The Leather Artisan in Florence',
      summary: 'Explore Florence\'s centuries-old leather trade in Santa Croce while practicing the habitual imperfect (era, imparava, sceglieva) against present craftsmanship.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 6,
      culturalContext: [
        'Florence has been a center for leather tanning since the Renaissance, when tanneries flourished along the Arno River due to the abundant water supply needed for vegetable tanning.',
        'Santa Croce remains the historic leather guild quarter, home to the Scuola del Cuoio, founded after World War II in the Franciscan monastery.',
      ],
      grammarSpotlightTitle: 'Imperfetto for Habitual Actions in the Past',
      grammarSpotlightParagraphs: [
        'The imperfect tense conveys repeated or habitual past routines: "imparava i segreti" (he used to learn), "sceglieva sempre pelli" (he would always choose).',
        'Contrasting this with present tense verbs ("taglia", "incide", "cuce") highlights generational continuity.',
      ],
      grammarExamples: [
        { form: 'imparava i segreti', explanation: 'habitual past action (used to learn)' },
        { form: 'sceglieva sempre', explanation: 'repeated past choice with frequency adverb sempre' },
        { form: 'conciato al vegetale', explanation: 'vegetable-tanned (traditional natural tanning process)' },
      ],
      vocabulary: [
        { term: 'il cuoio', pos: 'noun (m.)', meaning: 'leather / hide', usageNote: 'Specifically heavier, vegetable-tanned leather.' },
        { term: 'il pellame', pos: 'noun (m.)', meaning: 'raw leather material / hides', usageNote: 'Collective term for leather skins.' },
        { term: 'cucire', pos: 'verb', meaning: 'to sew / stitch', usageNote: 'Cuce a mano = sews by hand.' },
        { term: 'incidere', pos: 'verb', meaning: 'to engrave / carve', usageNote: 'Passato prossimo: ha inciso.' },
        { term: 'la bottega', pos: 'noun (f.)', meaning: 'artisan workshop', usageNote: 'Where master artisans train apprentices.' },
      ],
      comprehensionCheck: [
        { question: 'Da chi ha imparato il mestiere il maestro Bernardo?', answer: 'Ha imparato il mestiere osservando suo nonno quando era ragazzo.' },
        { question: 'Quale tipo di concia viene utilizzata tradizionalmente in Toscana?', answer: 'Viene utilizzata la concia al vegetale.' },
      ],
    },
  },

  // 24. B1 - Le maschere del Carnevale di Venezia
  {
    filename: 'it_b1_24_le_maschere_del_carnevale.json',
    story: {
      title_target: 'Le maschere del Carnevale di Venezia',
      title_en: 'The Masks of the Venice Carnival',
      contentType: 'story',
      _meta: {
        prompt: 'History and mystery of Venetian Carnival masks like the Bauta',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Historical Narrative & Relative Pronouns',
        length: '7',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Durante i giorni del Carnevale di Venezia, calli e canali si trasformano in un palcoscenico a cielo aperto.',
          en: 'During the days of the Venice Carnival, alleys and canals transform into an open-air stage.',
          verbs: [{ infinitive: 'trasformarsi', translation: 'to transform', conjugations: { present: [{ person: 'loro', form: 'si trasformano' }] } }],
        },
        {
          target: 'La maschera più celebre della tradizione veneziana è la Bauta, che garantiva l\'anonimato totale.',
          en: 'The most famous mask of Venetian tradition is the Bauta, which guaranteed total anonymity.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è' }] } }, { infinitive: 'garantire', translation: 'to guarantee', conjugations: { present: [{ person: 'lui/lei', form: 'garantiva (imp.)' }] } }],
        },
        {
          target: 'Questa maschera bianca aveva una forma speciale che permetteva a chi la indossava di bere e mangiare liberamente.',
          en: 'This white mask had a special shape that allowed whoever wore it to drink and eat freely.',
          verbs: [{ infinitive: 'avere', translation: 'to have', conjugations: { present: [{ person: 'lui/lei', form: 'aveva (imp.)' }] } }, { infinitive: 'permettere', translation: 'to allow', conjugations: { present: [{ person: 'lui/lei', form: 'permetteva (imp.)' }] } }, { infinitive: 'indossare', translation: 'to wear', conjugations: { present: [{ person: 'lui/lei', form: 'indossava (imp.)' }] } }],
        },
        {
          target: 'Inoltre alterava la voce della persona, cosicché nobili e popolani potevano conversare senza distinzioni sociali.',
          en: 'Furthermore it altered the person\'s voice, so that nobles and commoners could converse without social distinctions.',
          verbs: [{ infinitive: 'alterare', translation: 'to alter', conjugations: { present: [{ person: 'lui/lei', form: 'alterava (imp.)' }] } }, { infinitive: 'potere', translation: 'could / to be able', conjugations: { present: [{ person: 'loro', form: 'potevano (imp.)' }] } }],
        },
        {
          target: 'Gli artigiani chiamati "maschereri" fabbricavano ogni pezzo a mano con strati di cartapesta decorata.',
          en: 'The artisans called "maschereri" manufactured each piece by hand with layers of decorated papier-mâché.',
          verbs: [{ infinitive: 'fabbricare', translation: 'to manufacture', conjugations: { present: [{ person: 'loro', form: 'fabbricavano (imp.)' }] } }],
        },
        {
          target: 'Ancora oggi passeggiare per Piazza San Marco tra costumi d\'epoca regala un tuffo indietro nel tempo.',
          en: 'Even today strolling through St. Mark\'s Square among period costumes gives a plunge back into time.',
          verbs: [{ infinitive: 'passeggiare', translation: 'to stroll', conjugations: { present: [{ person: 'infinitive', form: 'passeggiare' }] } }, { infinitive: 'regalare', translation: 'to give', conjugations: { present: [{ person: 'lui/lei', form: 'regala' }] } }],
        },
        {
          target: 'Il Carnevale non è solo festa, ma la celebrazione dell\'illusione, del mistero e della libertà veneziana.',
          en: 'Carnival is not just a party, but the celebration of illusion, mystery, and Venetian liberty.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_b1_24_le_maschere_del_carnevale',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Relative Clauses & Historical Imperfect',
      titleTarget: 'Le maschere del Carnevale di Venezia',
      titleEn: 'The Masks of the Venice Carnival',
      summary: 'Discover the social history of the Venetian Bauta mask and relative clauses with che, cui, and chi.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 6,
      culturalContext: [
        'The Republic of Venice legally permitted citizens to wear the Bauta mask for up to six months of the year, enabling anonymous political discussions and egalitarian mingling.',
        'The traditional Venetian mask makers guild ("i maschereri") was officially recognized as an independent art in 1436.',
      ],
      grammarSpotlightTitle: 'Relative Pronouns: Che vs. Chi',
      grammarSpotlightParagraphs: [
        '"Che" is the invariable relative pronoun meaning who, which, or that: "la maschera che garantiva", "un dettaglio che non esiste".',
        '"Chi" is a double relative pronoun meaning "he who / whoever / those who": "permetteva a chi la indossava" (allowed whoever wore it).',
      ],
      grammarExamples: [
        { form: 'la Bauta, che garantiva', explanation: 'che as relative subject pronoun (which)' },
        { form: 'a chi la indossava', explanation: 'chi meaning "whoever / anyone who"' },
        { form: 'a cielo aperto', explanation: 'idiomatic phrase: open-air' },
      ],
      vocabulary: [
        { term: 'la calle', pos: 'noun (f.)', meaning: 'Venetian street / alley', usageNote: 'Plural: le calli (not vie).' },
        { term: 'la Bauta', pos: 'noun (f.)', meaning: 'traditional white Venetian mask', usageNote: 'Worn with a black tricorn hat and cloak.' },
        { term: 'la cartapesta', pos: 'noun (f.)', meaning: 'papier-mâché', usageNote: 'Lightweight layered material used for masks.' },
        { term: 'il nobile', pos: 'noun (m.)', meaning: 'nobleman', usageNote: 'Opposite of il popolano (commoner).' },
        { term: 'il palcoscenico', pos: 'noun (m.)', meaning: 'theater stage', usageNote: 'Un palcoscenico a cielo aperto.' },
      ],
      comprehensionCheck: [
        { question: 'Quale particolarità aveva la maschera della Bauta rispetto al cibo e alle bevande?', answer: 'La sua forma speciale permetteva di bere e mangiare senza doverla togliere.' },
        { question: 'Cosa faceva la Bauta alla voce di chi la indossava?', answer: 'Ne alterava la voce, consentendo l\'anonimato totale.' },
      ],
    },
  },

  // 25. B1 - La vendemmia nelle Langhe
  {
    filename: 'it_b1_25_la_vendemmia_nelle_langhe.json',
    story: {
      title_target: 'La vendemmia nelle Langhe',
      title_en: 'The Grape Harvest in the Langhe',
      contentType: 'story',
      _meta: {
        prompt: 'Harvesting Nebbiolo grapes for Barolo wine in Piedmont',
        targetLang: 'Italian',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Present & Agricultural Traditions',
        length: '7',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'A ottobre le colline delle Langhe in Piemonte si tingono di sfumature dorate, arancioni e violacee.',
          en: 'In October the hills of the Langhe in Piedmont become tinged with golden, orange, and purplish shades.',
          verbs: [{ infinitive: 'tingersi', translation: 'to become tinged / dye oneself', conjugations: { present: [{ person: 'loro', form: 'si tingono' }] } }],
        },
        {
          target: 'È il momento della vendemmia, l\'evento agricolo più atteso e laborioso dell\'intero anno contadino.',
          en: 'It is the moment of the grape harvest, the most anticipated and hardworking agricultural event of the entire farming year.',
          verbs: [{ infinitive: 'essere', translation: 'to be', conjugations: { present: [{ person: 'lui/lei', form: 'è' }] } }],
        },
        {
          target: 'Fin dalle prime ore del mattino i viticoltori raccolgono a mano i grappoli maturi di uva Nebbiolo.',
          en: 'From the earliest hours of the morning, winegrowers hand-harvest the ripe bunches of Nebbiolo grapes.',
          verbs: [{ infinitive: 'raccogliere', translation: 'to gather / harvest', conjugations: { present: [{ person: 'loro', form: 'raccolgono' }] } }],
        },
        {
          target: 'Tagliano i tralci con forbici speciali e ripongono i grappoli intatti in cassette forate per non schiacciarli.',
          en: 'They cut the vine shoots with special shears and place the intact bunches in perforated crates so as not to crush them.',
          verbs: [{ infinitive: 'tagliare', translation: 'to cut', conjugations: { present: [{ person: 'loro', form: 'tagliano' }] } }, { infinitive: 'riporre', translation: 'to store / place', conjugations: { present: [{ person: 'loro', form: 'ripongono' }] } }, { infinitive: 'schiacciare', translation: 'to crush', conjugations: { present: [{ person: 'infinitive', form: 'schiacciarli' }] } }],
        },
        {
          target: 'Dall\'uva Nebbiolo nascono vini leggendari come il Barolo e il Barbaresco, apprezzati in tutto il mondo.',
          en: 'From Nebbiolo grapes are born legendary wines like Barolo and Barbaresco, prized throughout the world.',
          verbs: [{ infinitive: 'nascere', translation: 'to be born / arise', conjugations: { present: [{ person: 'loro', form: 'nascono' }] } }],
        },
        {
          target: 'A mezzogiorno tutti i lavoratori si riuniscono sull\'aia per condividere un pranzo rustico con formaggi e salumi tipici.',
          en: 'At noon all the workers gather in the farmyard to share a rustic lunch with cheeses and typical cured meats.',
          verbs: [{ infinitive: 'riunirsi', translation: 'to gather', conjugations: { present: [{ person: 'loro', form: 'si riuniscono' }] } }, { infinitive: 'condividere', translation: 'to share', conjugations: { present: [{ person: 'infinitive', form: 'condividere' }] } }],
        },
        {
          target: 'Questo rito secolare unisce fatica fisica, profondo rispetto per la terra e gioia comunitaria.',
          en: 'This centuries-old rite unites physical labor, profound respect for the land, and community joy.',
          verbs: [{ infinitive: 'unire', translation: 'to unite', conjugations: { present: [{ person: 'lui/lei', form: 'unisce' }] } }],
        },
      ],
    },
    article: {
      slug: 'it_b1_25_la_vendemmia_nelle_langhe',
      hubSlug: 'italian',
      language: 'Italian',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Agricultural Vocabulary & Object Pronouns',
      titleTarget: 'La vendemmia nelle Langhe',
      titleEn: 'The Grape Harvest in the Langhe',
      summary: 'Explore the UNESCO wine landscape of the Langhe, Nebbiolo grape harvesting, and rural Italian agricultural vocabulary.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 6,
      culturalContext: [
        'The vineyard landscapes of Piedmont: Langhe-Roero and Monferrato were declared a UNESCO World Heritage site in 2014, recognizing centuries of cultural viticulture.',
        'Nebbiolo is named after "nebbia" (autumn fog), as the grape ripens late in October when thick morning fog blankets the Piedmontese valleys.',
      ],
      grammarSpotlightTitle: 'Irregular Present Verbs (Raccogliere, Riporre, Nascere)',
      grammarSpotlightParagraphs: [
        'Notice irregular present forms: raccogliere -> loro raccolgono (with hard -g- sound), riporre -> loro ripongono.',
        'Pronouns attached to infinitives with negative purpose: "per non schiacciarli" (in order not to crush them, -li = i grappoli).',
      ],
      grammarExamples: [
        { form: 'raccolgono a mano', explanation: '3rd person plural of raccogliere (irregular present)' },
        { form: 'per non schiacciarli', explanation: 'per non + infinitive schiacciare + attached plural pronoun li' },
        { form: 'si tingono', explanation: 'reflexive verb tingersi (to become colored)' },
      ],
      vocabulary: [
        { term: 'la vendemmia', pos: 'noun (f.)', meaning: 'grape harvest', usageNote: 'Fare la vendemmia = harvest grapes.' },
        { term: 'il grappolo', pos: 'noun (m.)', meaning: 'bunch of grapes', usageNote: 'Grappoli maturi = ripe grape bunches.' },
        { term: 'il viticoltore', pos: 'noun (m.)', meaning: 'winegrower / viticulturist', usageNote: 'Cultivates grapevines.' },
        { term: 'l\'aia', pos: 'noun (f.)', meaning: 'farmyard / threshing floor', usageNote: 'Traditional open space outside a farmhouse.' },
        { term: 'il tralcio', pos: 'noun (m.)', meaning: 'vine shoot / branch', usageNote: 'Plural: i tralci.' },
      ],
      comprehensionCheck: [
        { question: 'Da quale vitigno piemontese nascono il Barolo e il Barbaresco?', answer: 'Nascono dall\'uva Nebbiolo.' },
        { question: 'Perché l\'uva Nebbiolo si chiama così?', answer: 'Si chiama così perché matura a ottobre, quando la nebbia autunnale copre le colline.' },
      ],
    },
  },
];
