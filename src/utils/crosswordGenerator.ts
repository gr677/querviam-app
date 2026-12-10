import { StoryData, StoryDictionaryEntry, VerbItem } from '../types';
import { getQuickTranslation } from './quickDictionary';
import { getCachedStoryDictionary } from './storage';
import { segmentWords, splitWordPunctuation } from './textUtils';

export type CrosswordDirection = 'across' | 'down';

export interface CrosswordLevelProfile {
  tierId: 'intro' | 'beginner' | 'intermediate' | 'upperIntermediate' | 'advanced' | 'master';
  label: string;
  targetWordCount: number;
  minWordCount: number;
  minLength: number;
  maxLength: number;
  preferredLength: number;
  prefillRatio: number;
  showContextTranslationByDefault: boolean;
}

export interface CrosswordEntry {
  id: string; // e.g. "1-across"
  number: number;
  direction: CrosswordDirection;
  row: number;
  col: number;
  length: number;
  answer: string; // Normalized uppercase letters for grid comparison
  displayWord: string; // Original accented/cased word from story
  clue: string; // Primary concise clue
  contextSentenceBlank: string; // Target sentence with answer replaced by _____
  contextTranslation: string; // Base-language sentence translation
  partOfSpeech?: string;
  sentenceIndex: number;
  clueSource: 'dictionary' | 'verb' | 'quickDict' | 'sentenceContext';
}

export interface CrosswordCell {
  row: number;
  col: number;
  letter: string | null; // null => blocked black square
  number?: number;
  acrossId?: string;
  downId?: string;
  prefilled?: boolean;
}

export interface CrosswordPuzzle {
  rows: number;
  cols: number;
  grid: CrosswordCell[][];
  entries: CrosswordEntry[];
  across: CrosswordEntry[];
  down: CrosswordEntry[];
  levelProfile: CrosswordLevelProfile;
  seed: number;
}

interface CandidateWord {
  answer: string;
  displayWord: string;
  clue: string;
  contextSentenceBlank: string;
  contextTranslation: string;
  partOfSpeech?: string;
  sentenceIndex: number;
  clueSource: CrosswordEntry['clueSource'];
  baseScore: number;
}

interface PlacedCandidate {
  candidate: CandidateWord;
  row: number;
  col: number;
  direction: CrosswordDirection;
  intersections: number;
}

/**
 * Normalizes a word to pure uppercase base letters (strips combining diacritics)
 * so learners can type comfortably on any keyboard while preserving the original
 * accented word in `displayWord` for review and pronunciation.
 */
export function normalizeCrosswordText(input: string): string {
  if (!input) return '';
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'SS')
    .replace(/æ/gi, 'AE')
    .replace(/œ/gi, 'OE')
    .replace(/ø/gi, 'O')
    .replace(/ł/gi, 'L')
    .toLocaleUpperCase()
    .trim();
}

export function isPureCrosswordWord(token: string): boolean {
  if (!token) return false;
  // Require pure Unicode letters (no internal apostrophes, hyphens, digits, or spaces)
  // and exclude CJK ideographs which don't split naturally into alphabetic grid intersections.
  if (/[\u4e00-\u9fa5\u3400-\u4dbf]/.test(token)) return false;
  return /^\p{L}+$/u.test(token);
}

/**
 * Calibrates puzzle size, word length window, and starter letter assistance
 * strictly from the story's CEFR difficulty level.
 */
