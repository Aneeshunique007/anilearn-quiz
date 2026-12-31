import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  Check,
  ChevronDown,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
  Eye,
  EyeOff,
  Lightbulb,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ALL_JLPT_KANJI_DATABASE, MasterKanjiItem } from '../data/kanjiDatabase';
import { KANJI_WORKBOOK_DAYS } from '../data/kanjiWorkbookDays';
import { getKanjiDetails } from '../data/kanjiWords';
import { KanjiDetailsData } from '../types';
import { KanjiDetailModal } from './KanjiDetailModal';
import audio from '../utils/audio';
import { profileStore } from '../utils/profileStore';
import { formatKanjiReading, getKanjiPronunciation } from '../utils/romaji';
import { getSimpleKanjiSentences } from '../utils/simpleSentences';
import { SentenceSpeakPractice } from './SentenceSpeakPractice';
import { TypeAnswerBox } from './TypeAnswerBox';
import { CardRepeatActions } from './CardRepeatActions';
import { KanjiChartGrid } from './KanjiChartGrid';
import { KanjiStudySheetView } from './KanjiStudySheetView';
import { FilterDropdown } from './FilterDropdown';
import { N5_KANJI_TIPS } from '../data/n5KanjiTips';
import { KanjiMemoryAnimation, hasKanjiMemoryAnimation } from './KanjiMemoryAnimation';

interface KanjiQuizViewProps {
  theme: 'dark' | 'light';
  profileId: string;
  onAddXp: (xp: number) => void;
}

type LevelFilter = 'N5' | 'N4' | 'N3';
type QuizDirection = 'kanji-to-meaning' | 'meaning-to-kanji' | 'mixed';

interface KanjiQuestionItem {
  item: MasterKanjiItem;
  char: string;
  meaning: string;
  jlpt: 'N5' | 'N4' | 'N3';
  onyomi: string[];
  kunyomi: string[];
  mode: 'kanji-to-meaning' | 'meaning-to-kanji';
  correctAnswer: string;
  options: string[];
}

