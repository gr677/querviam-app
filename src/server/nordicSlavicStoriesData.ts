import { StoryData } from '../types';
import type { EditorialArticle } from './editorialContent';
import type { MultiStoryItem } from './spanishStoriesData';

export const NORDIC_SLAVIC_STORIES: MultiStoryItem[] = [
  // 1. Norwegian A1 - En vinterdag i Bergen
  {
    filename: 'no_a1_01_en_vinterdag_i_bergen.json',
    story: {
      title_target: 'En vinterdag i Bergen',
      title_en: 'A Winter Day in Bergen',
      contentType: 'story',
      _meta: {
        prompt: 'A calm winter morning walking along Bryggen wharf in Bergen',
        targetLang: 'Norwegian',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Presens (Present Tense)',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Hver morgen våkner jeg tidlig og ser ut over den vakre Vågen i Bergen.',
          en: 'Every morning I wake up early and look out over the beautiful Vågen harbor in Bergen.',
          verbs: [
            { infinitive: 'våkne', translation: 'to wake up', conjugations: { present: [{ person: 'jeg', form: 'våkner' }] } },
            { infinitive: 'se', translation: 'to see / look', conjugations: { present: [{ person: 'jeg', form: 'ser' }] } },
          ],
        },
        {
          target: 'Kald sjøluft blåser fra fjorden og de fargerike trehusene på Bryggen lyser i morgensolen.',
          en: 'Cold sea air blows from the fjord and the colorful wooden houses on Bryggen shine in the morning sun.',
          verbs: [
            { infinitive: 'blåse', translation: 'to blow', conjugations: { present: [{ person: 'den', form: 'blåser' }] } },
            { infinitive: 'lyse', translation: 'to shine / glow', conjugations: { present: [{ person: 'de', form: 'lyser' }] } },
          ],
        },
        {
          target: 'Jeg tar på meg en varm ullgenser og går bort til en koselig kafé.',
          en: 'I put on a warm wool sweater and walk over to a cozy café.',
          verbs: [
            { infinitive: 'ta på', translation: 'to put on', conjugations: { present: [{ person: 'jeg', form: 'tar på' }] } },
            { infinitive: 'gå', translation: 'to walk / go', conjugations: { present: [{ person: 'jeg', form: 'går' }] } },
          ],
        },
        {
          target: 'Jeg bestiller en stor kopp kaffe og en nystekt kanelbolle.',
          en: 'I order a large cup of coffee and a freshly baked cinnamon bun.',
          verbs: [{ infinitive: 'bestille', translation: 'to order', conjugations: { present: [{ person: 'jeg', form: 'bestiller' }] } }],
        },
        {
          target: 'Fiskere selger fersk laks og reker nede på det historiske Fisketorget.',
          en: 'Fishermen sell fresh salmon and shrimp down at the historic Fish Market.',
          verbs: [{ infinitive: 'selge', translation: 'to sell', conjugations: { present: [{ person: 'de', form: 'selger' }] } }],
        },
        {
          target: 'Bergen er omgitt av syv fjell og har en helt spesiell sjel.',
          en: 'Bergen is surrounded by seven mountains and has a completely special soul.',
          verbs: [{ infinitive: 'ha', translation: 'to have', conjugations: { present: [{ person: 'den', form: 'har' }] } }],
        },
      ],
    },
    article: {
      slug: 'no_a1_01_en_vinterdag_i_bergen',
      hubSlug: 'nordic-slavic',
      language: 'Norwegian',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Presens (-r endings) & Definite Noun Suffixes',
      titleTarget: 'En vinterdag i Bergen',
      titleEn: 'A Winter Day in Bergen',
      summary: 'Learn Norwegian present tense verb conjugations and coastal morning vocabulary along Bergen’s UNESCO-listed Bryggen wharf.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Bryggen in Bergen is a UNESCO World Heritage site consisting of Hanseatic commercial wooden buildings lining the eastern side of the Vågen harbor.',
        'Bergen is famously known as the "City of Seven Mountains" (de syv fjell) and receives over 200 rainy days per year.',
      ],
      grammarSpotlightTitle: 'Norwegian Present Tense Verbs and Suffix Definiteness',
      grammarSpotlightParagraphs: [
        'In Norwegian (Bokmål), present tense verbs end simply in -r for all persons without conjugation changes: jeg våkner, du våkner, vi våkner.',
        'Definite nouns attach the article as an enclitic suffix at the end of the word: fjorden (the fjord), morgensolen (the morning sun), Fisketorget (the Fish Market).',
      ],
      grammarExamples: [
        { form: 'våkner jeg tidlig', explanation: 'V2 word order: adverbial first position triggers verb-subject inversion' },
        { form: 'fjorden', explanation: 'masculine definite noun suffix -en attached to fjord' },
        { form: 'på Bryggen', explanation: 'Norwegian preposition på used for islands, heights, and open harbors' },
      ],
      vocabulary: [
        { term: 'Bryggen', pos: 'proper noun', meaning: 'the wharf / historic Hanseatic district in Bergen', usageNote: 'Definite form of brygge (wharf).' },
        { term: 'ullgenseren', pos: 'noun (m. def.)', meaning: 'the wool sweater', usageNote: 'Essential Norwegian winter garment (Mariusgenser).' },
        { term: 'kanelbollen', pos: 'noun (m. def.)', meaning: 'the cinnamon bun', usageNote: 'Traditional Scandinavian bakery staple (skillingsbolle in Bergen).' },
        { term: 'Fisketorget', pos: 'proper noun', meaning: 'the Fish Market (in Bergen)', usageNote: 'Operating continuously since the 1200s.' },
        { term: 'koselig', pos: 'adj.', meaning: 'cozy / warm / snug', usageNote: 'Core Norwegian cultural concept equivalent to Danish hygge.' },
      ],
      comprehensionCheck: [
        { question: 'Hva bestiller fortelleren på kafeen i Bergen?', answer: 'Han bestiller en stor kopp kaffe og en nystekt kanelbolle.' },
        { question: 'Hvor mange fjell er Bergen tradisjonelt omgitt av?', answer: 'Bergen er omgitt av syv fjell.' },
      ],
    },
  },

  // 2. Norwegian A2 - Fottur til Preikestolen
  {
    filename: 'no_a2_02_fottur_til_preikestolen.json',
    story: {
      title_target: 'Fottur til Preikestolen',
      title_en: 'Hike to the Pulpit Rock',
      contentType: 'story',
      _meta: {
        prompt: 'Hiking up to the dramatic cliff of Preikestolen above Lysefjorden',
        targetLang: 'Norwegian',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Preteritum (Simple Past)',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'I fjor sommer pakket vi sekken og reiste til Rogaland for å bestige Preikestolen.',
          en: 'Last summer we packed our backpacks and traveled to Rogaland to climb the Pulpit Rock.',
          verbs: [
            { infinitive: 'pakke', translation: 'to pack', conjugations: { past: [{ person: 'vi', form: 'pakket' }] } },
            { infinitive: 'reise', translation: 'to travel', conjugations: { past: [{ person: 'vi', form: 'reiste' }] } },
          ],
        },
        {
          target: 'Stien gikk bratt oppover gjennom myrområder og over store steintrapper bygget av sherpaer.',
          en: 'The trail went steeply upward through peat bogs and over great stone stairs built by Sherpas.',
          verbs: [{ infinitive: 'gå', translation: 'to go / lead', conjugations: { past: [{ person: 'den', form: 'gikk' }] } }],
        },
        {
          target: 'Underveis drakk vi kaldt vann fra klare bekker og spiste knekkebrød med brunost.',
          en: 'Along the way we drank cold water from clear brooks and ate crispbread with brown whey cheese.',
          verbs: [
            { infinitive: 'drikke', translation: 'to drink', conjugations: { past: [{ person: 'vi', form: 'drakk' }] } },
            { infinitive: 'spise', translation: 'to eat', conjugations: { past: [{ person: 'vi', form: 'spiste' }] } },
          ],
        },
        {
          target: 'Etter to timers hard vandring åpnet det flate fjellplatået seg foran oss.',
          en: 'After two hours of hard hiking the flat mountain plateau opened up before us.',
          verbs: [{ infinitive: 'åpne seg', translation: 'to open up', conjugations: { past: [{ person: 'det', form: 'åpnet seg' }] } }],
        },
        {
          target: 'Vi så rett ned i det dypblå vannet i Lysefjorden, over seks hundre meter under oss.',
          en: 'We looked straight down into the deep blue water of the Lysefjord, over six hundred meters below us.',
          verbs: [{ infinitive: 'se', translation: 'to see / look', conjugations: { past: [{ person: 'vi', form: 'så' }] } }],
        },
        {
          target: 'Utsikten tok nesten pusten fra oss og ga et uforglemmelig minne for livet.',
          en: 'The view almost took our breath away and gave an unforgettable memory for life.',
          verbs: [
            { infinitive: 'ta', translation: 'to take', conjugations: { past: [{ person: 'den', form: 'tok' }] } },
            { infinitive: 'gi', translation: 'to give', conjugations: { past: [{ person: 'den', form: 'ga' }] } },
          ],
        },
      ],
    },
    article: {
      slug: 'no_a2_02_fottur_til_preikestolen',
      hubSlug: 'nordic-slavic',
      language: 'Norwegian',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Preteritum (Regular & Strong Past Verbs)',
      titleTarget: 'Fottur til Preikestolen',
      titleEn: 'Hike to the Pulpit Rock',
      summary: 'Practice Norwegian simple past (preteritum) regular and irregular verbs on a dramatic mountain trek to Preikestolen above Lysefjorden.',
      publishedDate: '2026-11-23',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Preikestolen (the Pulpit Rock) is a steep cliff rising 604 meters (1,982 feet) vertically above the Lysefjord, featuring an almost perfectly flat 25x25 meter top.',
        'Brunost (Norwegian brown cheese) is made by slowly boiling milk, cream, and whey until milk sugars caramelize, giving it a distinctive sweet, nutty taste.',
      ],
      grammarSpotlightTitle: 'Norwegian Past Tense (Preteritum)',
      grammarSpotlightParagraphs: [
        'Regular Class 1 verbs take -et in preterite: pakket (pakke), åpnet (åpne).',
        'Regular Class 2 verbs with single consonant stems take -te: reiste (reise), spiste (spise).',
        'Strong verbs undergo vowel ablaut without suffixes: gikk (gå), drakk (drikke), så (se), tok (ta), ga (gi).',
      ],
      grammarExamples: [
        { form: 'pakket vi sekken', explanation: 'Class 1 regular past ending in -et with V2 inversion' },
        { form: 'drakk vi kaldt vann', explanation: 'strong irregular verb drikke → drakk' },
        { form: 'åpnet det seg', explanation: 'reflexive past verb: verb + subject + reflexive pronoun seg' },
      ],
      vocabulary: [
        { term: 'Preikestolen', pos: 'proper noun', meaning: 'the Pulpit Rock', usageNote: 'Preikestol = pulpit / rostrum in a church.' },
        { term: 'fjellplatået', pos: 'noun (n. def.)', meaning: 'the mountain plateau', usageNote: 'Et platå → platået.' },
        { term: 'brunosten', pos: 'noun (m. def.)', meaning: 'the brown caramelized whey cheese', usageNote: 'Norway\'s iconic national dairy food.' },
        { term: 'sherpatrappene', pos: 'noun (pl. def.)', meaning: 'stone stairs built by Nepalese Sherpas', usageNote: 'Renowned sustainable mountain trails across Norway.' },
        { term: 'uforglemmelig', pos: 'adj.', meaning: 'unforgettable', usageNote: 'Et uforglemmelig minne = an unforgettable memory.' },
      ],
      comprehensionCheck: [
        { question: 'Hvor mange meter over Lysefjorden rager Preikestolen?', answer: 'Den rager over 600 meter rett over fjorden.' },
        { question: 'Hvilken tradisjonell norsk matpakke spiste turgåerne underveis?', answer: 'De spiste knekkebrød med brunost.' },
      ],
    },
  },

  // 3. Norwegian B1 - Tradisjonen med friluftsliv
  {
    filename: 'no_b1_03_tradisjonen_med_friluftsliv.json',
    story: {
      title_target: 'Den norske tradisjonen med friluftsliv',
      title_en: 'The Norwegian Tradition of Friluftsliv',
      contentType: 'story',
      _meta: {
        prompt: 'The cultural philosophy of open-air life and the Right to Roam in Norway',
        targetLang: 'Norwegian',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Modalverber & Passiv med -s',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Begrepet «friluftsliv» ble først brukt av forfatteren Henrik Ibsen og beskriver nordmenns dype kjærlighet til uberørt natur.',
          en: 'The concept of "friluftsliv" was first used by author Henrik Ibsen and describes Norwegians\' deep love for untouched nature.',
          verbs: [
            { infinitive: 'bruke', translation: 'to use', conjugations: { past: [{ person: 'det', form: 'ble brukt' }] } },
            { infinitive: 'beskrive', translation: 'to describe', conjugations: { present: [{ person: 'det', form: 'beskriver' }] } },
          ],
        },
        {
          target: 'I Norge sikres denne friheten gjennom allemannsretten, som gir alle rett til å ferdes fritt i skog og mark.',
          en: 'In Norway this freedom is secured through the Right to Roam, which gives everyone the right to travel freely in forests and open land.',
          verbs: [
            { infinitive: 'sikre', translation: 'to secure', conjugations: { passive_s: [{ form: 'sikres' }] } },
            { infinitive: 'gi', translation: 'to give', conjugations: { present: [{ person: 'den', form: 'gir' }] } },
          ],
        },
        {
          target: 'Enten det er bitende vinterkulde eller mild sommerkveld, trekker folk ut i fjellet for å finne sjelefred.',
          en: 'Whether it is biting winter cold or a mild summer evening, people head out into the mountains to find peace of mind.',
          verbs: [{ infinitive: 'trekke', translation: 'to pull / head out', conjugations: { present: [{ person: 'de', form: 'trekker' }] } }],
        },
        {
          target: 'Det kjente ordtaket slår fast at «det finnes ikke dårlig vær, bare dårlige klær».',
          en: 'The well-known proverb establishes that "there is no bad weather, only bad clothes".',
          verbs: [
            { infinitive: 'slå fast', translation: 'to establish / state', conjugations: { present: [{ person: 'det', form: 'slår fast' }] } },
            { infinitive: 'finnes', translation: 'to exist / be found', conjugations: { present: [{ form: 'finnes' }] } },
          ],
        },
        {
          target: 'Å tenne bål, sove i telt under nordlyset og høste ville tyttebær regnes som grunnleggende livsverdier.',
          en: 'Lighting a campfire, sleeping in a tent under the northern lights, and harvesting wild lingonberries are considered fundamental life values.',
          verbs: [{ infinitive: 'regne', translation: 'to count / consider', conjugations: { passive_s: [{ form: 'regnes' }] } }],
        },
        {
          target: 'Friluftslivet minner oss om at ekte lykke finnes i det enkle samspillet med naturens krefter.',
          en: 'Friluftsliv reminds us that true happiness is found in simple interplay with the forces of nature.',
          verbs: [
            { infinitive: 'minne', translation: 'to remind', conjugations: { present: [{ person: 'det', form: 'minner' }] } },
            { infinitive: 'finnes', translation: 'to be found', conjugations: { present: [{ form: 'finnes' }] } },
          ],
        },
      ],
    },
    article: {
      slug: 'no_b1_03_tradisjonen_med_friluftsliv',
      hubSlug: 'nordic-slavic',
      language: 'Norwegian',
      level: 'Intermediate (B1)',
      category: 'Cultural Essay',
      tenseFocus: 'S-Passive (S-form) & Cultural Philosophical Register',
      titleTarget: 'Den norske tradisjonen med friluftsliv',
      titleEn: 'The Norwegian Tradition of Friluftsliv',
      summary: 'Explore the iconic Scandinavian outdoor philosophy of "friluftsliv", the Right to Roam (allemannsretten), and Norwegian s-passive verbs.',
      publishedDate: '2026-11-25',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'The term "friluftsliv" (open-air living) was coined by playwright Henrik Ibsen in his 1859 poem "Paa Vidderne".',
        'Allemannsretten (Right to Roam) was codified in Norway\'s 1957 Outdoor Recreation Act, granting the public legal right to camp and hike anywhere in uncultivated nature.',
      ],
      grammarSpotlightTitle: 'The Norwegian S-Passive (S-form)',
      grammarSpotlightParagraphs: [
        'The s-passive is formed by adding -s to the infinitive (dropping -e if present) and is widely used in rules, proverbs, and formal descriptions: sikres (is secured), regnes (is considered), finnes (exists / is found).',
        'It presents general truths without needing an active grammatical subject.',
      ],
      grammarExamples: [
        { form: 'sikres gjennom allemannsretten', explanation: 's-passive of sikre expressing legal guarantee' },
        { form: 'det finnes ikke dårlig vær', explanation: 'lexicalized s-verb å finnes meaning to exist' },
        { form: 'regnes som grunnleggende', explanation: 's-passive of regne: are counted / regarded as' },
      ],
      vocabulary: [
        { term: 'friluftslivet', pos: 'noun (n. def.)', meaning: 'open-air life / outdoor recreation philosophy', usageNote: 'Fri (free) + luft (air) + liv (life).' },
        { term: 'allemannsretten', pos: 'noun (m. def.)', meaning: 'the Right to Roam / public right of access to nature', usageNote: 'Protected legal freedom in Nordic countries.' },
        { term: 'sjelefreden', pos: 'noun (m. def.)', meaning: 'peace of mind / peace of soul', usageNote: 'Finne sjelefred i fjellet.' },
        { term: 'tyttebæret', pos: 'noun (n. def.)', meaning: 'lingonberry', usageNote: 'Tart red wild berry harvested across Scandinavian pine forests.' },
        { term: 'samspillet', pos: 'noun (n. def.)', meaning: 'interaction / interplay', usageNote: 'Samspill med naturen.' },
      ],
      comprehensionCheck: [
        { question: 'Hvilken kjent norsk forfatter brukte begrepet «friluftsliv» for første gang?', answer: 'Forfatteren Henrik Ibsen brukte det i diktet «Paa Vidderne» i 1859.' },
        { question: 'Hva heter den norske lovfestede retten til fri ferdsel i naturen?', answer: 'Den heter allemannsretten.' },
      ],
    },
  },

  // 4. Czech A1 - Snídaně v Praze
  {
    filename: 'cs_a1_01_snidane_v_praze.json',
    story: {
      title_target: 'Snídaně v historické Praze',
      title_en: 'Breakfast in Historic Prague',
      contentType: 'story',
      _meta: {
        prompt: 'Morning coffee and pastry in a historic café near Old Town Square',
        targetLang: 'Czech',
        baseLang: 'English',
        difficulty: 'Intro (A1)',
        tense: 'Přítomný čas (Present Tense)',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Každé ráno vstávám v sedm hodin a jdu na Staroměstské náměstí v Praze.',
          en: 'Every morning I get up at seven o\'clock and go to the Old Town Square in Prague.',
          verbs: [
            { infinitive: 'vstávat', translation: 'to get up', conjugations: { present: [{ person: 'já', form: 'vstávám' }] } },
            { infinitive: 'jít', translation: 'to go (on foot)', conjugations: { present: [{ person: 'já', form: 'jdu' }] } },
          ],
        },
        {
          target: 'Vcházím do útulné historické kavárny s vysokými stropy a mramorovými stoly.',
          en: 'I enter a cozy historic café with high ceilings and marble tables.',
          verbs: [{ infinitive: 'vcházet', translation: 'to enter', conjugations: { present: [{ person: 'já', form: 'vcházím' }] } }],
        },
        {
          target: 'Objednávám si silnou černou kávu a teplý jablečný štrúdl s vanilkou.',
          en: 'I order myself a strong black coffee and warm apple strudel with vanilla.',
          verbs: [{ infinitive: 'objednávat si', translation: 'to order for oneself', conjugations: { present: [{ person: 'já', form: 'objednávám si' }] } }],
        },
        {
          target: 'Číšník přináší kávu s malou sklenicí vody a usmívá se.',
          en: 'The waiter brings the coffee with a small glass of water and smiles.',
          verbs: [
            { infinitive: 'přinášet', translation: 'to bring', conjugations: { present: [{ person: 'on', form: 'přináší' }] } },
            { infinitive: 'usmívat se', translation: 'to smile', conjugations: { present: [{ person: 'on', form: 'usmívá se' }] } },
          ],
        },
        {
          target: 'Sleduji orloj na věži a poslouchám ranní zvonění kostelů.',
          en: 'I watch the astronomical clock on the tower and listen to the morning tolling of churches.',
          verbs: [
            { infinitive: 'sledovat', translation: 'to watch', conjugations: { present: [{ person: 'já', form: 'sleduji' }] } },
            { infinitive: 'poslouchat', translation: 'to listen to', conjugations: { present: [{ person: 'já', form: 'poslouchám' }] } },
          ],
        },
        {
          target: 'Praha je kouzelné město plné historie a klidné krásy.',
          en: 'Prague is an enchanting city full of history and calm beauty.',
          verbs: [{ infinitive: 'být', translation: 'to be', conjugations: { present: [{ person: 'ona', form: 'je' }] } }],
        },
      ],
    },
    article: {
      slug: 'cs_a1_01_snidane_v_praze',
      hubSlug: 'nordic-slavic',
      language: 'Czech',
      level: 'Intro (A1)',
      category: 'Story',
      tenseFocus: 'Přítomný čas & Accusative Direct Objects (-u, -ou)',
      titleTarget: 'Snídaně v historické Praze',
      titleEn: 'Breakfast in Historic Prague',
      summary: 'Learn basic Czech present tense conjugations, reflexive pronoun "si", and accusative food endings in a Prague café.',
      publishedDate: '2026-11-20',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Prague\'s grand coffeehouse tradition dates from the Habsburg era; historic cafés like Café Slavia and Café Louvre were frequented by Franz Kafka and Albert Einstein.',
        'The Prague Astronomical Clock (Staroměstský orloj), installed in 1410, is the oldest operating astronomical clock in the world.',
      ],
      grammarSpotlightTitle: 'Czech Accusative Case for Direct Objects (Akuzativ)',
      grammarSpotlightParagraphs: [
        'When ordering food or drinks, feminine nouns in -a change to -u in the accusative direct object, and their adjectives take -ou: káva → kávu, silná černá káva → silnou černou kávu.',
        'The reflexive dative pronoun "si" indicates an action done for one\'s own benefit: objednávám si (I order for myself).',
      ],
      grammarExamples: [
        { form: 'vstávám v sedm hodin', explanation: 'vstávat: first person present ending in -ám' },
        { form: 'objednávám si silnou černou kávu', explanation: 'accusative feminine object ending in -ou and -u' },
        { form: 'sleduji orloj', explanation: 'inanimate masculine noun orloj remains identical in nominative and accusative' },
      ],
      vocabulary: [
        { term: 'kavárna', pos: 'noun (f.)', meaning: 'café / coffeehouse', usageNote: 'Do kavárny = into the café (genitive after do).' },
        { term: 'štrúdl', pos: 'noun (m.)', meaning: 'apple strudel', usageNote: 'Traditional Central European rolled pastry.' },
        { term: 'orloj', pos: 'noun (m.)', meaning: 'astronomical clock', usageNote: 'Staroměstský orloj in Prague.' },
        { term: 'číšník', pos: 'noun (m.)', meaning: 'waiter', usageNote: 'Feminine: servírka.' },
        { term: 'kouzelný', pos: 'adj.', meaning: 'magical / enchanting', usageNote: 'Kouzelné město = magical city.' },
      ],
      comprehensionCheck: [
        { question: 'Co si objednává host v historické kavárně?', answer: 'Objednává si silnou černou kávu a teplý jablečný štrúdl s vanilkou.' },
        { question: 'Kterou slavnou památku sleduje z okna na náměstí?', answer: 'Sleduje pražský orloj na radniční věži.' },
      ],
    },
  },

  // 5. Czech A2 - Výlet na hrad Karlštejn
  {
    filename: 'cs_a2_02_vylet_na_hrad_karlstejn.json',
    story: {
      title_target: 'Výlet vlakem na hrad Karlštejn',
      title_en: 'Train Excursion to Karlštejn Castle',
      contentType: 'story',
      _meta: {
        prompt: 'A day trip from Prague to Emperor Charles IV’s gothic stronghold',
        targetLang: 'Czech',
        baseLang: 'English',
        difficulty: 'Beginner (A2)',
        tense: 'Minulý čas (Past Tense with -l participle)',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'V sobotu jsme jeli ranním osobním vlakem z pražského hlavního nádraží.',
          en: 'On Saturday we went by morning local train from Prague main railway station.',
          verbs: [{ infinitive: 'jet', translation: 'to travel / ride', conjugations: { past: [{ person: 'my', form: 'jsme jeli' }] } }],
        },
        {
          target: 'Cesta vedla podél malebné řeky Berounky mezi zalesněnými vápencovými kopci.',
          en: 'The route led along the picturesque Berounka river between forested limestone hills.',
          verbs: [{ infinitive: 'vést', translation: 'to lead', conjugations: { past: [{ person: 'ona', form: 'vedla' }] } }],
        },
        {
          target: 'Vystoupili jsme na malém nádraží a šli jsme pěšky strmou cestou k hradu.',
          en: 'We got off at the small station and walked on foot along the steep path to the castle.',
          verbs: [
            { infinitive: 'vystoupit', translation: 'to get off / alight', conjugations: { past: [{ person: 'my', form: 'vystoupili jsme' }] } },
            { infinitive: 'jít', translation: 'to go on foot', conjugations: { past: [{ person: 'my', form: 'šli jsme' }] } },
          ],
        },
        {
          target: 'Mohutné gotické hradby vystavěl ve čtrnáctém století český král a římský císař Karel IV.',
          en: 'The mighty gothic battlements were built in the fourteenth century by Czech King and Roman Emperor Charles IV.',
          verbs: [{ infinitive: 'vystavět', translation: 'to build / erect', conjugations: { past: [{ person: 'on', form: 'vystavěl' }] } }],
        },
        {
          target: 'V kapli svatého Kříže jsme obdivovali deskové obrazy Mistra Theodorika a zlaté klenby.',
          en: 'In the Chapel of the Holy Cross we admired the panel paintings of Master Theodoric and golden vaults.',
          verbs: [{ infinitive: 'obdivovat', translation: 'to admire', conjugations: { past: [{ person: 'my', form: 'obdivovali jsme' }] } }],
        },
        {
          target: 'Karlštejn střeží duchovní odkaz a slavnou historii českého království.',
          en: 'Karlštejn guards the spiritual legacy and glorious history of the Czech kingdom.',
          verbs: [{ infinitive: 'střežit', translation: 'to guard', conjugations: { present: [{ person: 'on', form: 'střeží' }] } }],
        },
      ],
    },
    article: {
      slug: 'cs_a2_02_vylet_na_hrad_karlstejn',
      hubSlug: 'nordic-slavic',
      language: 'Czech',
      level: 'Beginner (A2)',
      category: 'Story',
      tenseFocus: 'Minulý čas (Auxiliary Být + L-participle)',
      titleTarget: 'Výlet vlakem na hrad Karlštejn',
      titleEn: 'Train Excursion to Karlštejn Castle',
      summary: 'Learn Czech past tense formation (minulý čas) with auxiliary "jsme" and -l participles while discovering Emperor Charles IV\'s gothic fortress.',
      publishedDate: '2026-11-23',
      updatedDate: '2026-11-28',
      readingMinutes: 4,
      culturalContext: [
        'Karlštejn Castle was founded in 1348 by Holy Roman Emperor Charles IV as a fortified treasury for the Imperial Regalia and Bohemian Crown Jewels.',
        'The Chapel of the Holy Cross contains 129 Gothic wooden panel paintings created by Master Theodoric, representing one of medieval Europe\'s greatest artistic treasures.',
      ],
      grammarSpotlightTitle: 'Czech Past Tense (Minulý Čas)',
      grammarSpotlightParagraphs: [
        'The Czech past tense combines the present tense of "být" (jsem, jsi, jsme, jste) with the -l past participle, which agrees in gender and number: jeli jsme (we rode, masculine animate plural -i), obdivovali jsme (we admired).',
        'In the third person singular and plural (on, ona, oni), the auxiliary "být" is completely omitted: vedla (it led), vystavěl (he built).',
      ],
      grammarExamples: [
        { form: 'jsme jeli vlakem', explanation: 'first person plural past: auxiliary jsme + motion participle jeli' },
        { form: 'cesta vedla', explanation: 'third person feminine past of vést: vedla (no auxiliary je)' },
        { form: 'vystavěl Karel IV.', explanation: 'third person masculine past: vystavěl (no auxiliary)' },
      ],
      vocabulary: [
        { term: 'hrad', pos: 'noun (m.)', meaning: 'castle / fortified fortress', usageNote: 'Distinct from zámek (chateau / residential palace).' },
        { term: 'hradby', pos: 'noun (f. pl.)', meaning: 'ramparts / castle walls / battlements', usageNote: 'Gotické hradby.' },
        { term: 'klenba', pos: 'noun (f.)', meaning: 'vault / arched ceiling', usageNote: 'Zlatá klenba = golden vault.' },
        { term: 'osobní vlak', pos: 'noun (m.)', meaning: 'local stopping train', usageNote: 'Stopping at all small stations.' },
        { term: 'střežit', pos: 'verb', meaning: 'to guard / watch over', usageNote: 'Střežit poklad = guard the treasure.' },
      ],
      comprehensionCheck: [
        { question: 'Kdo a ve kterém století nechal vystavět hrad Karlštejn?', answer: 'Nechal ho vystavět český král a římský císař Karel IV. ve 14. století.' },
        { question: 'Co se nachází v proslulé hradní kapli svatého Kříže?', answer: 'Nacházejí se tam vzácné deskové obrazy Mistra Theodorika a zlaté klenby.' },
      ],
    },
  },

  // 6. Czech B1 - Kavárenská kultura v Brně
  {
    filename: 'cs_b1_03_kavarenska_kultura_v_brne.json',
    story: {
      title_target: 'Kavárenská kultura a architektura v Brně',
      title_en: 'Coffeehouse Culture and Architecture in Brno',
      contentType: 'story',
      _meta: {
        prompt: 'Exploring specialty coffee culture and functionalist architecture in Moravia’s capital',
        targetLang: 'Czech',
        baseLang: 'English',
        difficulty: 'Intermediate (B1)',
        tense: 'Vid sloves (Aspect: Perfective vs. Imperfective)',
        length: '6',
        contentType: 'story',
        isFact: true,
      },
      sentences: [
        {
          target: 'Brno se v posledních letech stalo dynamickým centrem výběrové kávy a studentské kreativity ve střední Evropě.',
          en: 'Brno has in recent years become a dynamic center of specialty coffee and student creativity in Central Europe.',
          verbs: [{ infinitive: 'stát se', translation: 'to become', conjugations: { past: [{ person: 'ono', form: 'stalo se' }] } }],
        },
        {
          target: 'Místní baristé pečlivě připravují filtrovanou kávu z čerstvě pražených zrn původem z Etiopie a Kolumbie.',
          en: 'Local baristas carefully prepare filter coffee from freshly roasted beans originating in Ethiopia and Colombia.',
          verbs: [{ infinitive: 'připravovat', translation: 'to prepare (ongoing)', conjugations: { present: [{ person: 'oni', form: 'připravují' }] } }],
        },
        {
          target: 'Když dopijete svůj šálek espressa, můžete se vydat na procházku k funkcionalistické vile Tugendhat.',
          en: 'When you finish drinking your cup of espresso, you can set out on a walk to the functionalist Villa Tugendhat.',
          verbs: [
            { infinitive: 'dopít', translation: 'to finish drinking (completed)', conjugations: { future_perfective: [{ person: 'vy', form: 'dopijete' }] } },
            { infinitive: 'moci', translation: 'can / to be able to', conjugations: { present: [{ person: 'vy', form: 'můžete' }] } },
            { infinitive: 'vydat se', translation: 'to set out', conjugations: {} },
          ],
        },
        {
          target: 'Tuto architektonickou perlu navrhl v roce 1928 slavný německý architekt Ludwig Mies van der Rohe.',
          en: 'This architectural pearl was designed in the year 1928 by famous German architect Ludwig Mies van der Rohe.',
          verbs: [{ infinitive: 'navrhnout', translation: 'to design', conjugations: { past: [{ person: 'on', form: 'navrhl' }] } }],
        },
        {
          target: 'Prosklené stěny propojují vnitřní obytný prostor přímo s kvetoucí zahradou na svahu.',
          en: 'Glass walls connect the interior living space directly with the blossoming garden on the slope.',
          verbs: [{ infinitive: 'propojovat', translation: 'to connect', conjugations: { present: [{ person: 'ony', form: 'propojují' }] } }],
        },
        {
          target: 'Moravská metropole okouzluje návštěvníky svou uvolněnou atmosférou a odvážným modernismem.',
          en: 'The Moravian metropolis enchants visitors with its relaxed atmosphere and daring modernism.',
          verbs: [{ infinitive: 'okouzlovat', translation: 'to enchant', conjugations: { present: [{ person: 'ona', form: 'okouzluje' }] } }],
        },
      ],
    },
    article: {
      slug: 'cs_b1_03_kavarenska_kultura_v_brne',
      hubSlug: 'nordic-slavic',
      language: 'Czech',
      level: 'Intermediate (B1)',
      category: 'Story',
      tenseFocus: 'Slovesný vid (Aspect: Dokonavá vs. Nedokonavá slovesa)',
      titleTarget: 'Kavárenská kultura a architektura v Brně',
      titleEn: 'Coffeehouse Culture and Architecture in Brno',
      summary: 'Explore verbal aspect in Slavic languages (perfective completion vs. imperfective process) through Brno’s specialty cafés and UNESCO Villa Tugendhat.',
      publishedDate: '2026-11-25',
      updatedDate: '2026-11-28',
      readingMinutes: 5,
      culturalContext: [
        'Villa Tugendhat in Brno is a pioneering masterpiece of modern functionalist architecture designed by Ludwig Mies van der Rohe, designated a UNESCO World Heritage site in 2001.',
        'Brno has the highest density of specialty third-wave coffee roasters per capita in the Czech Republic, fueled by its large university student population.',
      ],
      grammarSpotlightTitle: 'Verbal Aspect in Czech: Imperfective vs. Perfective (Vid)',
      grammarSpotlightParagraphs: [
        'Imperfective verbs (nedokonavá) focus on the process, duration, or habit: "připravují kávu" (they are preparing coffee).',
        'Perfective verbs (dokonavá) express the completion or result of an action. In the non-past, perfective verbs express the future: "Když dopijete svůj šálek" (When you finish drinking your cup).',
      ],
      grammarExamples: [
        { form: 'připravují filtrovanou kávu', explanation: 'imperfective present of připravovat: ongoing activity' },
        { form: 'když dopijete', explanation: 'perfective prefix do- + pít expresses completion in future context' },
        { form: 'navrhl v roce 1928', explanation: 'perfective past of navrhnout: punctual completed historical act' },
      ],
      vocabulary: [
        { term: 'výběrová káva', pos: 'noun phrase (f.)', meaning: 'specialty coffee / third-wave coffee', usageNote: 'Certified quality Arabica coffee.' },
        { term: 'funkcionalismus', pos: 'noun (m.)', meaning: 'functionalism (architectural style)', usageNote: 'Prominent architectural movement in interwar Czechoslovakia.' },
        { term: 'prosklený', pos: 'adj.', meaning: 'glassed-in / glazed', usageNote: 'Prosklená stěna = glass wall.' },
        { term: 'metropole', pos: 'noun (f.)', meaning: 'metropolis / regional capital', usageNote: 'Moravská metropole = Brno.' },
        { term: 'odvážný', pos: 'adj.', meaning: 'daring / bold / audacious', usageNote: 'Odvážná architektura = bold architecture.' },
      ],
      comprehensionCheck: [
        { question: 'Který světoznámý architekt navrhl funkcionalistickou vilu Tugendhat v Brně?', answer: 'Navrhl ji německý architekt Ludwig Mies van der Rohe.' },
        { question: 'Čím se Brno stalo v posledních letech známé kromě architektury?', answer: 'Stalo se centrem výběrové kávy a studentské kreativity.' },
      ],
    },
  },
];