export function getCrosswordLevelProfile(difficulty?: string): CrosswordLevelProfile {
  const raw = (difficulty || '').toLowerCase();

  if (raw.includes('intro') || raw.includes('a0')) {
    return {
      tierId: 'intro',
      label: 'Intro (A0–A1)',
      targetWordCount: 6,
      minWordCount: 4,
      minLength: 3,
      maxLength: 7,
      preferredLength: 5,
      prefillRatio: 0.14,
      showContextTranslationByDefault: true,
    };
  }

  if (raw.includes('beginner') || raw.includes('a1') || raw.includes('a2')) {
    return {
      tierId: 'beginner',
      label: 'Beginner (A1–A2)',
      targetWordCount: 8,
      minWordCount: 5,
      minLength: 3,
      maxLength: 8,
      preferredLength: 6,
      prefillRatio: 0.08,
      showContextTranslationByDefault: true,
    };
  }

  if (raw.includes('upper') || raw.includes('b2')) {
    return {
      tierId: 'upperIntermediate',
      label: 'Upper-Intermediate (B2)',
      targetWordCount: 11,
      minWordCount: 6,
      minLength: 4,
      maxLength: 11,
      preferredLength: 7,
      prefillRatio: 0,
      showContextTranslationByDefault: false,
    };
  }

  if (raw.includes('master') || raw.includes('c2+')) {
    return {
      tierId: 'master',
      label: 'Master (C2+)',
      targetWordCount: 14,
      minWordCount: 7,
      minLength: 5,
      maxLength: 14,
      preferredLength: 8,
      prefillRatio: 0,
      showContextTranslationByDefault: false,
    };
  }

  if (raw.includes('advanced') || raw.includes('c1') || raw.includes('c2')) {
    return {
      tierId: 'advanced',
      label: 'Advanced (C1–C2)',
      targetWordCount: 13,
      minWordCount: 7,
      minLength: 4,
      maxLength: 13,
      preferredLength: 8,
      prefillRatio: 0,
      showContextTranslationByDefault: false,
    };
  }

  // Default: Intermediate (B1)
  return {
    tierId: 'intermediate',
    label: 'Intermediate (B1)',
    targetWordCount: 10,
    minWordCount: 5,
    minLength: 4,
    maxLength: 10,
    preferredLength: 6,
    prefillRatio: 0,
    showContextTranslationByDefault: true,
  };
}

function hashStringToSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function blankOutWordInSentence(sentence: string, word: string): string {
  if (!sentence || !word) return sentence;
  const blank = '_'.repeat(Math.max(4, Math.min(8, word.length)));
  try {
    const regex = new RegExp(`(?<!\\p{L})${escapeRegExp(word)}(?!\\p{L})`, 'iu');
    if (regex.test(sentence)) {
      return sentence.replace(regex, blank);
    }
  } catch {
    // Fallback if lookbehind isn't supported
  }
  const idx = sentence.toLowerCase().indexOf(word.toLowerCase());
  if (idx >= 0) {
    return `${sentence.slice(0, idx)}${blank}${sentence.slice(idx + word.length)}`;
  }
  return sentence;
}

function clueContainsAnswer(clue: string, displayWord: string, normalizedAnswer: string): boolean {
  if (!clue) return false;
  const normClue = normalizeCrosswordText(clue);
  if (normClue.includes(normalizedAnswer)) return true;
  const normDisp = normalizeCrosswordText(displayWord);
  if (normDisp.length >= 3 && normClue.includes(normDisp)) return true;
  return false;
}

