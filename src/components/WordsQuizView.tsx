import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Check,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
  Eye,
  EyeOff,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ALL_JLPT_WORDS_DATABASE } from '../data/wordsDatabase';
import { WordItem } from '../types';
import audio from '../utils/audio';
import { profileStore } from '../utils/profileStore';
import { getSimpleWordSentences } from '../utils/simpleSentences';
import { SentenceSpeakPractice } from './SentenceSpeakPractice';
import { TypeAnswerBox } from './TypeAnswerBox';
import { CardRepeatActions } from './CardRepeatActions';
import { FilterDropdown } from './FilterDropdown';
import { KanjiBuilderView } from './KanjiBuilderView';
import { WordKanjiChips } from './WordKanjiChips';

interface WordsQuizViewProps {
  theme: 'dark' | 'light';
  profileId: string;
  onAddXp: (xp: number) => void;
}

type LevelFilter = 'N5' | 'N4' | 'N3';
type QuizDirection = 'word-to-meaning' | 'meaning-to-word' | 'mixed';

interface WordQuestionItem {
  item: WordItem;
  word: string;
  reading: string;
  romaji: string;
  meaning: string;
  jlpt: string;
  pos: string;
  mode: 'word-to-meaning' | 'meaning-to-word';
  correctAnswer: string;
  options: string[];
}

