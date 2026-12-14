import { CustomHighlight, StoryData, StoryDictionaryEntry } from '../types';
import { getQuickTranslation } from './quickDictionary';
import { getCachedStoryDictionary } from './storage';
import { segmentWords, splitWordPunctuation } from './textUtils';

export type WordMatchCategory = 'highlight' | 'verb' | 'content' | 'basic' | 'function' | 'article' | 'sentence';

export interface WordMatchPair {
  id: string;
  target: string; // Word/phrase in target language
  translation: string; // Meaning in base language
  partOfSpeech?: string;
  sentenceIndex: number;
  source: 'highlight' | 'dictionary' | 'verb' | 'quickDict' | 'sentence';
  category?: WordMatchCategory;
}

export interface WordMatchDeck {
  roundPairs: WordMatchPair[];
  totalAvailablePairs: number;
  targetRoundSize: number;
  difficultyLabel: string;
}

type DifficultyTier = 'intro' | 'beginner' | 'intermediate' | 'upperIntermediate' | 'advanced' | 'master';

const ARTICLES_BY_LANG: Record<string, Set<string>> = {
  italian: new Set([
    'il', 'lo', 'la', 'l', 'i', 'gli', 'le', 'un', 'uno', 'una',
    'del', 'dello', 'della', 'dei', 'degli', 'delle',
    'al', 'allo', 'alla', 'ai', 'agli', 'alle',
    'dal', 'dallo', 'dalla', 'dai', 'dagli', 'dalle',
    'nel', 'nello', 'nella', 'nei', 'negli', 'nelle',
    'sul', 'sullo', 'sulla', 'sui', 'sugli', 'sulle',
  ]),
  spanish: new Set(['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'del', 'al']),
  french: new Set(['le', 'la', 'les', 'un', 'une', 'des', 'du', 'au', 'aux']),
  german: new Set(['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'eines']),
  portuguese: new Set(['o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas', 'do', 'da', 'dos', 'das', 'no', 'na', 'nos', 'nas', 'ao', 'aos']),
  english: new Set(['the', 'a', 'an']),
};

const FUNCTION_WORDS_BY_LANG: Record<string, Set<string>> = {
  italian: new Set([
    'di', 'a', 'da', 'in', 'con', 'su', 'per', 'tra', 'fra', 'e', 'ed', 'ma', 'o', 'oppure',
    'se', 'che', 'non', 'più', 'meno', 'così', 'qui', 'qua', 'lì', 'là', 'poi',
    'molto', 'molti', 'molta', 'molte', 'sempre', 'mai', 'adesso', 'ora', 'già', 'ancora',
    'bene', 'male', 'poco', 'tutto', 'tutti', 'tutte', 'anche', 'quando', 'mentre', 'come',
    'perché', 'dove', 'tanto', 'ogni', 'altro', 'altra', 'altri', 'altre', 'solo', 'dopo', 'prima',
    'spesso', 'subito', 'quasi', 'allora', 'quindi', 'però', 'cioè',
    'io', 'tu', 'lui', 'lei', 'noi', 'voi', 'mi', 'ti', 'ci', 'vi', 'si', 'ne',
    'questo', 'questa', 'questi', 'queste', 'quel', 'quello', 'quella', 'quelli', 'quelle',
    'mio', 'mia', 'miei', 'mie', 'tuo', 'tua', 'suo', 'sua', 'nostro', 'nostra', 'vostro', 'loro',
    'è', 'sono', 'sei', 'siamo', 'siete', 'era', 'erano', 'ha', 'ho', 'hai', 'abbiamo', 'avete', 'hanno',
    'uno', 'due', 'tre', 'quattro', 'cinque',
  ]),
  spanish: new Set([
    'de', 'en', 'a', 'por', 'para', 'con', 'sin', 'sobre', 'y', 'o', 'pero', 'si', 'que', 'no',
    'muy', 'mucho', 'siempre', 'nunca', 'ahora', 'ya', 'también', 'cuando', 'mientras', 'como', 'porque',
    'donde', 'todo', 'todos', 'bien', 'mal', 'poco', 'más', 'menos', 'así', 'después', 'antes',
    'yo', 'tú', 'él', 'ella', 'nosotros', 'ellos', 'es', 'son', 'era', 'fue', 'ha', 'han', 'hay',
  ]),
  french: new Set([
    'de', 'en', 'à', 'pour', 'avec', 'sans', 'sur', 'dans', 'et', 'ou', 'mais', 'si', 'que', 'ne',
    'très', 'beaucoup', 'toujours', 'jamais', 'maintenant', 'déjà', 'aussi', 'quand', 'comme', 'pourquoi',
    'où', 'tout', 'tous', 'bien', 'mal', 'peu', 'plus', 'moins', 'ainsi', 'après', 'avant',
    'je', 'tu', 'il', 'elle', 'nous', 'vous', 'est', 'sont', 'a', 'ont',
  ]),
  german: new Set([
    'in', 'von', 'zu', 'mit', 'auf', 'für', 'und', 'oder', 'aber', 'wenn', 'weil', 'dass', 'nicht',
    'sehr', 'viel', 'immer', 'nie', 'jetzt', 'schon', 'auch', 'wann', 'wie', 'warum', 'wo', 'alle',
    'gut', 'schlecht', 'wenig', 'mehr', 'so', 'nach', 'vor',
    'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'ist', 'sind', 'hat', 'haben',
  ]),
  english: new Set([
    'of', 'to', 'in', 'on', 'at', 'for', 'with', 'by', 'from', 'and', 'or', 'but', 'if', 'that', 'this',
    'very', 'always', 'never', 'now', 'already', 'also', 'when', 'while', 'how', 'why', 'where', 'all',
    'is', 'are', 'was', 'were', 'has', 'have',
  ]),
};

// High-frequency beginner words (A0/A1 basics) that shouldn't dominate Intermediate+ / Advanced rounds
const BASIC_COMMON_WORDS = new Set([
  'cosa', 'giorno', 'notte', 'mattina', 'sera', 'casa', 'tempo', 'anno', 'uomo', 'donna',
  'bambino', 'bambina', 'amico', 'amica', 'città', 'paese', 'strada', 'mondo', 'vita',
  'mano', 'occhio', 'cuore', 'acqua', 'pane', 'caffè', 'sole', 'mare', 'cielo',
  'bello', 'bella', 'buono', 'buona', 'grande', 'piccolo', 'nuovo', 'vecchio', 'primo', 'ultimo',
  'essere', 'avere', 'stare', 'fare', 'andare', 'venire', 'vedere', 'dire', 'sapere', 'volere', 'potere', 'dovere',
  'va', 'vanno', 'vado', 'fa', 'fanno', 'fai', 'faccio', 'può', 'possono', 'posso', 'possiamo',
  'deve', 'devono', 'vuole', 'vogliono', 'voglio', 'dice', 'dicono', 'sa', 'so', 'sai', 'stato', 'stata', 'aveva',
  'día', 'noche', 'vida', 'hombre', 'mujer', 'amigo', 'jour', 'nuit', 'maison', 'temps', 'monde', 'vie',
  'tag', 'nacht', 'haus', 'zeit', 'welt', 'leben',
]);

const ARTICLE_TRANSLATIONS = new Set([
  'the',
  'a',
  'an',
  'a / an',
  'some',
  'of the',
  'to the',
  'to the / at the',
  'in the',
  'on the',
  'from the',
  'at the',
]);

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seedInput: string | number): () => number {
  let state = typeof seedInput === 'number' ? seedInput >>> 0 : hashSeed(seedInput);
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(items: T[], seedInput: string | number): T[] {
  const arr = [...items];
  const nextRand = createRng(seedInput);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getLevelInfo(difficulty?: string): { tier: DifficultyTier; count: number; label: string } {
  const raw = (difficulty || '').toLowerCase();
  if (raw.includes('intro') || raw.includes('a0')) {
    return { tier: 'intro', count: 6, label: 'Intro (A0–A1)' };
  }
  if (raw.includes('beginner') || raw.includes('a1') || raw.includes('a2')) {
    return { tier: 'beginner', count: 6, label: 'Beginner (A1–A2)' };
  }
  if (raw.includes('upper') || raw.includes('b2')) {
    return { tier: 'upperIntermediate', count: 8, label: 'Upper-Intermediate (B2)' };
  }
  if (raw.includes('master') || raw.includes('c2+')) {
    return { tier: 'master', count: 10, label: 'Master (C2+)' };
  }
  if (raw.includes('advanced') || raw.includes('c1') || raw.includes('c2')) {
    return { tier: 'advanced', count: 9, label: 'Advanced (C1–C2)' };
  }
  return { tier: 'intermediate', count: 8, label: 'Intermediate (B1)' };
}

function truncateClean(text: string, maxLen = 46): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxLen) return trimmed;
  const cut = trimmed.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${lastSpace > 18 ? cut.slice(0, lastSpace) : cut}…`;
}

function classifyWordCategory(
  cleanTarget: string,
  cleanTrans: string,
  effectiveTargetLang: string,
  source: WordMatchPair['source'],
  partOfSpeech?: string
): WordMatchCategory {
  if (source === 'highlight') return 'highlight';
  if (source === 'sentence') return 'sentence';

  const pos = (partOfSpeech || '').toLowerCase().trim();
  const langKey = effectiveTargetLang.toLowerCase().trim();
  const tLower = cleanTarget.toLowerCase();
  const trLower = cleanTrans.toLowerCase();

  // Catch both full POS names and server short tags ('art', 'num', 'prep', 'conj', 'pron', 'adv')
  if (
    /\b(art|article|determiner|det)\b/.test(pos) ||
    ARTICLES_BY_LANG[langKey]?.has(tLower) ||
    ARTICLE_TRANSLATIONS.has(trLower)
  ) {
    return 'article';
  }

  if (
    /\b(prep|preposition|conj|conjunction|pron|pronoun|interj|interjection|particle|aux|auxiliary|num|number)\b/.test(pos) ||
    FUNCTION_WORDS_BY_LANG[langKey]?.has(tLower)
  ) {
    return 'function';
  }

  // Short common adverbs ('molto', 'sempre', 'già', 'ora') -> function; rich -mente adverbs ('serenamente') stay content!
  if (pos === 'adv' && cleanTarget.length <= 6 && !cleanTarget.endsWith('mente')) {
    return 'function';
  }

  if (BASIC_COMMON_WORDS.has(tLower) || (source === 'quickDict' && cleanTarget.length <= 6)) {
    return 'basic';
  }

  if (source === 'verb' || /\bverb\b/.test(pos)) {
    return 'verb';
  }

  return 'content';
}

function getWordWeight(pair: WordMatchPair, tier: DifficultyTier): number {
  const category = pair.category || 'content';
  const len = pair.target.length;
  const isAdvancedPlus = tier === 'upperIntermediate' || tier === 'advanced' || tier === 'master';

  switch (category) {
    case 'highlight':
      return 50;
    case 'verb': {
      if (isAdvancedPlus) {
        if (len >= 8) return 42;
        if (len >= 6) return 30;
        return 16;
      }
      return tier === 'intermediate' ? (len >= 6 ? 28 : 18) : 18;
    }
    case 'content': {
      if (isAdvancedPlus) {
        if (len >= 9) return 46;
        if (len >= 7) return 36;
        if (len >= 5) return 20;
        return 7;
      }
      if (tier === 'intermediate') {
        if (len >= 7) return 30;
        if (len >= 5) return 22;
        return 10;
      }
      // Intro / Beginner: medium 4-7 letter words are very comfortable
      return len >= 4 ? 20 : 12;
    }
    case 'basic': {
      if (isAdvancedPlus) return 1.0;
      if (tier === 'intermediate') return 3.2;
      return 11;
    }
    case 'function':
      if (tier === 'intro') return 1.8;
      if (tier === 'beginner') return 1.0;
      if (tier === 'intermediate') return 0.4;
      return 0.18;
    case 'article':
      if (tier === 'intro') return 0.7;
      if (tier === 'beginner') return 0.3;
      return 0.04;
    case 'sentence':
    default:
      return 1;
  }
}

/**
 * Weighted deterministic shuffle (Efraimidis–Spirakis) with sharp weight ratios
 * so story-specific nouns, verbs, adjectives, and highlights dominate over short/common words.
 */
function weightedSeededOrder(
  items: WordMatchPair[],
  tier: DifficultyTier,
  seedInput: string
): WordMatchPair[] {
  const rng = createRng(seedInput);
  return items
    .map((item) => {
      const weight = Math.max(0.04, getWordWeight(item, tier));
      const u = Math.max(1e-6, rng());
      const score = Math.pow(u, 1 / weight);
      return { item, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}

/**
 * Extracts zero-cost Word <-> Translation pairs strictly from client-side story sources:
 * 1) Saved learner highlights with translations
 * 2) Cached or embedded story dictionary entries
 * 3) Verb infinitives & translations embedded in story sentences
 * 4) Local quick-dictionary vocabulary table
 * 5) Concise sentence fallback only if < 4 word pairs exist
 */
export function buildWordMatchDeck(
  story: StoryData,
  storyKey: string,
  targetLang: string,
  baseLang: string,
  customHighlights: CustomHighlight[] = [],
  roundNonce = 0,
  overrideMaxPairs?: number
): WordMatchDeck {
  const effectiveTargetLang = (targetLang || story._meta?.targetLang || 'Italian').trim();
  const effectiveBaseLang = (baseLang || story._meta?.baseLang || 'English').trim();
  const { tier, count: levelCount, label: difficultyLabel } = getLevelInfo(story._meta?.difficulty);
  const targetRoundSize = overrideMaxPairs ? Math.min(overrideMaxPairs, levelCount) : levelCount;

  const seenTargets = new Set<string>();
  const seenTranslations = new Set<string>();
  const pool: WordMatchPair[] = [];

  const tryAddPair = (
    rawTarget: string,
    rawTranslation: string,
    sentenceIndex: number,
    source: WordMatchPair['source'],
    partOfSpeech?: string
  ) => {
    const cleanTarget = rawTarget.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').trim();
    const cleanTrans = rawTranslation.replace(/\s+/g, ' ').trim();
    if (!cleanTarget || !cleanTrans) return;
    if (cleanTarget.length > 36 || cleanTrans.length > 52) return;

    const tKey = cleanTarget.toLowerCase();
    const trKey = cleanTrans.toLowerCase();
    if (tKey === trKey && effectiveTargetLang.toLowerCase() !== effectiveBaseLang.toLowerCase()) return;
    if (seenTargets.has(tKey) || seenTranslations.has(trKey)) return;

    const category = classifyWordCategory(cleanTarget, cleanTrans, effectiveTargetLang, source, partOfSpeech);

    seenTargets.add(tKey);
    seenTranslations.add(trKey);
    pool.push({
      id: `wm_${pool.length}_${tKey}`,
      target: cleanTarget,
      translation: cleanTrans,
      partOfSpeech,
      sentenceIndex,
      source,
      category,
    });
  };

  // 1. User's saved custom highlights with translations
  for (const hl of customHighlights) {
    if (hl.word && hl.translation) {
      tryAddPair(hl.word, hl.translation, hl.sentenceIndex ?? 0, 'highlight');
    }
  }

  // 2. Embedded or cached Story Dictionary entries
  const embeddedDict: StoryDictionaryEntry[] = story.dictionaries?.[effectiveBaseLang] || [];
  const cachedDict: StoryDictionaryEntry[] = storyKey
    ? getCachedStoryDictionary(storyKey, effectiveBaseLang) || []
    : [];

  for (const entry of [...embeddedDict, ...cachedDict]) {
    if (entry.word && entry.meaning) {
      tryAddPair(entry.word, entry.meaning, entry.sentenceIndex ?? 0, 'dictionary', entry.partOfSpeech);
    }
  }

  // 3. Verb entries embedded in story sentences
  (story.sentences || []).forEach((sentence, sIdx) => {
    for (const verb of sentence.verbs || []) {
      if (verb.infinitive && verb.translation) {
        tryAddPair(verb.infinitive, verb.translation, sIdx, 'verb', 'verb');
      } else if (verb.contextForm && verb.translation) {
        tryAddPair(verb.contextForm, verb.translation, sIdx, 'verb', 'verb');
      }
    }
  });

  // 4. Local quick-dictionary lookup across story tokens
  (story.sentences || []).forEach((sentence, sIdx) => {
    const words = segmentWords(sentence.target, effectiveTargetLang, 'word');
    for (const rawW of words) {
      const core = splitWordPunctuation(rawW).core || rawW;
      if (core.length < 2) continue;
      const quick = getQuickTranslation(core, effectiveTargetLang, effectiveBaseLang);
      if (quick) {
        tryAddPair(core, quick, sIdx, 'quickDict');
      }
    }
  });

  // 5. Fallback for uncached stories with fewer than 4 single-word pairs: concise sentence snippets
  if (pool.length < 4) {
    (story.sentences || []).forEach((sentence, sIdx) => {
      if (sentence.target && sentence.en) {
        const shortTarget = truncateClean(sentence.target, 42);
        const shortEn = truncateClean(sentence.en, 46);
        const tKey = shortTarget.toLowerCase();
        const trKey = shortEn.toLowerCase();
        if (!seenTargets.has(tKey) && !seenTranslations.has(trKey)) {
          seenTargets.add(tKey);
          seenTranslations.add(trKey);
          pool.push({
            id: `wm_sent_${sIdx}`,
            target: shortTarget,
            translation: shortEn,
            sentenceIndex: sIdx,
            source: 'sentence',
            category: 'sentence',
          });
        }
      }
    });
  }

  if (pool.length === 0) {
    return {
      roundPairs: [],
      totalAvailablePairs: 0,
      targetRoundSize,
      difficultyLabel,
    };
  }

  // Filter pools by difficulty tier so rich vocabulary isn't diluted by articles/common filler words
  const isAdvancedPlus = tier === 'upperIntermediate' || tier === 'advanced' || tier === 'master';
  const isIntermediateOrHigher = tier !== 'intro' && tier !== 'beginner';

  const richPool = pool.filter(
    (p) => p.category === 'highlight' || p.category === 'verb' || p.category === 'content'
  );
  const nonFunctionPool = pool.filter(
    (p) => p.category !== 'article' && p.category !== 'function'
  );
  const nonArticlePool = pool.filter((p) => p.category !== 'article');

  let eligiblePool = pool;
  if (isAdvancedPlus && richPool.length >= targetRoundSize) {
    eligiblePool = richPool;
  } else if (isIntermediateOrHigher && nonFunctionPool.length >= Math.min(6, targetRoundSize)) {
    eligiblePool = nonFunctionPool;
  } else if (isIntermediateOrHigher && nonArticlePool.length >= Math.min(4, targetRoundSize)) {
    eligiblePool = nonArticlePool;
  } else if (!isIntermediateOrHigher && nonArticlePool.length >= targetRoundSize) {
    const firstArticle = pool.find((p) => p.category === 'article');
    eligiblePool = firstArticle ? [...nonArticlePool, firstArticle] : nonArticlePool;
  }

  const orderedPool = weightedSeededOrder(
    eligiblePool,
    tier,
    `${storyKey}_${effectiveTargetLang}_${effectiveBaseLang}_${tier}`
  );
  const actualSize = Math.min(targetRoundSize, orderedPool.length);
  const startOffset = (roundNonce * actualSize) % orderedPool.length;

  const roundPairs: WordMatchPair[] = [];
  for (let i = 0; i < actualSize; i++) {
    roundPairs.push(orderedPool[(startOffset + i) % orderedPool.length]);
  }

  return {
    roundPairs,
    totalAvailablePairs: orderedPool.length,
    targetRoundSize: actualSize,
    difficultyLabel,
  };
}
