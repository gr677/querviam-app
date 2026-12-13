import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  HelpCircle,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { StoryData } from '../types';
import {
  CrosswordDirection,
  CrosswordEntry,
  CrosswordPuzzle,
  generateClientCrossword,
  normalizeCrosswordText,
} from '../utils/crosswordGenerator';
import { getT, isRtlLanguage } from '../utils/translations';

interface CrosswordViewProps {
  story: StoryData;
  storyKey: string;
  targetLang: string;
  baseLang?: string;
  savedSeedNonce?: number;
  savedUserGrid?: Record<string, string>;
  savedRevealedCells?: Set<string>;
  savedSolvedIds?: Set<string>;
  resetNonce?: number;
  onStateChange: (update: {
    seedNonce: number;
    userGrid: Record<string, string>;
    revealedCells: string[];
    solvedIds: string[];
    totalEntries: number;
  }) => void;
  onSpeak: (text: string) => void;
  onSpeakSentence?: (sentenceIndex: number) => void;
  onExitCrossword: () => void;
}

function playSubtleChime(kind: 'word' | 'complete') {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = kind === 'complete' ? [523.25, 659.25, 783.99, 1046.5] : [587.33, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.08;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.05, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.24);
    });
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 800);
  } catch {
    // Ignore audio context restrictions
  }
}