export const KanjiQuizView: React.FC<KanjiQuizViewProps> = ({
  theme,
  profileId,
  onAddXp,
}) => {
  const savedSession = React.useMemo(
    () => profileStore.loadQuizState<KanjiQuestionItem, MasterKanjiItem>(profileId, 'kanji'),
    [profileId]
  );
  const skipNextGenerateRef = React.useRef<boolean>(Boolean(savedSession));

  const initialFilterParts = (savedSession?.filter || 'N5|ALL').split('|');
  const [level, setLevel] = useState<LevelFilter>(
    initialFilterParts[0] === 'N5' || initialFilterParts[0] === 'N4' || initialFilterParts[0] === 'N3'
      ? initialFilterParts[0]
      : 'N5'
  );
  const [selectedDay, setSelectedDay] = useState<'ALL' | number>(() => {
    const raw = initialFilterParts[1];
    if (!raw || raw === 'ALL') return 'ALL';
    const num = Number(raw);
    return Number.isFinite(num) && num >= 1 && num <= KANJI_WORKBOOK_DAYS.length ? num : 'ALL';
  });
  const direction: QuizDirection = 'kanji-to-meaning';
  const [showReadings, setShowReadings] = useState<boolean>(false);

  const [questions, setQuestions] = useState<KanjiQuestionItem[]>(savedSession?.questions || []);
  const [initialTotal, setInitialTotal] = useState<number>(savedSession?.initialTotal || 0);
  const [masteredKeys, setMasteredKeys] = useState<string[]>(savedSession?.masteredKeys || []);
  const [repeatCounts, setRepeatCounts] = useState<Record<string, number>>(
    savedSession?.repeatCounts || {}
  );
  const [missedItems, setMissedItems] = useState<MasterKanjiItem[]>(
    savedSession?.missedItems || []
  );
  const [currentIndex, setCurrentIndex] = useState<number>(savedSession?.currentIndex || 0);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [typedResult, setTypedResult] = useState<{ typed: string; isCorrect: boolean } | null>(null);
  const [quizFinished, setQuizFinished] = useState<boolean>(
    Boolean(savedSession && savedSession.currentIndex >= savedSession.questions.length)
  );

  const [detailModalOpen, setDetailModalOpen] = useState<boolean>(false);
  const [activeKanjiDetail, setActiveKanjiDetail] = useState<KanjiDetailsData | null>(null);
  const [showChart, setShowChart] = useState<boolean>(false);
  const [showVisualCards, setShowVisualCards] = useState<boolean>(true);
  const [dayDropdownOpen, setDayDropdownOpen] = useState<boolean>(false);
  const [dayLevelFilter, setDayLevelFilter] = useState<'ALL' | LevelFilter>('ALL');
  const dayDropdownRef = useRef<HTMLDivElement | null>(null);
  const [studyHeaderSlot, setStudyHeaderSlot] = useState<HTMLDivElement | null>(null);
  const [shuffledVisualItems, setShuffledVisualItems] = useState<MasterKanjiItem[] | null>(null);
  const [visualResetKey, setVisualResetKey] = useState<number>(0);

  useEffect(() => {
    setShuffledVisualItems(null);
  }, [level, selectedDay]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        dayDropdownRef.current &&
        !dayDropdownRef.current.contains(e.target as Node)
      ) {
        setDayDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const kanjiByChar = useMemo(() => {
    const map = new Map<string, MasterKanjiItem>();
    for (const k of ALL_JLPT_KANJI_DATABASE) {
      map.set(k.char, k);
    }
    return map;
  }, []);

  const sourcePool = useMemo<MasterKanjiItem[]>(() => {
    if (selectedDay !== 'ALL') {
      const dayEntry = KANJI_WORKBOOK_DAYS.find((d) => d.day === selectedDay);
      if (dayEntry) {
        const dayItems: MasterKanjiItem[] = dayEntry.kanji.map((wk, idx) => {
          const existing = kanjiByChar.get(wk.char);
          if (existing) return existing;
          return {
            id: `wb-${selectedDay}-${idx}`,
            char: wk.char,
            meaning: wk.meaning,
            onyomi: [],
            kunyomi: wk.reading ? [wk.reading] : [],
            strokes: 0,
            jlpt: wk.level,
            radical: wk.char,
            mnemonic: `Workbook Day ${selectedDay}: ${wk.word} (${wk.reading}) — ${wk.meaning}`,
            sentences: [],
          } as MasterKanjiItem;
        });
        return dayItems;
      }
    }
    return ALL_JLPT_KANJI_DATABASE.filter((k) => k.jlpt === level);
    return ALL_JLPT_KANJI_DATABASE.filter((k) => k.jlpt === level);
  }, [level, selectedDay, kanjiByChar]);

  const byLevel = useMemo<Record<'N5' | 'N4' | 'N3', MasterKanjiItem[]>>(() => {
    return {
      N5: ALL_JLPT_KANJI_DATABASE.filter((k) => k.jlpt === 'N5'),
      N4: ALL_JLPT_KANJI_DATABASE.filter((k) => k.jlpt === 'N4'),
      N3: ALL_JLPT_KANJI_DATABASE.filter((k) => k.jlpt === 'N3'),
    };
  }, []);

  const buildQuestions = useCallback(
    (itemsPool: MasterKanjiItem[], ignoreLearned = false) => {
      const learnedSet = new Set(profileStore.getLearnedList(profileId, 'kanji'));
      const alreadyMastered = ignoreLearned
        ? []
        : itemsPool.filter((k) => learnedSet.has(k.char)).map((k) => k.char);
      const targetPool = ignoreLearned
        ? itemsPool
        : itemsPool.filter((k) => !learnedSet.has(k.char));

      const shuffled = [...targetPool];

      const items: KanjiQuestionItem[] = shuffled.map((item) => {
        const mode: 'kanji-to-meaning' | 'meaning-to-kanji' = 'kanji-to-meaning';

        const lvl = item.jlpt as 'N5' | 'N4' | 'N3';
        const sameLevelPool = byLevel[lvl].filter(
          (k) => k.char !== item.char && k.meaning !== item.meaning
        );
        const distractorSource =
          sameLevelPool.length >= 3
            ? sameLevelPool
            : ALL_JLPT_KANJI_DATABASE.filter(
                (k) => k.char !== item.char && k.meaning !== item.meaning
              );

        const pickedDistractors = [...distractorSource]
          .sort(() => 0.5 - Math.random())
          .slice(0, 3);

        const correctAnswer = mode === 'kanji-to-meaning' ? item.meaning : item.char;
        const distractorValues = pickedDistractors.map((d) =>
          mode === 'kanji-to-meaning' ? d.meaning : d.char
        );
        const options = Array.from(new Set([correctAnswer, ...distractorValues])).sort(
          () => 0.5 - Math.random()
        );

        return {
          item,
          char: item.char,
          meaning: item.meaning,
          jlpt: lvl,
          onyomi: item.onyomi || [],
          kunyomi: item.kunyomi || [],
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
    profileStore.saveQuizState<KanjiQuestionItem, MasterKanjiItem>(profileId, 'kanji', {
      filter: `${level}|${selectedDay}`,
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
    selectedDay,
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
    (q: KanjiQuestionItem, queue: KanjiQuestionItem[], fromIndex: number) => {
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
    setRepeatCounts((prev) => ({ ...prev, [currentQuestion.char]: 3 }));
    setMissedItems((prev) => {
      if (prev.some((m) => m.char === currentQuestion.char)) return prev;
      return [...prev, currentQuestion.item];
    });
    const updated = scheduleRepeat(currentQuestion, questions, currentIndex);
    setQuestions(updated);
    advanceOrFinish(updated.length, currentIndex);
  }, [currentQuestion, questions, currentIndex, scheduleRepeat, advanceOrFinish]);

  const handleRateEasy = useCallback(() => {
    if (!currentQuestion) return;
    audio.playClick();
    const remainingRepeats = repeatCounts[currentQuestion.char] || 0;

    if (remainingRepeats > 1) {
      setRepeatCounts((prev) => ({
        ...prev,
        [currentQuestion.char]: remainingRepeats - 1,
      }));
      const updated = scheduleRepeat(currentQuestion, questions, currentIndex);
      setQuestions(updated);
      advanceOrFinish(updated.length, currentIndex);
    } else {
      setRepeatCounts((prev) => {
        const next = { ...prev };
        delete next[currentQuestion.char];
        return next;
      });
      setMasteredKeys((prev) =>
        prev.includes(currentQuestion.char) ? prev : [...prev, currentQuestion.char]
      );
      profileStore.markItemLearned(profileId, 'kanji', currentQuestion.char);
      onAddXp(15);
      advanceOrFinish(questions.length, currentIndex);
    }
  }, [currentQuestion, repeatCounts, questions, currentIndex, scheduleRepeat, advanceOrFinish, onAddXp, profileId]);

  const handleRevealCard = useCallback(() => {
    if (isAnswered || !currentQuestion) return;
    audio.playClick();
    setTypedResult(null);
    setIsAnswered(true);
    const primary = getKanjiPronunciation(currentQuestion);
    const spoken = formatKanjiReading(primary).hiragana;
    audio.speak(spoken || currentQuestion.char);
  }, [isAnswered, currentQuestion]);

  const handleSubmitTyped = useCallback(
    (isCorrect: boolean, typed: string) => {
      if (isAnswered || !currentQuestion) return;
      if (isCorrect) audio.playCorrect();
      else audio.playWrong();
      setTypedResult({ typed, isCorrect });
      setIsAnswered(true);
      const primary = getKanjiPronunciation(currentQuestion);
      const spoken = formatKanjiReading(primary).hiragana;
      audio.speak(spoken || currentQuestion.char);
    },
    [isAnswered, currentQuestion]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showChart || showVisualCards || detailModalOpen || quizFinished || !currentQuestion) return;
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
    showChart,
    showVisualCards,
    detailModalOpen,
    quizFinished,
    currentQuestion,
    isAnswered,
    typedResult,
    handleRevealCard,
    handleRateEasy,
    handleRateHard,
  ]);

  const handleOpenDetails = (char?: string, meaning?: string, jlpt?: 'N5' | 'N4' | 'N3') => {
    const targetChar = char || currentQuestion?.char;
    const targetMeaning = meaning || currentQuestion?.meaning;
    const targetJlpt = jlpt || currentQuestion?.jlpt || 'N5';
    if (!targetChar) return;
    audio.playClick();
    const details = getKanjiDetails(targetChar, targetMeaning, targetJlpt);
    setActiveKanjiDetail(details);
    setDetailModalOpen(true);
  };

  const surfaceClass =
    theme === 'dark'
      ? 'bg-[#17171C] border-slate-800 text-white'
      : 'bg-white border-slate-200/80 text-[#1A1A1F] shadow-sm';

  const pillInactive =
    theme === 'dark'
      ? 'bg-[#0E0E12] text-slate-300 border-slate-800 hover:border-slate-700'
      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300';

  const currentRepeatsLeft = currentQuestion ? repeatCounts[currentQuestion.char] || 0 : 0;

  return (
    <div className="space-y-3">
      {/* Header & Filters */}
      <div className={`rounded-2xl border p-3 sm:p-4 ${surfaceClass}`}>
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex items-center gap-2.5">
            <h1 className="text-lg sm:text-xl font-extrabold font-heading tracking-tight truncate">
              Kanji Cards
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
                setShowReadings((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                showReadings
                  ? 'bg-[#FF5E3A]/15 text-[#FF5E3A] border-[#FF5E3A]/40'
                  : pillInactive
              }`}
              title={showReadings ? 'Hide Readings' : 'Show Readings'}
            >
              {showReadings ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{showReadings ? 'Hide Readings' : 'Show Readings'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audio.playClick();
                if (showVisualCards) {
                  const arr = [...sourcePool];
                  for (let i = arr.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [arr[i], arr[j]] = [arr[j], arr[i]];
                  }
                  setShuffledVisualItems(arr);
                  setVisualResetKey((k) => k + 1);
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
                if (showVisualCards) {
                  setShuffledVisualItems(null);
                  setVisualResetKey((k) => k + 1);
                }
                setTypedResult(null);
                profileStore.unmarkItemsLearned(
                  profileId,
                  'kanji',
                  sourcePool.map((item) => item.char)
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
          className="relative mt-2.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-1.5"
        >
          {/* JLPT Level, View Mode & Workbook Day Dropdowns */}
          <div className="flex items-center gap-1.5 min-w-0">
            <FilterDropdown<'visual' | 'chart' | LevelFilter>
              value={
                showVisualCards
                  ? 'visual'
                  : showChart
                  ? 'chart'
                  : level
              }
              onChange={(val) => {
                if (val === 'visual') {
                  setShowVisualCards(true);
                  setShowChart(false);
                } else if (val === 'chart') {
                  setShowChart(true);
                  setShowVisualCards(false);
                } else {
                  setShowVisualCards(false);
                  setShowChart(false);
                  setLevel(val);
                  setSelectedDay('ALL');
                }
              }}
              theme={theme}
              ariaLabel="Kanji Mode and Level Filter"
              prefixLabel="View"
              options={[
                {
                  value: 'visual',
                  label: `Visual Cards (${sourcePool.length})`,
                },
                {
                  value: 'N5',
                  label: 'JLPT N5',
                },
                {
                  value: 'N4',
                  label: 'JLPT N4',
                },
                {
                  value: 'N3',
                  label: 'JLPT N3',
                },
                {
                  value: 'chart',
                  label: 'All Kanji',
                },
              ]}
            />

            <div className="sm:relative" ref={dayDropdownRef}>
              <button
                type="button"
                aria-label="Workbook Day Filter"
                onClick={() => {
                  audio.playClick();
                  setDayDropdownOpen((o) => !o);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold border whitespace-nowrap transition cursor-pointer ${
                  selectedDay !== 'ALL' || dayDropdownOpen
                    ? 'bg-[#FF5E3A] text-white border-[#FF5E3A]'
                    : pillInactive
                }`}
              >
                <span>
                  {selectedDay === 'ALL'
                    ? 'All Days'
                    : `Day ${selectedDay}`}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    dayDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {dayDropdownOpen && (
                <div
                  className={`absolute left-0 right-0 sm:left-auto sm:right-0 top-full mt-2 z-40 sm:w-[340px] rounded-2xl border p-2.5 shadow-2xl ${
                    theme === 'dark'
                      ? 'bg-[#17171C] border-slate-700 shadow-black/60'
                      : 'bg-white border-slate-200 shadow-slate-900/15'
                  }`}
                >
                  {/* JLPT Level Filter Tabs inside Day Dropdown */}
                  <div className="grid grid-cols-4 gap-1 mb-2">
                    {(['ALL', 'N5', 'N4', 'N3'] as const).map((lvl) => {
                      const active = dayLevelFilter === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => {
                            audio.playClick();
                            setDayLevelFilter(lvl);
                            if (lvl !== 'ALL') {
                              setLevel(lvl);
                              if (
                                selectedDay !== 'ALL' &&
                                !KANJI_WORKBOOK_DAYS.some(
                                  (d) =>
                                    d.day === selectedDay &&
                                    d.kanji[0]?.level === lvl
                                )
                              ) {
                                setSelectedDay('ALL');
                              }
                            }
                          }}
                          className={`py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                            active
                              ? 'bg-[#FF5E3A] text-white border-[#FF5E3A]'
                              : theme === 'dark'
                              ? 'bg-[#0E0E12] border-slate-800 text-slate-300 hover:border-[#FF5E3A]'
                              : 'bg-[#FAF7F5] border-slate-200 text-slate-700 hover:border-[#FF5E3A]'
                          }`}
                        >
                          {lvl === 'ALL' ? 'All' : lvl}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      audio.playClick();
                      setSelectedDay('ALL');
                      setDayDropdownOpen(false);
                    }}
                    className={`w-full mb-2 px-3 py-1.5 rounded-xl border text-xs font-bold text-left transition cursor-pointer flex items-center justify-between ${
                      selectedDay === 'ALL'
                        ? 'bg-[#FF5E3A] text-white border-[#FF5E3A]'
                        : theme === 'dark'
                        ? 'bg-[#0E0E12] border-slate-800 text-white hover:border-[#FF5E3A]'
                        : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F] hover:border-[#FF5E3A]'
                    }`}
                  >
                    <span>
                      {dayLevelFilter === 'ALL'
                        ? 'All Days (Workbook)'
                        : `All ${dayLevelFilter} Kanji`}
                    </span>
                    <span className="text-[10px] font-mono opacity-80">
                      {dayLevelFilter === 'ALL'
                        ? `${byLevel[level].length} (${level})`
                        : `${byLevel[dayLevelFilter].length}`}
                    </span>
                  </button>
                  <div className="grid grid-cols-3 gap-1.5 max-h-60 overflow-y-auto pr-0.5">
                    {KANJI_WORKBOOK_DAYS.filter(
                      (d) =>
                        dayLevelFilter === 'ALL' ||
                        d.kanji[0]?.level === dayLevelFilter
                    ).map((d) => {
                      const isSel = selectedDay === d.day;
                      const dayLvl = d.kanji[0]?.level;
                      return (
                        <button
                          key={d.day}
                          type="button"
                          onClick={() => {
                            audio.playClick();
                            if (dayLvl) setLevel(dayLvl);
                            setSelectedDay(d.day);
                            setDayDropdownOpen(false);
                          }}
                          className={`py-1.5 px-2 rounded-xl border text-center transition cursor-pointer ${
                            isSel
                              ? 'bg-[#FF5E3A] text-white border-[#FF5E3A] shadow-sm shadow-orange-500/30'
                              : theme === 'dark'
                              ? 'bg-[#0E0E12] border-slate-800 text-white hover:border-[#FF5E3A] hover:text-[#FF5E3A]'
                              : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F] hover:border-[#FF5E3A] hover:text-[#FF5E3A]'
                          }`}
                        >
                          <div className="text-xs font-bold leading-none">
                            Day {d.day}
                          </div>
                          <div className="text-[9px] font-mono leading-none mt-1 opacity-75">
                            {dayLvl} · {d.range}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
          {showVisualCards && (
            <div
              ref={setStudyHeaderSlot}
              className="flex items-center gap-1.5"
            />
          )}
        </div>
      </div>

      {/* Visual Cards, Kanji Chart Grid, OR Quiz Card */}
      {showVisualCards ? (
        <KanjiStudySheetView
          items={shuffledVisualItems || sourcePool}
          theme={theme}
          profileId={profileId}
          scopeKey={`${level}-${selectedDay}`}
          selectorSlot={studyHeaderSlot}
          orderResetKey={visualResetKey}
        />
      ) : showChart ? (
        <KanjiChartGrid
          items={sourcePool}
          levelLabel={selectedDay !== 'ALL' ? `Workbook Day ${selectedDay}` : `JLPT ${level}`}
          learnedSet={new Set(profileStore.getLearnedList(profileId, 'kanji'))}
          theme={theme}
          onSelectKanji={(item) => {
            const details = getKanjiDetails(item.char, item.meaning, item.jlpt);
            setActiveKanjiDetail(details);
            setDetailModalOpen(true);
          }}
        />
      ) : quizFinished ? (
        <div className={`rounded-3xl border p-8 sm:p-10 text-center space-y-6 ${surfaceClass}`}>
          <div className="w-16 h-16 rounded-2xl bg-[#FF5E3A]/15 text-[#FF5E3A] flex items-center justify-center mx-auto">
            <Check className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading">
              Kanji Cards Complete!
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              You mastered all {initialTotal} Kanji characters!
            </p>
          </div>
          <div className="flex justify-center gap-4 text-sm font-bold">
            <div className="px-4 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              +{initialTotal * 15} XP Earned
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
                    key={m.char}
                    type="button"
                    onClick={() =>
                      handleOpenDetails(m.char, m.meaning, m.jlpt as 'N5' | 'N4' | 'N3')
                    }
                    className={`px-3 py-1.5 rounded-xl border text-sm font-bold font-jp flex items-center gap-1.5 transition cursor-pointer hover:border-[#FF5E3A] ${pillInactive}`}
                    title="View Kanji details"
                  >
                    <span>{m.char}</span>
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
                profileStore.clearLearnedList(profileId, 'kanji');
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
          <div className="text-center py-1 space-y-2.5">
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
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                {currentQuestion.mode === 'kanji-to-meaning'
                  ? 'What does this Kanji mean?'
                  : 'Select the matching Kanji'}
              </span>
            </div>

            <div className="flex flex-col items-center gap-2">
              {currentQuestion.mode === 'kanji-to-meaning' ? (
                <div
                  className={`py-2 px-4 flex items-center justify-center text-[8.5rem] sm:text-[11rem] font-normal font-jp select-none leading-none ${
                    theme === 'dark' ? 'text-white' : 'text-[#1A1A1F]'
                  }`}
                >
                  {currentQuestion.char}
                </div>
              ) : (
                <div
                  className={`px-5 py-3.5 sm:px-6 sm:py-4 rounded-3xl border-2 text-xl sm:text-2xl font-extrabold font-heading select-none w-full max-w-md break-words ${
                    theme === 'dark'
                      ? 'bg-[#0E0E12] border-slate-800 text-white'
                      : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F]'
                  }`}
                >
                  {currentQuestion.meaning}
                </div>
              )}

              {(showReadings || isAnswered) && (() => {
                const primary = getKanjiPronunciation(currentQuestion);
                if (!primary || primary === currentQuestion.char) return null;
                const { hiragana, romaji } = formatKanjiReading(primary);
                return (
                  <div className="flex items-center justify-center text-xs font-jp">
                    <span className="px-3 py-1 rounded-lg bg-orange-500/10 text-[#FF5E3A] font-semibold">
                      {hiragana} <span className="font-sans opacity-85">({romaji})</span>
                    </span>
                  </div>
                );
              })()}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const primary = getKanjiPronunciation(currentQuestion);
                    const spoken = formatKanjiReading(primary).hiragana;
                    audio.speak(spoken || currentQuestion.char);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#FF5E3A]/10 text-[#FF5E3A] hover:bg-[#FF5E3A]/20 transition cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Listen
                </button>
              </div>
            </div>
          </div>

          {/* Flashcard Type / Recall Flow */}
          {!isAnswered ? (
            <TypeAnswerBox
              resetKey={`${currentIndex}-${currentQuestion.char}`}
              placeholder="Type meaning or reading (romaji)..."
              acceptedAnswers={[
                currentQuestion.meaning,
                formatKanjiReading(getKanjiPronunciation(currentQuestion)).romaji,
                ...(currentQuestion.onyomi || []).map((r) => formatKanjiReading(r).romaji),
                ...(currentQuestion.kunyomi || []).map((r) => formatKanjiReading(r).romaji),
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
                  {currentQuestion.mode === 'kanji-to-meaning'
                    ? currentQuestion.meaning
                    : currentQuestion.char}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-jp">
                  {currentQuestion.char} — {currentQuestion.meaning}
                </div>
                {!hasKanjiMemoryAnimation(currentQuestion.char) &&
                  (N5_KANJI_TIPS[currentQuestion.char] || currentQuestion.item.mnemonic) && (
                    <div className="inline-flex items-start gap-1.5 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-700 dark:text-amber-300 max-w-lg text-left">
                      <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-500" />
                      <span>
                        <strong className="font-bold">Memory Tip:</strong>{' '}
                        {N5_KANJI_TIPS[currentQuestion.char] || currentQuestion.item.mnemonic}
                      </span>
                    </div>
                  )}
                {hasKanjiMemoryAnimation(currentQuestion.char) && (
                  <KanjiMemoryAnimation char={currentQuestion.char} theme={theme} />
                )}
                {(() => {
                  const sentences = getSimpleKanjiSentences(
                    currentQuestion.char,
                    currentQuestion.meaning,
                    currentQuestion.jlpt || 'N5'
                  );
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

      <KanjiDetailModal
        isOpen={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        kanjiData={activeKanjiDetail}
        theme={theme}
      />
    </div>
  );
};
