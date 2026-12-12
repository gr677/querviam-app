/**
 * Utility functions for isolated word speech recognition, phonetic scoring,
 * and BCP-47 language code resolution.
 */

export const TARGET_LANGUAGE_CODES: Record<string, string> = {
  afrikaans: 'af-ZA',
  arabic: 'ar-SA',
  bengali: 'bn-IN',
  'chinese (mandarin)': 'zh-CN',
  chinese: 'zh-CN',
  mandarin: 'zh-CN',
  czech: 'cs-CZ',
  danish: 'da-DK',
  dutch: 'nl-NL',
  english: 'en-US',
  filipino: 'fil-PH',
  finnish: 'fi-FI',
  french: 'fr-FR',
  german: 'de-DE',
  greek: 'el-GR',
  hebrew: 'he-IL',
  hindi: 'hi-IN',
  hungarian: 'hu-HU',
  indonesian: 'id-ID',
  italian: 'it-IT',
  japanese: 'ja-JP',
  korean: 'ko-KR',
  marathi: 'mr-IN',
  norwegian: 'nb-NO',
  polish: 'pl-PL',
  portuguese: 'pt-PT',
  romanian: 'ro-RO',
  russian: 'ru-RU',
  spanish: 'es-ES',
  swedish: 'sv-SE',
  tamil: 'ta-IN',
  telugu: 'te-IN',
  thai: 'th-TH',
  turkish: 'tr-TR',
  ukrainian: 'uk-UA',
  urdu: 'ur-PK',
  vietnamese: 'vi-VN',
  welsh: 'cy-GB',
  cymraeg: 'cy-GB',
};

/**
 * Returns the appropriate BCP-47 language code for Web Speech API.
 */
export function getLanguageCode(langName?: string): string {
  if (!langName) return 'it-IT';
  const clean = langName.toLowerCase().trim();
  return TARGET_LANGUAGE_CODES[clean] || 'it-IT';
}

/**
 * Normalizes a word for spoken comparison: strips diacritics, lowercase, removes punctuation.
 */
export function normalizeSpokenWord(str: string): string {
  if (!str) return '';
  return str
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove combining diacritics
    .replace(/[^\p{L}\p{N}]/gu, ''); // keep unicode letters and numbers
}

/**
 * Calculates standard Levenshtein distance between two strings.
 */
export function levenshteinDistance(s1: string, s2: string): number {
  if (s1 === s2) return 0;
  if (!s1.length) return s2.length;
  if (!s2.length) return s1.length;

  const prevRow: number[] = Array.from({ length: s2.length + 1 }, (_, i) => i);
  const curRow: number[] = new Array(s2.length + 1);

  for (let i = 1; i <= s1.length; i++) {
    curRow[0] = i;
    for (let j = 1; j <= s2.length; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      curRow[j] = Math.min(curRow[j - 1] + 1, prevRow[j] + 1, prevRow[j - 1] + cost);
    }
    for (let j = 0; j <= s2.length; j++) {
      prevRow[j] = curRow[j];
    }
  }
  return prevRow[s2.length];
}

/**
 * Checks if two words are phonetically close based on normalized spelling and edit distance.
 */
export function isWordPhoneticallyClose(target: string, spoken: string): boolean {
  const normTarget = normalizeSpokenWord(target);
  const normSpoken = normalizeSpokenWord(spoken);

  if (!normTarget || !normSpoken) return false;
  if (normTarget === normSpoken) return true;

  // Allow edit distance of 1 for words 4+ letters
  if (normTarget.length >= 4 && normSpoken.length >= 4) {
    if (Math.abs(normTarget.length - normSpoken.length) <= 1 && levenshteinDistance(normTarget, normSpoken) <= 1) {
      return true;
    }
  }

  // Allow subsegment match for longer words
  if (normTarget.length >= 5 && (normSpoken.includes(normTarget) || normTarget.includes(normSpoken))) {
    return true;
  }

  return false;
}

export interface IsolatedWordEvaluationResult {
  score: number;
  rating: 'perfect' | 'great' | 'close' | 'retry';
  isMatch: boolean;
  recognizedText: string;
  feedback: string;
}

/**
 * Evaluates an isolated word pronunciation take against speech recognition results and alternatives.
 */
export function evaluateIsolatedWord(
  targetWord: string,
  transcript: string,
  alternatives: string[] = []
): IsolatedWordEvaluationResult {
  const normTarget = normalizeSpokenWord(targetWord);
  const allCandidates = [transcript, ...alternatives].filter(Boolean);

  if (!allCandidates.length || !transcript.trim()) {
    return {
      score: 0,
      rating: 'retry',
      isMatch: false,
      recognizedText: '',
      feedback: 'No voice detected. Please speak clearly into the microphone.',
    };
  }

  // Extract all spoken tokens across all alternatives
  const spokenTokens: string[] = [];
  for (const cand of allCandidates) {
    const tokens = cand.split(/\s+/).map(normalizeSpokenWord).filter(Boolean);
    spokenTokens.push(...tokens);
  }

  // 1. Direct exact match in any alternative or token
  const hasExactMatch = spokenTokens.some((token) => token === normTarget);
  if (hasExactMatch) {
    return {
      score: 100,
      rating: 'perfect',
      isMatch: true,
      recognizedText: transcript.trim(),
      feedback: 'Perfetto! Crystal-clear native pronunciation.',
    };
  }

  // 2. Near phonetic match (Levenshtein distance <= 1)
  let bestDistance = Infinity;
  let closestToken = '';

  for (const token of spokenTokens) {
    const dist = levenshteinDistance(normTarget, token);
    if (dist < bestDistance) {
      bestDistance = dist;
      closestToken = token;
    }
  }

  if (bestDistance === 1 && normTarget.length >= 3) {
    return {
      score: 88,
      rating: 'great',
      isMatch: true,
      recognizedText: transcript.trim(),
      feedback: 'Great accent! Very close to native inflection.',
    };
  }

  if (bestDistance === 2 && normTarget.length >= 6) {
    return {
      score: 75,
      rating: 'close',
      isMatch: true,
      recognizedText: transcript.trim(),
      feedback: 'Good effort! Notice the syllables and vowel purity.',
    };
  }

  // 3. Substring match (e.g. learner pronounced with prefix or compound)
  const hasSubstringMatch = spokenTokens.some(
    (token) =>
      (token.length >= 4 && normTarget.includes(token)) ||
      (normTarget.length >= 4 && token.includes(normTarget))
  );

  if (hasSubstringMatch) {
    return {
      score: 72,
      rating: 'close',
      isMatch: true,
      recognizedText: transcript.trim(),
      feedback: 'Close! The key phonetic root was recognized.',
    };
  }

  // 4. Low score fallback with helpful encouraging feedback
  return {
    score: Math.max(30, 65 - bestDistance * 10),
    rating: 'retry',
    isMatch: false,
    recognizedText: transcript.trim(),
    feedback: 'Pronunciation differed from target. Listen to the native audio and try again.',
  };
}