export const CrosswordView: React.FC<CrosswordViewProps> = ({
  story,
  storyKey,
  targetLang,
  baseLang = 'English',
  savedSeedNonce = 0,
  savedUserGrid,
  savedRevealedCells,
  savedSolvedIds,
  resetNonce = 0,
  onStateChange,
  onSpeak,
  onSpeakSentence,
  onExitCrossword,
}) => {
  const t = getT(baseLang);
  const targetIsRtl = isRtlLanguage(targetLang);

  const [seedNonce, setSeedNonce] = useState<number>(savedSeedNonce);
  const [userGrid, setUserGrid] = useState<Record<string, string>>(savedUserGrid || {});
  const [revealedCells, setRevealedCells] = useState<Set<string>>(savedRevealedCells || new Set());
  const [wrongCells, setWrongCells] = useState<Set<string>>(new Set());
  const [showContextHint, setShowContextHint] = useState<boolean>(false);
  const [activeCoord, setActiveCoord] = useState<{ row: number; col: number } | null>(null);
  const [activeDirection, setActiveDirection] = useState<CrosswordDirection>('across');
  const [mobileClueTab, setMobileClueTab] = useState<CrosswordDirection>('across');

  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const celebratedPuzzleRef = useRef<string | null>(null);
  const prevSolvedCountRef = useRef<number>(savedSolvedIds?.size || 0);

  // Sync when storyKey or external resetNonce changes
  useEffect(() => {
    setSeedNonce(savedSeedNonce);
    setUserGrid(savedUserGrid || {});
    setRevealedCells(savedRevealedCells || new Set());
    setWrongCells(new Set());
  }, [storyKey, resetNonce]);

  const puzzle: CrosswordPuzzle | null = useMemo(() => {
    return generateClientCrossword(story, storyKey, targetLang, baseLang, seedNonce);
  }, [story, storyKey, targetLang, baseLang, seedNonce]);

  // Seed prefilled helper letters (for Intro/Beginner levels) without overwriting user entries
  const effectiveGrid = useMemo(() => {
    if (!puzzle) return userGrid;
    const merged: Record<string, string> = { ...userGrid };
    for (let r = 0; r < puzzle.rows; r++) {
      for (let c = 0; c < puzzle.cols; c++) {
        const cell = puzzle.grid[r][c];
        const key = `${r},${c}`;
        if (cell.letter && cell.prefilled && !merged[key]) {
          merged[key] = cell.letter;
        }
      }
    }
    return merged;
  }, [puzzle, userGrid]);

  // Initialize focus coordinate to first clue start
  useEffect(() => {
    if (!puzzle || puzzle.entries.length === 0) return;
    setActiveCoord((prev) => {
      if (
        prev &&
        prev.row >= 0 &&
        prev.row < puzzle.rows &&
        prev.col >= 0 &&
        prev.col < puzzle.cols &&
        puzzle.grid[prev.row][prev.col].letter
      ) {
        return prev;
      }
      const first = puzzle.entries[0];
      setActiveDirection(first.direction);
      return { row: first.row, col: first.col };
    });
  }, [puzzle]);

  // Compute solved entry IDs live from grid contents
  const solvedEntryIds = useMemo(() => {
    const solved = new Set<string>();
    if (!puzzle) return solved;
    for (const entry of puzzle.entries) {
      const dr = entry.direction === 'down' ? 1 : 0;
      const dc = entry.direction === 'across' ? 1 : 0;
      let match = true;
      for (let i = 0; i < entry.length; i++) {
        const key = `${entry.row + i * dr},${entry.col + i * dc}`;
        const val = (effectiveGrid[key] || '').toLocaleUpperCase();
        if (val !== entry.answer[i]) {
          match = false;
          break;
        }
      }
      if (match) solved.add(entry.id);
    }
    return solved;
  }, [puzzle, effectiveGrid]);

  // Notify parent of progress + play celebratory feedback on new completions
  useEffect(() => {
    if (!puzzle) return;
    const totalEntries = puzzle.entries.length;
    onStateChange({
      seedNonce,
      userGrid,
      revealedCells: Array.from(revealedCells),
      solvedIds: Array.from(solvedEntryIds),
      totalEntries,
    });

    if (solvedEntryIds.size > prevSolvedCountRef.current) {
      if (totalEntries > 0 && solvedEntryIds.size === totalEntries) {
        const celebKey = `${storyKey}:${seedNonce}`;
        if (celebratedPuzzleRef.current !== celebKey) {
          celebratedPuzzleRef.current = celebKey;
          playSubtleChime('complete');
          try {
            confetti({ particleCount: 95, spread: 80, origin: { y: 0.6 } });
          } catch {}
        }
      } else {
        playSubtleChime('word');
      }
    }
    prevSolvedCountRef.current = solvedEntryIds.size;
  }, [solvedEntryIds, userGrid, revealedCells, seedNonce, puzzle, storyKey]);

  const activeEntry: CrosswordEntry | null = useMemo(() => {
    if (!puzzle || puzzle.entries.length === 0) return null;
    if (!activeCoord) return puzzle.entries[0];
    const cell = puzzle.grid[activeCoord.row]?.[activeCoord.col];
    if (!cell) return puzzle.entries[0];

    const preferredId = activeDirection === 'across' ? cell.acrossId : cell.downId;
    const fallbackId = activeDirection === 'across' ? cell.downId : cell.acrossId;
    const targetId = preferredId || fallbackId;
    return puzzle.entries.find((e) => e.id === targetId) || puzzle.entries[0];
  }, [puzzle, activeCoord, activeDirection]);

  // Active word's coordinates set for highlighting
  const activeEntryCells = useMemo(() => {
    const coords = new Set<string>();
    if (!activeEntry) return coords;
    const dr = activeEntry.direction === 'down' ? 1 : 0;
    const dc = activeEntry.direction === 'across' ? 1 : 0;
    for (let i = 0; i < activeEntry.length; i++) {
      coords.add(`${activeEntry.row + i * dr},${activeEntry.col + i * dc}`);
    }
    return coords;
  }, [activeEntry]);

  // Solved cells set so solved squares render softly completed
  const solvedCells = useMemo(() => {
    const coords = new Set<string>();
    if (!puzzle) return coords;
    for (const entry of puzzle.entries) {
      if (!solvedEntryIds.has(entry.id)) continue;
      const dr = entry.direction === 'down' ? 1 : 0;
      const dc = entry.direction === 'across' ? 1 : 0;
      for (let i = 0; i < entry.length; i++) {
        coords.add(`${entry.row + i * dr},${entry.col + i * dc}`);
      }
    }
    return coords;
  }, [puzzle, solvedEntryIds]);

  const focusCell = useCallback((row: number, col: number) => {
    setActiveCoord({ row, col });
    const el = inputRefs.current[`${row},${col}`];
    if (el) {
      el.focus({ preventScroll: true });
      el.select();
    }
  }, []);

  const handleSelectEntry = (entry: CrosswordEntry) => {
    setActiveDirection(entry.direction);
    setMobileClueTab(entry.direction);
    // Focus first empty cell in entry, or start cell
    const dr = entry.direction === 'down' ? 1 : 0;
    const dc = entry.direction === 'across' ? 1 : 0;
    for (let i = 0; i < entry.length; i++) {
      const r = entry.row + i * dr;
      const c = entry.col + i * dc;
      if (!effectiveGrid[`${r},${c}`]) {
        focusCell(r, c);
        return;
      }
    }
    focusCell(entry.row, entry.col);
  };

  const handleCellClick = (row: number, col: number) => {
    if (!puzzle) return;
    const cell = puzzle.grid[row]?.[col];
    if (!cell || !cell.letter) return;

    const isSameCell = activeCoord?.row === row && activeCoord?.col === col;
    if (isSameCell && cell.acrossId && cell.downId) {
      const nextDir: CrosswordDirection = activeDirection === 'across' ? 'down' : 'across';
      setActiveDirection(nextDir);
      setMobileClueTab(nextDir);
    } else {
      if (activeDirection === 'across' && !cell.acrossId && cell.downId) {
        setActiveDirection('down');
        setMobileClueTab('down');
      } else if (activeDirection === 'down' && !cell.downId && cell.acrossId) {
        setActiveDirection('across');
        setMobileClueTab('across');
      }
    }
    focusCell(row, col);
  };

  const moveWithinEntry = (entry: CrosswordEntry, currentR: number, currentC: number, step: 1 | -1) => {
    const dr = entry.direction === 'down' ? 1 : 0;
    const dc = entry.direction === 'across' ? 1 : 0;
    const curIndex =
      entry.direction === 'down' ? currentR - entry.row : currentC - entry.col;
    let nextIdx = curIndex + step;

    // When advancing forward, skip over prefilled/revealed/already-filled cells only if there's an empty cell ahead
    if (step === 1) {
      for (let i = curIndex + 1; i < entry.length; i++) {
        const nr = entry.row + i * dr;
        const nc = entry.col + i * dc;
        const k = `${nr},${nc}`;
        if (!puzzle?.grid[nr][nc].prefilled && !revealedCells.has(k) && !effectiveGrid[k]) {
          focusCell(nr, nc);
          return;
        }
      }
    }

    if (nextIdx >= 0 && nextIdx < entry.length) {
      focusCell(entry.row + nextIdx * dr, entry.col + nextIdx * dc);
    }
  };

  const handleCellInput = (row: number, col: number, rawValue: string) => {
    if (!puzzle) return;
    const cell = puzzle.grid[row]?.[col];
    if (!cell || !cell.letter) return;
    const key = `${row},${col}`;

    if (cell.prefilled || revealedCells.has(key)) {
      if (activeEntry) moveWithinEntry(activeEntry, row, col, 1);
      return;
    }

    // Grab the last typed alphabetic character
    const cleaned = normalizeCrosswordText(rawValue.slice(-1));
    const letterMatch = cleaned.match(/\p{L}/u);
    if (!letterMatch) {
      if (rawValue === '') {
        setUserGrid((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
      }
      return;
    }

    const typedChar = letterMatch[0];
    setWrongCells((prev) => {
      if (!prev.has(key)) return prev;
      const next = new Set(prev);
      next.delete(key);
      return next;
    });

    setUserGrid((prev) => ({ ...prev, [key]: typedChar }));

    if (activeEntry) {
      moveWithinEntry(activeEntry, row, col, 1);
    }
  };

  const handleCellKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    row: number,
    col: number
  ) => {
    if (!puzzle) return;
    const key = `${row},${col}`;
    const cell = puzzle.grid[row]?.[col];
    if (!cell) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      const isLocked = Boolean(cell.prefilled || revealedCells.has(key));
      if (!isLocked && userGrid[key]) {
        setUserGrid((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
        setWrongCells((prev) => {
          if (!prev.has(key)) return prev;
          const next = new Set(prev);
          next.delete(key);
          return next;
        });
      } else if (activeEntry) {
        const dr = activeEntry.direction === 'down' ? 1 : 0;
        const dc = activeEntry.direction === 'across' ? 1 : 0;
        const idx = activeEntry.direction === 'down' ? row - activeEntry.row : col - activeEntry.col;
        if (idx > 0) {
          const prevR = activeEntry.row + (idx - 1) * dr;
          const prevC = activeEntry.col + (idx - 1) * dc;
          const prevKey = `${prevR},${prevC}`;
          const prevCell = puzzle.grid[prevR][prevC];
          focusCell(prevR, prevC);
          if (!prevCell.prefilled && !revealedCells.has(prevKey)) {
            setUserGrid((prev) => {
              const next = { ...prev };
              delete next[prevKey];
              return next;
            });
          }
        }
      }
      return;
    }

    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const dr = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
      const dc = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      let nr = row + dr;
      let nc = col + dc;
      while (nr >= 0 && nr < puzzle.rows && nc >= 0 && nc < puzzle.cols) {
        const candidate = puzzle.grid[nr][nc];
        if (candidate?.letter) {
          if ((dc !== 0) && candidate.acrossId) setActiveDirection('across');
          else if ((dr !== 0) && candidate.downId) setActiveDirection('down');
          focusCell(nr, nc);
          return;
        }
        nr += dr;
        nc += dc;
      }
      return;
    }

    if (e.key === 'Tab' || e.key === 'Enter') {
      e.preventDefault();
      const currentIdx = puzzle.entries.findIndex((ent) => ent.id === activeEntry?.id);
      const step = e.shiftKey ? -1 : 1;
      for (let offset = 1; offset <= puzzle.entries.length; offset++) {
        const nextEntry =
          puzzle.entries[
            (currentIdx + offset * step + puzzle.entries.length) % puzzle.entries.length
          ];
        if (!solvedEntryIds.has(nextEntry.id) || offset === puzzle.entries.length) {
          handleSelectEntry(nextEntry);
          return;
        }
      }
      return;
    }

    if (e.key === ' ') {
      e.preventDefault();
      if (cell.acrossId && cell.downId) {
        setActiveDirection((d) => (d === 'across' ? 'down' : 'across'));
      }
    }
  };

  const handleCheckWord = () => {
    if (!puzzle || !activeEntry) return;
    const dr = activeEntry.direction === 'down' ? 1 : 0;
    const dc = activeEntry.direction === 'across' ? 1 : 0;
    const nextWrong = new Set(wrongCells);
    for (let i = 0; i < activeEntry.length; i++) {
      const r = activeEntry.row + i * dr;
      const c = activeEntry.col + i * dc;
      const k = `${r},${c}`;
      const val = (effectiveGrid[k] || '').toLocaleUpperCase();
      if (val && val !== activeEntry.answer[i]) {
        nextWrong.add(k);
      } else {
        nextWrong.delete(k);
      }
    }
    setWrongCells(nextWrong);
  };

  const handleRevealLetter = () => {
    if (!puzzle || !activeCoord) return;
    const cell = puzzle.grid[activeCoord.row]?.[activeCoord.col];
    if (!cell?.letter) return;
    const key = `${activeCoord.row},${activeCoord.col}`;
    setUserGrid((prev) => ({ ...prev, [key]: cell.letter! }));
    setRevealedCells((prev) => new Set(prev).add(key));
    setWrongCells((prev) => {
      if (!prev.has(key)) return prev;
      const next = new Set(prev);
      next.delete(key);
      return next;
    });
    if (activeEntry) {
      moveWithinEntry(activeEntry, activeCoord.row, activeCoord.col, 1);
    }
  };

  const handleRevealWord = () => {
    if (!puzzle || !activeEntry) return;
    const dr = activeEntry.direction === 'down' ? 1 : 0;
    const dc = activeEntry.direction === 'across' ? 1 : 0;
    const nextGrid = { ...userGrid };
    const nextRevealed = new Set(revealedCells);
    const nextWrong = new Set(wrongCells);

    for (let i = 0; i < activeEntry.length; i++) {
      const r = activeEntry.row + i * dr;
      const c = activeEntry.col + i * dc;
      const k = `${r},${c}`;
      nextGrid[k] = activeEntry.answer[i];
      nextRevealed.add(k);
      nextWrong.delete(k);
    }

    setUserGrid(nextGrid);
    setRevealedCells(nextRevealed);
    setWrongCells(nextWrong);
    onSpeak(activeEntry.displayWord);
  };

  const handleNewGrid = () => {
    celebratedPuzzleRef.current = null;
    prevSolvedCountRef.current = 0;
    setUserGrid({});
    setRevealedCells(new Set());
    setWrongCells(new Set());
    setSeedNonce((n) => n + 1);
  };

  const handleResetBoard = () => {
    celebratedPuzzleRef.current = null;
    prevSolvedCountRef.current = 0;
    setUserGrid({});
    setRevealedCells(new Set());
    setWrongCells(new Set());
    if (puzzle?.entries[0]) {
      handleSelectEntry(puzzle.entries[0]);
    }
  };

  if (!puzzle || puzzle.entries.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4 shadow-xs">
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#008450] flex items-center justify-center mx-auto">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">
          {t.crosswordNotEnoughWordsTitle || 'Not enough intersecting words for a crossword'}
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          {t.crosswordNotEnoughWordsDesc ||
            'This passage is too short to form intersecting crossword words. Try a longer story or switch to Multiple Choice or Comprehension Quiz.'}
        </p>
        <button
          type="button"
          onClick={onExitCrossword}
          className="px-4 py-2 rounded-xl bg-[#008450] hover:bg-emerald-800 text-white text-sm font-bold transition cursor-pointer"
        >
          {t.backToReading || 'Back to Reading'}
        </button>
      </div>
    );
  }

  const totalEntries = puzzle.entries.length;
  const solvedCount = solvedEntryIds.size;
  const progressPct = totalEntries > 0 ? Math.round((solvedCount / totalEntries) * 100) : 0;
  const isCompleted = totalEntries > 0 && solvedCount === totalEntries;

  const isActiveSolved = activeEntry ? solvedEntryIds.has(activeEntry.id) : false;

  // Responsive max grid pixel width so cells keep generous touch size without overflowing mobile
  const gridMaxWidthPx = Math.min(540, Math.max(300, puzzle.cols * 42));

  return (
    <div data-crossword-interactive="true" className="space-y-5">
      {/* Header & Progress Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden="true">🧩</span>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                {t.crosswordTitle || 'Story Crossword'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              {puzzle.levelProfile.label} · {totalEntries} {t.crosswordWordsLabel || 'words'} ·{' '}
              {puzzle.rows}×{puzzle.cols} {t.crosswordGridLabel || 'grid'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleNewGrid}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-[#008450] border border-slate-200 hover:border-emerald-300 text-xs font-bold transition cursor-pointer"
              title={t.crosswordNewGridTooltip || 'Build another crossword layout from this story'}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t.crosswordNewGridBtn || 'New Grid'}</span>
            </button>

            <button
              type="button"
              onClick={handleResetBoard}
              disabled={Object.keys(userGrid).length === 0 && revealedCells.size === 0}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                Object.keys(userGrid).length > 0 || revealedCells.size > 0
                  ? 'bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-700 border-slate-200 hover:border-rose-200'
                  : 'opacity-40 cursor-not-allowed bg-slate-50 text-slate-400 border-slate-200'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.resetScoreTooltip || 'Reset'}</span>
            </button>

            <button
              type="button"
              onClick={onExitCrossword}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold transition cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.backToReading || 'Read Story'}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#008450] transition-all duration-300 rounded-full"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-xs font-extrabold tabular-nums text-slate-700 shrink-0">
            {solvedCount} / {totalEntries}
          </span>
        </div>
      </div>

      {/* Completion Banner + Solved Vocabulary Review */}
      {isCompleted && (
        <div className="bg-emerald-50/90 border border-emerald-300 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#008450] text-white flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-emerald-950">
                  {t.crosswordCompletedHeading || 'Crossword Solved!'}
                </h3>
                <p className="text-xs text-emerald-800">
                  {t.crosswordCompletedDesc ||
                    'Tap any solved word below to hear pronunciation and review its meaning.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleNewGrid}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#008450] hover:bg-emerald-800 text-white text-xs font-bold transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.crosswordPlayAnotherBtn || 'Try Another Grid'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
            {puzzle.entries.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => onSpeak(entry.displayWord)}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white hover:bg-emerald-100/60 border border-emerald-200 text-left transition cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 truncate">
                    {entry.displayWord}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">{entry.clue}</div>
                </div>
                <Volume2 className="w-4 h-4 text-[#008450] shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Game Workspace: Grid + Clues */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Active Clue Banner + Interactive Grid + Assist Tools */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
          {/* Active Clue Callout */}
          {activeEntry && (
            <div className="bg-slate-50 rounded-xl border border-slate-200/90 p-3.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#008450]">
                  {activeEntry.number}{' '}
                  {activeEntry.direction === 'across'
                    ? t.crosswordAcrossLabel || 'Across'
                    : t.crosswordDownLabel || 'Down'}{' '}
                  · {activeEntry.length} {t.crosswordLettersLabel || 'letters'}
                  {activeEntry.displayWord.toLocaleUpperCase() !== activeEntry.answer
                    ? ` · ${t.crosswordAccentsNormalized || 'type without accents'}`
                    : ''}
                </div>

                <div className="flex items-center gap-1.5">
                  {activeEntry.clueSource !== 'sentenceContext' && (
                    <button
                      type="button"
                      onClick={() => setShowContextHint((v) => !v)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-800 border border-slate-200 text-[11px] font-bold transition cursor-pointer"
                    >
                      <Lightbulb className="w-3 h-3 text-amber-500" />
                      <span>
                        {showContextHint
                          ? t.crosswordHideContext || 'Hide Sentence'
                          : t.crosswordShowContext || 'Story Hint'}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      if (isActiveSolved) {
                        onSpeak(activeEntry.displayWord);
                      } else if (onSpeakSentence) {
                        onSpeakSentence(activeEntry.sentenceIndex);
                      } else {
                        onSpeak(activeEntry.displayWord);
                      }
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-50 text-slate-700 hover:text-[#008450] border border-slate-200 text-[11px] font-bold transition cursor-pointer"
                    title={
                      isActiveSolved
                        ? t.crosswordSpeakWordTooltip || 'Hear word pronunciation'
                        : t.crosswordSpeakSentenceTooltip || 'Hear story sentence hint'
                    }
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[#008450]" />
                    <span>
                      {isActiveSolved
                        ? activeEntry.displayWord
                        : t.crosswordHearSentence || 'Hear Clue'}
                    </span>
                  </button>
                </div>
              </div>

              <div
                dir={activeEntry.clueSource === 'sentenceContext' && targetIsRtl ? 'rtl' : 'ltr'}
                className="text-sm sm:text-base font-bold text-slate-900 leading-snug"
              >
                {activeEntry.clue}
              </div>

              {(activeEntry.clueSource === 'sentenceContext' || showContextHint) &&
                activeEntry.contextTranslation && (
                  <div className="text-xs text-slate-600 leading-relaxed pt-0.5">
                    {activeEntry.clueSource !== 'sentenceContext' && (
                      <div
                        dir={targetIsRtl ? 'rtl' : 'ltr'}
                        className="font-semibold text-slate-800 mb-0.5"
                      >
                        {activeEntry.contextSentenceBlank}
                      </div>
                    )}
                    {(puzzle.levelProfile.showContextTranslationByDefault || showContextHint) && (
                      <div className="italic text-slate-500">
                        “{activeEntry.contextTranslation}”
                      </div>
                    )}
                  </div>
                )}
            </div>
          )}

          {/* Responsive Interactive Crossword Grid */}
          <div className="flex justify-center">
            <div
              className="w-full p-2 sm:p-3 rounded-xl bg-slate-800 shadow-inner"
              style={{ maxWidth: `${gridMaxWidthPx}px` }}
            >
              <div
                className="grid gap-[2px] bg-slate-800 select-none"
                style={{
                  gridTemplateColumns: `repeat(${puzzle.cols}, minmax(0, 1fr))`,
                }}
              >
                {puzzle.grid.map((rowArr, r) =>
                  rowArr.map((cell, c) => {
                    const key = `${r},${c}`;
                    if (!cell.letter) {
                      return (
                        <div
                          key={key}
                          className="aspect-square bg-slate-800 rounded-[2px]"
                          aria-hidden="true"
                        />
                      );
                    }

                    const isFocused = activeCoord?.row === r && activeCoord?.col === c;
                    const isInActiveWord = activeEntryCells.has(key);
                    const isSolvedCell = solvedCells.has(key);
                    const isRevealed = revealedCells.has(key);
                    const isPrefilled = Boolean(cell.prefilled);
                    const isWrong = wrongCells.has(key);
                    const val = effectiveGrid[key] || '';

                    let cellTone = 'bg-white text-slate-900 border-slate-300';
                    if (isWrong) {
                      cellTone = 'bg-rose-50 text-rose-700 ring-2 ring-rose-500 border-rose-400';
                    } else if (isFocused) {
                      cellTone = 'bg-emerald-100 text-emerald-950 ring-2 ring-[#008450] z-10';
                    } else if (isInActiveWord) {
                      cellTone = 'bg-emerald-50/90 text-slate-900';
                    } else if (isSolvedCell) {
                      cellTone = 'bg-emerald-50/60 text-emerald-900';
                    } else if (isRevealed) {
                      cellTone = 'bg-indigo-50/70 text-indigo-800';
                    } else if (isPrefilled) {
                      cellTone = 'bg-slate-100 text-slate-700';
                    }

                    return (
                      <div
                        key={key}
                        onClick={() => handleCellClick(r, c)}
                        className={`relative aspect-square rounded-[3px] flex items-center justify-center transition-colors cursor-pointer ${cellTone}`}
                      >
                        {cell.number !== undefined && (
                          <span className="absolute top-[2px] left-[3px] text-[8px] sm:text-[10px] font-bold leading-none text-slate-500 pointer-events-none">
                            {cell.number}
                          </span>
                        )}
                        <input
                          ref={(el) => {
                            inputRefs.current[key] = el;
                          }}
                          type="text"
                          inputMode="text"
                          autoComplete="off"
                          autoCorrect="off"
                          autoCapitalize="characters"
                          spellCheck={false}
                          aria-label={`Row ${r + 1} Column ${c + 1}${cell.number ? `, Clue ${cell.number}` : ''}`}
                          value={val}
                          readOnly={isPrefilled || isRevealed}
                          onFocus={() => {
                            if (activeCoord?.row !== r || activeCoord?.col !== c) {
                              setActiveCoord({ row: r, col: c });
                            }
                          }}
                          onChange={(e) => handleCellInput(r, c, e.target.value)}
                          onKeyDown={(e) => handleCellKeyDown(e, r, c)}
                          className="w-full h-full bg-transparent text-center font-extrabold uppercase text-xs sm:text-base md:text-lg pt-1 focus:outline-none cursor-pointer caret-transparent"
                        />
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Grid Helper Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleCheckWord}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
              >
                <Check className="w-3.5 h-3.5 text-[#008450]" />
                <span>{t.crosswordCheckWordBtn || 'Check Word'}</span>
              </button>

              <button
                type="button"
                onClick={handleRevealLetter}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-800 text-xs font-bold transition cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-amber-600" />
                <span>{t.crosswordRevealLetterBtn || 'Reveal Letter'}</span>
              </button>

              <button
                type="button"
                onClick={handleRevealWord}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-xs font-bold transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>{t.crosswordRevealWordBtn || 'Reveal Word'}</span>
              </button>
            </div>

            <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
              {t.crosswordKeyboardHint || 'Click cell twice or press Space to switch Across / Down'}
            </span>
          </div>
        </div>

        {/* Right: Across & Down Clues Panel */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
          {/* Mobile Across/Down Tabs */}
          <div className="grid grid-cols-2 gap-1.5 lg:hidden bg-slate-100 p-1 rounded-xl">
            {(['across', 'down'] as CrosswordDirection[]).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => setMobileClueTab(dir)}
                className={`py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  mobileClueTab === dir
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {dir === 'across'
                  ? `${t.crosswordAcrossLabel || 'Across'} (${puzzle.across.length})`
                  : `${t.crosswordDownLabel || 'Down'} (${puzzle.down.length})`}
              </button>
            ))}
          </div>

          <div className="space-y-4 lg:max-h-[580px] lg:overflow-y-auto pr-0.5">
            {(['across', 'down'] as CrosswordDirection[]).map((dir) => {
              const list = dir === 'across' ? puzzle.across : puzzle.down;
              const isVisibleMobile = mobileClueTab === dir;

              return (
                <div
                  key={dir}
                  className={`${isVisibleMobile ? 'block' : 'hidden lg:block'} space-y-2`}
                >
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-1 hidden lg:block">
                    {dir === 'across'
                      ? t.crosswordAcrossLabel || 'Across'
                      : t.crosswordDownLabel || 'Down'}{' '}
                    ({list.length})
                  </h3>

                  <div className="space-y-1.5">
                    {list.map((entry) => {
                      const isActive = activeEntry?.id === entry.id;
                      const isSolved = solvedEntryIds.has(entry.id);

                      return (
                        <div
                          key={entry.id}
                          onClick={() => handleSelectEntry(entry)}
                          className={`group flex items-start justify-between gap-2.5 px-3 py-2.5 rounded-xl border transition cursor-pointer ${
                            isActive
                              ? 'bg-emerald-50/90 border-emerald-300 shadow-2xs'
                              : isSolved
                                ? 'bg-slate-50/80 border-slate-200/70'
                                : 'bg-white hover:bg-slate-50 border-slate-200/80'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span
                              className={`text-xs font-extrabold tabular-nums shrink-0 mt-0.5 ${
                                isActive
                                  ? 'text-[#008450]'
                                  : isSolved
                                    ? 'text-emerald-600'
                                    : 'text-slate-400'
                              }`}
                            >
                              {entry.number}
                            </span>

                            <div className="min-w-0">
                              <p
                                dir={
                                  entry.clueSource === 'sentenceContext' && targetIsRtl
                                    ? 'rtl'
                                    : 'ltr'
                                }
                                className={`text-xs sm:text-sm leading-snug ${
                                  isSolved
                                    ? 'text-slate-500 line-through'
                                    : isActive
                                      ? 'text-slate-900 font-semibold'
                                      : 'text-slate-700 font-medium'
                                }`}
                              >
                                {entry.clue}
                              </p>
                              {isSolved ? (
                                <p className="text-xs font-extrabold text-[#008450] mt-0.5">
                                  {entry.displayWord}
                                </p>
                              ) : (
                                <p className="text-[11px] text-slate-400 mt-0.5">
                                  {entry.length} {t.crosswordLettersLabel || 'letters'}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1 shrink-0 mt-0.5">
                            {isSolved && (
                              <>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onSpeak(entry.displayWord);
                                  }}
                                  className="p-1 rounded-lg hover:bg-emerald-100 text-[#008450] transition cursor-pointer"
                                  title={t.crosswordSpeakWordTooltip || 'Hear word pronunciation'}
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                                <CheckCircle2 className="w-4 h-4 text-[#008450]" />
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
