import React, { useState } from 'react';
import { Cloud, Lock, Mail, RefreshCw, X } from 'lucide-react';
import { quizSupabase, CloudAccountUser } from '../utils/supabaseClient';
import audio from '../utils/audio';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  cloudUser: CloudAccountUser | null;
  onSyncNow: () => Promise<void>;
  onCloudAuthSuccess: (user: CloudAccountUser) => Promise<void>;
  theme: 'dark' | 'light';
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  cloudUser,
  onSyncNow,
  onCloudAuthSuccess,
  theme,
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [sbUrl, setSbUrl] = useState('');
  const [sbKey, setSbKey] = useState('');
  const [isSbReady, setIsSbReady] = useState(() => quizSupabase.isConfigured());

  if (!isOpen) return null;

  const cardBg =
    theme === 'dark'
      ? 'bg-[#17171C] border-slate-800 text-white'
      : 'bg-white border-slate-200 text-[#1A1A1F]';
  const inputBg =
    theme === 'dark'
      ? 'bg-[#0E0E12] border-slate-800 text-white placeholder-slate-500'
      : 'bg-[#FAF7F5] border-slate-200 text-[#1A1A1F] placeholder-slate-400';

  const handleAuthSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      const user =
        authMode === 'signup'
          ? await quizSupabase.signUp(email, password, displayName)
          : await quizSupabase.signIn(email, password);
      await onCloudAuthSuccess(user);
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSync = async () => {
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      await onSyncNow();
      setInfo('Progress synced with your account.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not sync progress.');
    } finally {
      setLoading(false);
    }
  };

  const handleConfigureSupabase = (event: React.FormEvent) => {
    event.preventDefault();
    const connected = quizSupabase.configure(sbUrl, sbKey);
    setIsSbReady(connected);
    setError(connected ? null : 'Invalid Supabase URL or Anon Key.');
    setInfo(connected ? 'Supabase connected. You can now sign in or create an account.' : null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs">
      <div className={`w-full max-w-lg rounded-3xl border shadow-2xl p-5 sm:p-6 space-y-4 ${cardBg}`}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold font-heading">Account</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sign in to sync your Japanese quiz progress across devices.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              audio.playClick();
              onClose();
            }}
            className="p-2 rounded-xl hover:bg-slate-500/10 transition cursor-pointer"
            aria-label="Close account"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isSbReady ? (
          <form onSubmit={handleConfigureSupabase} className="space-y-3">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-600 dark:text-amber-300">
              Supabase keys are not configured. Enter your project URL and anon key to enable
              account sign-in and cloud sync.
            </div>
            <input
              type="url"
              required
              value={sbUrl}
              onChange={(event) => setSbUrl(event.target.value)}
              placeholder="https://your-project.supabase.co"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-[#FF5E3A] ${inputBg}`}
            />
            <input
              type="text"
              required
              value={sbKey}
              onChange={(event) => setSbKey(event.target.value)}
              placeholder="Supabase Anon Public Key"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-[#FF5E3A] ${inputBg}`}
            />
            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#FF5E3A] hover:bg-[#E84E29] text-white font-bold text-sm transition cursor-pointer"
            >
              Connect Supabase
            </button>
          </form>
        ) : cloudUser ? (
          <div className="space-y-4">
            <div
              className={`p-4 rounded-2xl border space-y-1 ${
                theme === 'dark' ? 'bg-[#0E0E12] border-slate-800' : 'bg-[#FAF7F5] border-slate-200'
              }`}
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-500">
                Account connected
              </div>
              <div className="text-sm font-bold truncate">{cloudUser.email}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Your quiz progress syncs automatically.
              </div>
            </div>
            <button
              type="button"
              disabled={loading}
              onClick={handleSync}
              className="w-full py-2.5 px-4 rounded-xl bg-[#FF5E3A] hover:bg-[#E84E29] disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Sync now
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 p-1 rounded-xl border text-xs font-bold bg-[#FAF7F5] dark:bg-[#0E0E12] border-slate-200 dark:border-slate-800">
              {(['signup', 'login'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    audio.playClick();
                    setAuthMode(mode);
                    setError(null);
                  }}
                  className={`py-2 rounded-lg transition cursor-pointer ${
                    authMode === mode
                      ? 'bg-[#FF5E3A] text-white'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {mode === 'signup' ? 'Create account' : 'Log in'}
                </button>
              ))}
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authMode === 'signup' && (
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(event) => setDisplayName(event.target.value)}
                  placeholder="Your name"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-[#FF5E3A] ${inputBg}`}
                />
              )}
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Email address"
                  className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-[#FF5E3A] ${inputBg}`}
                />
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Password (at least 6 characters)"
                  className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm outline-none focus:border-[#FF5E3A] ${inputBg}`}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-[#FF5E3A] hover:bg-[#E84E29] disabled:opacity-50 text-white font-bold text-sm transition cursor-pointer"
              >
                {loading
                  ? 'Please wait...'
                  : authMode === 'signup'
                    ? 'Create account'
                    : 'Log in and sync'}
              </button>
            </form>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 text-rose-500 text-xs font-semibold">
            {error}
          </div>
        )}
        {info && (
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 text-xs font-semibold">
            {info}
          </div>
        )}

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
          <Cloud className="w-3.5 h-3.5 text-emerald-500" />
          Cloud account and progress sync
        </div>
      </div>
    </div>
  );
};
