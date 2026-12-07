import React, { useEffect, useState, useCallback } from 'react';
import { Check, CheckCircle2, Mic, MicOff, Volume2 } from 'lucide-react';
import audio from '../utils/audio';
import { compareJapaneseSpeech, speechRecognizer } from '../utils/speechRecognition';

export interface PracticeSentenceItem {
  ja: string;
  romaji?: string;
  en?: string;
}

interface SentenceSpeakPracticeProps {
  sentences: PracticeSentenceItem[];
  theme: 'dark' | 'light';
}

/**
 * Displays up to 3 example sentences with numbered switcher pills, audio playback,
 * and forgiving speech-recognition practice (non-blocking).
 */
export const SentenceSpeakPractice: React.FC<SentenceSpeakPracticeProps> = ({
  sentences,
  theme,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [passedIndices, setPassedIndices] = useState<number[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const resetKey = sentences.map((s) => s.ja).join('|');

  useEffect(() => {
    speechRecognizer.stopListening();
    setActiveIdx(0);
    setPassedIndices([]);
    setIsListening(false);
    setSpokenText('');
    setFeedback(null);
  }, [resetKey]);

  useEffect(() => {
    return () => {
      speechRecognizer.stopListening();
    };
  }, []);

  const active = sentences[activeIdx] || sentences[0];

  const markPassed = useCallback(
    (idx: number) => {
      setPassedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
      if (idx + 1 < sentences.length) {
        setActiveIdx(idx + 1);
        setSpokenText('');
        setFeedback(null);
      }
    },
    [sentences.length]
  );

  const toggleSpeak = useCallback(() => {
    if (!active) return;
    if (isListening) {
      speechRecognizer.stopListening();
      setIsListening(false);
      return;
    }
    if (!speechRecognizer.isSupported()) {
      setFeedback({
        ok: false,
        msg: 'Speech recognition requires Chrome or Safari.',
      });
      return;
    }

    setSpokenText('');
    setFeedback(null);
    setIsListening(true);
    let settled = false;

    speechRecognizer.startListening({
      lang: 'ja-JP',
      interimResults: true,
      onResult: (res) => {
        if (settled) return;
        setSpokenText(res.transcript);
        const match = compareJapaneseSpeech(res.transcript, active.ja);
        if (match.isMatch) {
          settled = true;
          speechRecognizer.stopListening();
          setIsListening(false);
          audio.playCorrect();
          setFeedback({ ok: true, msg: 'Nice! Spoken!' });
          markPassed(activeIdx);
        } else if (res.isFinal) {
          audio.playWrong();
          setFeedback({
            ok: false,
            msg: `Heard "${res.transcript}" — try again or listen first.`,
          });
        }
      },
      onError: (err) => {
        setIsListening(false);
        setFeedback({
          ok: false,
          msg: `Mic error (${err}).`,
        });
      },
      onEnd: () => {
        setIsListening(false);
      },
    });
  }, [active, activeIdx, isListening, markPassed]);

  if (!active) return null;

  const pillInactive =
    theme === 'dark'
      ? 'bg-[#17171D] border-slate-700 text-slate-200 hover:border-[#FF5E3A]/60'
      : 'bg-white border-slate-200 text-slate-700 hover:border-[#FF5E3A]/60';

  const isCurrentPassed = passedIndices.includes(activeIdx);

  return (
    <div
      className={`mt-2.5 p-3.5 rounded-2xl border space-y-2.5 ${
        theme === 'dark'
          ? 'bg-[#0E0E12] border-slate-800'
          : 'bg-[#FAF7F5] border-slate-200'
      }`}
    >
      {sentences.length > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#FF5E3A]">
            Read &amp; Speak ({passedIndices.length}/{sentences.length})
          </span>
          <div className="flex items-center gap-1">
            {sentences.map((_, idx) => {
              const done = passedIndices.includes(idx);
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    speechRecognizer.stopListening();
                    setIsListening(false);
                    setActiveIdx(idx);
                    setSpokenText('');
                    setFeedback(null);
                  }}
                  className={`w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center transition cursor-pointer ${
                    done
                      ? 'bg-emerald-500 text-white'
                      : isSelected
                      ? 'bg-[#FF5E3A] text-white'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500 hover:bg-slate-300 dark:hover:bg-slate-700'
                  }`}
                  title={`Sentence ${idx + 1}`}
                >
                  {done ? <Check className="w-3 h-3" /> : idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="space-y-1">
        <div className="text-base sm:text-xl font-jp font-bold text-slate-800 dark:text-slate-100">
          {active.ja}
        </div>
        {active.romaji && (
          <div className="text-xs sm:text-sm font-semibold text-[#FF5E3A]">{active.romaji}</div>
        )}
        {active.en && (
          <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{active.en}</div>
        )}
      </div>

      <div className="flex items-center justify-center gap-2 flex-wrap pt-0.5">
        <button
          type="button"
          onClick={() => audio.speak(active.ja)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer ${pillInactive}`}
        >
          <Volume2 className="w-3.5 h-3.5 text-[#FF5E3A]" />
          Listen
        </button>

        <button
          type="button"
          onClick={toggleSpeak}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
            isListening
              ? 'bg-rose-500 text-white animate-pulse'
              : isCurrentPassed
              ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
              : 'bg-[#FF5E3A] hover:bg-[#E84E29] text-white'
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="w-3.5 h-3.5" />
              Listening... (Stop)
            </>
          ) : isCurrentPassed ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              Spoken! (Retry)
            </>
          ) : (
            <>
              <Mic className="w-3.5 h-3.5" />
              Speak {sentences.length > 1 ? `(${activeIdx + 1}/${sentences.length})` : 'Sentence'}
            </>
          )}
        </button>
      </div>

      {(spokenText || feedback) && (
        <div className="text-center text-xs space-y-0.5">
          {spokenText && (
            <p className="text-slate-500 dark:text-slate-400">
              Heard: <span className="font-jp font-semibold">{spokenText}</span>
            </p>
          )}
          {feedback && (
            <p
              className={`font-bold ${
                feedback.ok
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-500 dark:text-rose-400'
              }`}
            >
              {feedback.msg}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
