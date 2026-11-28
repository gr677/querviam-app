import { StoryData } from '../types';
import type { EditorialArticle } from './editorialContent';

export interface MultiStoryItem {
  filename: string;
  story: StoryData;
  article: EditorialArticle;
}

export const SPANISH_STORIES: MultiStoryItem[] = [
  // 1. A1 - Un desayuno en Madrid
  {
    filename: 'es_a1_01_un_desayuno_en_madrid.json',
    story: {
      title_target: 'Un desayuno en Madrid',
      title_en: 'A Breakfast in Madrid',
      contentType: 'story',
      _meta: {
        prompt: 'A simple morning breakfast at a café in Madrid',
        targetLang: 'Spanish',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Present Tense',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Por la mañana entro en una cafetería luminosa cerca de la Gran Vía.',
          en: 'In the morning I enter a bright café near Gran Vía.',
          verbs: [{ infinitive: 'entrar', translation: 'to enter', conjugations: { present: [{ person: 'yo', form: 'entro' }, { person: 'tú', form: 'entras' }, { person: 'él/ella', form: 'entra' }] } }],
        },
        {
          target: 'El camarero saluda amablemente detrás de la barra de madera.',
          en: 'The waiter greets kindly behind the wooden counter.',
          verbs: [{ infinitive: 'saludar', translation: 'to greet', conjugations: { present: [{ person: 'él/ella', form: 'saluda' }] } }],
        },
        {
          target: 'Pido un café con leche caliente y una tostada con tomate y aceite de oliva.',
          en: 'I order a hot white coffee and toast with tomato and olive oil.',
          verbs: [{ infinitive: 'pedir', translation: 'to ask for / order', conjugations: { present: [{ person: 'yo', form: 'pido' }] } }],
        },
        {
          target: 'El pan está crujiente y el aroma del café llena todo el local.',
          en: 'The bread is crispy and the aroma of coffee fills the whole place.',
          verbs: [
            { infinitive: 'estar', translation: 'to be (state)', conjugations: { present: [{ person: 'él/ella', form: 'está' }] } },
            { infinitive: 'llenar', translation: 'to fill', conjugations: { present: [{ person: 'él/ella', form: 'llena' }] } },
          ],
        },
        {
          target: 'Leo las noticias tranquilamente mientras la ciudad empieza a trabajar.',
          en: 'I read the news peacefully while the city begins to work.',
          verbs: [
            { infinitive: 'leer', translation: 'to read', conjugations: { present: [{ person: 'yo', form: 'leo' }] } },
            { infinitive: 'empezar', translation: 'to begin', conjugations: { present: [{ person: 'él/ella', form: 'empieza' }] } },
          ],
        },
        {
          target: 'Madrid es una capital llena de energía y vida en cada rincón.',
          en: 'Madrid is a capital full of energy and life in every corner.',
          verbs: [{ infinitive: 'ser', translation: 'to be (essence)', conjugations: { present: [{ person: 'él/ella', form: 'es' }] } }],
        },
      ],
    },
    article: {
      slug: 'es_a1_01_un_desayuno_en_madrid',
      hubSlug: 'spanish',
      language: 'Spanish',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Present Tense & Routine',
      titleTarget: 'Un desayuno en Madrid',
      titleEn: 'A Breakfast in Madrid',
      summary: 'Practice basic first-person Spanish verbs and essential café vocabulary during a typical morning breakfast in central Madrid.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'A traditional Spanish breakfast is simple and savory: pan con tomate (toasted baguette rubbed with fresh grated tomato and virgin olive oil) accompanied by café con leche.',
        'Gran Vía is Madrid\'s iconic 20th-century boulevard, known for early Art Deco architecture and bustling morning energy.',
      ],
      grammarSpotlightTitle: 'First Person Present Tense (-o Endings)',
      grammarSpotlightParagraphs: [
        'Regular present tense verbs for the subject "yo" (I) end with -o: entro (entrar), pido (pedir), leo (leer).',
        'Just like in Italian, Spanish subject pronouns are usually omitted because the verb ending clarifies who is performing the action.',
      ],
      grammarExamples: [
        { form: 'entro en una cafetería', explanation: 'yo entro (entrar): I enter' },
        { form: 'pido un café', explanation: 'stem-changing e→i verb: yo pido (pedir)' },
        { form: 'leo las noticias', explanation: 'yo leo (leer): I read' },
      ],
      vocabulary: [
        { term: 'la tostada', pos: 'noun (f.)', meaning: 'toast / toasted bread', usageNote: 'Tostada con tomate is Spain\'s classic breakfast staple.' },
        { term: 'el camarero', pos: 'noun (m.)', meaning: 'waiter', usageNote: 'Feminine: la camarera.' },
        { term: 'la barra', pos: 'noun (f.)', meaning: 'counter / bar', usageNote: 'Tomar café en la barra = drinking coffee standing at the counter.' },
        { term: 'crujiente', pos: 'adj.', meaning: 'crispy / crunchy', usageNote: 'El pan crujiente = crispy bread.' },
        { term: 'el rincón', pos: 'noun (m.)', meaning: 'corner (inside angle / hidden spot)', usageNote: 'Distinct from la esquina (street corner).' },
      ],
      comprehensionCheck: [
        { question: '¿Qué pide el protagonista para desayunar?', answer: 'Pide un café con leche caliente y una tostada con tomate y aceite de oliva.' },
        { question: '¿Cómo es el ambiente de Madrid según el texto?', answer: 'Madrid es una capital llena de energía y vida en cada rincón.' },
      ],
    },
  },

  // 2. A1 - La tienda del barrio
  {
    filename: 'es_a1_02_la_tienda_del_barrio.json',
    story: {
      title_target: 'La tienda del barrio',
      title_en: 'The Neighborhood Store',
      contentType: 'discussion',
      _meta: {
        prompt: 'Buying fresh fruit and vegetables in a neighborhood shop',
        targetLang: 'Spanish',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Present Tense & Politeness',
        length: '6',
        contentType: 'discussion',
        isFact: true,
      },
      sentences: [
        {
          target: '—¡Buenos días! ¿Tiene naranjas dulces de Valencia hoy?',
          en: '—Good morning! Do you have sweet oranges from Valencia today?',
          verbs: [{ infinitive: 'tener', translation: 'to have', conjugations: { present: [{ person: 'usted', form: 'tiene' }] } }],
        },
        {
          target: '—Sí, por supuesto, acaban de llegar esta mañana muy frescas.',
          en: '—Yes, of course, they just arrived very fresh this morning.',
          verbs: [{ infinitive: 'acabar', translation: 'to finish / have just', conjugations: { present: [{ person: 'ellas', form: 'acaban' }] } }],
        },
        {
          target: '—Perfecto, quiero dos kilos de naranjas y un racimo de plátanos.',
          en: '—Perfect, I want two kilos of oranges and a bunch of bananas.',
          verbs: [{ infinitive: 'querer', translation: 'to want', conjugations: { present: [{ person: 'yo', form: 'quiero' }] } }],
        },
        {
          target: '—Muy bien, ¿necesita también tomates para ensalada?',
          en: '—Very well, do you also need tomatoes for salad?',
          verbs: [{ infinitive: 'necesitar', translation: 'to need', conjugations: { present: [{ person: 'usted', form: 'necesita' }] } }],
        },
        {
          target: '—Sí, medio kilo de tomates maduros, por favor.',
          en: '—Yes, half a kilo of ripe tomatoes, please.',
          verbs: [],
        },
        {
          target: '—Son seis euros en total. ¡Muchas gracias y buen día!',
          en: '—That is six euros in total. Thank you very much and have a good day!',
          verbs: [{ infinitive: 'ser', translation: 'to be', conjugations: { present: [{ person: 'ellos', form: 'son' }] } }],
        },
      ],
    },
    article: {
      slug: 'es_a1_02_la_tienda_del_barrio',
      hubSlug: 'spanish',
      language: 'Spanish',
      level: 'Intro (A1)',
      category: 'Dialogue',
      tenseFocus: 'Polite Requests & Shopping Vocabulary',
      titleTarget: 'La tienda del barrio',
      titleEn: 'The Neighborhood Store',
      summary: 'Learn how to buy produce and ask polite questions in a local Spanish neighborhood greengrocer (frutería).',
      publishedDate: '2026-11-21',
      updatedDate: '2026-11-28',
      readingMinutes: 3,
      culturalContext: [
        'Neighborhood fruterías (fruit and vegetable shops) remain a pillar of daily Spanish life, valued for freshness and friendly banter.',
        'Spain is the largest producer of citrus fruit in the European Union, with Valencia being the historic heartland of orange groves.',
      ],
      grammarSpotlightTitle: 'Using Usted for Polite Inquiries',
      grammarSpotlightParagraphs: [
        'When addressing store clerks or elders politely, Spanish speakers use the third-person verb form corresponding to "usted": ¿Tiene naranjas? (Do you have oranges?), ¿Necesita algo más? (Do you need anything else?).',
        'To express desires politely, use "quiero" (I want) or "quisiera" (I would like).',
      ],
      grammarExamples: [
        { form: '¿Tiene naranjas?', explanation: 'usted tiene (tener) - polite singular question' },
        { form: 'acaban de llegar', explanation: 'acabar de + infinitive: to have just done something' },
        { form: 'quiero dos kilos', explanation: 'querer (yo quiero) + quantity' },
      ],
      vocabulary: [
        { term: 'el racimo', pos: 'noun (m.)', meaning: 'bunch / cluster', usageNote: 'Un racimo de plátanos / de uvas.' },
        { term: 'maduro', pos: 'adj.', meaning: 'ripe / mature', usageNote: 'Tomates maduros = ripe tomatoes.' },
        { term: 'por supuesto', pos: 'phrase', meaning: 'of course / certainly', usageNote: 'Standard polite affirmation.' },
        { term: 'fresco', pos: 'adj.', meaning: 'fresh / cool', usageNote: 'Feminine: fresca.' },
        { term: 'en total', pos: 'phrase', meaning: 'in total / altogether', usageNote: 'Son seis euros en total.' },
      ],
      comprehensionCheck: [
        { question: '¿Cuántos kilos de naranjas compra el cliente?', answer: 'Compra dos kilos de naranjas.' },
        { question: '¿Cuánto cuesta toda la compra en total?', answer: 'Cuesta seis euros en total.' },
      ],
    },
  },

  // 3. A1 - Mi familia en Sevilla
  {
    filename: 'es_a1_03_mi_familia_en_sevilla.json',
    story: {
      title_target: 'Mi familia en Sevilla',
      title_en: 'My Family in Seville',
      contentType: 'story',
      _meta: {
        prompt: 'Describing family members and daily life in Andalusia',
        targetLang: 'Spanish',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Present Tense (Ser & Tener)',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Mi familia vive en una casa blanca tradicional en el centro de Sevilla.',
          en: 'My family lives in a traditional white house in the center of Seville.',
          verbs: [{ infinitive: 'vivir', translation: 'to live', conjugations: { present: [{ person: 'él/ella', form: 'vive' }] } }],
        },
        {
          target: 'Mi padre se llama Manuel y trabaja como profesor de guitarra.',
          en: 'My father is named Manuel and works as a guitar teacher.',
          verbs: [
            { infinitive: 'llamarse', translation: 'to be named', conjugations: { present: [{ person: 'él/ella', form: 'se llama' }] } },
            { infinitive: 'trabajar', translation: 'to work', conjugations: { present: [{ person: 'él/ella', form: 'trabaja' }] } },
          ],
        },
        {
          target: 'Mi madre es arquitecta y diseña patios andaluces llenos de flores.',
          en: 'My mother is an architect and designs Andalusian courtyards full of flowers.',
          verbs: [
            { infinitive: 'ser', translation: 'to be', conjugations: { present: [{ person: 'él/ella', form: 'es' }] } },
            { infinitive: 'diseñar', translation: 'to design', conjugations: { present: [{ person: 'él/ella', form: 'diseña' }] } },
          ],
        },
        {
          target: 'Tengo un hermano menor que estudia medicina en la universidad.',
          en: 'I have a younger brother who studies medicine at university.',
          verbs: [
            { infinitive: 'tener', translation: 'to have', conjugations: { present: [{ person: 'yo', form: 'tengo' }] } },
            { infinitive: 'estudiar', translation: 'to study', conjugations: { present: [{ person: 'él/ella', form: 'estudia' }] } },
          ],
        },
        {
          target: 'Los domingos cenamos todos juntos en el patio al aire libre.',
          en: 'On Sundays we all have dinner together in the open-air courtyard.',
          verbs: [{ infinitive: 'cenar', translation: 'to have dinner', conjugations: { present: [{ person: 'nosotros', form: 'cenamos' }] } }],
        },
        {
          target: 'Nuestra casa siempre huele a azahar y jazmín en primavera.',
          en: 'Our house always smells of orange blossom and jasmine in spring.',
          verbs: [{ infinitive: 'oler', translation: 'to smell', conjugations: { present: [{ person: 'él/ella', form: 'huele' }] } }],
        },
      ],
    },
    article: {
      slug: 'es_a1_03_mi_familia_en_sevilla',
      hubSlug: 'spanish',
      language: 'Spanish',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Descriptive Present (Ser, Tener, Vivir)',
      titleTarget: 'Mi familia en Sevilla',
      titleEn: 'My Family in Seville',
      summary: 'Learn family vocabulary, professions, and descriptions set in the fragrant courtyards of Seville, Andalusia.',
      publishedDate: '2026-11-22',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'The Andalusian patio is a historic domestic feature inherited from Roman and Moorish traditions, built with tiled fountains to keep homes cool during hot summers.',
        'Azahar is the citrus flower of Seville\'s bitter orange trees, famous for perfuming city streets every April.',
      ],
      grammarSpotlightTitle: 'Distinguishing Ser (Identity) and Tener (Possession / Age)',
      grammarSpotlightParagraphs: [
        'Use "ser" for permanent identity, origin, and profession: Mi madre es arquitecta (no indefinite article "una" is needed before unmodified professions in Spanish).',
        'Use "tener" for family relationships and possessions: Tengo un hermano menor.',
      ],
      grammarExamples: [
        { form: 'es arquitecta', explanation: 'ser + profession (omit indefinite article un/una)' },
        { form: 'tengo un hermano', explanation: 'irregular yo form of tener (yo tengo)' },
        { form: 'huele a azahar', explanation: 'oler a + noun: to smell like something' },
      ],
      vocabulary: [
        { term: 'el patio', pos: 'noun (m.)', meaning: 'courtyard / inner garden', usageNote: 'Central social space in Andalusian homes.' },
        { term: 'el azahar', pos: 'noun (m.)', meaning: 'orange blossom', usageNote: 'Signature scent of Seville in spring.' },
        { term: 'el jazmín', pos: 'noun (m.)', meaning: 'jasmine', usageNote: 'Plural: los jazmines.' },
        { term: 'al aire libre', pos: 'phrase', meaning: 'outdoors / in the open air', usageNote: 'Cenar al aire libre = dine outside.' },
        { term: 'menor', pos: 'adj.', meaning: 'younger / minor', usageNote: 'Hermano menor = younger brother.' },
      ],
      comprehensionCheck: [
        { question: '¿A qué se dedica el padre del protagonista?', answer: 'Trabaja como profesor de guitarra.' },
        { question: '¿Qué olor tiene la casa en primavera?', answer: 'Huele a azahar y a jazmín.' },
      ],
    },
  },

  // 4. A2 - Un paseo por el Parque del Retiro
  {
    filename: 'es_a2_04_un_paseo_por_el_parque_del_retiro.json',
    story: {
      title_target: 'Un paseo por el Parque del Retiro',
      title_en: 'A Walk in Retiro Park',
      contentType: 'story',
      _meta: {
        prompt: 'A relaxing afternoon walk around Madrid’s Retiro Park',
        targetLang: 'Spanish',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Estar + Gerundio & Estar with Locations',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Esta tarde el sol brilla sobre los senderos verdes del Parque del Retiro.',
          en: 'This afternoon the sun shines over the green paths of Retiro Park.',
          verbs: [{ infinitive: 'brillar', translation: 'to shine', conjugations: { present: [{ person: 'él/ella', form: 'brilla' }] } }],
        },
        {
          target: 'Muchas familias están remando en barcas azules sobre el estanque grande.',
          en: 'Many families are rowing in blue boats on the large pond.',
          verbs: [{ infinitive: 'remar', translation: 'to row', conjugations: { present: [{ person: 'ellos', form: 'están remando' }] } }],
        },
        {
          target: 'Cerca del Palacio de Cristal, varios músicos están tocando guitarras clásicas.',
          en: 'Near the Crystal Palace, several musicians are playing classical guitars.',
          verbs: [{ infinitive: 'tocar', translation: 'to play (instrument)', conjugations: { present: [{ person: 'ellos', form: 'están tocando' }] } }],
        },
        {
          target: 'Me siento bajo la sombra de un castaño antiguo para descansar y contemplar el agua.',
          en: 'I sit down under the shade of an old chestnut tree to rest and gaze at the water.',
          verbs: [
            { infinitive: 'sentarse', translation: 'to sit down', conjugations: { present: [{ person: 'yo', form: 'me siento' }] } },
            { infinitive: 'descansar', translation: 'to rest', conjugations: {} },
            { infinitive: 'contemplar', translation: 'to contemplate', conjugations: {} },
          ],
        },
        {
          target: 'El aire huele a hierba fresca y se oyen risas lejanas por todas partes.',
          en: 'The air smells of fresh grass and distant laughter is heard everywhere.',
          verbs: [
            { infinitive: 'oler', translation: 'to smell', conjugations: { present: [{ person: 'él/ella', form: 'huele' }] } },
            { infinitive: 'oírse', translation: 'to be heard', conjugations: { present: [{ person: 'ellos', form: 'se oyen' }] } },
          ],
        },
        {
          target: 'El parque es el verdadero pulmón verde y pacífico de la capital española.',
          en: 'The park is the true green and peaceful lung of the Spanish capital.',
          verbs: [{ infinitive: 'ser', translation: 'to be', conjugations: { present: [{ person: 'él/ella', form: 'es' }] } }],
        },
      ],
    },
    article: {
      slug: 'es_a2_04_un_paseo_por_el_parque_del_retiro',
      hubSlug: 'spanish',
      language: 'Spanish',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Present Progressive (Estar + Gerundio)',
      titleTarget: 'Un paseo por el Parque del Retiro',
      titleEn: 'A Walk in Retiro Park',
      summary: 'Learn the Spanish present progressive tense while enjoying a tranquil stroll through Madrid’s UNESCO-listed Retiro Park.',
      publishedDate: '2026-11-23',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'The Buen Retiro Park, created in the 17th century for King Philip IV, is now a UNESCO World Heritage site known as the "Landscape of Light".',
        'Rowing a rental boat on the Estanque Grande is one of Madrid\'s most cherished weekend pastimes.',
      ],
      grammarSpotlightTitle: 'The Present Progressive (Estar + Gerundio)',
      grammarSpotlightParagraphs: [
        'To express actions actively happening right now, combine the present tense of "estar" with the gerund (-ando for -ar verbs, -iendo for -er/-ir verbs).',
        'Examples from the story: están remando (they are rowing), están tocando (they are playing).',
      ],
      grammarExamples: [
        { form: 'están remando', explanation: 'estar (ellos están) + remar (remando)' },
        { form: 'están tocando', explanation: 'estar (ellos están) + tocar (tocando)' },
        { form: 'me siento bajo la sombra', explanation: 'reflexive verb sentarse (e→ie stem-change): yo me siento' },
      ],
      vocabulary: [
        { term: 'el sendero', pos: 'noun (m.)', meaning: 'path / walking trail', usageNote: 'Senderos verdes = green footpaths.' },
        { term: 'la barca', pos: 'noun (f.)', meaning: 'small rowboat', usageNote: 'Barcas de recreo en el estanque.' },
        { term: 'el estanque', pos: 'noun (m.)', meaning: 'pond / small artificial lake', usageNote: 'El Estanque Grande del Retiro.' },
        { term: 'el castaño', pos: 'noun (m.)', meaning: 'chestnut tree', usageNote: 'The nut itself is la castaña.' },
        { term: 'el pulmón', pos: 'noun (m.)', meaning: 'lung', usageNote: 'Metaphor: pulmón verde = green lung of a city.' },
      ],
      comprehensionCheck: [
        { question: '¿Qué hacen las familias en el estanque grande?', answer: 'Están remando en barcas azules.' },
        { question: '¿Dónde se sienta el protagonista a descansar?', answer: 'Se sienta bajo la sombra de un castaño antiguo cerca del Palacio de Cristal.' },
      ],
    },
  },

  // 5. A2 - Fin de semana en Toledo
  {
    filename: 'es_a2_05_fin_de_semana_en_toledo.json',
    story: {
      title_target: 'Fin de semana en Toledo',
      title_en: 'Weekend in Toledo',
      contentType: 'story',
      _meta: {
        prompt: 'A weekend cultural getaway to the historic city of Toledo',
        targetLang: 'Spanish',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Pretérito Indefinido (Simple Past)',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'El sábado pasado viajamos en tren rápido desde Madrid hasta la antigua Toledo.',
          en: 'Last Saturday we traveled by fast train from Madrid to ancient Toledo.',
          verbs: [{ infinitive: 'viajar', translation: 'to travel', conjugations: { past: [{ person: 'nosotros', form: 'viajamos' }] } }],
        },
        {
          target: 'Cruzamos a pie el imponente puente de Alcántara sobre las aguas del río Tajo.',
          en: 'We crossed on foot the imposing Alcántara bridge over the waters of the Tagus River.',
          verbs: [{ infinitive: 'cruzar', translation: 'to cross', conjugations: { past: [{ person: 'nosotros', form: 'cruzamos' }] } }],
        },
        {
          target: 'Subimos por callejuelas empedradas hasta la plaza principal de Zocodover.',
          en: 'We climbed through cobblestone alleyways up to the main square of Zocodover.',
          verbs: [{ infinitive: 'subir', translation: 'to climb / go up', conjugations: { past: [{ person: 'nosotros', form: 'subimos' }] } }],
        },
        {
          target: 'Visitamos la catedral gótica y admiramos los cuadros fascinantes del pintor El Greco.',
          en: 'We visited the gothic cathedral and admired the fascinating paintings of the painter El Greco.',
          verbs: [
            { infinitive: 'visitar', translation: 'to visit', conjugations: { past: [{ person: 'nosotros', form: 'visitamos' }] } },
            { infinitive: 'admirar', translation: 'to admire', conjugations: { past: [{ person: 'nosotros', form: 'admiramos' }] } },
          ],
        },
        {
          target: 'Al mediodía comimos mazapán artesanal y compramos una espada tradicional de acero.',
          en: 'At noon we ate artisan marzipan and bought a traditional steel sword.',
          verbs: [
            { infinitive: 'comer', translation: 'to eat', conjugations: { past: [{ person: 'nosotros', form: 'comimos' }] } },
            { infinitive: 'comprar', translation: 'to buy', conjugations: { past: [{ person: 'nosotros', form: 'compramos' }] } },
          ],
        },
        {
          target: 'Fue una experiencia inolvidable que nos transportó siglos atrás en el tiempo.',
          en: 'It was an unforgettable experience that transported us centuries back in time.',
          verbs: [
            { infinitive: 'ser', translation: 'to be', conjugations: { past: [{ person: 'él/ella', form: 'fue' }] } },
            { infinitive: 'transportar', translation: 'to transport', conjugations: { past: [{ person: 'él/ella', form: 'transportó' }] } },
          ],
        },
      ],
    },
    article: {
      slug: 'es_a2_05_fin_de_semana_en_toledo',
      hubSlug: 'spanish',
      language: 'Spanish',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Pretérito Indefinido (Completed Past Actions)',
      titleTarget: 'Fin de semana en Toledo',
      titleEn: 'Weekend in Toledo',
      summary: 'Practice past tense regular and irregular verbs while exploring Toledo, Spain\'s medieval "City of Three Cultures".',
      publishedDate: '2026-11-23',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Toledo is known as the "City of the Three Cultures" because Christian, Muslim, and Jewish communities coexisted peacefully there for centuries.',
        'Toledo marzipan (mazapán) has been handcrafted by convent nuns and confectioners with almonds and sugar since at least the 13th century.',
      ],
      grammarSpotlightTitle: 'The Pretérito Indefinido (Simple Past)',
      grammarSpotlightParagraphs: [
        'The pretérito indefinido narrates completed actions that took place at a specific moment in the past.',
        'Notice how the "nosotros" form for -ar and -ir verbs is identical in present and preterite (viajamos, subimos), while context determines the tense.',
        'The verb "ser" has the irregular past form "fue" (it was).',
      ],
      grammarExamples: [
        { form: 'viajamos en tren', explanation: 'viajar (nosotros viajamos): we traveled' },
        { form: 'comimos mazapán', explanation: 'comer (nosotros comimos): we ate' },
        { form: 'fue una experiencia', explanation: 'irregular preterite of ser (él/ella fue)' },
      ],
      vocabulary: [
        { term: 'empedrado', pos: 'adj.', meaning: 'cobblestone / paved with stones', usageNote: 'Callejuelas empedradas = narrow cobblestone alleys.' },
        { term: 'el mazapán', pos: 'noun (m.)', meaning: 'marzipan (sweet almond paste)', usageNote: 'Famous specialty of Toledo.' },
        { term: 'el acero', pos: 'noun (m.)', meaning: 'steel', usageNote: 'El acero toledano = Toledo steel, renowned for swordmaking.' },
        { term: 'a pie', pos: 'phrase', meaning: 'on foot', usageNote: 'Cruzamos a pie = we crossed on foot.' },
        { term: 'inolvidable', pos: 'adj.', meaning: 'unforgettable', usageNote: 'Una experiencia inolvidable.' },
      ],
      comprehensionCheck: [
        { question: '¿Qué río rodea la ciudad de Toledo en el relato?', answer: 'El río Tajo.' },
        { question: '¿Qué dulce tradicional probaron al mediodía?', answer: 'Comieron mazapán artesanal de Toledo.' },
      ],
    },
  },

  // 6. A2 - La receta de la tortilla de patatas
  {
    filename: 'es_a2_06_la_receta_de_la_tortilla.json',
    story: {
      title_target: 'La receta de la tortilla de patatas',
      title_en: 'The Potato Omelet Recipe',
      contentType: 'discussion',
      _meta: {
        prompt: 'Cooking an authentic Spanish tortilla with grandmother advice',
        targetLang: 'Spanish',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Informal Imperative & Sequence Words',
        length: '6',
        contentType: 'discussion',
        isFact: true,
      },
      sentences: [
        {
          target: 'Primero pela cuatro patatas grandes y córtalas en rodajas finas y uniformes.',
          en: 'First peel four large potatoes and cut them into thin, even slices.',
          verbs: [
            { infinitive: 'pelar', translation: 'to peel', conjugations: { imperative: [{ person: 'tú', form: 'pela' }] } },
            { infinitive: 'cortar', translation: 'to cut', conjugations: { imperative: [{ person: 'tú', form: 'corta' }] } },
          ],
        },
        {
          target: 'Calienta abundante aceite de oliva virgen en una sartén honda a fuego lento.',
          en: 'Heat plenty of virgin olive oil in a deep frying pan over low heat.',
          verbs: [{ infinitive: 'calentar', translation: 'to heat', conjugations: { imperative: [{ person: 'tú', form: 'calienta' }] } }],
        },
        {
          target: 'Fríe las patatas despacio junto con media cebolla picada hasta que estén tiernas.',
          en: 'Fry the potatoes slowly together with half a chopped onion until they are tender.',
          verbs: [{ infinitive: 'freír', translation: 'to fry', conjugations: { imperative: [{ person: 'tú', form: 'fríe' }] } }],
        },
        {
          target: 'Bate cinco huevos camperos con una pizca de sal en un bol espacioso.',
          en: 'Beat five free-range eggs with a pinch of salt in a spacious bowl.',
          verbs: [{ infinitive: 'batir', translation: 'to beat / whisk', conjugations: { imperative: [{ person: 'tú', form: 'bate' }] } }],
        },
        {
          target: 'Mezcla las patatas calientes con el huevo y déjalo reposar cinco minutos.',
          en: 'Mix the hot potatoes with the egg and let it rest for five minutes.',
          verbs: [
            { infinitive: 'mezclar', translation: 'to mix', conjugations: { imperative: [{ person: 'tú', form: 'mezcla' }] } },
            { infinitive: 'dejar', translation: 'to leave / let', conjugations: { imperative: [{ person: 'tú', form: 'deja' }] } },
          ],
        },
        {
          target: 'Cuaja la tortilla dos minutos por cada lado y sírvela jugosa en el centro.',
          en: 'Set the omelet for two minutes on each side and serve it juicy in the center.',
          verbs: [
            { infinitive: 'cuajar', translation: 'to set / curdle', conjugations: { imperative: [{ person: 'tú', form: 'cuaja' }] } },
            { infinitive: 'servir', translation: 'to serve', conjugations: { imperative: [{ person: 'tú', form: 'sirve' }] } },
          ],
        },
      ],
    },
    article: {
      slug: 'es_a2_06_la_receta_de_la_tortilla',
      hubSlug: 'spanish',
      language: 'Spanish',
      level: 'Beginner (A2)',
      category: 'Dialogue',
      tenseFocus: 'Affirmative Commands (Imperativo)',
      titleTarget: 'La receta de la tortilla de patatas',
      titleEn: 'The Potato Omelet Recipe',
      summary: 'Master informal affirmative Spanish commands and sequence words while cooking Spain\'s national culinary treasure: the tortilla española.',
      publishedDate: '2026-11-24',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'The greatest friendly debate in Spain is "con cebolla o sin cebolla" (with onion or without onion) in the tortilla de patatas.',
        'A prized Spanish tortilla is cooked so that the exterior is golden but the interior remains "jugosa" (slightly runny and moist).',
      ],
      grammarSpotlightTitle: 'Affirmative Tú Commands (Imperativo Afirmativo)',
      grammarSpotlightParagraphs: [
        'Regular affirmative informal commands (tú) use the third-person singular of the present indicative: pela (pelar), calienta (calentar), bate (batir), mezcla (mezclar).',
        'Direct object pronouns attach directly to the end of affirmative imperative verbs: córtalas (corta + las), déjalo (deja + lo), sírvela (sirve + la). An accent mark is added to maintain the original stress.',
      ],
      grammarExamples: [
        { form: 'pela cuatro patatas', explanation: 'tú command of pelar' },
        { form: 'córtalas en rodajas', explanation: 'imperative corta + attached object pronoun las' },
        { form: 'sírvela jugosa', explanation: 'stem-changing imperative sirve + la' },
      ],
      vocabulary: [
        { term: 'la sartén', pos: 'noun (f.)', meaning: 'frying pan', usageNote: 'En España sartén es femenino (la sartén).' },
        { term: 'la rodaja', pos: 'noun (f.)', meaning: 'round slice', usageNote: 'Rodajas finas de patata.' },
        { term: 'cuajar', pos: 'verb', meaning: 'to set / firm up (eggs/milk)', usageNote: 'Cuajar la tortilla = set the omelet.' },
        { term: 'jugoso', pos: 'adj.', meaning: 'juicy / runny', usageNote: 'Una tortilla jugosa por dentro.' },
        { term: 'el fuego lento', pos: 'noun phrase', meaning: 'low heat / gentle simmer', usageNote: 'Cocinar a fuego lento.' },
      ],
      comprehensionCheck: [
        { question: '¿Cuánto tiempo debe reposar la mezcla de patatas y huevo antes de cocinarla?', answer: 'Debe reposar cinco minutos.' },
        { question: '¿Cómo debe quedar la tortilla en el centro?', answer: 'Debe quedar jugosa.' },
      ],
    },
  },

  // 7. B1 - La Feria de Abril en Sevilla
  {
    filename: 'es_b1_07_la_feria_de_abril_en_sevilla.json',
    story: {
      title_target: 'La Feria de Abril en Sevilla',
      title_en: 'The April Fair in Seville',
      contentType: 'story',
      _meta: {
        prompt: 'Experiencing the sights, music, and traditions of Seville’s April Fair',
        targetLang: 'Spanish',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Imperfecto vs. Indefinido',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Cuando llegamos al recinto ferial de Los Remedios, miles de farolillos de colores iluminaban la noche.',
          en: 'When we arrived at the Los Remedios fairgrounds, thousands of colorful paper lanterns were illuminating the night.',
          verbs: [
            { infinitive: 'llegar', translation: 'to arrive', conjugations: { past: [{ person: 'nosotros', form: 'llegamos' }] } },
            { infinitive: 'iluminar', translation: 'to illuminate', conjugations: { past: [{ person: 'ellos', form: 'iluminaban' }] } },
          ],
        },
        {
          target: 'Las mujeres vestían elegantes trajes de flamenca con volantes vivos y peinetas brillantes.',
          en: 'Women were wearing elegant flamenco dresses with vibrant ruffles and shiny high combs.',
          verbs: [{ infinitive: 'vestir', translation: 'to wear / dress', conjugations: { past: [{ person: 'ellas', form: 'vestían' }] } }],
        },
        {
          target: 'Desde el interior de las casetas sonaban sevillanas alegres y se escuchaba el taconeo rítmico.',
          en: 'From inside the marquees cheerful sevillanas were playing and rhythmic heel-tapping was heard.',
          verbs: [
            { infinitive: 'sonar', translation: 'to sound / play', conjugations: { past: [{ person: 'ellas', form: 'sonaban' }] } },
            { infinitive: 'escucharse', translation: 'to be heard', conjugations: { past: [{ person: 'él/ella', form: 'se escuchaba' }] } },
          ],
        },
        {
          target: 'Un amigo sevillano nos invitó a su caseta familiar y nos ofreció una copa de rebujito fresco.',
          en: 'A Sevillian friend invited us to his family tent and offered us a glass of cool rebujito.',
          verbs: [
            { infinitive: 'invitar', translation: 'to invite', conjugations: { past: [{ person: 'él/ella', form: 'invitó' }] } },
            { infinitive: 'ofrecer', translation: 'to offer', conjugations: { past: [{ person: 'él/ella', form: 'ofreció' }] } },
          ],
        },
        {
          target: 'Bailamos y conversamos alegremente hasta el amanecer sin notar el paso de las horas.',
          en: 'We danced and talked happily until dawn without noticing the passage of the hours.',
          verbs: [
            { infinitive: 'bailar', translation: 'to dance', conjugations: { past: [{ person: 'nosotros', form: 'bailamos' }] } },
            { infinitive: 'conversar', translation: 'to converse', conjugations: { past: [{ person: 'nosotros', form: 'conversamos' }] } },
          ],
        },
        {
          target: 'La feria refleja la profunda devoción andaluza por la música, la hospitalidad y la fiesta.',
          en: 'The fair reflects the deep Andalusian devotion to music, hospitality, and celebration.',
          verbs: [{ infinitive: 'reflejar', translation: 'to reflect', conjugations: { present: [{ person: 'él/ella', form: 'refleja' }] } }],
        },
      ],
    },
    article: {
      slug: 'es_b1_07_la_feria_de_abril_en_sevilla',
      hubSlug: 'spanish',
      language: 'Spanish',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Pretérito Imperfecto vs. Indefinido',
      titleTarget: 'La Feria de Abril en Sevilla',
      titleEn: 'The April Fair in Seville',
      summary: 'Learn when to use the imperfect for setting the scene and the preterite for focal events during Seville’s world-famous spring festival.',
      publishedDate: '2026-11-24',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'The Feria de Abril started in 1846 as a livestock agricultural fair and grew into Spain\'s most glamorous cultural spectacle.',
        'Rebujito is the signature drink of the fair, blending dry Manzanilla sherry from Sanlúcar de Barrameda with lemon-lime soda and fresh mint over ice.',
      ],
      grammarSpotlightTitle: 'Imperfect (Background) vs. Preterite (Pivotal Action)',
      grammarSpotlightParagraphs: [
        'Use the Imperfecto to describe the ongoing scenery, mood, and conditions: iluminaban (were shining), vestían (were wearing), sonaban (were sounding).',
        'Use the Indefinido for specific events that interrupted or moved the story forward: nos invitó (he invited us), nos ofreció (he offered us).',
      ],
      grammarExamples: [
        { form: 'farolillos iluminaban la noche', explanation: 'imperfect: ongoing descriptive background state' },
        { form: 'un amigo nos invitó', explanation: 'preterite: punctual event that happened at that moment' },
        { form: 'se escuchaba el taconeo', explanation: 'passive reflexive with imperfect: rhythmic tapping was heard' },
      ],
      vocabulary: [
        { term: 'el farolillo', pos: 'noun (m.)', meaning: 'small paper lantern', usageNote: 'Signature hanging decorations of the fair.' },
        { term: 'la caseta', pos: 'noun (f.)', meaning: 'fair tent / marquee', usageNote: 'Private or public hospitality tents at the Feria.' },
        { term: 'el volante', pos: 'noun (m.)', meaning: 'ruffle / flounce', usageNote: 'The wavy fabric layers on flamenco dresses.' },
        { term: 'el taconeo', pos: 'noun (m.)', meaning: 'heel-tapping / footwork', usageNote: 'Flamenco dance percussion produced with shoe heels.' },
        { term: 'el rebujito', pos: 'noun (m.)', meaning: 'sherry & soda spritzer', usageNote: 'Manzanilla wine with sparkling soda and mint.' },
      ],
      comprehensionCheck: [
        { question: '¿Qué bebida típica les ofreció el amigo en la caseta?', answer: 'Les ofreció una copa de rebujito fresco.' },
        { question: '¿Hasta qué momento bailaron y conversaron en la feria?', answer: 'Bailaron y conversaron hasta el amanecer.' },
      ],
    },
  },

  // 8. B1 - Senderismo en los Picos de Europa
  {
    filename: 'es_b1_08_senderismo_en_los_picos_de_europa.json',
    story: {
      title_target: 'Senderismo en los Picos de Europa',
      title_en: 'Hiking in the Picos de Europa',
      contentType: 'story',
      _meta: {
        prompt: 'Trekking through the rugged mountains of Asturias and Cantabria',
        targetLang: 'Spanish',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Past Narrative & Periphrastic Obligations',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Emprendimos la marcha temprano hacia el desfiladero de la garganta del Cares bajo una densa niebla.',
          en: 'We set off early toward the gorge of the Cares canyon under a dense fog.',
          verbs: [{ infinitive: 'emprender', translation: 'to undertake / set out', conjugations: { past: [{ person: 'nosotros', form: 'emprendimos' }] } }],
        },
        {
          target: 'Tuvimos que caminar con precaución por la cornisa tallada en la roca caliza sobre el abismo.',
          en: 'We had to walk with caution along the ledge carved into the limestone rock above the abyss.',
          verbs: [{ infinitive: 'tener que', translation: 'to have to', conjugations: { past: [{ person: 'nosotros', form: 'tuvimos que' }] } }],
        },
        {
          target: 'A mediodía las nubes se disiparon y apareció de repente la silueta afilada del Naranjo de Bulnes.',
          en: 'At noon the clouds dissipated and the sharp silhouette of the Naranjo de Bulnes suddenly appeared.',
          verbs: [
            { infinitive: 'disiparse', translation: 'to dissipate', conjugations: { past: [{ person: 'ellas', form: 'se disiparon' }] } },
            { infinitive: 'aparecer', translation: 'to appear', conjugations: { past: [{ person: 'él/ella', form: 'apareció' }] } },
          ],
        },
        {
          target: 'Descansamos junto a un arroyo cristalino y probamos queso de Cabrales con pan rústico.',
          en: 'We rested beside a crystal-clear stream and tasted Cabrales blue cheese with rustic bread.',
          verbs: [
            { infinitive: 'descansar', translation: 'to rest', conjugations: { past: [{ person: 'nosotros', form: 'descansamos' }] } },
            { infinitive: 'probar', translation: 'to taste / try', conjugations: { past: [{ person: 'nosotros', form: 'probamos' }] } },
          ],
        },
        {
          target: 'El queso tenía un sabor intenso y ligeramente picante que reanimó nuestras fuerzas al instante.',
          en: 'The cheese had an intense and slightly pungent flavor that revived our strength instantly.',
          verbs: [
            { infinitive: 'tener', translation: 'to have', conjugations: { past: [{ person: 'él/ella', form: 'tenía' }] } },
            { infinitive: 'reanimar', translation: 'to revive', conjugations: { past: [{ person: 'él/ella', form: 'reanimó' }] } },
          ],
        },
        {
          target: 'La cordillera cantábrica ofrece una belleza salvaje que cautiva a cualquier amante de la naturaleza.',
          en: 'The Cantabrian mountain range offers a wild beauty that captivates any lover of nature.',
          verbs: [
            { infinitive: 'ofrecer', translation: 'to offer', conjugations: { present: [{ person: 'él/ella', form: 'ofrece' }] } },
            { infinitive: 'cautivar', translation: 'to captivate', conjugations: { present: [{ person: 'él/ella', form: 'cautiva' }] } },
          ],
        },
      ],
    },
    article: {
      slug: 'es_b1_08_senderismo_en_los_picos_de_europa',
      hubSlug: 'spanish',
      language: 'Spanish',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Past Obligations (Tener que) & Nature Vocabulary',
      titleTarget: 'Senderismo en los Picos de Europa',
      titleEn: 'Hiking in the Picos de Europa',
      summary: 'Explore mountain trekking vocabulary, past obligations, and northern Spanish culture in the dramatic Picos de Europa National Park.',
      publishedDate: '2026-11-25',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'The Picos de Europa in northern Spain was declared Spain\'s first National Park in 1918 (originally Parque Nacional de la Montaña de Covadonga).',
        'Cabrales cheese is a world-renowned artisan blue cheese aged in natural limestone mountain caves throughout Asturias.',
      ],
      grammarSpotlightTitle: 'Expressing Past Obligations with Tener Que',
      grammarSpotlightParagraphs: [
        '"Tener que + infinitive" expresses obligation. In the preterite, "tuvimos que caminar" emphasizes that the obligation was carried out in that specific situation.',
        'Contrast this with "teníamos que caminar" (imperfect), which indicates an ongoing duty or expectation without necessarily confirming completion.',
      ],
      grammarExamples: [
        { form: 'tuvimos que caminar', explanation: 'irregular preterite tuvimos + que + infinitive' },
        { form: 'se disiparon las nubes', explanation: 'reflexive disiparse in third person plural preterite' },
        { form: 'apareció de repente', explanation: 'adverbial phrase de repente (suddenly) with preterite' },
      ],
      vocabulary: [
        { term: 'el desfiladero', pos: 'noun (m.)', meaning: 'gorge / canyon / pass', usageNote: 'El desfiladero de la garganta del Cares.' },
        { term: 'la cornisa', pos: 'noun (f.)', meaning: 'ledge / cliffside rim', usageNote: 'Narrow path cut into the rock face.' },
        { term: 'el arroyo', pos: 'noun (m.)', meaning: 'mountain stream / brook', usageNote: 'Arroyo cristalino = clear brook.' },
        { term: 'reanimar', pos: 'verb', meaning: 'to revive / re-energize', usageNote: 'Reanimó nuestras fuerzas = restored our strength.' },
        { term: 'cautivar', pos: 'verb', meaning: 'to captivate / enchant', usageNote: 'Cautiva a cualquier viajero.' },
      ],
      comprehensionCheck: [
        { question: '¿Qué famosa montaña apareció cuando se abrieron las nubes?', answer: 'Apareció la silueta del Naranjo de Bulnes.' },
        { question: '¿Qué queso artesanal asturiano probaron los senderistas?', answer: 'Probaron queso de Cabrales con pan rústico.' },
      ],
    },
  },

  // 9. B1 - El tren hacia Granada
  {
    filename: 'es_b1_09_el_tren_hacia_granada.json',
    story: {
      title_target: 'El tren hacia Granada',
      title_en: 'The Train to Granada',
      contentType: 'story',
      _meta: {
        prompt: 'Anticipation and landscape during a train ride to Granada',
        targetLang: 'Spanish',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Futuro Simple & Conditional Expectations',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'El tren de media distancia atraviesa valles dorados de olivos en dirección a Andalucía oriental.',
          en: 'The regional train crosses golden valleys of olive trees heading toward eastern Andalusia.',
          verbs: [{ infinitive: 'atravesar', translation: 'to cross', conjugations: { present: [{ person: 'él/ella', form: 'atraviesa' }] } }],
        },
        {
          target: 'En pocas horas llegaremos a la estación y veremos las cumbres nevadas de Sierra Nevada.',
          en: 'In a few hours we will arrive at the station and see the snow-capped peaks of Sierra Nevada.',
          verbs: [
            { infinitive: 'llegar', translation: 'to arrive', conjugations: { future: [{ person: 'nosotros', form: 'llegaremos' }] } },
            { infinitive: 'ver', translation: 'to see', conjugations: { future: [{ person: 'nosotros', form: 'veremos' }] } },
          ],
        },
        {
          target: 'Mañana por la mañana visitaremos los palacios nazaríes de la Alhambra con una guía historiadora.',
          en: 'Tomorrow morning we will visit the Nasrid palaces of the Alhambra with a historian guide.',
          verbs: [{ infinitive: 'visitar', translation: 'to visit', conjugations: { future: [{ person: 'nosotros', form: 'visitaremos' }] } }],
        },
        {
          target: 'Dicen que pasear por el Generalife al atardecer te transporta directamente a otro siglo.',
          en: 'They say that strolling through the Generalife at sunset transports you directly to another century.',
          verbs: [
            { infinitive: 'decir', translation: 'to say', conjugations: { present: [{ person: 'ellos', form: 'dicen' }] } },
            { infinitive: 'transportar', translation: 'to transport', conjugations: { present: [{ person: 'él/ella', form: 'transporta' }] } },
          ],
        },
        {
          target: 'Por la noche buscaremos un bar tradicional en el barrio del Albaicín para probar tapas variadas.',
          en: 'At night we will look for a traditional bar in the Albaicín neighborhood to try assorted tapas.',
          verbs: [{ infinitive: 'buscar', translation: 'to look for', conjugations: { future: [{ person: 'nosotros', form: 'buscaremos' }] } }],
        },
        {
          target: 'Granada promete ser una parada llena de poesía, arquitectura milenaria y misterio.',
          en: 'Granada promises to be a stop full of poetry, millenary architecture, and mystery.',
          verbs: [{ infinitive: 'prometer', translation: 'to promise', conjugations: { present: [{ person: 'él/ella', form: 'promete' }] } }],
        },
      ],
    },
    article: {
      slug: 'es_b1_09_el_tren_hacia_granada',
      hubSlug: 'spanish',
      language: 'Spanish',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Futuro Simple (Predictions & Intentions)',
      titleTarget: 'El tren hacia Granada',
      titleEn: 'The Train to Granada',
      summary: 'Practice forming the Spanish simple future tense while traveling toward the Nasrid palaces of Granada and Sierra Nevada.',
      publishedDate: '2026-11-25',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Granada was the capital of the Nasrid kingdom and the last Muslim territory on the Iberian Peninsula before its surrender in 1492.',
        'In Granada, tapas are famously served free with every beverage ordered, making bar-hopping in the Albaicín a celebrated tradition.',
      ],
      grammarSpotlightTitle: 'The Regular Futuro Simple',
      grammarSpotlightParagraphs: [
        'The Spanish future tense is formed by attaching personal endings (-é, -ás, -á, -emos, -éis, -án) directly to the entire infinitive for all verb conjugations (-ar, -er, -ir).',
        'Examples from the story: llegaremos (llegar + emos), veremos (ver + emos), visitaremos (visitar + emos), buscaremos (buscar + emos).',
      ],
      grammarExamples: [
        { form: 'llegaremos a la estación', explanation: 'llegar + emos (we will arrive)' },
        { form: 'veremos las cumbres', explanation: 'ver + emos (we will see)' },
        { form: 'buscaremos un bar', explanation: 'buscar + emos (we will search)' },
      ],
      vocabulary: [
        { term: 'el olivar', pos: 'noun (m.)', meaning: 'olive grove', usageNote: 'Valle de olivos / olivares.' },
        { term: 'la cumbre', pos: 'noun (f.)', meaning: 'summit / mountain peak', usageNote: 'Cumbres nevadas = snow-capped peaks.' },
        { term: 'nazarí', pos: 'adj.', meaning: 'Nasrid (belonging to Granada\'s last Muslim dynasty)', usageNote: 'Palacios nazaríes de la Alhambra.' },
        { term: 'el atardecer', pos: 'noun (m.)', meaning: 'sunset / dusk', usageNote: 'Al atardecer = at twilight.' },
        { term: 'milenario', pos: 'adj.', meaning: 'millenary / thousand-year-old', usageNote: 'Arquitectura milenaria.' },
      ],
      comprehensionCheck: [
        { question: '¿Qué cumbres montañosas verán los viajeros al llegar a Granada?', answer: 'Verán las cumbres nevadas de Sierra Nevada.' },
        { question: '¿En qué barrio tradicional buscarán tapas por la noche?', answer: 'Buscarán un bar en el barrio del Albaicín.' },
      ],
    },
  },

  // 10. B2 - La arquitectura modernista de Gaudí
  {
    filename: 'es_b2_10_la_arquitectura_modernista_de_gaudi.json',
    story: {
      title_target: 'La arquitectura modernista de Gaudí',
      title_en: 'Gaudí’s Modernist Architecture',
      contentType: 'story',
      _meta: {
        prompt: 'Analyzing Antoni Gaudí’s organic design and Sagrada Família in Barcelona',
        targetLang: 'Spanish',
        baseLang: 'English',
        difficulty: 'Upper-Intermediate (B2)',
        tense: 'Present Subjunctive & Connectors',
        length: '7',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Resulta asombroso que Antoni Gaudí concibiera templos y edificios inspirándose directamente en las curvas de la naturaleza.',
          en: 'It is astonishing that Antoni Gaudí conceived temples and buildings taking inspiration directly from the curves of nature.',
          verbs: [
            { infinitive: 'resultar', translation: 'to turn out / be', conjugations: { present: [{ person: 'él/ella', form: 'resulta' }] } },
            { infinitive: 'concebir', translation: 'to conceive', conjugations: { subjunctive_past: [{ person: 'él/ella', form: 'concibiera' }] } },
          ],
        },
        {
          target: 'En lugar de trazar líneas rectas artificiales, prefería que sus columnas se asemejaran a troncos de árboles milenarios.',
          en: 'Instead of tracing artificial straight lines, he preferred that his columns resemble the trunks of ancient trees.',
          verbs: [
            { infinitive: 'preferir', translation: 'to prefer', conjugations: { past: [{ person: 'él/ella', form: 'prefería' }] } },
            { infinitive: 'asemejarse', translation: 'to resemble', conjugations: { subjunctive_past: [{ person: 'ellas', form: 'se asemejaran' }] } },
          ],
        },
        {
          target: 'Al entrar en la nave central de la Sagrada Família, la luz filtrada por las vidrieras crea una atmósfera casi espiritual.',
          en: 'Upon entering the central nave of the Sagrada Família, the light filtered by stained-glass windows creates an almost spiritual atmosphere.',
          verbs: [{ infinitive: 'crear', translation: 'to create', conjugations: { present: [{ person: 'él/ella', form: 'crea' }] } }],
        },
        {
          target: 'Es fundamental que el visitante contemple tanto la fachada del Nacimiento como el dramatismo escultórico de la Pasión.',
          en: 'It is essential that the visitor contemplate both the Nativity facade and the sculptural drama of the Passion.',
          verbs: [
            { infinitive: 'ser', translation: 'to be', conjugations: { present: [{ person: 'él/ella', form: 'es' }] } },
            { infinitive: 'contemplar', translation: 'to contemplate', conjugations: { subjunctive: [{ person: 'él/ella', form: 'contemple' }] } },
          ],
        },
        {
          target: 'La técnica del trencadís, compuesta por fragmentos rotos de cerámica de colores, adorna bancos y chimeneas en el Park Güell.',
          en: 'The trencadís technique, composed of broken fragments of colored ceramics, adorns benches and chimneys in Park Güell.',
          verbs: [{ infinitive: 'adornar', translation: 'to adorn', conjugations: { present: [{ person: 'él/ella', form: 'adorna' }] } }],
        },
        {
          target: 'Dudo que exista otro arquitecto que haya transformado la fisonomía de una metrópoli de manera tan profunda.',
          en: 'I doubt that there exists another architect who has transformed the physiognomy of a metropolis so deeply.',
          verbs: [
            { infinitive: 'dudar', translation: 'to doubt', conjugations: { present: [{ person: 'yo', form: 'dudo' }] } },
            { infinitive: 'existir', translation: 'to exist', conjugations: { subjunctive: [{ person: 'él/ella', form: 'exista' }] } },
            { infinitive: 'haber', translation: 'to have (aux)', conjugations: { subjunctive: [{ person: 'él/ella', form: 'haya transformado' }] } },
          ],
        },
        {
          target: 'Barcelona conserva para siempre la huella genial e irrepetible de su mayor creador modernista.',
          en: 'Barcelona preserves forever the ingenious and unrepeatable imprint of its greatest modernist creator.',
          verbs: [{ infinitive: 'conservar', translation: 'to preserve', conjugations: { present: [{ person: 'él/ella', form: 'conserva' }] } }],
        },
      ],
    },
    article: {
      slug: 'es_b2_10_la_arquitectura_modernista_de_gaudi',
      hubSlug: 'spanish',
      language: 'Spanish',
      level: 'Upper-Intermediate (B2)',
      category: 'Cultural Essay',
      tenseFocus: 'Subjunctive of Emotion, Doubt & Necessity',
      titleTarget: 'La arquitectura modernista de Gaudí',
      titleEn: 'Gaudí’s Modernist Architecture',
      summary: 'Explore advanced Spanish subjunctive constructions expressing doubt, valuation, and necessity through an architectural analysis of Antoni Gaudí.',
      publishedDate: '2026-11-26',
      updatedDate: '2026-11-28',
      readingMinutes: 6,
      culturalContext: [
        'Antoni Gaudí was the foremost exponent of Catalan Modernisme, blending Gothic revival with organic nature forms.',
        'The Basílica de la Sagrada Família has been under construction since 1882 and stands as one of the most visited monuments in the world.',
      ],
      grammarSpotlightTitle: 'Subjunctive After Expressions of Doubt and Impersonal Valuation',
      grammarSpotlightParagraphs: [
        'Impersonal expressions evaluating an action trigger the subjunctive: "Es fundamental que el visitante contemple..."',
        'Verbs of doubt in the affirmative require the subjunctive: "Dudo que exista otro arquitecto..." (contrast with "No dudo que existe", which takes the indicative).',
      ],
      grammarExamples: [
        { form: 'es fundamental que contemple', explanation: 'impersonal valuation triggers present subjunctive contemple' },
        { form: 'dudo que exista', explanation: 'dudar que + subjunctive of existir' },
        { form: 'que haya transformado', explanation: 'present perfect subjunctive of haber transformado' },
      ],
      vocabulary: [
        { term: 'el trencadís', pos: 'noun (m.)', meaning: 'mosaic technique made of broken ceramic tiles', usageNote: 'Signature decorative technique in Catalan Modernism.' },
        { term: 'la vidriera', pos: 'noun (f.)', meaning: 'stained-glass window', usageNote: 'Luz filtrada por las vidrieras.' },
        { term: 'la fisonomía', pos: 'noun (f.)', meaning: 'physiognomy / overall appearance', usageNote: 'La fisonomía de la ciudad.' },
        { term: 'la huella', pos: 'noun (f.)', meaning: 'imprint / footprint / mark', usageNote: 'Dejar una huella imborrable.' },
        { term: 'asombroso', pos: 'adj.', meaning: 'astonishing / wondrous', usageNote: 'Resulta asombroso que + subj.' },
      ],
      comprehensionCheck: [
        { question: '¿En qué se inspiraba Gaudí en lugar de trazar líneas rectas?', answer: 'Se inspiraba directamente en las curvas y formas de la naturaleza.' },
        { question: '¿En qué consiste la técnica del trencadís?', answer: 'Consiste en unir fragmentos rotos de cerámica de colores para revestir superficies.' },
      ],
    },
  },

  // 11. B2 - El Camino de Santiago
  {
    filename: 'es_b2_11_el_camino_de_santiago.json',
    story: {
      title_target: 'El Camino de Santiago',
      title_en: 'The Way of Saint James',
      contentType: 'story',
      _meta: {
        prompt: 'Reflections on the spiritual and cultural journey to Santiago de Compostela',
        targetLang: 'Spanish',
        baseLang: 'English',
        difficulty: 'Upper-Intermediate (B2)',
        tense: 'Complex Connectors & Relative Clauses',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Durante más de mil años, peregrinos de todo el continente europeo han recorrido las sendas que conducen a Galicia.',
          en: 'For more than a thousand years, pilgrims from all over the European continent have traversed the trails that lead to Galicia.',
          verbs: [
            { infinitive: 'recorrer', translation: 'to traverse', conjugations: { past_perfect: [{ person: 'ellos', form: 'han recorrido' }] } },
            { infinitive: 'conducir', translation: 'to lead', conjugations: { present: [{ person: 'ellas', form: 'conducen' }] } },
          ],
        },
        {
          target: 'Caminar etapa tras etapa con una mochila ligera enseña a despojarse de lo superfluo y valorar lo esencial.',
          en: 'Walking stage after stage with a light backpack teaches one to shed the superfluous and value the essential.',
          verbs: [
            { infinitive: 'enseñar', translation: 'to teach', conjugations: { present: [{ person: 'él/ella', form: 'enseña' }] } },
            { infinitive: 'despojarse', translation: 'to strip oneself', conjugations: {} },
            { infinitive: 'valorar', translation: 'to value', conjugations: {} },
          ],
        },
        {
          target: 'En los albergues compartidos nacen amistades espontáneas entre viajeros cuyas lenguas maternas son completamente distintas.',
          en: 'In shared pilgrim hostels spontaneous friendships are born between travelers whose mother tongues are completely different.',
          verbs: [
            { infinitive: 'nacer', translation: 'to be born', conjugations: { present: [{ person: 'ellas', form: 'nacen' }] } },
            { infinitive: 'ser', translation: 'to be', conjugations: { present: [{ person: 'ellas', form: 'son' }] } },
          ],
        },
        {
          target: 'El saludo tradicional de «¡Buen Camino!» resuena en cada bosque de eucaliptos y aldea de piedra.',
          en: 'The traditional greeting "Buen Camino!" echoes in every eucalyptus forest and stone hamlet.',
          verbs: [{ infinitive: 'resonar', translation: 'to echo / resound', conjugations: { present: [{ person: 'él/ella', form: 'resuena' }] } }],
        },
        {
          target: 'Cuando por fin se divisa la silueta de la catedral en la Plaza del Obradoiro, una emoción abrumadora invade a cada caminante.',
          en: 'When at last the silhouette of the cathedral is sighted in the Plaza del Obradoiro, an overwhelming emotion invades every walker.',
          verbs: [
            { infinitive: 'divisar', translation: 'to spot / sight', conjugations: { present: [{ person: 'él/ella', form: 'se divisa' }] } },
            { infinitive: 'invadir', translation: 'to invade / overcome', conjugations: { present: [{ person: 'él/ella', form: 'invade' }] } },
          ],
        },
        {
          target: 'El Camino no concluye en la meta física, sino que continúa como una nueva actitud ante la existencia cotidiana.',
          en: 'The Camino does not conclude at the physical goal, but rather continues as a new attitude toward everyday existence.',
          verbs: [
            { infinitive: 'concluir', translation: 'to conclude', conjugations: { present: [{ person: 'él/ella', form: 'concluye' }] } },
            { infinitive: 'continuar', translation: 'to continue', conjugations: { present: [{ person: 'él/ella', form: 'continúa' }] } },
          ],
        },
      ],
    },
    article: {
      slug: 'es_b2_11_el_camino_de_santiago',
      hubSlug: 'spanish',
      language: 'Spanish',
      level: 'Upper-Intermediate (B2)',
      category: 'Cultural Essay',
      tenseFocus: 'Neuter Pronoun "Lo" & Adversative "Sino que"',
      titleTarget: 'El Camino de Santiago',
      titleEn: 'The Way of Saint James',
      summary: 'Learn how to use abstract neuter "lo" (lo superfluo, lo esencial) and contrastive "sino que" while reflecting on the historic pilgrimage to Santiago.',
      publishedDate: '2026-11-26',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'The Camino Francés is the most famous route of the Camino de Santiago, crossing the Pyrenees and northern Spain to the tomb of Saint James the Apostle.',
        'Upon reaching Santiago, pilgrims who have walked at least 100 kilometers receive the "Compostela" accreditation written in Latin.',
      ],
      grammarSpotlightTitle: 'The Neuter Article "Lo" + Adjective',
      grammarSpotlightParagraphs: [
        'The neuter article "lo" turns adjectives into abstract nouns meaning "the [adjective] thing": lo superfluo (that which is superfluous), lo esencial (that which is essential).',
        'When contrasting a negated clause with a new conjugated verb clause, Spanish requires "sino que" rather than "pero": "No concluye en la meta, sino que continúa..."',
      ],
      grammarExamples: [
        { form: 'despojarse de lo superfluo', explanation: 'neuter lo + adjective turns superfluous into an abstract concept' },
        { form: 'cuyas lenguas maternas', explanation: 'relative possessive adjective cuyo/cuya agreeing with noun lenguas' },
        { form: 'no concluye, sino que continúa', explanation: 'adversative conjunction sino que after negation with conjugated verb' },
      ],
      vocabulary: [
        { term: 'el peregrino', pos: 'noun (m.)', meaning: 'pilgrim', usageNote: 'Feminine: la peregrina.' },
        { term: 'el albergue', pos: 'noun (m.)', meaning: 'hostel / refuge', usageNote: 'Albergues de peregrinos along the route.' },
        { term: 'la etapa', pos: 'noun (f.)', meaning: 'stage / day\'s walk', usageNote: 'Hacer una etapa del camino.' },
        { term: 'divisar', pos: 'verb', meaning: 'to sight in the distance', usageNote: 'Se divisa la torre desde lejos.' },
        { term: 'abrumador', pos: 'adj.', meaning: 'overwhelming', usageNote: 'Una emoción abrumadora.' },
      ],
      comprehensionCheck: [
        { question: '¿Qué lección vital enseña caminar con una mochila ligera?', answer: 'Enseña a despojarse de lo superfluo y valorar lo esencial.' },
        { question: '¿En qué plaza emblemática termina la ruta frente a la catedral?', answer: 'Termina en la Plaza del Obradoiro.' },
      ],
    },
  },

  // 12. C1 - La poesía de Federico García Lorca
  {
    filename: 'es_c1_12_la_poesia_de_federico_garcia_lorca.json',
    story: {
      title_target: 'La poesía y el duende de Federico García Lorca',
      title_en: 'The Poetry and Duende of Federico García Lorca',
      contentType: 'story',
      _meta: {
        prompt: 'Literary essay exploring Lorca’s Andalusian imagery and concept of duende',
        targetLang: 'Spanish',
        baseLang: 'English',
        difficulty: 'Advanced (C1)',
        tense: 'Literary Register & Complex Syntax',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Pocos creadores han encarnado la sensibilidad trágica y telúrica del sur de España con la maestría desgarradora de Federico García Lorca.',
          en: 'Few creators have embodied the tragic and telluric sensitivity of southern Spain with the harrowing mastery of Federico García Lorca.',
          verbs: [{ infinitive: 'encarnar', translation: 'to embody', conjugations: { past_perfect: [{ person: 'ellos', form: 'han encarnado' }] } }],
        },
        {
          target: 'En su célebre conferencia sobre la teoría del duende, distinguió con precisión este misterioso poder del mero talento técnico o la musa estática.',
          en: 'In his famous lecture on the theory of the duende, he distinguished with precision this mysterious power from mere technical talent or the static muse.',
          verbs: [{ infinitive: 'distinguir', translation: 'to distinguish', conjugations: { past: [{ person: 'él/ella', form: 'distinguió' }] } }],
        },
        {
          target: 'El duende, según sus propias palabras, no reside en la garganta sino que sube quemando desde la planta de los pies como una fuerza ancestral.',
          en: 'The duende, according to his own words, does not reside in the throat but rather surges burning from the soles of the feet like an ancestral force.',
          verbs: [
            { infinitive: 'residir', translation: 'to reside', conjugations: { present: [{ person: 'él/ella', form: 'reside' }] } },
            { infinitive: 'subir', translation: 'to surge / rise', conjugations: { present: [{ person: 'él/ella', form: 'sube' }] } },
          ],
        },
        {
          target: 'En su Romancero Gitano, la luna, los cuchillos de albacete y los caballos al galope configuran un universo mítico donde la muerte acecha sin tregua.',
          en: 'In his Gypsy Ballads, the moon, Albacete knives, and galloping horses configure a mythical universe where death stalks relentlessly.',
          verbs: [
            { infinitive: 'configurar', translation: 'to shape / configure', conjugations: { present: [{ person: 'ellos', form: 'configuran' }] } },
            { infinitive: 'acechar', translation: 'to stalk / lie in wait', conjugations: { present: [{ person: 'él/ella', form: 'acecha' }] } },
          ],
        },
        {
          target: 'Su trágica muerte en 1936 truncó una voz poética irrepetible, mas su legado lírico pervive incólume en la conciencia universal.',
          en: 'His tragic death in 1936 cut short an unrepeatable poetic voice, yet his lyrical legacy lives on unharmed in the universal consciousness.',
          verbs: [
            { infinitive: 'truncar', translation: 'to cut short', conjugations: { past: [{ person: 'él/ella', form: 'truncó' }] } },
            { infinitive: 'pervivir', translation: 'to survive / endure', conjugations: { present: [{ person: 'él/ella', form: 'pervive' }] } },
          ],
        },
        {
          target: 'Leer a Lorca implica adentrarse en los abismos más hondos del dolor, la pasión y el lirismo popular español.',
          en: 'Reading Lorca implies delving into the deepest abysses of pain, passion, and Spanish popular lyricism.',
          verbs: [
            { infinitive: 'implicar', translation: 'to imply', conjugations: { present: [{ person: 'él/ella', form: 'implica' }] } },
            { infinitive: 'adentrarse', translation: 'to enter deeply', conjugations: {} },
          ],
        },
      ],
    },
    article: {
      slug: 'es_c1_12_la_poesia_de_federico_garcia_lorca',
      hubSlug: 'spanish',
      language: 'Spanish',
      level: 'Advanced (C1)',
      category: 'Cultural Essay',
      tenseFocus: 'Literary Connectors (Mas, Sin tregua) & Abstract Syntax',
      titleTarget: 'La poesía y el duende de Federico García Lorca',
      titleEn: 'The Poetry and Duende of Federico García Lorca',
      summary: 'Delve into the pinnacle of 20th-century Spanish literature with an analysis of Lorca\'s concept of "el duende", Romancero Gitano, and Andalusian imagery.',
      publishedDate: '2026-11-27',
      updatedDate: '2026-11-28',
      readingMinutes: 6,
      culturalContext: [
        'Federico García Lorca (1898–1936) was the most internationally celebrated figure of Spain\'s Generation of \'27.',
        '"El duende" is an untranslatable aesthetic concept describing an artists\' emotional authenticity and confrontation with mortality during flamenco song or poetry.',
      ],
      grammarSpotlightTitle: 'Literary Adversatives and Archaic Conjunctions (Mas)',
      grammarSpotlightParagraphs: [
        'In formal literary prose, "mas" (without written accent) serves as an elegant synonym for "pero" (but): "truncó una voz... mas su legado lírico pervive". Do not confuse it with "más" (more), which carries an accent.',
        'Idiomatic prepositional phrases like "sin tregua" (relentlessly / without respite) elevate narrative tension and analytical precision.',
      ],
      grammarExamples: [
        { form: 'mas su legado pervive', explanation: 'literary conjunction mas (without tilde) = pero (but)' },
        { form: 'la muerte acecha sin tregua', explanation: 'idiom sin tregua: ceaselessly / without quarter' },
        { form: 'adentrarse en los abismos', explanation: 'pronominal verb adentrarse en: to venture deep into' },
      ],
      vocabulary: [
        { term: 'el duende', pos: 'noun (m.)', meaning: 'ineffable aesthetic soul / spirit of authentic flamenco passion', usageNote: 'Tener duende = have that deep soul.' },
        { term: 'telúrico', pos: 'adj.', meaning: 'telluric / bound to the earth and primal forces', usageNote: 'Fuerza telúrica del paisaje andaluz.' },
        { term: 'desgarrador', pos: 'adj.', meaning: 'heartrending / harrowing / piercing', usageNote: 'Belleza desgarradora.' },
        { term: 'truncar', pos: 'verb', meaning: 'to cut short / shatter prematurely', usageNote: 'Truncó su prometedora carrera.' },
        { term: 'incólume', pos: 'adj.', meaning: 'unscathed / unblemished / intact', usageNote: 'Permanecer incólume ante el tiempo.' },
      ],
      comprehensionCheck: [
        { question: '¿Dónde reside el "duende" según la célebre conferencia de Lorca?', answer: 'No reside en la garganta sino que sube quemando desde la planta de los pies.' },
        { question: '¿Qué elementos simbólicos configuran el universo mítico del Romancero Gitano?', answer: 'La luna, los cuchillos de albacete y los caballos al galope.' },
      ],
    },
  },
];
