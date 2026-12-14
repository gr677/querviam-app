import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CustomHighlight, StoryData, StoryDictionaryEntry } from '../types';
import {
  buildWordMatchDeck,
  seededShuffle,
  WordMatchPair,
} from '../utils/wordMatchGenerator';
import { getT, isRtlLanguage } from '../utils/translations';
import { isCjkText, getWordPinyin } from '../utils/textUtils';
import { isChinese, extractChineseStoryWords } from '../utils/chineseUtils';
import { getCachedStoryDictionary, saveCachedStoryDictionary } from '../utils/storage';

type MatchGameVariant = 'sprint' | 'memory';

interface MemoryCardItem {
  cardId: string;
  pairId: string;
  side: 'target' | 'translation';
  text: string;
  isRtl: boolean;
}

interface WordMatchViewProps {
  story: StoryData;
  storyKey: string;
  targetLang: string;
  baseLang?: string;
  customHighlights?: CustomHighlight[];
  resetNonce?: number;
  onProgressChange: (solvedCount: number, totalCount: number) => void;
  onSpeak: (text: string) => void;
  onOpenDictionary?: () => void;
  onExitWordMatch: () => void;
}

function playMatchSound(kind: 'match' | 'miss' | 'win') {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const tones =
      kind === 'win'
        ? [523.25, 659.25, 783.99, 1046.5]
        : kind === 'match'
          ? [587.33, 880]
          : [220, 185];

    tones.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'miss' ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * (kind === 'miss' ? 0.09 : 0.07);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(kind === 'miss' ? 0.035 : 0.05, start + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.2);
    });

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 700);
  } catch {
    // Ignore browser audio context restrictions
  }
}

function formatTenths(ms: number): string {
  return (Math.max(0, ms) / 1000).toFixed(1) + 's';
}