export const WordsQuizView: React.FC<WordsQuizViewProps> = ({
  theme,
  profileId,
  onAddXp,
}) => {
  const savedSession = React.useMemo(
    () => profileStore.loadQuizState<WordQuestionItem, WordItem>(profileId, 'words'),
    [profileId]
  );
  const skipNextGenerateRef = React.useRef<boolean>(Boolean(savedSession));

  const [level, setLevel] = useState<LevelFilter>(
    savedSession?.filter === 'N5' || savedSession?.filter === 'N4' || savedSession?.filter === 'N3'
      ? savedSession.filter
      : 'N5'
  );
  const direction: QuizDirection = 'word-to-meaning';
  const [showFurigana, setShowFurigana] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'quiz' | 'builder'>('quiz');
  const [shuffledBuilderWords, setShuffledBuilderWords] = useState<WordItem[] | null>(null);
  const [builderResetKey, setBuilderResetKey] = useState<number>(0);

  useEffect(() => {
    setShuffledBuilderWords(null);
  }, [level]);

  const [questions, setQuestions] = useState<WordQuestionItem[]>(savedSession?.questions || []);
  const [initialTotal, setInitialTotal] = useState<number>(savedSession?.initialTotal || 0);
  const [masteredKeys, setMasteredKeys] = useState<string[]>(savedSession?.masteredKeys || []);
  const [repeatCounts, setRepeatCounts] = useState<Record<string, number>>(
    savedSession?.repeatCounts || {}
  );
  const [missedItems, setMissedItems] = useState<WordItem[]>(savedSession?.missedItems || []);
  const [currentIndex, setCurrentIndex] = useState<number>(savedSession?.currentIndex || 0);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [typedResult, setTypedResult] = useState<{ typed: string; isCorrect: boolean } | null>(null);
  const [quizFinished, setQuizFinished] = useState<boolean>(
    Boolean(savedSession && savedSession.currentIndex >= savedSession.questions.length)
  );

  const sourcePool = useMemo<WordItem[]>(() => {
    return ALL_JLPT_WORDS_DATABASE.filter((w) => w.jlpt === level);
  }, [level]);

  const byLevel = useMemo<Record<string, WordItem[]>>(() => {
    return {
      N5: ALL_JLPT_WORDS_DATABASE.filter((w) => w.jlpt === 'N5'),
      N4: ALL_JLPT_WORDS_DATABASE.filter((w) => w.jlpt === 'N4'),
      N3: ALL_JLPT_WORDS_DATABASE.filter((w) => w.jlpt === 'N3'),
    };
  }, []);

  const buildQuestions = useCallback(
    (itemsPool: WordItem[], ignoreLearned = false) => {
      const learnedSet = new Set(profileStore.getLearnedList(profileId, 'words'));
      const alreadyMastered = ignoreLearned
        ? []
        : itemsPool.filter((w) => learnedSet.has(w.word)).map((w) => w.word);
      const targetPool = ignoreLearned
        ? itemsPool
        : itemsPool.filter((w) => !learnedSet.has(w.word));

      const shuffled = [...targetPool];

      const items: WordQuestionItem[] = shuffled.map((item) => {
        const mode: 'word-to-meaning' | 'meaning-to-word' = 'word-to-meaning';

        const levelPool = byLevel[item.jlpt] || ALL_JLPT_WORDS_DATABASE;
        const samePosAndLevel = levelPool.filter(
          (w) =>
            w.word !== item.word &&
            w.meaning !== item.meaning &&
            item.pos &&
            w.pos === item.pos
        );
        const sameLevel = levelPool.filter(
          (w) => w.word !== item.word && w.meaning !== item.meaning
        );

        const distractorSource =
          samePosAndLevel.length >= 3
            ? samePosAndLevel
            : sameLevel.length >= 3
              ? sameLevel
              : ALL_JLPT_WORDS_DATABASE.filter(
                  (w) => w.word !== item.word && w.meaning !== item.meaning
                );

        const pickedDistractors = [...distractorSource]
          .sort(() => 0.5 - Math.random())
          .slice(0, 3);

        const correctAnswer = mode === 'word-to-meaning' ? item.meaning : item.word;
        const distractorValues = pickedDistractors.map((d) =>
          mode === 'word-to-meaning' ? d.meaning : d.word
        );
        const options = Array.from(new Set([correctAnswer, ...distractorValues])).sort(
          () => 0.5 - Math.random()
        );

        return {
          item,
          word: item.word,
          reading: item.reading,
          romaji: item.romaji,
          meaning: item.meaning,
          jlpt: item.jlpt,
          pos: item.pos,
          mode,
          correctAnswer,
          options,
        };
      });

      setQuestions(items);
      setInitialTotal(itemsPool.length);
      setMasteredKeys(alreadyMastered);
      setRepeatCounts({});
      setMissedItems([]);
      setCurrentIndex(0);
      setIsAnswered(false);
      setQuizFinished(items.length === 0 && itemsPool.length > 0);
    },
    [byLevel, direction, profileId]
  );

  const generateQuestions = useCallback(() => {
    buildQuestions(sourcePool);
  }, [buildQuestions, sourcePool]);

  useEffect(() => {
    if (skipNextGenerateRef.current) {
      skipNextGenerateRef.current = false;
      return;
    }
    generateQuestions();
  }, [generateQuestions]);

  // Persist progress per profile
  useEffect(() => {
    if (questions.length === 0) return;
    profileStore.saveQuizState<WordQuestionItem, WordItem>(profileId, 'words', {
      filter: level,
      direction,
      questions,
      initialTotal,
      masteredKeys,
      repeatCounts,
      missedItems,
      currentIndex: quizFinished ? questions.length : currentIndex,
    });
  }, [
    profileId,
    level,
    direction,
    questions,
    initialTotal,
    masteredKeys,
    repeatCounts,
    missedItems,
    currentIndex,
    quizFinished,
  ]);

  const currentQuestion = questions[currentIndex];
  const masteredCount = masteredKeys.length;
  const progressPercent = initialTotal > 0 ? Math.round((masteredCount / initialTotal) * 100) : 0;

  const scheduleRepeat = useCallback(
    (q: WordQuestionItem, queue: WordQuestionItem[], fromIndex: number) => {
      const remaining = queue.length - (fromIndex + 1);
      const offset = remaining >= 5 ? 6 : queue.length - fromIndex;
      const clone = [...queue];
      clone.splice(fromIndex + offset, 0, {
        ...q,
        options: [...q.options].sort(() => 0.5 - Math.random()),
      });
      return clone;
    },
    []
  );

  const advanceOrFinish = useCallback((nextLen: number, idx: number) => {
    window.scrollTo(0, 0);
    if (idx + 1 >= nextLen) {
      setQuizFinished(true);
      audio.playFanfare();
      confetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } });
    } else {
      setCurrentIndex(idx + 1);
      setIsAnswered(false);
      setTypedResult(null);
    }
  }, []);

  const handleRateHard = useCallback(() => {
    if (!currentQuestion) return;
    audio.playClick();
    setRepeatCounts((prev) => ({ ...prev, [currentQuestion.word]: 3 }));
    setMissedItems((prev) => {
      if (prev.some((m) => m.word === currentQuestion.word)) return prev;
      return [...prev, currentQuestion.item];
    });
    const updated = scheduleRepeat(currentQuestion, questions, currentIndex);
    setQuestions(updated);
    advanceOrFinish(updated.length, currentIndex);
  }, [currentQuestion, questions, currentIndex, scheduleRepeat, advanceOrFinish]);

  const handleRateEasy = useCallback(() => {
    if (!currentQuestion) return;
    audio.playClick();
    const remainingRepeats = repeatCounts[currentQuestion.word] || 0;

    if (remainingRepeats > 1) {
      setRepeatCounts((prev) => ({
        ...prev,
        [currentQuestion.word]: remainingRepeats - 1,
      }));
      const updated = scheduleRepeat(currentQuestion, questions, currentIndex);
      setQuestions(updated);
      advanceOrFinish(updated.length, currentIndex);
    } else {
      setRepeatCounts((prev) => {
        const next = { ...prev };
        delete next[currentQuestion.word];
        return next;
      });
      setMasteredKeys((prev) =>
        prev.includes(currentQuestion.word) ? prev : [...prev, currentQuestion.word]
      );
      profileStore.markItemLearned(profileId, 'words', currentQuestion.word);
      onAddXp(12);
      advanceOrFinish(questions.length, currentIndex);
    }
  }, [currentQuestion, repeatCounts, questions, currentIndex, scheduleRepeat, advanceOrFinish, onAddXp, profileId]);

  const handleRevealCard = useCallback(() => {
    if (isAnswered || !currentQuestion) return;
    audio.playClick();
    setTypedResult(null);
    setIsAnswered(true);
    audio.speak(currentQuestion.reading || currentQuestion.word);
  }, [isAnswered, currentQuestion]);

  const handleSubmitTyped = useCallback(
    (isCorrect: boolean, typed: string) => {
      if (isAnswered || !currentQuestion) return;
      if (isCorrect) audio.playCorrect();
      else audio.playWrong();
      setTypedResult({ typed, isCorrect });
      setIsAnswered(true);
      audio.speak(currentQuestion.reading || currentQuestion.word);
    },
    [isAnswered, currentQuestion]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (quizFinished || !currentQuestion) return;
      const tag = (document.activeElement?.tagName || '').toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (!isAnswered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleRevealCard();
      } else if (isAnswered) {
        if (typedResult && !typedResult.isCorrect) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleRateHard();
          }
          return;
        }
        if (e.key === 'Enter' || e.key === ' ' || e.key.toLowerCase() === 'e') {
          e.preventDefault();
          handleRateEasy();
        } else if (e.key.toLowerCase() === 'h') {
          e.preventDefault();
          handleRateHard();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    quizFinished,
    currentQuestion,
    isAnswered,
    typedResult,
    handleRevealCard,
    handleRateEasy,
    handleRateHard,
  ]);

  const surfaceClass =
    theme === 'dark'
      ? 'bg-[#17171C] border-slate-800 text-white'
      : 'bg-white border-slate-200/80 text-[#1A1A1F] shadow-sm';

  const pillInactive =
    theme === 'dark'
      ? 'bg-[#0E0E12] text-slate-300 border-slate-800 hover:border-slate-700'
      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300';

  const currentRepeatsLeft = currentQuestion ? repeatCounts[currentQuestion.word] || 0 : 0;

  return (
    <div className="space-y-3">
      {/* Header & Filters */}
      <div className={`rounded-2xl border p-3 sm:p-4 ${surfaceClass}`}>
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex items-center gap-2.5">
            <h1 className="text-lg sm:text-xl font-extrabold font-heading tracking-tight truncate">
              Words Cards
            </h1>
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF5E3A]/10 text-[#FF5E3A]">
              <Sparkles className="w-3 h-3" />
              {sourcePool.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                audio.playClick();
                setShowFurigana((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                showFurigana
                  ? 'bg-[#FF5E3A]/15 text-[#FF5E3A] border-[#FF5E3A]/40'
                  : pillInactive
              }`}
              title={showFurigana ? 'Hide Kanji & Romaji' : 'Show Kanji & Romaji'}
            >
              {showFurigana ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{showFurigana ? 'Hide Hint' : 'Show Hint'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audio.playClick();
                if (viewMode === 'builder') {
                  const arr = [...sourcePool];
                  for (let i = arr.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [arr[i], arr[j]] = [arr[j], arr[i]];
                  }
                  setShuffledBuilderWords(arr);
                  setBuilderResetKey((k) => k + 1);
                } else {
                  setTypedResult(null);
                  setIsAnswered(false);
                  setQuestions((prev) => {
                    if (prev.length <= currentIndex + 1) return prev;
                    const head = prev.slice(0, currentIndex);
                    const tail = [...prev.slice(currentIndex)];
                    for (let i = tail.length - 1; i > 0; i--) {
                      const j = Math.floor(Math.random() * (i + 1));
                      [tail[i], tail[j]] = [tail[j], tail[i]];
                    }
                    return [...head, ...tail];
                  });
                }
              }}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A] hover:text-white transition cursor-pointer"
              title="Shuffle Cards"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Shuffle</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audio.playClick();
                if (viewMode === 'builder') {
                  setShuffledBuilderWords(null);
                  setBuilderResetKey((k) => k + 1);
                }
                setTypedResult(null);
                profileStore.unmarkItemsLearned(
                  profileId,
                  'words',
                  sourcePool.map((item) => item.word)
                );
                buildQuestions(sourcePool, true);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A] hover:text-white transition cursor-pointer"
              title="Restart Cards"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Restart</span>
            </button>
          </div>
        </div>

        <div
          className="mt-2.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <FilterDropdown<'quiz' | 'builder'>
              value={viewMode}
              onChange={setViewMode}
              theme={theme}
              ariaLabel="Words View Mode"
              prefixLabel="View"
              options={[
                { value: 'quiz', label: 'Quiz Cards' },
                { value: 'builder', label: 'Kanji Builder' },
              ]}
            />
            <FilterDropdown<LevelFilter>
              value={level}
              onChange={setLevel}
              theme={theme}
              ariaLabel="Words JLPT Level Filter"
              prefixLabel="Level"
              options={[
                { value: 'N5', label: `JLPT N5 (${byLevel.N5.length})` },
                { value: 'N4', label: `JLPT N4 (${byLevel.N4.length})` },
                { value: 'N3', label: `JLPT N3 (${byLevel.N3.length})` },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Kanji Builder OR Quiz Card */}
      {viewMode === 'builder' ? (
        <KanjiBuilderView
          words={shuffledBuilderWords || sourcePool}
          theme={theme}
          profileId={profileId}
          level={level}
          orderResetKey={builderResetKey}
          onWordMastered={(word) => profileStore.markItemLearned(profileId, 'words', word)}
          onAddXp={onAddXp}
        />
      ) : quizFinished ? (
        <div className={`rounded-3xl border p-8 sm:p-10 text-center space-y-6 ${surfaceClass}`}>
          <div className="w-16 h-16 rounded-2xl bg-[#FF5E3A]/15 text-[#FF5E3A] flex items-center justify-center mx-auto">
            <Check className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading">
              Words Cards Complete!
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              You mastered all {initialTotal} vocabulary words!
            </p>
          </div>
          <div className="flex justify-center gap-4 text-sm font-bold">
            <div className="px-4 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              +{initialTotal * 12} XP Earned
            </div>
          </div>

          {missedItems.length > 0 && (
            <div className="max-w-lg mx-auto pt-2 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Marked Hard / Missed ({missedItems.length})
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {missedItems.map((m) => (
                  <button
                    key={m.word}
                    type="button"
                    onClick={() => audio.speak(m.reading || m.word)}
                    className={`px-3 py-1.5 rounded-xl border text-sm font-bold font-jp flex items-center gap-1.5 transition cursor-pointer hover:border-[#FF5E3A] ${pillInactive}`}
                    title="Click to hear pronunciation"
                  >
                    <span>{m.word}</span>
                    <span className="text-xs font-sans text-[#FF5E3A]">({m.meaning})</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3">
            {missedItems.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  audio.playClick();
                  buildQuestions(missedItems, true);
                }}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl border font-bold text-sm transition cursor-pointer ${pillInactive}`}
              >
                Practice Missed ({missedItems.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                audio.playClick();
                buildQuestions(sourcePool, true);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF5E3A] hover:bg-[#E84E29] text-white font-bold text-sm shadow-md shadow-orange-500/20 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Practice All Again
            </button>
            <button
              type="button"
              onClick={() => {
                audio.playClick();
                profileStore.clearLearnedList(profileId, 'words');
                generateQuestions();
              }}
              className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border font-bold text-sm transition cursor-pointer ${pillInactive}`}
            >
              Reset Learned
            </button>
          </div>
        </div>
      ) : currentQuestion ? (
        <div className={`rounded-2xl sm:rounded-3xl border p-4 sm:p-5 space-y-3.5 sm:space-y-4 ${surfaceClass}`}>
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span>
                Mastered {masteredCount} of {initialTotal}
              </span>
              <div className="flex items-center gap-3">
                {currentRepeatsLeft > 0 && (
                  <span className="text-purple-500 dark:text-purple-400 font-bold">
                    {currentRepeatsLeft} repeat{currentRepeatsLeft > 1 ? 's' : ''} left
                  </span>
                )}
                <span>{progressPercent}%</span>
              </div>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-[#FF5E3A] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Prompt */}
          <div className="text-center py-1 space-y-2">
            {currentRepeatsLeft > 0 && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400">
                <RotateCcw className="w-3.5 h-3.5" />
                <span>
                  Review Queue • {currentRepeatsLeft} repeat{currentRepeatsLeft > 1 ? 's' : ''} left
                </span>
              </div>
            )}
            <div className="inline-flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FF5E3A]/10 text-[#FF5E3A]">
                {currentQuestion.jlpt}
              </span>
              {currentQuestion.pos && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-500/10 text-slate-500 dark:text-slate-400">
                  {currentQuestion.pos}
                </span>
              )}
            </div>

            <div className="flex flex-col items-center gap-2">
              {currentQuestion.mode === 'word-to-meaning' ? (
                <>
                  <div
                    className={`py-2 px-4 text-[7rem] sm:text-[9rem] font-normal font-jp select-none max-w-full break-words leading-tight ${
                      theme === 'dark' ? 'text-white' : 'text-[#1A1A1F]'
                    }`}
                  >
                    {currentQuestion.reading || currentQuestion.word}
                  </div>
                  {showFurigana && (
                    <p className="text-sm sm:text-base font-semibold text-[#FF5E3A] font-jp">
                      {currentQuestion.word !== currentQuestion.reading
                        ? `${currentQuestion.word} (${currentQuestion.romaji})`
                        : currentQuestion.romaji}
                    </p>
                  )}
                </>
              ) : (
                <div
                  className={`px-5 py-4 sm:px-8 sm:py-6 rounded-3xl border-2 text-xl sm:text-3xl font-extrabold font-heading select-none w-full max-w-md break-words ${
                    theme === 'dark'
                      ? 'bg-[#0E0E12] border-slate-800 text-white'
                      : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F]'
                  }`}
                >
                  {currentQuestion.meaning}
                </div>
              )}

              <button
                type="button"
                onClick={() => audio.speak(currentQuestion.reading || currentQuestion.word)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A]/20 transition cursor-pointer mt-1"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Listen
              </button>

              <WordKanjiChips
                word={currentQuestion.word}
                theme={theme}
                meaningFallback={currentQuestion.meaning}
              />
            </div>
          </div>

          {/* Flashcard Type / Recall Flow */}
          {!isAnswered ? (
            <TypeAnswerBox
              resetKey={`${currentIndex}-${currentQuestion.word}`}
              placeholder="Type meaning or reading (romaji)..."
              acceptedAnswers={[
                currentQuestion.meaning,
                currentQuestion.romaji,
                currentQuestion.reading,
              ]}
              theme={theme}
              onSubmitAnswer={handleSubmitTyped}
              onReveal={handleRevealCard}
            />
          ) : (
            <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 space-y-3">
              <div
                className={`w-full rounded-2xl border p-4 text-center space-y-2 ${
                  theme === 'dark'
                    ? 'bg-[#0E0E12] border-slate-800'
                    : 'bg-[#FAF7F5] border-slate-200'
                }`}
              >
                {typedResult && (
                  <div
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      typedResult.isCorrect
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {typedResult.isCorrect
                      ? `Correct! You typed "${typedResult.typed}"`
                      : `You typed "${typedResult.typed}"`}
                  </div>
                )}
                <div className="text-xs font-bold uppercase tracking-wider text-[#FF5E3A]">
                  Answer
                </div>
                <div className="text-2xl sm:text-3xl font-black font-jp">
                  {currentQuestion.mode === 'word-to-meaning'
                    ? currentQuestion.meaning
                    : currentQuestion.word}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-jp">
                  {currentQuestion.word} · {currentQuestion.reading} ({currentQuestion.romaji})
                </div>
                {(() => {
                  const sentences = getSimpleWordSentences(currentQuestion.item);
                  return <SentenceSpeakPractice sentences={sentences} theme={theme} />;
                })()}
              </div>

              <CardRepeatActions
                typedResult={typedResult}
                currentRepeatsLeft={currentRepeatsLeft}
                onRateHard={handleRateHard}
                onRateEasy={handleRateEasy}
              />
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};
