import React from 'react';
import { ArrowLeft, BookOpen, GraduationCap, LogOut, Mail, Trophy } from 'lucide-react';
import { QuizProfile, profileStore } from '../utils/profileStore';
import { CloudAccountUser } from '../utils/supabaseClient';
import audio from '../utils/audio';

interface ProfilePageViewProps {
  profile: QuizProfile;
  cloudUser: CloudAccountUser | null;
  theme: 'dark' | 'light';
  onBack: () => void;
  onAccountAction: () => void;
}

export const ProfilePageView: React.FC<ProfilePageViewProps> = ({
  profile,
  cloudUser,
  theme,
  onBack,
  onAccountAction,
}) => {
  const learnedSummary = profileStore.getProfileMasteredSummary(profile.id);
  const categories = [
    { label: 'Hiragana', count: learnedSummary.hiragana },
    { label: 'Katakana', count: learnedSummary.katakana },
    { label: 'Kanji', count: learnedSummary.kanji },
    { label: 'Words', count: learnedSummary.words },
    { label: 'Nikki', count: learnedSummary.nikki },
  ];
  const totalMastered = categories.reduce((total, category) => total + category.count, 0);
  const surfaceClass =
    theme === 'dark'
      ? 'bg-[#17171C] border-slate-800 text-white'
      : 'bg-white border-slate-200/80 text-[#1A1A1F] shadow-sm';

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => {
          audio.playClick();
          onBack();
        }}
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-[#FF5E3A] cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to quizzes
      </button>

      <section className={`rounded-3xl border p-5 sm:p-7 ${surfaceClass}`}>
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#FF5E3A] to-[#FF8A65] text-white flex items-center justify-center text-4xl font-black font-jp shadow-lg shadow-orange-500/20 shrink-0">
            {profile.avatar || profile.name.trim().charAt(0) || 'あ'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF5E3A]">My profile</p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold font-heading tracking-tight break-words">
              {profile.name}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5E3A]/10 px-3 py-1 text-xs font-bold text-[#FF5E3A]">
                <GraduationCap className="w-3.5 h-3.5" />
                JLPT {profile.targetLevel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-500/10 px-3 py-1 text-xs font-semibold text-slate-500 dark:text-slate-300">
                <Mail className="w-3.5 h-3.5" />
                {cloudUser?.email || 'Guest account'}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              audio.playClick();
              onAccountAction();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FF5E3A]/40 bg-[#FF5E3A]/10 px-4 py-2.5 text-sm font-bold text-[#FF5E3A] transition hover:bg-[#FF5E3A]/15 cursor-pointer shrink-0"
          >
            {cloudUser ? <LogOut className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
            {cloudUser ? 'Log out' : 'Sign in / create account'}
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className={`rounded-2xl border p-4 ${surfaceClass}`}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Trophy className="w-4 h-4 text-amber-500" />
            Total XP
          </div>
          <p className="mt-2 text-3xl font-extrabold font-heading">{profile.xp || 0}</p>
        </div>
        <div className={`rounded-2xl border p-4 ${surfaceClass}`}>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <BookOpen className="w-4 h-4 text-emerald-500" />
            Cards mastered
          </div>
          <p className="mt-2 text-3xl font-extrabold font-heading">{totalMastered}</p>
        </div>
      </section>

      <section className={`rounded-2xl border p-4 sm:p-5 ${surfaceClass}`}>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-extrabold font-heading">Learning progress</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Cards you have mastered in each section
            </p>
          </div>
          <BookOpen className="w-5 h-5 text-[#FF5E3A]" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {categories.map((category) => (
            <div
              key={category.label}
              className={`rounded-xl border p-3 ${
                theme === 'dark' ? 'bg-[#0E0E12] border-slate-800' : 'bg-[#FAF7F5] border-slate-200'
              }`}
            >
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{category.label}</p>
              <p className="mt-1 text-xl font-extrabold font-heading">{category.count}</p>
              <p className="text-[10px] text-slate-400">mastered</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
