import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  Eye,
  EyeOff,
  SlidersHorizontal,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  ALL_NIKKI_WORDS,
  NIKKI_DAYS,
  NIKKI_STORIES,
  NikkiWordItem,
  getNikkiRomaji,
  getRelatedSentencesForWord,
} from '../data/nikkiWordsData';
import audio from '../utils/audio';
import { profileStore } from '../utils/profileStore';
import { speechRecognizer, compareJapaneseSpeech } from '../utils/speechRecognition';

interface NikkiQuizViewProps {
  theme: 'dark' | 'light';
  profileId: string;
  onAddXp: (xp: number) => void;
}

type DayFilter = 'ALL' | 1 | 2 | 3 | 4;
type QuizDirection = 'word-to-meaning' | 'meaning-to-word' | 'mixed';

interface NikkiQuestionItem {
  item: NikkiWordItem;
  word: string;
  reading: string;
  romaji: string;
  meaning: string;
  day: number;
  classNumber: number;
  sentence?: string;
  sentenceEn?: string;
  mode: 'word-to-meaning' | 'meaning-to-word';
  correctAnswer: string;
  options: string[];
}

export const NikkiQuizView: React.FC<NikkiQuizViewProps> = ({
  theme,
  profileId,
  onAddXp,
}) => {
  const savedSession = React.useMemo(
    () => profileStore.loadQuizState<NikkiQuestionItem, NikkiWordItem>(profileId, 'nikki'),
    [profileId]
  );
  const skipNextGenerateRef = React.useRef<boolean>(Boolean(savedSession));

  const [dayFilter, setDayFilter] = useState<DayFilter>(() => {
    const f = savedSession?.filter;
    if (f === '1' || f === '2' || f === '3' || f === '4') return Number(f) as DayFilter;
    return 'ALL';
  });
  const direction: QuizDirection = 'word-to-meaning';
  const [showFurigana, setShowFurigana] = useState<boolean>(true);
  const [autoPlayAudio, setAutoPlayAudio] = useState<boolean>(false);
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);

  const [questions, setQuestions] = useState<NikkiQuestionItem[]>(savedSession?.questions || []);
  const [initialTotal, setInitialTotal] = useState<number>(savedSession?.initialTotal || 0);
  const [masteredKeys, setMasteredKeys] = useState<string[]>(savedSession?.masteredKeys || []);
  const [repeatCounts, setRepeatCounts] = useState<Record<string, number>>(
    savedSession?.repeatCounts || {}
  );
  const [missedItems, setMissedItems] = useState<NikkiWordItem[]>(
    savedSession?.missedItems || []
  );
  const [currentIndex, setCurrentIndex] = useState<number>(savedSession?.currentIndex || 0);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [quizFinished, setQuizFinished] = useState<boolean>(
    Boolean(savedSession && savedSession.currentIndex >= savedSession.questions.length)
  );

  // Practice mode: 'words' (Quiz + N related sentences speaking gate) | 'stories' (Story-by-Story reading)
  const [practiceTab, setPracticeTab] = useState<'words' | 'stories'>('words');

  // Word -> Related Sentences speaking gate state
  const [sentenceIdx, setSentenceIdx] = useState<number>(0);
  const [passedSentences, setPassedSentences] = useState<number[]>([]);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [spokenText, setSpokenText] = useState<string>('');
  const [speechFeedback, setSpeechFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Story-by-story reading state
  const [selectedStoryId, setSelectedStoryId] = useState<string>(NIKKI_STORIES[0]?.id || '');
  const [storyLineIdx, setStoryLineIdx] = useState<number>(0);
  const [passedStoryLines, setPassedStoryLines] = useState<Record<string, number[]>>({});
  const [completedStories, setCompletedStories] = useState<string[]>([]);
  const [storyListening, setStoryListening] = useState<boolean>(false);
  const [storySpokenText, setStorySpokenText] = useState<string>('');
  const [storyFeedback, setStoryFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const sourcePool = useMemo<NikkiWordItem[]>(() => {
    if (dayFilter === 'ALL') return ALL_NIKKI_WORDS;
    return ALL_NIKKI_WORDS.filter((w) => w.day === dayFilter);
  }, [dayFilter]);

  const buildQuestions = useCallback(
    (itemsPool: NikkiWordItem[], ignoreLearned = false) => {
      const learnedSet = new Set(profileStore.getLearnedList(profileId, 'nikki'));
      const alreadyMastered = ignoreLearned
        ? []
        : itemsPool.filter((w) => learnedSet.has(w.word)).map((w) => w.word);
      const targetPool = ignoreLearned
        ? itemsPool
        : itemsPool.filter((w) => !learnedSet.has(w.word));

      const shuffled = [...targetPool].sort(() => 0.5 - Math.random());

      const items: NikkiQuestionItem[] = shuffled.map((item) => {
        const mode: 'word-to-meaning' | 'meaning-to-word' = 'word-to-meaning';

        const sameDayPool = ALL_NIKKI_WORDS.filter(
          (w) => w.day === item.day && w.word !== item.word && w.meaning !== item.meaning
        );
        const distractorSource =
          sameDayPool.length >= 3
            ? sameDayPool
            : ALL_NIKKI_WORDS.filter(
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
          day: item.day,
          classNumber: item.classNumber,
          sentence: item.sentence,
          sentenceEn: item.sentenceEn,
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
    [direction, profileId]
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
    profileStore.saveQuizState<NikkiQuestionItem, NikkiWordItem>(profileId, 'nikki', {
      filter: String(dayFilter),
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
    dayFilter,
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

  const relatedSentences = useMemo(() => {
    if (!currentQuestion) return [];
    return getRelatedSentencesForWord(currentQuestion.item);
  }, [currentQuestion]);

  const totalSentences = relatedSentences.length;
  const allSentencesPassed = totalSentences === 0 || passedSentences.length >= totalSentences;

  const filteredStories = useMemo(() => {
    if (dayFilter === 'ALL') return NIKKI_STORIES;
    return NIKKI_STORIES.filter((s) => s.day === dayFilter);
  }, [dayFilter]);

  const activeStory = useMemo(() => {
    return filteredStories.find((s) => s.id === selectedStoryId) || filteredStories[0];
  }, [filteredStories, selectedStoryId]);

  const resetSentenceGate = useCallback(() => {
    speechRecognizer.stopListening();
    setIsListening(false);
    setSentenceIdx(0);
    setPassedSentences([]);
    setSpokenText('');
    setSpeechFeedback(null);
  }, []);

  useEffect(() => {
    return () => {
      speechRecognizer.stopListening();
    };
  }, []);

  useEffect(() => {
    resetSentenceGate();
  }, [currentIndex, questions, resetSentenceGate]);

  const markSentencePassed = useCallback(
    (idx: number) => {
      setPassedSentences((prev) => {
        const next = prev.includes(idx) ? prev : [...prev, idx];
        if (next.length < totalSentences) {
          const nextUnpassed = relatedSentences.findIndex((_, i) => !next.includes(i));
          if (nextUnpassed !== -1) {
            setSentenceIdx(nextUnpassed);
            setSpokenText('');
            setSpeechFeedback(null);
          }
        }
        return next;
      });
    },
    [totalSentences, relatedSentences]
  );

  const toggleWordSentenceSpeak = useCallback(
    (targetJa: string, idx: number) => {
      if (isListening) {
        speechRecognizer.stopListening();
        setIsListening(false);
        return;
      }
      if (!speechRecognizer.isSupported()) {
        setSpeechFeedback({
          ok: false,
          msg: 'Speech recognition requires Chrome or Safari. Use "Mark Spoken" below.',
        });
        return;
      }
      setSpokenText('');
      setSpeechFeedback(null);
      setIsListening(true);
      let settled = false;

      speechRecognizer.startListening({
        lang: 'ja-JP',
        interimResults: true,
        onResult: (res) => {
          if (settled) return;
          setSpokenText(res.transcript);
          const match = compareJapaneseSpeech(res.transcript, targetJa);
          if (match.isMatch) {
            settled = true;
            speechRecognizer.stopListening();
            setIsListening(false);
            audio.playCorrect();
            setSpeechFeedback({ ok: true, msg: 'Correct pronunciation!' });
            markSentencePassed(idx);
          } else if (res.isFinal) {
            audio.playWrong();
            setSpeechFeedback({
              ok: false,
              msg: `Heard "${res.transcript}" — try again or listen first.`,
            });
          }
        },
        onError: (err) => {
          setIsListening(false);
          setSpeechFeedback({
            ok: false,
            msg: `Mic error (${err}). Use "Mark Spoken" if unavailable.`,
          });
        },
        onEnd: () => {
          setIsListening(false);
        },
      });
    },
    [isListening, markSentencePassed]
  );

  const markStoryLinePassed = useCallback(
    (storyId: string, lineIdx: number, totalLines: number) => {
      setPassedStoryLines((prev) => {
        const existing = prev[storyId] || [];
        const nextLines = existing.includes(lineIdx) ? existing : [...existing, lineIdx];
        if (nextLines.length >= totalLines && !completedStories.includes(storyId)) {
          setCompletedStories((c) => [...c, storyId]);
          onAddXp(15);
          audio.playFanfare();
        }
        return { ...prev, [storyId]: nextLines };
      });
      if (lineIdx + 1 < totalLines) {
        setStoryLineIdx(lineIdx + 1);
        setStorySpokenText('');
        setStoryFeedback(null);
      }
    },
    [completedStories, onAddXp]
  );

  const toggleStoryLineSpeak = useCallback(
    (targetJa: string, storyId: string, lineIdx: number, totalLines: number) => {
      if (storyListening) {
        speechRecognizer.stopListening();
        setStoryListening(false);
        return;
      }
      if (!speechRecognizer.isSupported()) {
        setStoryFeedback({
          ok: false,
          msg: 'Speech recognition requires Chrome or Safari. Use "Mark Spoken" below.',
        });
        return;
      }
      setStorySpokenText('');
      setStoryFeedback(null);
      setStoryListening(true);
      let settled = false;

      speechRecognizer.startListening({
        lang: 'ja-JP',
        interimResults: true,
        onResult: (res) => {
          if (settled) return;
          setStorySpokenText(res.transcript);
          const match = compareJapaneseSpeech(res.transcript, targetJa);
          if (match.isMatch) {
            settled = true;
            speechRecognizer.stopListening();
            setStoryListening(false);
            audio.playCorrect();
            setStoryFeedback({ ok: true, msg: 'Line passed!' });
            markStoryLinePassed(storyId, lineIdx, totalLines);
          } else if (res.isFinal) {
            audio.playWrong();
            setStoryFeedback({
              ok: false,
              msg: `Heard "${res.transcript}" — try again.`,
            });
          }
        },
        onError: (err) => {
          setStoryListening(false);
          setStoryFeedback({
            ok: false,
            msg: `Mic error (${err}). Use "Mark Spoken" if unavailable.`,
          });
        },
        onEnd: () => {
          setStoryListening(false);
        },
      });
    },
    [storyListening, markStoryLinePassed]
  );

  useEffect(() => {
    if (autoPlayAudio && currentQuestion && !quizFinished && !isAnswered) {
      audio.speak(currentQuestion.reading || currentQuestion.word);
    }
  }, [autoPlayAudio, currentQuestion, quizFinished, isAnswered]);

  const scheduleRepeat = useCallback(
    (q: NikkiQuestionItem, queue: NikkiQuestionItem[], fromIndex: number) => {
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
    if (idx + 1 >= nextLen) {
      setQuizFinished(true);
      audio.playFanfare();
      confetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } });
    } else {
      setCurrentIndex(idx + 1);
      setIsAnswered(false);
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
      profileStore.markItemLearned(profileId, 'nikki', currentQuestion.word);
      onAddXp(12);
      advanceOrFinish(questions.length, currentIndex);
    }
  }, [currentQuestion, repeatCounts, questions, currentIndex, scheduleRepeat, advanceOrFinish, onAddXp, profileId]);

  const handlePrevious = useCallback(() => {
    if (currentIndex <= 0) return;
    audio.playClick();
    setCurrentIndex((prev) => prev - 1);
    setIsAnswered(false);
  }, [currentIndex]);

  const handleRevealCard = useCallback(() => {
    if (isAnswered || !currentQuestion) return;
    audio.playClick();
    setIsAnswered(true);
    audio.speak(currentQuestion.reading || currentQuestion.word);
  }, [isAnswered, currentQuestion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (practiceTab !== 'words' || quizFinished || !currentQuestion) return;
      if (!isAnswered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleRevealCard();
      } else if (isAnswered && allSentencesPassed) {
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
    practiceTab,
    quizFinished,
    currentQuestion,
    isAnswered,
    allSentencesPassed,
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
              Nikki Cards
            </h1>
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF5E3A]/10 text-[#FF5E3A]">
              <Sparkles className="w-3 h-3" />
              {sourcePool.length} (10/day)
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                audio.playClick();
                setAutoPlayAudio((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                autoPlayAudio
                  ? 'bg-[#FF5E3A]/15 text-[#FF5E3A] border-[#FF5E3A]/40'
                  : pillInactive
              }`}
              title="Automatically pronounce each word"
            >
              {autoPlayAudio ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="sm:hidden">Auto</span>
              <span className="hidden sm:inline">Auto Audio</span>
            </button>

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
              title={showFurigana ? 'Hide Reading' : 'Show Reading'}
            >
              {showFurigana ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{showFurigana ? 'Hide Reading' : 'Show Reading'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audio.playClick();
                setFiltersOpen((prev) => !prev);
              }}
              className={`sm:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                filtersOpen
                  ? 'bg-[#FF5E3A]/15 text-[#FF5E3A] border-[#FF5E3A]/40'
                  : pillInactive
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audio.playClick();
                generateQuestions();
              }}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A] hover:text-white transition cursor-pointer"
              title="Restart Quiz"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Restart</span>
            </button>
          </div>
        </div>

        {/* Always-visible Practice Mode & Day Selector */}
        <div className="mt-2.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center p-0.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-[#0E0E12]">
            <button
              type="button"
              onClick={() => {
                audio.playClick();
                speechRecognizer.stopListening();
                setStoryListening(false);
                setPracticeTab('words');
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                practiceTab === 'words'
                  ? 'bg-[#FF5E3A] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#FF5E3A]'
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
              Word + Speak ({sourcePool.length})
            </button>
            <button
              type="button"
              onClick={() => {
                audio.playClick();
                speechRecognizer.stopListening();
                setIsListening(false);
                setPracticeTab('stories');
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                practiceTab === 'stories'
                  ? 'bg-[#FF5E3A] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#FF5E3A]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Story Reading ({filteredStories.length})
            </button>
          </div>

          {/* Day Filter (Always visible) */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                audio.playClick();
                setDayFilter('ALL');
              }}
              className={`px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold border transition cursor-pointer ${
                dayFilter === 'ALL'
                  ? 'bg-[#FF5E3A] text-white border-[#FF5E3A]'
                  : pillInactive
              }`}
            >
              All Days ({ALL_NIKKI_WORDS.length})
            </button>
            {NIKKI_DAYS.map((d) => (
              <button
                key={d.day}
                type="button"
                onClick={() => {
                  audio.playClick();
                  setDayFilter(d.day as DayFilter);
                }}
                className={`px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold border transition cursor-pointer ${
                  dayFilter === d.day
                    ? 'bg-[#FF5E3A] text-white border-[#FF5E3A]'
                    : pillInactive
                }`}
                title={d.title}
              >
                Day {d.day} ({d.classNumber})
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Story-by-Story Reading Practice */}
      {practiceTab === 'stories' ? (
        activeStory ? (
          (() => {
            const storyLinesDone = passedStoryLines[activeStory.id] || [];
            const activeLine = activeStory.lines[storyLineIdx] || activeStory.lines[0];
            const activeStoryIndex = filteredStories.findIndex((s) => s.id === activeStory.id);
            const storyPct = Math.round(
              (storyLinesDone.length / Math.max(1, activeStory.lines.length)) * 100
            );
            return (
              <div className={`rounded-2xl sm:rounded-3xl border p-4 sm:p-5 space-y-4 ${surfaceClass}`}>
                {/* Story Selector Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                  {filteredStories.map((story, idx) => {
                    const doneCount = (passedStoryLines[story.id] || []).length;
                    const isDone = doneCount >= story.lines.length;
                    const isActive = story.id === activeStory.id;
                    return (
                      <button
                        key={story.id}
                        type="button"
                        onClick={() => {
                          audio.playClick();
                          speechRecognizer.stopListening();
                          setStoryListening(false);
                          setSelectedStoryId(story.id);
                          setStoryLineIdx(0);
                          setStorySpokenText('');
                          setStoryFeedback(null);
                        }}
                        className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          isActive
                            ? 'bg-[#FF5E3A] text-white border-[#FF5E3A]'
                            : isDone
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                            : pillInactive
                        }`}
                      >
                        {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                        <span>
                          #{idx + 1} Day {story.day}: {story.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Story Header + Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF5E3A]/10 text-[#FF5E3A]">
                        Day {activeStory.day} · Class {activeStory.classNumber}
                      </span>
                      <h2 className="text-base sm:text-lg font-extrabold font-heading mt-1">
                        {activeStory.title}
                      </h2>
                    </div>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {storyLinesDone.length}/{activeStory.lines.length} lines spoken ({storyPct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-[#FF5E3A] rounded-full transition-all duration-300"
                      style={{ width: `${storyPct}%` }}
                    />
                  </div>
                </div>

                {/* All Lines in Story (click any line to practice) */}
                <div className="space-y-2">
                  {activeStory.lines.map((line, idx) => {
                    const isCurrent = idx === storyLineIdx;
                    const isLinePassed = storyLinesDone.includes(idx);
                    return (
                      <div
                        key={idx}
                        onClick={() => {
                          speechRecognizer.stopListening();
                          setStoryListening(false);
                          setStoryLineIdx(idx);
                          setStorySpokenText('');
                          setStoryFeedback(null);
                        }}
                        className={`flex items-center justify-between gap-3 p-3 rounded-2xl border transition cursor-pointer ${
                          isCurrent
                            ? 'border-[#FF5E3A] bg-[#FF5E3A]/8'
                            : isLinePassed
                            ? 'border-emerald-500/30 bg-emerald-500/5'
                            : theme === 'dark'
                            ? 'border-slate-800 bg-[#0E0E12] hover:border-slate-700'
                            : 'border-slate-200 bg-[#FAF7F5] hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span
                            className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                              isLinePassed
                                ? 'bg-emerald-500 text-white'
                                : isCurrent
                                ? 'bg-[#FF5E3A] text-white'
                                : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                            }`}
                          >
                            {isLinePassed ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="font-jp font-bold text-sm sm:text-base break-words">
                              {line.ja}
                            </p>
                            <p className="text-xs font-semibold text-[#FF5E3A] mt-0.5">
                              {getNikkiRomaji(line.ja)}
                            </p>
                            {line.en && (
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                {line.en}
                              </p>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            audio.speak(line.ja);
                          }}
                          className="p-2 rounded-xl bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A]/20 transition shrink-0 cursor-pointer"
                          title="Listen to line"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Active Line Speaking Controls */}
                {activeLine && (
                  <div
                    className={`p-3.5 rounded-2xl border space-y-2.5 ${
                      theme === 'dark'
                        ? 'bg-[#0E0E12] border-slate-800'
                        : 'bg-[#FAF7F5] border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#FF5E3A]">
                        Speak Line {storyLineIdx + 1} of {activeStory.lines.length}
                      </span>
                      <div className="flex items-center gap-2 flex-wrap">
                        <button
                          type="button"
                          onClick={() => audio.speak(activeLine.ja)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer ${pillInactive}`}
                        >
                          <Volume2 className="w-3.5 h-3.5 text-[#FF5E3A]" />
                          Listen
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            toggleStoryLineSpeak(
                              activeLine.ja,
                              activeStory.id,
                              storyLineIdx,
                              activeStory.lines.length
                            )
                          }
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                            storyListening
                              ? 'bg-rose-500 text-white animate-pulse'
                              : 'bg-[#FF5E3A] hover:bg-[#E84E29] text-white'
                          }`}
                        >
                          {storyListening ? (
                            <>
                              <MicOff className="w-3.5 h-3.5" />
                              Listening... (Stop)
                            </>
                          ) : (
                            <>
                              <Mic className="w-3.5 h-3.5" />
                              Speak Line
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            audio.playClick();
                            markStoryLinePassed(
                              activeStory.id,
                              storyLineIdx,
                              activeStory.lines.length
                            );
                          }}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${pillInactive}`}
                          title="Mark this line as spoken"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Mark Spoken
                        </button>
                      </div>
                    </div>

                    {(storySpokenText || storyFeedback) && (
                      <div className="text-xs space-y-0.5">
                        {storySpokenText && (
                          <p className="text-slate-500 dark:text-slate-400">
                            Heard: <span className="font-jp font-semibold">{storySpokenText}</span>
                          </p>
                        )}
                        {storyFeedback && (
                          <p
                            className={`font-bold ${
                              storyFeedback.ok
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-500 dark:text-rose-400'
                            }`}
                          >
                            {storyFeedback.msg}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Story navigation */}
                    {activeStoryIndex < filteredStories.length - 1 && (
                      <div className="flex justify-end pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            audio.playClick();
                            const nextStory = filteredStories[activeStoryIndex + 1];
                            if (nextStory) {
                              setSelectedStoryId(nextStory.id);
                              setStoryLineIdx(0);
                              setStorySpokenText('');
                              setStoryFeedback(null);
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A]/20 text-xs font-bold transition cursor-pointer"
                        >
                          Next Story
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })()
        ) : null
      ) : /* Quiz Card */
      quizFinished ? (
        <div className={`rounded-3xl border p-8 sm:p-10 text-center space-y-6 ${surfaceClass}`}>
          <div className="w-16 h-16 rounded-2xl bg-[#FF5E3A]/15 text-[#FF5E3A] flex items-center justify-center mx-auto">
            <Check className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading">
              Nikki Cards Complete!
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              You mastered all {initialTotal} Nikki class words!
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
                profileStore.clearLearnedList(profileId, 'nikki');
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
            <div className="inline-flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FF5E3A]/10 text-[#FF5E3A]">
                Day {currentQuestion.day} · Class {currentQuestion.classNumber}
              </span>
            </div>

            <div className="flex flex-col items-center gap-2">
              {currentQuestion.mode === 'word-to-meaning' ? (
                <>
                  <div
                    className={`px-5 py-3 sm:px-7 sm:py-4 rounded-3xl border-2 text-3xl sm:text-4xl font-black font-jp select-none max-w-full break-words ${
                      theme === 'dark'
                        ? 'bg-[#0E0E12] border-slate-800 text-white'
                        : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F]'
                    }`}
                  >
                    {currentQuestion.word}
                  </div>
                  {(showFurigana || isAnswered) && (
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 font-jp">
                      {currentQuestion.reading} ({currentQuestion.romaji})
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
            </div>
          </div>

          {/* Flashcard Reveal / Speaking Gate / Recall Flow */}
          {!isAnswered ? (
            <div className="max-w-lg mx-auto pt-1">
              <button
                type="button"
                onClick={handleRevealCard}
                className="w-full py-3.5 px-6 rounded-2xl bg-[#FF5E3A] hover:bg-[#E84E29] text-white font-bold text-sm sm:text-base shadow-md shadow-orange-500/20 transition cursor-pointer"
              >
                Reveal Answer
              </button>
            </div>
          ) : (
            <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 space-y-3">
              <div
                className={`max-w-lg mx-auto rounded-2xl border p-4 text-center space-y-1 ${
                  theme === 'dark'
                    ? 'bg-[#0E0E12] border-slate-800'
                    : 'bg-[#FAF7F5] border-slate-200'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#FF5E3A]">
                  Answer
                </div>
                <div className="text-2xl sm:text-3xl font-black font-jp">
                  {currentQuestion.mode === 'word-to-meaning'
                    ? currentQuestion.meaning
                    : currentQuestion.word}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-jp">
                  {currentQuestion.word} · {currentQuestion.reading} ({currentQuestion.romaji})
                </div>
              </div>

              {!allSentencesPassed ? (
                  (() => {
                    const activeSentence = relatedSentences[sentenceIdx] || relatedSentences[0];
                    return (
                      <div
                        className={`p-3.5 rounded-2xl border space-y-2.5 ${
                          theme === 'dark'
                            ? 'bg-[#0E0E12] border-slate-800'
                            : 'bg-[#FAF7F5] border-slate-200'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-[#FF5E3A]">
                              Read &amp; Speak All Related Sentences ({passedSentences.length}/
                              {totalSentences})
                            </span>
                            {activeSentence?.source && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FF5E3A]/10 text-[#FF5E3A]">
                                {activeSentence.source}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            {relatedSentences.map((_, idx) => {
                              const done = passedSentences.includes(idx);
                              const active = idx === sentenceIdx;
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => {
                                    speechRecognizer.stopListening();
                                    setIsListening(false);
                                    setSentenceIdx(idx);
                                    setSpokenText('');
                                    setSpeechFeedback(null);
                                  }}
                                  className={`w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center transition cursor-pointer ${
                                    done
                                      ? 'bg-emerald-500 text-white'
                                      : active
                                      ? 'bg-[#FF5E3A] text-white'
                                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                                  }`}
                                >
                                  {done ? <Check className="w-3 h-3" /> : idx + 1}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {activeSentence && (
                          <div className="space-y-1 text-center">
                            <p className="font-jp font-bold text-base sm:text-xl">
                              {activeSentence.ja}
                            </p>
                            {activeSentence.romaji && (
                              <p className="text-xs sm:text-sm font-semibold text-[#FF5E3A]">
                                {activeSentence.romaji}
                              </p>
                            )}
                            {activeSentence.en && (
                              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                {activeSentence.en}
                              </p>
                            )}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => activeSentence && audio.speak(activeSentence.ja)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer ${pillInactive}`}
                          >
                            <Volume2 className="w-3.5 h-3.5 text-[#FF5E3A]" />
                            Listen
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              activeSentence && toggleWordSentenceSpeak(activeSentence.ja, sentenceIdx)
                            }
                            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                              isListening
                                ? 'bg-rose-500 text-white animate-pulse'
                                : 'bg-[#FF5E3A] hover:bg-[#E84E29] text-white'
                            }`}
                          >
                            {isListening ? (
                              <>
                                <MicOff className="w-3.5 h-3.5" />
                                Listening... (Stop)
                              </>
                            ) : (
                              <>
                                <Mic className="w-3.5 h-3.5" />
                                Speak Sentence {sentenceIdx + 1} of {totalSentences}
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              audio.playClick();
                              markSentencePassed(sentenceIdx);
                            }}
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${pillInactive}`}
                            title="Mark this sentence as spoken"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Mark Spoken
                          </button>
                        </div>

                        {(spokenText || speechFeedback) && (
                          <div className="text-center text-xs space-y-0.5">
                            {spokenText && (
                              <p className="text-slate-500 dark:text-slate-400">
                                Heard: <span className="font-jp font-semibold">{spokenText}</span>
                              </p>
                            )}
                            {speechFeedback && (
                              <p
                                className={`font-bold ${
                                  speechFeedback.ok
                                    ? 'text-emerald-600 dark:text-emerald-400'
                                    : 'text-rose-500 dark:text-rose-400'
                                }`}
                              >
                                {speechFeedback.msg}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })()
                ) : (
                  <>
                    {totalSentences > 0 && (
                      <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          All {totalSentences} related sentence{totalSentences > 1 ? 's' : ''} spoken
                        </span>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold">
                        Rate recall to continue:
                      </span>
                      {currentIndex > 0 && (
                        <button
                          type="button"
                          onClick={handlePrevious}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-[#FF5E3A] transition cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          Previous Card
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={handleRateHard}
                        className="flex items-center gap-3 p-3.5 rounded-2xl border-2 border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-left transition cursor-pointer"
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0" />
                        <div>
                          <div className="text-sm font-extrabold text-rose-600 dark:text-rose-400">
                            Hard
                          </div>
                          <div className="text-[11px] text-rose-500/80 dark:text-rose-300/80">
                            Repeats 3 times
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={handleRateEasy}
                        className="flex items-center gap-3 p-3.5 rounded-2xl border-2 border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-left transition cursor-pointer"
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                        <div>
                          <div className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                            Easy
                          </div>
                          <div className="text-[11px] text-emerald-600/80 dark:text-emerald-300/80">
                            {currentRepeatsLeft > 1
                              ? `${currentRepeatsLeft - 1} repeat${currentRepeatsLeft - 1 > 1 ? 's' : ''} left`
                              : 'Mark as Learned'}
                          </div>
                        </div>
                      </button>
                    </div>
                  </>
                )}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};
