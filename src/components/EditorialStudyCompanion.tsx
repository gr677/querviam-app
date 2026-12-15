import React from 'react';
import { BookOpen, GraduationCap, Lightbulb, Compass, HelpCircle, ArrowRight } from 'lucide-react';
import { StoryData } from '../types';

interface EditorialStudyCompanionProps {
  story: StoryData | null;
  targetLang: string;
  onSpeak?: (text: string) => void;
  onOpenGrammar?: () => void;
  onOpenDictionary?: () => void;
}

const LANGUAGE_TRACKS = [
  {
    slug: '/learn/italian',
    name: 'Italian',
    summary: 'Cafes in Rome, lakes in Piedmont, passato prossimo vs. imperfetto, and reflexive verbs.',
    featuredHref: '/read/italian_passato_prossimo_vs_imperfetto',
    featuredTitle: 'A Weekend in Florence: Past Tenses',
  },
  {
    slug: '/learn/spanish',
    name: 'Spanish',
    summary: 'Markets in Valencia, Madrid’s Retiro Park, ser vs. estar, and preterite vs. imperfect.',
    featuredHref: '/read/spanish_ser_vs_estar_guide',
    featuredTitle: 'An Afternoon in Madrid: Ser vs. Estar',
  },
  {
    slug: '/learn/french',
    name: 'French',
    summary: 'Bakeries in Lyon, trains to Versailles, liaison cadence, and mastering y and en.',
    featuredHref: '/read/train_versailles_y_en',
    featuredTitle: 'Day Trip to Versailles: Y and En',
  },
  {
    slug: '/learn/german',
    name: 'German',
    summary: 'Berlin bakeries, cycling along the Isar, V2 word order, separable verbs, and dative cases.',
    featuredHref: '/read/german_word_order_v2_muenchen',
    featuredTitle: 'Cycling Along the Isar: Word Order',
  },
  {
    slug: '/learn/nordic-slavic',
    name: 'Norwegian & Czech',
    summary: 'Oslo harbor walks with suffixed definite articles and Prague crossings with Czech noun cases.',
    featuredHref: '/read/prochazka_po_karlove_moste',
    featuredTitle: 'Morning Walk on Charles Bridge',
  },
];

const CEFR_GUIDE = [
  {
    band: 'A1 – A2 (Beginner)',
    focus: 'Concrete everyday scenes, present tense cadence, basic articles, and polite shop/café exchanges.',
  },
  {
    band: 'B1 – B2 (Intermediate)',
    focus: 'Past-tense storytelling contrasts, reflexive phrasing, subordinate word order, and cultural essays.',
  },
  {
    band: 'C1 – C2 (Advanced)',
    focus: 'Idiomatic register, subjunctive nuance, historical commentary, and domain-specific vocabulary.',
  },
];

const FAQS = [
  {
    q: 'Why learn through graded bilingual stories instead of isolated flashcards?',
    a: 'Research in Comprehensible Input (i + 1) shows that learners retain vocabulary and grammar patterns significantly longer when words appear inside coherent, emotionally memorable sentences rather than disconnected word pairs.',
  },
  {
    q: 'How should I practice each passage for maximum fluency?',
    a: 'Start in Reading mode while listening sentence by sentence to absorb natural rhythm and intonation. Next, inspect unfamiliar verbs or dictionary notes, then switch to active recall modes—Fill in the Blank, Word Match, Sentence Scramble, or Comprehension Quiz.',
  },
  {
    q: 'Are personal stories and pronunciation practice recordings private?',
    a: 'Yes. Custom generated stories, saved bookmarks, study history, and practice scores are stored locally in your browser. Spoken audio is analyzed temporarily only to return immediate word-level feedback.',
  },
];