export const WordMatchView: React.FC<WordMatchViewProps> = ({
  story,
  storyKey,
  targetLang,
  baseLang = 'English',
  customHighlights = [],
  resetNonce = 0,
  onProgressChange,
  onSpeak,
  onOpenDictionary,
  onExitWordMatch,
}) => {
  const t = getT(baseLang);
  const targetIsRtl = isRtlLanguage(targetLang);
  const baseIsRtl = isRtlLanguage(baseLang);

  const [variant, setVariant] = useState<MatchGameVariant>('sprint');
  const [roundNonce, setRoundNonce] = useState(0);
  const [boardResetSeq, setBoardResetSeq] = useState(0);
  const [autoAudio, setAutoAudio] = useState(true);

  // Shared game telemetry
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [mistakes, setMistakes] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  // Tap Pairs (Sprint) selection state
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);
  const [selectedTransId, setSelectedTransId] = useState<string | null>(null);
  const [mismatchPair, setMismatchPair] = useState<{ targetId: string; transId: string } | null>(null);

  // Memory Flip state
  const [flippedCardIds, setFlippedCardIds] = useState<string[]>([]);
  const [isMemoryLocked, setIsMemoryLocked] = useState(false);
  const [isMemoryMismatch, setIsMemoryMismatch] = useState(false);

  // Personal Best stored locally ($0 cost)
  const pbStorageKey = `impara_wm_pb_${variant}_${(storyKey || 'default').slice(0, 60)}`;
  const [personalBestMs, setPersonalBestMs] = useState<number | null>(() => {
    try {
      const raw = localStorage.getItem(pbStorageKey);
      return raw ? Number(raw) : null;
    } catch {
      return null;
    }
  });

  const [dictVersion, setDictVersion] = useState(0);
  const [appliedDictVersion, setAppliedDictVersion] = useState(0);
  const [isEnrichingDict, setIsEnrichingDict] = useState(false);

  const celebratedRef = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(pbStorageKey);
      setPersonalBestMs(raw ? Number(raw) : null);
    } catch {
      setPersonalBestMs(null);
    }
  }, [pbStorageKey]);

  // Ensure rich story vocabulary is cached (1 shared batch call per story, reused across Story Dictionary & Crossword)
  useEffect(() => {
    if (!story || !storyKey) return;
    const effectiveBase = baseLang || story._meta?.baseLang || 'English';
    const effectiveTarget = targetLang || story._meta?.targetLang || 'Italian';

    const embedded = story.dictionaries?.[effectiveBase];
    const cached = getCachedStoryDictionary(storyKey, effectiveBase);
    if ((embedded && embedded.length > 0) || (cached && cached.length > 0)) {
      return;
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return;
    }

    const targetIsChinese = isChinese(effectiveTarget);
    const seen = new Set<string>();
    const uniqueWords: Array<{ w: string; s: number }> = [];

    (story.sentences || []).forEach((sentence, sIdx) => {
      const text = sentence.target || '';
      if (!text.trim()) return;
      const rawTokens = targetIsChinese ? extractChineseStoryWords(text) : text.split(/\s+/);
      for (const raw of rawTokens) {
        const cleaned = raw.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').trim();
        if (!cleaned || /^\d+$/.test(cleaned)) continue;
        const lower = cleaned.toLowerCase();
        if (seen.has(lower)) continue;
        seen.add(lower);
        uniqueWords.push({ w: cleaned, s: sIdx });
      }
    });

    if (uniqueWords.length === 0) return;

    // Prioritize longer/richer words first inside the 100-word cache window so long stories always include advanced vocabulary
    const prioritizedWords = [...uniqueWords]
      .sort((a, b) => b.w.length - a.w.length)
      .slice(0, 100);

    const controller = new AbortController();
    setIsEnrichingDict(true);

    fetch('/api/story-dictionary', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        sentences: (story.sentences || []).map((s) => ({ target: s.target, en: s.en })),
        words: prioritizedWords,
        targetLang: effectiveTarget,
        baseLang: effectiveBase,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (controller.signal.aborted || !data?.entries || !Array.isArray(data.entries)) return;
        const entries: StoryDictionaryEntry[] = data.entries.filter(
          (e: any) => e && e.word && e.meaning
        );
        if (entries.length > 0) {
          saveCachedStoryDictionary(storyKey, effectiveBase, entries);
          setDictVersion((v) => v + 1);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsEnrichingDict(false);
        }
      });

    return () => {
      controller.abort();
      setIsEnrichingDict(false);
    };
  }, [story, storyKey, targetLang, baseLang]);

  // Apply updated dictionary immediately only if the learner hasn't touched the current board yet
  useEffect(() => {
    const boardUntouched =
      startedAt === null &&
      matchedIds.size === 0 &&
      flippedCardIds.length === 0 &&
      selectedTargetId === null &&
      selectedTransId === null;
    if (boardUntouched && appliedDictVersion !== dictVersion) {
      setAppliedDictVersion(dictVersion);
    }
  }, [
    dictVersion,
    appliedDictVersion,
    startedAt,
    matchedIds.size,
    flippedCardIds.length,
    selectedTargetId,
    selectedTransId,
  ]);

  // Memory Flip caps at 8 pairs (8 per column) so both columns fit cleanly without scrolling clutter
  const deck = useMemo(() => {
    void appliedDictVersion;
    return buildWordMatchDeck(
      story,
      storyKey,
      targetLang,
      baseLang,
      customHighlights,
      roundNonce,
      variant === 'memory' ? 8 : undefined
    );
  }, [story, storyKey, targetLang, baseLang, customHighlights, roundNonce, variant, appliedDictVersion]);

  const leftCards = useMemo(() => {
    return seededShuffle(deck.roundPairs, `left_${storyKey}_${roundNonce}_${boardResetSeq}`);
  }, [deck.roundPairs, storyKey, roundNonce, boardResetSeq]);

  const rightCards = useMemo(() => {
    return seededShuffle(deck.roundPairs, `right_${storyKey}_${roundNonce}_${boardResetSeq}`);
  }, [deck.roundPairs, storyKey, roundNonce, boardResetSeq]);

  const memoryLeftCards: MemoryCardItem[] = useMemo(() => {
    return leftCards.map((p) => ({
      cardId: `m_t_${p.id}`,
      pairId: p.id,
      side: 'target',
      text: p.target,
      isRtl: targetIsRtl,
    }));
  }, [leftCards, targetIsRtl]);

  const memoryRightCards: MemoryCardItem[] = useMemo(() => {
    return rightCards.map((p) => ({
      cardId: `m_b_${p.id}`,
      pairId: p.id,
      side: 'translation',
      text: p.translation,
      isRtl: baseIsRtl,
    }));
  }, [rightCards, baseIsRtl]);

  const allMemoryCards = useMemo(
    () => [...memoryLeftCards, ...memoryRightCards],
    [memoryLeftCards, memoryRightCards]
  );

  const firstFlippedMemoryCard = useMemo(() => {
    if (flippedCardIds.length === 0) return null;
    return allMemoryCards.find((c) => c.cardId === flippedCardIds[0]) || null;
  }, [flippedCardIds, allMemoryCards]);

  const resetBoardState = () => {
    celebratedRef.current = false;
    setMatchedIds(new Set());
    setMistakes(0);
    setStreak(0);
    setBestStreak(0);
    setStartedAt(null);
    setElapsedMs(0);
    setIsCompleted(false);
    setSelectedTargetId(null);
    setSelectedTransId(null);
    setMismatchPair(null);
    setFlippedCardIds([]);
    setIsMemoryLocked(false);
    setIsMemoryMismatch(false);
    setAppliedDictVersion(dictVersion);
    setBoardResetSeq((s) => s + 1);
  };

  // Sync external story switches & resets
  useEffect(() => {
    setRoundNonce(0);
    resetBoardState();
  }, [storyKey, resetNonce]);

  // Live timer while round is active
  useEffect(() => {
    if (!startedAt || isCompleted) return;
    const interval = setInterval(() => {
      setElapsedMs(Date.now() - startedAt);
    }, 100);
    return () => clearInterval(interval);
  }, [startedAt, isCompleted]);

  // Report live progress to parent App (OwlTrack & sidebar counter)
  useEffect(() => {
    onProgressChange(matchedIds.size, deck.roundPairs.length);
  }, [matchedIds.size, deck.roundPairs.length, onProgressChange]);

  // Handle round completion
  useEffect(() => {
    const total = deck.roundPairs.length;
    if (total > 0 && matchedIds.size === total && !isCompleted) {
      const finalElapsed = startedAt ? Date.now() - startedAt : elapsedMs;
      setElapsedMs(finalElapsed);
      setIsCompleted(true);

      if (personalBestMs === null || (finalElapsed > 0 && finalElapsed < personalBestMs)) {
        setPersonalBestMs(finalElapsed);
        try {
          localStorage.setItem(pbStorageKey, String(finalElapsed));
        } catch {}
      }

      if (!celebratedRef.current) {
        celebratedRef.current = true;
        playMatchSound('win');
        try {
          confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
        } catch {}
      }
    }
  }, [matchedIds.size, deck.roundPairs.length, isCompleted, startedAt, elapsedMs, personalBestMs, pbStorageKey]);

  const ensureTimerStarted = () => {
    if (startedAt === null) {
      setStartedAt(Date.now());
    }
  };

  const evaluateSprintSelection = (nextTargetId: string | null, nextTransId: string | null) => {
    if (!nextTargetId || !nextTransId) return;

    if (nextTargetId === nextTransId) {
      playMatchSound('match');
      setMatchedIds((prev) => new Set(prev).add(nextTargetId));
      setStreak((prev) => {
        const next = prev + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
      setSelectedTargetId(null);
      setSelectedTransId(null);
    } else {
      playMatchSound('miss');
      setMistakes((m) => m + 1);
      setStreak(0);
      setMismatchPair({ targetId: nextTargetId, transId: nextTransId });
      setTimeout(() => {
        setMismatchPair(null);
        setSelectedTargetId(null);
        setSelectedTransId(null);
      }, 360);
    }
  };

  const handleTapTarget = (pair: WordMatchPair) => {
    if (matchedIds.has(pair.id) || mismatchPair || isCompleted) return;
    ensureTimerStarted();
    if (autoAudio) {
      onSpeak(pair.target);
    }

    if (selectedTargetId === pair.id) {
      setSelectedTargetId(null);
      return;
    }

    setSelectedTargetId(pair.id);
    if (selectedTransId) {
      evaluateSprintSelection(pair.id, selectedTransId);
    }
  };

  const handleTapTranslation = (pair: WordMatchPair) => {
    if (matchedIds.has(pair.id) || mismatchPair || isCompleted) return;
    ensureTimerStarted();

    if (selectedTransId === pair.id) {
      setSelectedTransId(null);
      return;
    }

    setSelectedTransId(pair.id);
    if (selectedTargetId) {
      evaluateSprintSelection(selectedTargetId, pair.id);
    }
  };

  const handleFlipMemoryCard = (card: MemoryCardItem) => {
    if (isMemoryLocked || isCompleted) return;
    if (matchedIds.has(card.pairId)) return;
    if (flippedCardIds.includes(card.cardId)) return;
    if (flippedCardIds.length === 1 && firstFlippedMemoryCard?.side === card.side) return;

    ensureTimerStarted();
    if (autoAudio && card.side === 'target') {
      onSpeak(card.text);
    }

    const nextFlipped = [...flippedCardIds, card.cardId];
    setFlippedCardIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setIsMemoryLocked(true);
      const firstCard = firstFlippedMemoryCard;
      const secondCard = card;

      if (firstCard && firstCard.pairId === secondCard.pairId && firstCard.side !== secondCard.side) {
        setTimeout(() => {
          playMatchSound('match');
          setMatchedIds((prev) => new Set(prev).add(secondCard.pairId));
          setStreak((prev) => {
            const next = prev + 1;
            setBestStreak((b) => Math.max(b, next));
            return next;
          });
          setFlippedCardIds([]);
          setIsMemoryLocked(false);
        }, 280);
      } else {
        setIsMemoryMismatch(true);
        setTimeout(() => {
          playMatchSound('miss');
          setMistakes((m) => m + 1);
          setStreak(0);
          setFlippedCardIds([]);
          setIsMemoryMismatch(false);
          setIsMemoryLocked(false);
        }, 720);
      }
    }
  };

  const handleSwitchVariant = (nextVariant: MatchGameVariant) => {
    if (nextVariant === variant) return;
    setVariant(nextVariant);
    resetBoardState();
  };

  const handleNewWordSet = () => {
    setRoundNonce((n) => n + 1);
    resetBoardState();
  };

  if (deck.roundPairs.length < 2) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4 shadow-xs">
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#008450] flex items-center justify-center mx-auto">
          <Sparkles className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">
          {t.wordMatchEmptyTitle || 'Need more word pairs for Word Match'}
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          {t.wordMatchEmptyDesc ||
            'Open the Story Dictionary once to cache vocabulary translations for this story, or return to Reading.'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {onOpenDictionary && (
            <button
              type="button"
              onClick={onOpenDictionary}
              className="px-4 py-2 rounded-xl bg-[#008450] hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold transition cursor-pointer"
            >
              {t.reviewStoryDictionary || 'Review Story Dictionary'}
            </button>
          )}
          <button
            type="button"
            onClick={onExitWordMatch}
            className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs sm:text-sm font-bold transition cursor-pointer"
          >
            {t.backToReading || 'Back to Reading'}
          </button>
        </div>
      </div>
    );
  }

  const totalPairs = deck.roundPairs.length;
  const totalAttempts = matchedIds.size + mistakes;
  const accuracyPct = totalAttempts > 0 ? Math.round((matchedIds.size / totalAttempts) * 100) : 100;
  const hasMoreSets = deck.totalAvailablePairs > totalPairs;

  return (
    <div className="space-y-5">
      {/* Header & Controls Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
              {t.wordMatchTitle || 'Word Match'}
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5 tabular-nums">
              {deck.difficultyLabel} · {totalPairs} {t.wordMatchPairsLabel || 'pairs'}
              {personalBestMs !== null ? ` · Best ${formatTenths(personalBestMs)}` : ''}
              {isEnrichingDict ? ' · Loading story vocabulary…' : ''}
            </p>
          </div>

          {/* Segmented Game Mode Selector */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => handleSwitchVariant('sprint')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
                variant === 'sprint'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.wordMatchTapPairsTab || 'Tap Pairs'}
            </button>
            <button
              type="button"
              onClick={() => handleSwitchVariant('memory')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
                variant === 'memory'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.wordMatchMemoryTab || 'Memory Flip'}
            </button>
          </div>
        </div>

        {/* Live Telemetry & Actions Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-4 text-xs font-bold text-slate-700 tabular-nums">
            <span>
              {t.solved}: {matchedIds.size} / {totalPairs}
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span>
              {t.wordMatchTimeLabel || 'Time'}: {formatTenths(elapsedMs)}
            </span>
            {streak >= 2 && (
              <>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-[#008450]">
                  {streak}× {t.wordMatchStreakLabel || 'Streak'}
                </span>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoAudio((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
                autoAudio
                  ? 'bg-emerald-50 text-[#008450] border-emerald-200'
                  : 'bg-white text-slate-500 border-slate-200 hover:text-slate-700'
              }`}
              title={t.wordMatchAudioToggleTooltip || 'Toggle automatic spoken pronunciation on tap'}
            >
              {autoAudio ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{t.wordMatchAudioBtn || 'Audio'}</span>
            </button>

            {hasMoreSets && (
              <button
                type="button"
                onClick={handleNewWordSet}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-[#008450] border border-slate-200 hover:border-emerald-300 text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t.wordMatchNewSetBtn || 'New Words'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={resetBoardState}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-700 border border-slate-200 hover:border-rose-200 text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.resetScoreTooltip || 'Reset'}</span>
            </button>

            <button
              type="button"
              onClick={onExitWordMatch}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.backToReading || 'Back to Reading'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Completed Round Summary + Interactive Audio Review */}
      {isCompleted && (
        <div className="bg-emerald-50/90 border border-emerald-300 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#008450] text-white flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-emerald-950">
                  {t.wordMatchCompletedHeading || 'Round Complete!'}
                </h3>
                <p className="text-xs text-emerald-800 tabular-nums">
                  {formatTenths(elapsedMs)} · {accuracyPct}% {t.wordMatchAccuracyLabel || 'accuracy'} ·{' '}
                  {bestStreak}× {t.wordMatchBestStreakLabel || 'best streak'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {hasMoreSets && (
                <button
                  type="button"
                  onClick={handleNewWordSet}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#008450] hover:bg-emerald-800 text-white text-xs font-bold transition cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.wordMatchNextSetBtn || 'Next Word Set'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={resetBoardState}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.wordMatchPlayAgainBtn || 'Play Again'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {deck.roundPairs.map((pair) => (
              <button
                key={pair.id}
                type="button"
                onClick={() => onSpeak(pair.target)}
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white hover:bg-emerald-100/60 border border-emerald-200 text-left transition cursor-pointer"
              >
                <div className="min-w-0">
                  <div
                    dir={targetIsRtl ? 'rtl' : 'ltr'}
                    className="text-sm font-bold text-slate-900 truncate"
                  >
                    {pair.target}
                  </div>
                  <div
                    dir={baseIsRtl ? 'rtl' : 'ltr'}
                    className="text-[11px] text-slate-500 truncate"
                  >
                    {pair.translation}
                  </div>
                </div>
                <Volume2 className="w-4 h-4 text-[#008450] shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Active Game Board */}
      {!isCompleted && variant === 'sprint' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {/* Left Column Header */}
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
              {targetLang}
            </div>
            {/* Right Column Header */}
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
              {baseLang}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 items-start">
            {/* Target Words Column */}
            <div className="space-y-2.5">
              {leftCards.map((pair) => {
                const isMatched = matchedIds.has(pair.id);
                const isSelected = selectedTargetId === pair.id;
                const isWrong = mismatchPair?.targetId === pair.id;
                const showPinyin = isCjkText(pair.target, targetLang) ? getWordPinyin(pair.target) : '';

                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleTapTarget(pair)}
                    className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-xl border text-left transition flex items-center justify-between gap-2 ${
                      isMatched
                        ? 'bg-emerald-50/60 border-emerald-200 text-emerald-700/70 opacity-55 cursor-default'
                        : isWrong
                          ? 'bg-rose-50 border-rose-400 text-rose-800 ring-2 ring-rose-300'
                          : isSelected
                            ? 'bg-emerald-50 border-[#008450] text-emerald-950 ring-2 ring-[#008450]/30 shadow-xs cursor-pointer'
                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-900 shadow-2xs cursor-pointer active:scale-[0.98]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        dir={targetIsRtl ? 'rtl' : 'ltr'}
                        className="block text-sm sm:text-base font-bold leading-snug break-words"
                      >
                        {pair.target}
                      </span>
                      {showPinyin && (
                        <span className="block text-[11px] text-slate-500 font-medium">
                          {showPinyin}
                        </span>
                      )}
                    </div>
                    {isMatched ? (
                      <CheckCircle2 className="w-4 h-4 text-[#008450] shrink-0" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Translation Column */}
            <div className="space-y-2.5">
              {rightCards.map((pair) => {
                const isMatched = matchedIds.has(pair.id);
                const isSelected = selectedTransId === pair.id;
                const isWrong = mismatchPair?.transId === pair.id;

                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleTapTranslation(pair)}
                    className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-xl border text-left transition flex items-center justify-between gap-2 ${
                      isMatched
                        ? 'bg-emerald-50/60 border-emerald-200 text-emerald-700/70 opacity-55 cursor-default'
                        : isWrong
                          ? 'bg-rose-50 border-rose-400 text-rose-800 ring-2 ring-rose-300'
                          : isSelected
                            ? 'bg-emerald-50 border-[#008450] text-emerald-950 ring-2 ring-[#008450]/30 shadow-xs cursor-pointer'
                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800 shadow-2xs cursor-pointer active:scale-[0.98]'
                    }`}
                  >
                    <span
                      dir={baseIsRtl ? 'rtl' : 'ltr'}
                      className="text-xs sm:text-sm font-semibold leading-snug break-words"
                    >
                      {pair.translation}
                    </span>
                    {isMatched && <CheckCircle2 className="w-4 h-4 text-[#008450] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Memory Flip Two-Column Board with Synced Row Numbers */}
      {!isCompleted && variant === 'memory' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-5 shadow-xs space-y-2 sm:space-y-2.5">
          <div className="grid grid-cols-[minmax(0,1fr)_22px_minmax(0,1fr)] gap-2 sm:gap-3 items-center">
            <div
              className={`text-[11px] font-bold uppercase tracking-wider px-1 transition-colors ${
                flippedCardIds.length === 1 && firstFlippedMemoryCard?.side === 'translation'
                  ? 'text-[#008450]'
                  : 'text-slate-400'
              }`}
            >
              {targetLang}
            </div>
            <div className="text-[10px] font-bold text-slate-300 text-center select-none">#</div>
            <div
              className={`text-[11px] font-bold uppercase tracking-wider px-1 transition-colors ${
                flippedCardIds.length === 1 && firstFlippedMemoryCard?.side === 'target'
                  ? 'text-[#008450]'
                  : 'text-slate-400'
              }`}
            >
              {baseLang}
            </div>
          </div>

          <div className="space-y-1.5 sm:space-y-2.5">
            {memoryLeftCards.map((leftCard, rowIdx) => {
              const rightCard = memoryRightCards[rowIdx];
              if (!rightCard) return null;

              const leftMatched = matchedIds.has(leftCard.pairId);
              const leftFlipped = flippedCardIds.includes(leftCard.cardId);
              const leftFaceUp = leftMatched || leftFlipped;
              const leftWrong = isMemoryMismatch && leftFlipped;
              const leftBlocked =
                !leftFaceUp &&
                flippedCardIds.length === 1 &&
                firstFlippedMemoryCard?.side === 'target';
              const showLeftPinyin =
                leftFaceUp && isCjkText(leftCard.text, targetLang) ? getWordPinyin(leftCard.text) : '';

              const rightMatched = matchedIds.has(rightCard.pairId);
              const rightFlipped = flippedCardIds.includes(rightCard.cardId);
              const rightFaceUp = rightMatched || rightFlipped;
              const rightWrong = isMemoryMismatch && rightFlipped;
              const rightBlocked =
                !rightFaceUp &&
                flippedCardIds.length === 1 &&
                firstFlippedMemoryCard?.side === 'translation';

              return (
                <div
                  key={`${leftCard.cardId}_${rightCard.cardId}`}
                  className="grid grid-cols-[minmax(0,1fr)_22px_minmax(0,1fr)] gap-2 sm:gap-3 items-stretch"
                >
                  {/* Target Language Card */}
                  <button
                    type="button"
                    disabled={leftMatched || isMemoryLocked || leftBlocked}
                    onClick={() => handleFlipMemoryCard(leftCard)}
                    className={`w-full min-h-[44px] sm:min-h-[54px] px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border transition flex items-center gap-1.5 sm:gap-2 ${
                      leftFaceUp ? 'justify-between text-left' : 'justify-center text-center'
                    } ${
                      leftMatched
                        ? 'bg-emerald-50/60 border-emerald-200 text-emerald-700/70 opacity-55 cursor-default'
                        : leftWrong
                          ? 'bg-rose-50 border-rose-400 text-rose-800 ring-2 ring-rose-300'
                          : leftFlipped
                            ? 'bg-emerald-50 border-[#008450] text-emerald-950 ring-2 ring-[#008450]/30 shadow-xs'
                            : leftBlocked
                              ? 'bg-emerald-950/60 border-emerald-900/50 text-emerald-200/50 opacity-55 cursor-not-allowed'
                              : 'bg-emerald-950 hover:bg-emerald-900 border-emerald-800 text-emerald-100 shadow-xs cursor-pointer active:scale-[0.98]'
                    }`}
                  >
                    {leftFaceUp ? (
                      <>
                        <div className="min-w-0">
                          <span
                            dir={leftCard.isRtl ? 'rtl' : 'ltr'}
                            className="block text-xs sm:text-base font-bold leading-tight break-words"
                          >
                            {leftCard.text}
                          </span>
                          {showLeftPinyin && (
                            <span className="block text-[10px] sm:text-[11px] text-slate-500 font-medium">
                              {showLeftPinyin}
                            </span>
                          )}
                        </div>
                        {leftMatched ? (
                          <CheckCircle2 className="w-4 h-4 text-[#008450] shrink-0" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5 text-[#008450] shrink-0" />
                        )}
                      </>
                    ) : (
                      <span className="text-sm sm:text-base font-extrabold select-none">?</span>
                    )}
                  </button>

                  {/* Synced Row Number */}
                  <div
                    aria-hidden="true"
                    className={`flex items-center justify-center text-[11px] font-bold tabular-nums select-none transition-colors ${
                      leftFlipped || rightFlipped ? 'text-[#008450]' : 'text-slate-400'
                    }`}
                  >
                    {rowIdx + 1}
                  </div>

                  {/* I Speak (Base Language) Card */}
                  <button
                    type="button"
                    disabled={rightMatched || isMemoryLocked || rightBlocked}
                    onClick={() => handleFlipMemoryCard(rightCard)}
                    className={`w-full min-h-[44px] sm:min-h-[54px] px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border transition flex items-center gap-1.5 sm:gap-2 ${
                      rightFaceUp ? 'justify-between text-left' : 'justify-center text-center'
                    } ${
                      rightMatched
                        ? 'bg-emerald-50/60 border-emerald-200 text-emerald-700/70 opacity-55 cursor-default'
                        : rightWrong
                          ? 'bg-rose-50 border-rose-400 text-rose-800 ring-2 ring-rose-300'
                          : rightFlipped
                            ? 'bg-amber-50 border-amber-400 text-slate-900 ring-2 ring-amber-300/60 shadow-xs'
                            : rightBlocked
                              ? 'bg-slate-800/60 border-slate-700/50 text-slate-300/50 opacity-55 cursor-not-allowed'
                              : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200 shadow-xs cursor-pointer active:scale-[0.98]'
                    }`}
                  >
                    {rightFaceUp ? (
                      <>
                        <span
                          dir={rightCard.isRtl ? 'rtl' : 'ltr'}
                          className="text-xs sm:text-sm font-semibold leading-tight break-words"
                        >
                          {rightCard.text}
                        </span>
                        {rightMatched && <CheckCircle2 className="w-4 h-4 text-[#008450] shrink-0" />}
                      </>
                    ) : (
                      <span className="text-sm sm:text-base font-extrabold select-none">?</span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
