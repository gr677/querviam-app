import React, { useState, useRef, useEffect } from 'react';
import {
  Mic,
  Square,
  Volume2,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Play,
  Pause,
  Smile,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { getT } from '../utils/translations';
import {
  getLanguageCode,
  evaluateIsolatedWord,
  IsolatedWordEvaluationResult,
} from '../utils/speechEvaluation';

interface IsolatedWordPronunciationCheckerProps {
  word: string;
  targetLang: string;
  baseLang?: string;
  ipa?: string;
  onSpeakNative: (rate?: number) => void;
  onOpenArticulatoryGuide?: () => void;
}

export const IsolatedWordPronunciationChecker: React.FC<IsolatedWordPronunciationCheckerProps> = ({
  word,
  targetLang,
  baseLang = 'English',
  ipa,
  onSpeakNative,
  onOpenArticulatoryGuide,
}) => {
  const t = getT(baseLang);
  const cleanTarget = word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'«»，。！？、“”‘’：；《》（）…—]/g, '').trim();

  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [evaluation, setEvaluation] = useState<IsolatedWordEvaluationResult | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [userAudioUrl, setUserAudioUrl] = useState<string | null>(null);
  const [isPlayingUserAudio, setIsPlayingUserAudio] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const speechRecognitionRef = useRef<any>(null);
  const transcriptRef = useRef<string>('');
  const alternativesRef = useRef<string[]>([]);
  const timerIntervalRef = useRef<any>(null);
  const autoStopTimeoutRef = useRef<any>(null);
  const activeUserAudioElementRef = useRef<HTMLAudioElement | null>(null);

  // Clean up object URLs and audio streams on unmount
  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (autoStopTimeoutRef.current) clearTimeout(autoStopTimeoutRef.current);
      if (speechRecognitionRef.current) {
        try {
          speechRecognitionRef.current.abort();
        } catch {}
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (activeUserAudioElementRef.current) {
        activeUserAudioElementRef.current.pause();
      }
      if (userAudioUrl) {
        URL.revokeObjectURL(userAudioUrl);
      }
    };
  }, []);

  // When word changes, reset state
  useEffect(() => {
    if (activeUserAudioElementRef.current) {
      activeUserAudioElementRef.current.pause();
    }
    if (userAudioUrl) {
      URL.revokeObjectURL(userAudioUrl);
    }
    setUserAudioUrl(null);
    setEvaluation(null);
    setAttempt(0);
    setErrorMessage(null);
  }, [cleanTarget]);

  const stopRecording = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (autoStopTimeoutRef.current) {
      clearTimeout(autoStopTimeoutRef.current);
      autoStopTimeoutRef.current = null;
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      try {
        mediaRecorderRef.current.stop();
      } catch {}
    }

    if (speechRecognitionRef.current) {
      try {
        speechRecognitionRef.current.stop();
      } catch {}
    }

    setIsRecording(false);
  };

  const startRecording = async () => {
    setErrorMessage(null);
    if (activeUserAudioElementRef.current) {
      activeUserAudioElementRef.current.pause();
      setIsPlayingUserAudio(false);
    }

    // Request microphone
    let stream: MediaStream | null = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      streamRef.current = stream;
    } catch (err: any) {
      console.warn('Microphone access issue:', err);
      setErrorMessage(
        t.micUnavailableNote ||
          'Microphone permission needed to check pronunciation. Please allow microphone access in your browser.'
      );
      return;
    }

    transcriptRef.current = '';
    alternativesRef.current = [];
    audioChunksRef.current = [];

    // Setup MediaRecorder for audio playback
    try {
      const mimeType = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : MediaRecorder.isTypeSupported('audio/mp4')
        ? 'audio/mp4'
        : '';

      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        if (audioChunksRef.current.length > 0) {
          const mime = audioChunksRef.current[0].type || 'audio/webm';
          const blob = new Blob(audioChunksRef.current, { type: mime });
          const url = URL.createObjectURL(blob);
          setUserAudioUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return url;
          });
        }
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
          streamRef.current = null;
        }
      };

      recorder.start();
    } catch (recorderErr) {
      console.warn('MediaRecorder init error:', recorderErr);
    }

    // Setup Web SpeechRecognition targeting targetLang
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const langCode = getLanguageCode(targetLang);

    if (SpeechRec) {
      try {
        const recognition = new SpeechRec();
        speechRecognitionRef.current = recognition;
        recognition.lang = langCode;
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.maxAlternatives = 5;

        recognition.onresult = (event: any) => {
          let latestTranscript = '';
          const alts: string[] = [];

          for (let i = 0; i < event.results.length; i++) {
            const res = event.results[i];
            latestTranscript += res[0].transcript + ' ';
            for (let j = 0; j < res.length; j++) {
              if (res[j].transcript) alts.push(res[j].transcript);
            }
          }

          if (latestTranscript.trim()) {
            transcriptRef.current = latestTranscript.trim();
            alternativesRef.current = alts;
          }
        };

        recognition.onerror = (event: any) => {
          console.warn('SpeechRecognition error:', event.error);
        };

        recognition.onend = () => {
          finalizeEvaluation();
        };

        recognition.start();
      } catch (e) {
        console.warn('SpeechRecognition start failed:', e);
      }
    }

    setIsRecording(true);
    setRecordingSeconds(0);
    setAttempt((prev) => prev + 1);

    // Track recording timer
    timerIntervalRef.current = setInterval(() => {
      setRecordingSeconds((s) => s + 1);
    }, 1000);

    // Auto-stop after 5 seconds to prevent hanging
    autoStopTimeoutRef.current = setTimeout(() => {
      stopRecording();
    }, 5000);
  };

  const finalizeEvaluation = () => {
    const rawTranscript = transcriptRef.current.trim();
    const alts = alternativesRef.current;

    const result = evaluateIsolatedWord(cleanTarget, rawTranscript, alts);
    setEvaluation(result);

    // Celebrate perfect score
    if (result.score >= 85) {
      try {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.6 },
        });
      } catch {}
    }
  };

  const handleTogglePlayUserAudio = () => {
    if (!userAudioUrl) return;

    if (isPlayingUserAudio && activeUserAudioElementRef.current) {
      activeUserAudioElementRef.current.pause();
      setIsPlayingUserAudio(false);
      return;
    }

    if (activeUserAudioElementRef.current) {
      activeUserAudioElementRef.current.pause();
    }

    const audio = new Audio(userAudioUrl);
    activeUserAudioElementRef.current = audio;

    audio.onended = () => {
      setIsPlayingUserAudio(false);
    };
    audio.onerror = () => {
      setIsPlayingUserAudio(false);
    };

    setIsPlayingUserAudio(true);
    audio.play().catch(() => setIsPlayingUserAudio(false));
  };

  const isExcellent = evaluation && evaluation.score >= 85;
  const isGood = evaluation && evaluation.score >= 70 && evaluation.score < 85;

  return (
    <div className="bg-gradient-to-br from-emerald-50/70 via-teal-50/50 to-indigo-50/40 border border-emerald-200 rounded-2xl p-4 space-y-3 shadow-2xs">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-emerald-200/60 pb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-2xs shrink-0">
            <Mic className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-emerald-950 flex items-center gap-1.5">
              <span>{t.checkPronunciation || 'Check Your Pronunciation'}</span>
              {attempt > 0 && (
                <span className="text-[10px] font-bold text-emerald-800 bg-white/90 px-1.5 py-0.2 rounded-md border border-emerald-300">
                  {t.attemptNumber ? t.attemptNumber(attempt) : `Take #${attempt}`}
                </span>
              )}
            </h4>
            <p className="text-[10px] text-emerald-800 font-medium">
              {t.practiceWordIsolatedDesc || 'Practice pronouncing this isolated word with real-time accent scoring'}
            </p>
          </div>
        </div>

        {/* Listen button to preview model audio */}
        <button
          type="button"
          onClick={() => onSpeakNative(1.0)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-[11px] font-bold transition cursor-pointer shadow-2xs active:scale-95"
          title={t.listenNativeSpeaker || 'Listen to native pronunciation'}
        >
          <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
          <span className="hidden sm:inline">{t.listenNativeSpeaker || 'Native'}</span>
        </button>
      </div>

      {/* Target Word Practice Focus Callout */}
      <div className="flex items-center justify-between bg-white/90 px-3.5 py-2.5 rounded-xl border border-emerald-200/80 shadow-2xs">
        <div>
          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">
            {t.sayWordInstruction ? t.sayWordInstruction(cleanTarget) : `Say "${cleanTarget}"`}
          </span>
          <span className="text-lg font-black text-slate-900 font-serif tracking-tight">
            {cleanTarget}
          </span>
        </div>
        {ipa && (
          <span className="text-xs font-mono font-semibold text-emerald-900 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
            {ipa}
          </span>
        )}
      </div>

      {/* Recording in Progress State */}
      {isRecording && (
        <div className="p-4 bg-white rounded-xl border border-rose-200 shadow-sm space-y-3 animate-fade-in text-center">
          <div className="flex items-center justify-center gap-2 text-rose-700 font-bold text-xs">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-600" />
            </span>
            <span>{t.listeningSpeakWord || 'Listening... Speak clearly now!'}</span>
            <span className="font-mono text-slate-500">0:0{recordingSeconds}</span>
          </div>

          {/* Animated audio wave indicator */}
          <div className="flex items-center justify-center gap-1 h-6">
            <div className="w-1 bg-rose-500 rounded-full animate-[pulse_0.6s_ease-in-out_infinite] h-3" />
            <div className="w-1 bg-rose-600 rounded-full animate-[pulse_0.4s_ease-in-out_infinite] h-6" />
            <div className="w-1 bg-rose-500 rounded-full animate-[pulse_0.7s_ease-in-out_infinite] h-4" />
            <div className="w-1 bg-rose-600 rounded-full animate-[pulse_0.5s_ease-in-out_infinite] h-5" />
            <div className="w-1 bg-rose-500 rounded-full animate-[pulse_0.6s_ease-in-out_infinite] h-3" />
          </div>

          <button
            type="button"
            onClick={stopRecording}
            className="w-full py-2 px-3 bg-rose-600 hover:bg-rose-700 active:scale-98 text-white text-xs font-black rounded-xl shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
            <span>{t.stopAndScore || 'Stop & Score'}</span>
          </button>
        </div>
      )}

      {/* Idle / Ready State (Not recording, no evaluation yet) */}
      {!isRecording && !evaluation && (
        <button
          type="button"
          onClick={startRecording}
          className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-extrabold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2 cursor-pointer"
        >
          <Mic className="w-4 h-4 text-emerald-100" />
          <span>{t.tapToRecordWord || 'Tap to Record & Score'}</span>
        </button>
      )}

      {/* Error Notice */}
      {errorMessage && (
        <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Evaluation Results Card */}
      {evaluation && !isRecording && (
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 space-y-3 shadow-xs animate-scale-up">
          {/* Score & Rating Badge */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className={`text-lg font-black font-mono px-2.5 py-0.5 rounded-lg border ${
                  isExcellent
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : isGood
                    ? 'bg-amber-50 text-amber-900 border-amber-300'
                    : 'bg-rose-50 text-rose-900 border-rose-300'
                }`}
              >
                {evaluation.score}%
              </span>

              <div className="text-xs font-black text-slate-800 flex items-center gap-1">
                {isExcellent ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{t.perfectScoreBadge || 'Great Pronunciation!'}</span>
                  </>
                ) : isGood ? (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span>{t.greatScoreBadge || 'Good Effort!'}</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <span>{t.retryScoreBadge || 'Try Again!'}</span>
                  </>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={startRecording}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 rounded-lg text-xs font-bold transition cursor-pointer active:scale-95"
              title={t.tryAnotherAttempt || 'Record another attempt'}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.tryAnotherAttempt || 'Retry'}</span>
            </button>
          </div>

          {/* Feedback & Recognition Comparison */}
          <div className="text-xs space-y-1 bg-slate-50 p-2.5 rounded-lg border border-slate-200/70">
            <p className="font-semibold text-slate-800 leading-snug">{evaluation.feedback}</p>
            {evaluation.recognizedText ? (
              <div className="text-[11px] text-slate-500 pt-0.5 flex flex-wrap gap-x-2">
                <span>
                  <strong className="text-slate-600">What we heard:</strong> &ldquo;{evaluation.recognizedText}&rdquo;
                </span>
                <span>
                  <strong className="text-slate-600">Target:</strong> &ldquo;{cleanTarget}&rdquo;
                </span>
              </div>
            ) : (
              <div className="text-[11px] text-slate-400 italic">
                (No spoken syllables were captured by speech recognizer)
              </div>
            )}
          </div>

          {/* Audio Comparison Controls: Your Voice vs Native Audio */}
          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100">
            {userAudioUrl && (
              <button
                type="button"
                onClick={handleTogglePlayUserAudio}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer shadow-2xs active:scale-95 border ${
                  isPlayingUserAudio
                    ? 'bg-emerald-600 text-white border-emerald-700'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                }`}
                title={t.listenYourVoice || 'Listen to your recorded take'}
              >
                {isPlayingUserAudio ? (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current text-emerald-600" />
                )}
                <span>{isPlayingUserAudio ? 'Playing...' : t.listenYourVoice || 'Your Voice'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onSpeakNative(1.0)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition cursor-pointer shadow-2xs active:scale-95"
              title={t.listenNativeSpeaker || 'Listen to native model audio'}
            >
              <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t.listenNativeSpeaker || 'Native Audio'}</span>
            </button>

            <button
              type="button"
              onClick={() => onSpeakNative(0.75)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 transition cursor-pointer active:scale-95"
              title="Listen slowly at 0.75x speed"
            >
              <span>🐢 0.75x</span>
            </button>
          </div>

          {/* If score is not perfect and callback provided, invite user to read articulatory guide */}
          {evaluation.score < 85 && onOpenArticulatoryGuide && (
            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenArticulatoryGuide}
                className="w-full py-1.5 px-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-lg text-[11px] font-bold transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>👄</span>
                <span>{t.viewArticulatoryGuide || 'View Tongue & Mouth Placement Guide'}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