export const EditorialStudyCompanion: React.FC<EditorialStudyCompanionProps> = ({
  story,
  targetLang,
  onSpeak,
  onOpenGrammar,
  onOpenDictionary,
}) => {
  const activeGrammarBites = Array.isArray(story?.grammarBites) ? story.grammarBites : [];
  const activeVerbs = React.useMemo(() => {
    if (!story?.sentences) return [];
    const seen = new Set<string>();
    const list: Array<{ infinitive: string; translation: string }> = [];
    for (const s of story.sentences) {
      if (!Array.isArray(s.verbs)) continue;
      for (const v of s.verbs) {
        const key = (v.infinitive || '').trim().toLowerCase();
        if (!key || seen.has(key)) continue;
        seen.add(key);
        list.push({ infinitive: v.infinitive, translation: v.translation });
      }
    }
    return list.slice(0, 8);
  }, [story]);

  return (
    <section
      aria-label="Language Study Guide and Curated Reading Library"
      className="mt-8 pt-6 border-t border-slate-200/90 space-y-6 text-slate-700"
    >
      {/* 1. Active Passage Grammar & Key Verbs Breakdown (Makes pedagogical depth directly visible on /) */}
      {(activeGrammarBites.length > 0 || activeVerbs.length > 0) && (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-[#008450]" />
              <h3 className="text-base font-bold text-slate-900">
                Grammar &amp; Vocabulary Notes for {story?.title_en || story?.title_target || 'This Lesson'}
              </h3>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold">
              {onOpenGrammar && (
                <button
                  type="button"
                  onClick={onOpenGrammar}
                  className="text-[#008450] hover:underline cursor-pointer"
                >
                  Open Full Grammar Guide
                </button>
              )}
              {onOpenDictionary && (
                <button
                  type="button"
                  onClick={onOpenDictionary}
                  className="text-[#008450] hover:underline cursor-pointer"
                >
                  Open Story Dictionary
                </button>
              )}
            </div>
          </div>

          {activeGrammarBites.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeGrammarBites.slice(0, 4).map((gb) => (
                <article
                  key={gb.id}
                  className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 space-y-2"
                >
                  <h4 className="text-sm font-bold text-slate-900">{gb.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{gb.rule}</p>
                  {Array.isArray(gb.examples) && gb.examples.length > 0 && (
                    <div className="pt-1 space-y-1 text-xs">
                      {gb.examples.slice(0, 2).map((ex, i) => (
                        <div key={i} className="bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/70">
                          <button
                            type="button"
                            onClick={() => onSpeak?.(ex.target)}
                            className="font-semibold text-slate-900 hover:text-[#008450] text-left cursor-pointer"
                          >
                            {ex.target}
                          </button>
                          <div className="text-slate-500">{ex.en}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {gb.tip && (
                    <p className="text-[11px] text-emerald-800 font-medium pt-0.5">
                      Study tip: {gb.tip}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}

          {activeVerbs.length > 0 && (
            <div className="pt-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Core {targetLang} Verbs Featured in This Passage
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {activeVerbs.map((v) => (
                  <div
                    key={v.infinitive}
                    className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs"
                  >
                    <div className="font-bold text-slate-900">{v.infinitive}</div>
                    <div className="text-slate-600 truncate">{v.translation}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. Curated Language Hubs & Editorial Library */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#008450]" />
            <h3 className="text-base font-bold text-slate-900">
              Curated Bilingual Reading Library &amp; Language Tracks
            </h3>
          </div>
          <a
            href="/stories"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#008450] hover:underline"
          >
            <span>Browse All 110+ Lessons</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Explore Querviam&rsquo;s editorial curriculum of CEFR-calibrated stories, cultural essays,
          and focused grammar walkthroughs across European and Nordic-Slavic tracks. Every public
          lesson includes parallel sentences, regional background, essential vocabulary tables, and
          self-check questions.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {LANGUAGE_TRACKS.map((track) => (
            <div
              key={track.slug}
              className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 flex flex-col justify-between gap-2.5"
            >
              <div>
                <a
                  href={track.slug}
                  className="text-sm font-bold text-slate-900 hover:text-[#008450] transition inline-flex items-center gap-1"
                >
                  <span>{track.name} Hub</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#008450]" />
                </a>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{track.summary}</p>
              </div>
              <a
                href={track.featuredHref}
                className="text-xs font-semibold text-[#008450] hover:underline truncate"
              >
                Featured: {track.featuredTitle}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Methodology, CEFR Progression & Learner FAQ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs space-y-3">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#008450]" />
            <h3 className="text-sm font-bold text-slate-900">
              How Comprehensible Input Immersion Works
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Grounded in Stephen Krashen&rsquo;s <em>i + 1</em> acquisition model, Querviam pairs
            manageable reading passages slightly above your comfort zone with synchronized audio,
            meaning lookup, and multi-modal recall drills so grammar structures become intuitive.
          </p>
          <ul className="space-y-2 text-xs text-slate-600 pt-1">
            {CEFR_GUIDE.map((item) => (
              <li key={item.band} className="leading-relaxed">
                <strong className="text-slate-900">{item.band}:</strong> {item.focus}
              </li>
            ))}
          </ul>
          <div className="pt-1 flex flex-wrap items-center gap-3 text-xs font-semibold">
            <a href="/about" className="text-[#008450] hover:underline inline-flex items-center gap-1">
              <Compass className="w-3.5 h-3.5" />
              <span>Read Full Methodology</span>
            </a>
            <a href="/stories" className="text-[#008450] hover:underline">
              Explore Lesson Index
            </a>
          </div>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs space-y-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#008450]" />
            <h3 className="text-sm font-bold text-slate-900">
              Common Questions &amp; Study Advice
            </h3>
          </div>
          <div className="space-y-3">
            {FAQS.map((item) => (
              <div key={item.q} className="space-y-0.5">
                <h4 className="text-xs font-bold text-slate-900">{item.q}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