const STOP_WORDS_BY_LANG: Record<string, Set<string>> = {
  italian: new Set(['che', 'con', 'per', 'una', 'uno', 'gli', 'nel', 'sul', 'dal', 'del', 'dei', 'non', 'era', 'sono', 'come', 'piu', 'poi', 'ma']),
  spanish: new Set(['que', 'con', 'por', 'para', 'una', 'uno', 'los', 'las', 'del', 'como', 'pero', 'mas', 'sin', 'muy', 'era', 'son']),
  french: new Set(['que', 'qui', 'avec', 'pour', 'une', 'des', 'les', 'dans', 'sur', 'pas', 'est', 'sont', 'mais', 'par', 'plus', 'tout']),
  german: new Set(['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'und', 'mit', 'von', 'auf', 'fur', 'ist', 'sind', 'nicht', 'aber', 'wie']),
  english: new Set(['the', 'and', 'for', 'that', 'with', 'this', 'from', 'have', 'was', 'were', 'are', 'but', 'not', 'you', 'she', 'his', 'her']),
};

function isFunctionStopWord(normalizedLower: string, targetLang: string): boolean {
  const key = targetLang.toLowerCase().trim();
  const specific = STOP_WORDS_BY_LANG[key];
  if (specific && specific.has(normalizedLower)) return true;
  return false;
}

/**
 * Extracts zero-cost clues & vocabulary candidates strictly from local story data:
 *  1) Cached or embedded StoryDictionary entries
 *  2) Verb conjugations / infinitives already present in `story.sentences[i].verbs`
 *  3) Built-in local `COMMON_VOCAB_TRANSLATIONS`
 *  4) Fill-in-the-blank context clues from `story.sentences`
 */
function buildCandidates(
  story: StoryData,
  storyKey: string,
  targetLang: string,
  baseLang: string,
  profile: CrosswordLevelProfile
): CandidateWord[] {
  const langKey = (targetLang || story._meta?.targetLang || 'Italian').trim();
  const effectiveBaseLang = (baseLang || story._meta?.baseLang || 'English').trim();

  // 1. Index cached + embedded story dictionary entries (0 AI cost)
  const dictMap = new Map<string, StoryDictionaryEntry>();
  const embeddedDict = story.dictionaries?.[effectiveBaseLang] || [];
  const cachedDict = storyKey ? getCachedStoryDictionary(storyKey, effectiveBaseLang) || [] : [];
  for (const entry of [...embeddedDict, ...cachedDict]) {
    if (!entry?.word || !entry?.meaning) continue;
    const norm = normalizeCrosswordText(entry.word);
    if (norm && !dictMap.has(norm)) {
      dictMap.set(norm, entry);
    }
    if (entry.baseForm) {
      const normBase = normalizeCrosswordText(entry.baseForm);
      if (normBase && !dictMap.has(normBase)) {
        dictMap.set(normBase, entry);
      }
    }
  }

  // 2. Index verb metadata already embedded inside story sentences
  const verbMap = new Map<string, { verb: VerbItem; sentenceIndex: number }>();
  story.sentences.forEach((sentence, sIdx) => {
    for (const v of sentence.verbs || []) {
      if (v.contextForm) {
        const normCtx = normalizeCrosswordText(splitWordPunctuation(v.contextForm).core || v.contextForm);
        if (normCtx && !verbMap.has(normCtx)) {
          verbMap.set(normCtx, { verb: v, sentenceIndex: sIdx });
        }
      }
      if (v.infinitive) {
        const normInf = normalizeCrosswordText(splitWordPunctuation(v.infinitive).core || v.infinitive);
        if (normInf && !verbMap.has(normInf)) {
          verbMap.set(normInf, { verb: v, sentenceIndex: sIdx });
        }
      }
    }
  });

  const candidatesByAnswer = new Map<string, CandidateWord>();

  const registerCandidate = (
    rawWord: string,
    sIdx: number,
    sentenceTarget: string,
    sentenceEn: string
  ) => {
    const cleanCore = splitWordPunctuation(rawWord).core;
    if (!cleanCore || !isPureCrosswordWord(cleanCore)) return;

    const answer = normalizeCrosswordText(cleanCore);
    if (!answer || answer.length < 3 || answer.length > 15) return;

    const answerLowerNorm = answer.toLowerCase();
    const isStop = isFunctionStopWord(answerLowerNorm, langKey);
    if (isStop && profile.tierId !== 'intro') return;

    const contextSentenceBlank = blankOutWordInSentence(sentenceTarget, cleanCore);
    const contextTranslation = (sentenceEn || '').trim();

    let clue = '';
    let partOfSpeech: string | undefined;
    let clueSource: CandidateWord['clueSource'] = 'sentenceContext';
    let sourceBonus = 12;

    const dictEntry = dictMap.get(answer);
    const verbEntry = verbMap.get(answer);
    const quickMeaning = getQuickTranslation(cleanCore, langKey, effectiveBaseLang);

    if (dictEntry && dictEntry.meaning && !clueContainsAnswer(dictEntry.meaning, cleanCore, answer)) {
      clue = dictEntry.partOfSpeech
        ? `${dictEntry.meaning} (${dictEntry.partOfSpeech})`
        : dictEntry.meaning;
      partOfSpeech = dictEntry.partOfSpeech;
      clueSource = 'dictionary';
      sourceBonus = 48;
    } else if (
      verbEntry &&
      verbEntry.verb.translation &&
      !clueContainsAnswer(verbEntry.verb.translation, cleanCore, answer)
    ) {
      const tenseHint = verbEntry.verb.moodAndTense
        ? ` · ${verbEntry.verb.moodAndTense}`
        : '';
      clue = `${verbEntry.verb.translation} (verb${tenseHint})`;
      partOfSpeech = 'verb';
      clueSource = 'verb';
      sourceBonus = 42;
    } else if (quickMeaning && !clueContainsAnswer(quickMeaning, cleanCore, answer)) {
      clue = quickMeaning;
      clueSource = 'quickDict';
      sourceBonus = 34;
    } else {
      clue = contextSentenceBlank;
      clueSource = 'sentenceContext';
      sourceBonus = 14;
    }

    // Score alignment with the selected CEFR level
    const inLevelLengthWindow =
      answer.length >= profile.minLength && answer.length <= profile.maxLength;
    const lenDistance = Math.abs(answer.length - profile.preferredLength);
    let levelBonus = inLevelLengthWindow ? 24 - lenDistance * 2 : -18 - lenDistance * 2;

    // Advanced/Master learners benefit from richer, less-trivial words
    if (profile.tierId === 'advanced' || profile.tierId === 'master') {
      if (answer.length >= 7) levelBonus += 10;
      if (isStop) levelBonus -= 30;
    } else if (profile.tierId === 'intro' || profile.tierId === 'beginner') {
      if (answer.length <= 7) levelBonus += 8;
    }

    // Vowel + common consonant richness improves grid intersection odds
    const uniqueLetters = new Set(answer.split('')).size;
    const vowelCount = (answer.match(/[AEIOU]/g) || []).length;
    const intersectBonus = Math.min(10, uniqueLetters) + Math.min(6, vowelCount * 2);

    const baseScore = sourceBonus + levelBonus + intersectBonus - (isStop ? 20 : 0);

    const existing = candidatesByAnswer.get(answer);
    if (!existing || baseScore > existing.baseScore) {
      candidatesByAnswer.set(answer, {
        answer,
        displayWord: cleanCore,
        clue,
        contextSentenceBlank,
        contextTranslation,
        partOfSpeech,
        sentenceIndex: sIdx,
        clueSource,
        baseScore,
      });
    }
  };

  // Extract from story sentences
  story.sentences.forEach((sentence, sIdx) => {
    const words = segmentWords(sentence.target, langKey, 'word');
    for (const w of words) {
      registerCandidate(w, sIdx, sentence.target, sentence.en);
    }
  });

  // Also allow infinitives from verb metadata if they didn't appear verbatim
  story.sentences.forEach((sentence, sIdx) => {
    for (const v of sentence.verbs || []) {
      if (v.infinitive && isPureCrosswordWord(v.infinitive)) {
        const normInf = normalizeCrosswordText(v.infinitive);
        if (
          normInf.length >= profile.minLength &&
          normInf.length <= profile.maxLength &&
          !candidatesByAnswer.has(normInf) &&
          v.translation &&
          !clueContainsAnswer(v.translation, v.infinitive, normInf)
        ) {
          candidatesByAnswer.set(normInf, {
            answer: normInf,
            displayWord: v.infinitive,
            clue: `${v.translation} (infinitive)`,
            contextSentenceBlank: v.contextForm
              ? blankOutWordInSentence(sentence.target, v.contextForm)
              : sentence.target,
            contextTranslation: sentence.en || '',
            partOfSpeech: 'verb',
            sentenceIndex: sIdx,
            clueSource: 'verb',
            baseScore: 36,
          });
        }
      }
    }
  });

  return Array.from(candidatesByAnswer.values()).sort((a, b) => b.baseScore - a.baseScore);
}

interface BoardMapCell {
  letter: string;
  across?: boolean;
  down?: boolean;
}

function keyRC(r: number, c: number): string {
  return `${r},${c}`;
}

function canPlaceWord(
  board: Map<string, BoardMapCell>,
  word: string,
  startR: number,
  startC: number,
  dir: CrosswordDirection,
  requireIntersection: boolean
): { valid: boolean; intersections: number } {
  const dr = dir === 'down' ? 1 : 0;
  const dc = dir === 'across' ? 1 : 0;

  // Cell immediately before start and immediately after end must be empty
  if (board.has(keyRC(startR - dr, startC - dc))) {
    return { valid: false, intersections: 0 };
  }
  if (board.has(keyRC(startR + word.length * dr, startC + word.length * dc))) {
    return { valid: false, intersections: 0 };
  }

  let intersections = 0;

  for (let i = 0; i < word.length; i++) {
    const r = startR + i * dr;
    const c = startC + i * dc;
    const k = keyRC(r, c);
    const existing = board.get(k);
    const ch = word[i];

    if (existing) {
      if (existing.letter !== ch) {
        return { valid: false, intersections: 0 };
      }
      // Cannot run parallel/collinear on top of same direction
      if ((dir === 'across' && existing.across) || (dir === 'down' && existing.down)) {
        return { valid: false, intersections: 0 };
      }
      intersections++;
    } else {
      // Side neighbors perpendicular to word direction must be empty for new cells
      // to avoid unintended adjacent letter chains.
      const n1 = board.get(keyRC(r - dc, c - dr));
      const n2 = board.get(keyRC(r + dc, c + dr));
      if (n1 || n2) {
        return { valid: false, intersections: 0 };
      }
    }
  }

  if (requireIntersection && intersections === 0) {
    return { valid: false, intersections: 0 };
  }

  return { valid: true, intersections };
}

function applyPlacement(
  board: Map<string, BoardMapCell>,
  placed: PlacedCandidate
): void {
  const dr = placed.direction === 'down' ? 1 : 0;
  const dc = placed.direction === 'across' ? 1 : 0;

  for (let i = 0; i < placed.candidate.answer.length; i++) {
    const r = placed.row + i * dr;
    const c = placed.col + i * dc;
    const k = keyRC(r, c);
    const prev = board.get(k);
    board.set(k, {
      letter: placed.candidate.answer[i],
      across: Boolean(prev?.across || placed.direction === 'across'),
      down: Boolean(prev?.down || placed.direction === 'down'),
    });
  }
}

function computeBoardBounds(board: Map<string, BoardMapCell>): {
  minR: number;
  maxR: number;
  minC: number;
  maxC: number;
} {
  let minR = Infinity;
  let maxR = -Infinity;
  let minC = Infinity;
  let maxC = -Infinity;

  for (const key of board.keys()) {
    const [rStr, cStr] = key.split(',');
    const r = Number(rStr);
    const c = Number(cStr);
    if (r < minR) minR = r;
    if (r > maxR) maxR = r;
    if (c < minC) minC = c;
    if (c > maxC) maxC = c;
  }

  return { minR, maxR, minC, maxC };
}

function attemptLayout(
  pool: CandidateWord[],
  targetCount: number,
  rng: () => number
): {
  placed: PlacedCandidate[];
  board: Map<string, BoardMapCell>;
  score: number;
} | null {
  if (pool.length === 0) return null;

  // Shuffle within small score jitter so each attempt explores fresh intersections
  const ordered = pool
    .map((c) => ({ c, sortKey: c.baseScore + (rng() - 0.5) * 26 }))
    .sort((a, b) => b.sortKey - a.sortKey)
    .map((x) => x.c);

  const board = new Map<string, BoardMapCell>();
  const placed: PlacedCandidate[] = [];
  const usedAnswers = new Set<string>();

  // Pick a strong anchor word of good length from the top few
  const anchorIdx = Math.min(ordered.length - 1, Math.floor(rng() * Math.min(4, ordered.length)));
  const anchor = ordered[anchorIdx];
  const anchorDir: CrosswordDirection = rng() < 0.6 ? 'across' : 'down';
  const anchorPlacement: PlacedCandidate = {
    candidate: anchor,
    row: 0,
    col: 0,
    direction: anchorDir,
    intersections: 0,
  };
  applyPlacement(board, anchorPlacement);
  placed.push(anchorPlacement);
  usedAnswers.add(anchor.answer);

  let acrossCount = anchorDir === 'across' ? 1 : 0;
  let downCount = anchorDir === 'down' ? 1 : 0;
  let totalIntersections = 0;

  // Greedily place intersecting words across multiple passes
  for (let pass = 0; pass < 3 && placed.length < targetCount; pass++) {
    for (const candidate of ordered) {
      if (placed.length >= targetCount) break;
      if (usedAnswers.has(candidate.answer)) continue;

      const bounds = computeBoardBounds(board);
      const curWidth = bounds.maxC - bounds.minC + 1;
      const curHeight = bounds.maxR - bounds.minR + 1;
      const curArea = curWidth * curHeight;

      let bestOption: {
        placement: PlacedCandidate;
        placementScore: number;
      } | null = null;

      // Check every cell currently on the board for letter matches
      for (const [cellKey, cellVal] of board.entries()) {
        const [rStr, cStr] = cellKey.split(',');
        const br = Number(rStr);
        const bc = Number(cStr);

        for (let i = 0; i < candidate.answer.length; i++) {
          if (candidate.answer[i] !== cellVal.letter) continue;

          // Prefer perpendicular direction to the existing cell's occupied axis
          const dirsToTry: CrosswordDirection[] =
            cellVal.across && !cellVal.down
              ? ['down']
              : cellVal.down && !cellVal.across
                ? ['across']
                : [];

          for (const dir of dirsToTry) {
            const startR = dir === 'down' ? br - i : br;
            const startC = dir === 'across' ? bc - i : bc;

            const check = canPlaceWord(board, candidate.answer, startR, startC, dir, true);
            if (!check.valid) continue;

            // Evaluate compactness & grid balance
            const endR = dir === 'down' ? startR + candidate.answer.length - 1 : startR;
            const endC = dir === 'across' ? startC + candidate.answer.length - 1 : startC;
            const newMinR = Math.min(bounds.minR, startR);
            const newMaxR = Math.max(bounds.maxR, endR);
            const newMinC = Math.min(bounds.minC, startC);
            const newMaxC = Math.max(bounds.maxC, endC);

            const newH = newMaxR - newMinR + 1;
            const newW = newMaxC - newMinC + 1;

            // Keep puzzles reasonably compact so mobile viewports stay crisp
            if (newH > 16 || newW > 16) continue;

            const newArea = newH * newW;
            const areaDelta = newArea - curArea;
            const aspectPenalty = Math.abs(newW - newH) * 2.5;
            const dirBalanceBonus =
              (dir === 'across' && acrossCount < downCount) ||
              (dir === 'down' && downCount < acrossCount)
                ? 8
                : 0;

            const placementScore =
              check.intersections * 34 +
              candidate.baseScore * 0.4 +
              dirBalanceBonus -
              areaDelta * 0.85 -
              aspectPenalty +
              (rng() - 0.5) * 4;

            if (!bestOption || placementScore > bestOption.placementScore) {
              bestOption = {
                placement: {
                  candidate,
                  row: startR,
                  col: startC,
                  direction: dir,
                  intersections: check.intersections,
                },
                placementScore,
              };
            }
          }
        }
      }

      if (bestOption) {
        applyPlacement(board, bestOption.placement);
        placed.push(bestOption.placement);
        usedAnswers.add(candidate.answer);
        totalIntersections += bestOption.placement.intersections;
        if (bestOption.placement.direction === 'across') acrossCount++;
        else downCount++;
      }
    }
  }

  const finalBounds = computeBoardBounds(board);
  const h = finalBounds.maxR - finalBounds.minR + 1;
  const w = finalBounds.maxC - finalBounds.minC + 1;
  const balancePenalty = Math.abs(acrossCount - downCount) * 6;
  const bothAxesBonus = acrossCount > 0 && downCount > 0 ? 50 : 0;

  const layoutScore =
    placed.length * 35 +
    totalIntersections * 22 +
    bothAxesBonus -
    h * w * 0.35 -
    balancePenalty;

  return { placed, board, score: layoutScore };
}

/**
 * Generates an interactive, level-calibrated CrosswordPuzzle entirely client-side
 * ($0.00 AI/server cost) using cached dictionary entries, story verbs, local quick vocab,
 * and context-blank story sentences.
 */
export function generateClientCrossword(
  story: StoryData,
  storyKey: string,
  targetLang: string,
  baseLang: string,
  refreshNonce = 0
): CrosswordPuzzle | null {
  if (!story || !story.sentences || story.sentences.length === 0) return null;

  const difficulty = story._meta?.difficulty;
  const profile = getCrosswordLevelProfile(difficulty);
  const seedBase = `${storyKey || story.title_target}_${difficulty || 'intermediate'}_${refreshNonce}`;
  const seed = hashStringToSeed(seedBase);

  const allCandidates = buildCandidates(story, storyKey, targetLang, baseLang, profile);
  if (allCandidates.length < 2) return null;

  // Prefer words inside the level's length bounds first; if story is tiny, fall back to wider pool
  const levelFiltered = allCandidates.filter(
    (c) => c.answer.length >= profile.minLength && c.answer.length <= profile.maxLength
  );
  const candidatePool =
    levelFiltered.length >= profile.minWordCount + 4
      ? levelFiltered.slice(0, 32)
      : allCandidates.slice(0, 32);

  // Run 18 fast deterministic attempts (~2-6ms total) and pick the cleanest grid
  let bestResult: ReturnType<typeof attemptLayout> = null;
  for (let i = 0; i < 18; i++) {
    const attemptRng = createRng((seed + i * 7919) >>> 0);
    const res = attemptLayout(candidatePool, profile.targetWordCount, attemptRng);
    if (res && (!bestResult || res.score > bestResult.score)) {
      bestResult = res;
    }
  }

  if (!bestResult || bestResult.placed.length < 2) {
    return null;
  }

  // Normalize coordinates into 0..rows-1 and 0..cols-1
  const bounds = computeBoardBounds(bestResult.board);
  const rows = bounds.maxR - bounds.minR + 1;
  const cols = bounds.maxC - bounds.minC + 1;

  const grid: CrosswordCell[][] = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => ({
      row: r,
      col: c,
      letter: null,
    }))
  );

  // Fill letters
  for (const [key, cellVal] of bestResult.board.entries()) {
    const [rStr, cStr] = key.split(',');
    const r = Number(rStr) - bounds.minR;
    const c = Number(cStr) - bounds.minC;
    grid[r][c].letter = cellVal.letter;
  }

  // Rebase placements and sort top-to-bottom, left-to-right for standard numbering
  const rebased = bestResult.placed.map((p) => ({
    ...p,
    row: p.row - bounds.minR,
    col: p.col - bounds.minC,
  }));

  // Map start coordinates -> clue number
  const startCoordSet = new Set<string>(rebased.map((p) => keyRC(p.row, p.col)));
  const startNumberMap = new Map<string, number>();
  let clueNum = 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const k = keyRC(r, c);
      if (startCoordSet.has(k)) {
        startNumberMap.set(k, clueNum);
        grid[r][c].number = clueNum;
        clueNum++;
      }
    }
  }

  const entries: CrosswordEntry[] = rebased
    .map((p) => {
      const number = startNumberMap.get(keyRC(p.row, p.col)) || 1;
      const id = `${number}-${p.direction}`;
      const dr = p.direction === 'down' ? 1 : 0;
      const dc = p.direction === 'across' ? 1 : 0;
      for (let i = 0; i < p.candidate.answer.length; i++) {
        const cr = p.row + i * dr;
        const cc = p.col + i * dc;
        if (p.direction === 'across') grid[cr][cc].acrossId = id;
        else grid[cr][cc].downId = id;
      }

      return {
        id,
        number,
        direction: p.direction,
        row: p.row,
        col: p.col,
        length: p.candidate.answer.length,
        answer: p.candidate.answer,
        displayWord: p.candidate.displayWord,
        clue: p.candidate.clue,
        contextSentenceBlank: p.candidate.contextSentenceBlank,
        contextTranslation: p.candidate.contextTranslation,
        partOfSpeech: p.candidate.partOfSpeech,
        sentenceIndex: p.candidate.sentenceIndex,
        clueSource: p.candidate.clueSource,
      };
    })
    .sort((a, b) => (a.number !== b.number ? a.number - b.number : a.direction.localeCompare(b.direction)));

  // Optional starter pre-fills for Intro/Beginner levels on longer words (excluding shared intersections only if needed)
  if (profile.prefillRatio > 0) {
    const prefillRng = createRng((seed ^ 0x9e3779b9) >>> 0);
    for (const entry of entries) {
      if (entry.length < 5) continue;
      if (prefillRng() < profile.prefillRatio * 3) {
        const dr = entry.direction === 'down' ? 1 : 0;
        const dc = entry.direction === 'across' ? 1 : 0;
        const pickIdx = Math.min(entry.length - 1, Math.floor(prefillRng() * entry.length));
        const pr = entry.row + pickIdx * dr;
        const pc = entry.col + pickIdx * dc;
        grid[pr][pc].prefilled = true;
      }
    }
  }

  return {
    rows,
    cols,
    grid,
    entries,
    across: entries.filter((e) => e.direction === 'across'),
    down: entries.filter((e) => e.direction === 'down'),
    levelProfile: profile,
    seed,
  };
}
