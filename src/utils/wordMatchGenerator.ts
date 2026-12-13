import { CustomHighlight, StoryData, StoryDictionaryEntry } from '../types';
import { getQuickTranslation } from './quickDictionary';
import { getCachedStoryDictionary } from './storage';
import { segmentWords, splitWordPunctuation } from './textUtils';

export interface WordMatchPair {
  id: string;
  target: string; // Word/phrase in target language
  translation: string; // Meaning in base language
  partOfSpeech?: string;
  sentenceIndex: number;
  source: 'highlight' | 'dictionary' | 'verb' | 'quickDict' | 'sentence';
}

export interface WordMatchDeck {
  roundPairs: WordMatchPair[];
  totalAvailablePairs: number;
  targetRoundSize: number;
  difficultyLabel: string;
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function seededShuffle<T>(items: T[], seedInput: string | number): T[] {
  const arr = [...items];
  let state = typeof seedInput === 'number' ? seedInput >>> 0 : hashSeed(seedInput);
  const nextRand = () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getTargetPairCountForLevel(difficulty?: string): { count: number; label: string } {
  const raw = (difficulty || '').toLowerCase();
  if (raw.includes('intro') || raw.includes('a0')) {
    return { count: 6, label: 'Intro (A0–A1)' };
  }
  if (raw.includes('beginner') || raw.includes('a1') || raw.includes('a2')) {
    return { count: 6, label: 'Beginner (A1–A2)' };
  }
  if (raw.includes('upper') || raw.includes('b2')) {
    return { count: 8, label: 'Upper-Intermediate (B2)' };
  }
  if (raw.includes('master') || raw.includes('c2+')) {
    return { count: 10, label: 'Master (C2+)' };
  }
  if (raw.includes('advanced') || raw.includes('c1') || raw.includes('c2')) {
    return { count: 9, label: 'Advanced (C1–C2)' };
  }
  return { count: 8, label: 'Intermediate (B1)' };
}

function truncateClean(text: string, maxLen = 46): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxLen) return trimmed;
  const cut = trimmed.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${lastSpace > 18 ? cut.slice(0, lastSpace) : cut}…`;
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
  const { count: levelCount, label: difficultyLabel } = getTargetPairCountForLevel(story._meta?.difficulty);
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

    seenTargets.add(tKey);
    seenTranslations.add(trKey);
    pool.push({
      id: `wm_${pool.length}_${tKey}`,
      target: cleanTarget,
      translation: cleanTrans,
      partOfSpeech,
      sentenceIndex,
      source,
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
  story.sentences.forEach((sentence, sIdx) => {
    for (const verb of sentence.verbs || []) {
      if (verb.infinitive && verb.translation) {
        tryAddPair(verb.infinitive, verb.translation, sIdx, 'verb', 'verb');
      } else if (verb.contextForm && verb.translation) {
        tryAddPair(verb.contextForm, verb.translation, sIdx, 'verb', 'verb');
      }
    }
  });

  // 4. Local quick-dictionary lookup across story tokens
  story.sentences.forEach((sentence, sIdx) => {
    const words = segmentWords(sentence.target, effectiveTargetLang, 'word');
    for (const rawW of words) {
      const core = splitWordPunctuation(rawW).core || rawW;
      if (core.length < 3) continue;
      const quick = getQuickTranslation(core, effectiveTargetLang, effectiveBaseLang);
      if (quick) {
        tryAddPair(core, quick, sIdx, 'quickDict');
      }
    }
  });

  // 5. Fallback for uncached stories with fewer than 4 single-word pairs: concise sentence snippets
  if (pool.length < 4) {
    story.sentences.forEach((sentence, sIdx) => {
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

  // Deterministically order pool per story, then rotate slice on roundNonce so "New Words" shows fresh pairs
  const shuffledPool = seededShuffle(pool, `${storyKey}_${effectiveTargetLang}_${effectiveBaseLang}`);
  const actualSize = Math.min(targetRoundSize, shuffledPool.length);
  const startOffset = (roundNonce * actualSize) % shuffledPool.length;

  const roundPairs: WordMatchPair[] = [];
  for (let i = 0; i < actualSize; i++) {
    roundPairs.push(shuffledPool[(startOffset + i) % shuffledPool.length]);
  }

  return {
    roundPairs,
    totalAvailablePairs: pool.length,
    targetRoundSize: actualSize,
    difficultyLabel,
  };
}
