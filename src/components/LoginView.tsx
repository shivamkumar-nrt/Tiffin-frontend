'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { authService } from '@/services/api';
import { User, Mail, Lock, Phone, ArrowRight, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/context/ToastContext';
import Loader from '@/components/Loader';
import ThemeToggle from '@/components/ThemeToggle';
import BrandLogo from '@/components/BrandLogo';
import BurnText from '@/components/BurnText';
import { SITE } from '@/lib/site';

const HERO_IMG =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1800&auto=format&fit=crop';

const inputCls =
  'w-full h-10 pl-10 pr-3 bg-ink-900 border border-stone-300 rounded-sm text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-colors';
const labelCls = 'block text-[11px] uppercase text-stone-500 mb-1.5';
const iconCls = 'w-4 h-4 text-stone-400 absolute left-3 top-3 pointer-events-none';

export const LoginView: React.FC<{ initialMode?: 'LOGIN' | 'SIGNUP' }> = ({ initialMode = 'LOGIN' }) => {
  const { login } = useAuth();
  const { showSuccess, showError, showWarning } = useToast();
  const [mode, setMode] = useState<'LOGIN' | 'SIGNUP'>(initialMode);

  // Sign In State (Clean blank inputs)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Sign Up State
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [phone, setPhone] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login(email, password);
      showSuccess('Signed in successfully!');
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Login failed. Please verify your email and password.';
      setError(msg);
      showError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!fullName.trim() || !signupEmail.trim() || !signupPassword.trim()) {
      setError('Please fill in all required fields.');
      showWarning('Please fill in all required fields.');
      return;
    }

    if (signupPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      showWarning('Password must be at least 6 characters.');
      return;
    }

    try {
      setLoading(true);
      const res = await authService.register({
        fullName: fullName.trim(),
        email: signupEmail.trim(),
        password: signupPassword,
        phone: phone.trim(),
        role: 'ROLE_EMPLOYEE',
      });

      if (res.success) {
        showSuccess('Account created successfully! Logging you in...');
        setSuccessMsg('Account created successfully! Logging you in...');
        await login(signupEmail.trim(), signupPassword);
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Registration failed. Email might already exist.';
      setError(msg);
      showError(msg);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (m: 'LOGIN' | 'SIGNUP') => {
    setMode(m);
    setError(null);
    setSuccessMsg(null);
  };

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto overscroll-none lg:overflow-hidden grid grid-cols-1 grid-rows-[minmax(10.5rem,1fr)_auto] lg:grid-rows-1 lg:grid-cols-12 bg-black">
      <ThemeToggle className="absolute top-3 right-3 z-50" />
      {loading && (
        <Loader
          fullScreen
          text={mode === 'LOGIN' ? 'Signing into your account...' : 'Creating your account & logging in...'}
        />
      )}

      {/* Left: full-bleed food photo with dark overlay (always dark tokens inside) */}
      <aside
        data-theme="dark"
        className="lg:col-span-7 relative overflow-hidden min-h-0 text-white flex flex-col justify-between p-5 pb-9 sm:p-8 sm:pb-12 lg:p-12"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_IMG}
          alt="Warm, softly lit restaurant dining room"
          className="rd-kenburns absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
        {/* faint grid, like the rest of the site */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" aria-label="NetDine home" className="flex items-center">
            <BrandLogo className="h-9 sm:h-11 w-auto" priority />
          </Link>
          <Link
            href="/"
            className="rd-slide hidden sm:flex items-center gap-1.5 px-3 h-8 rounded-sm text-xs text-white/80 hover:text-white border border-white/20"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
        </div>

        <div className="relative z-10 space-y-5 max-w-xl">
          <p className="text-[11px] uppercase text-gold-300 rd-burn">Daily tiffin service</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-6xl leading-[1.02] text-white">
            <BurnText text="Home-style meals," delay={120} />
            <br />
            <BurnText text="delivered every day." delay={400} className="text-gold-300" />
          </h1>
          <p className="hidden lg:block text-sm text-white/70 leading-relaxed max-w-md rd-burn" style={{ animationDelay: '700ms' }}>
            Order full or half thalis for lunch and dinner, track every meal and pay your monthly balance by UPI —
            with an instant PDF invoice every time.
          </p>
          <ul className="hidden lg:flex flex-wrap gap-x-6 gap-y-2 pt-2 text-[11px] uppercase text-white/60">
            {[`Lunch ${SITE.timings.lunch}`, `Dinner ${SITE.timings.dinner}`, 'UPI payments'].map((t, i) => (
              <li key={t} className="flex items-center gap-2 rd-burn" style={{ animationDelay: `${850 + i * 80}ms` }}>
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Right: auth form */}
      <main className="lg:col-span-5 relative z-10 -mt-4 lg:mt-0 rounded-t-2xl lg:rounded-none bg-ink-900 lg:border-l border-stone-200 px-5 pt-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-8 lg:p-12 flex flex-col lg:justify-center lg:overflow-y-auto min-h-0">
        <div key={mode} className="rd-stagger max-w-sm w-full mx-auto space-y-5 lg:space-y-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl text-stone-900">
              {mode === 'LOGIN' ? 'Sign in to NetDine' : 'Create your account'}
            </h2>
            <p className="text-sm text-stone-500 mt-1.5">
              {mode === 'LOGIN'
                ? 'Welcome back. Enter your details to open your dashboard.'
                : 'Start ordering home-style tiffin in under a minute.'}
            </p>
          </div>

          {/* Tabs (underline style) */}
          <div role="tablist" className="grid grid-cols-2 border-b border-stone-200 text-sm">
            {(['LOGIN', 'SIGNUP'] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => switchMode(m)}
                className={`relative pb-3 transition-colors ${mode === m ? 'text-stone-900 font-medium' : 'text-stone-400 hover:text-stone-900'}`}
              >
                {m === 'LOGIN' ? 'Sign in' : 'Sign up'}
                <span
                  className={`absolute left-0 right-0 -bottom-px h-[2px] bg-gold-500 origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mode === m ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            ))}
          </div>

          {(error || successMsg) && (
            <div
              className={`px-3 py-2.5 border rounded-sm flex items-center gap-2 text-xs animate-in fade-in ${
                error ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-800'
              }`}
            >
              {error ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle className="w-4 h-4 shrink-0" />}
              <span>{error || successMsg}</span>
            </div>
          )}

          {mode === 'LOGIN' ? (
            <form className="rd-stagger space-y-4" onSubmit={handleLogin}>
              <div>
                <label htmlFor="email" className={labelCls}>Email address</label>
                <div className="relative">
                  <Mail className={iconCls} />
                  <input id="email" type="email" required name="email" autoComplete="email" value={email}
                    onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputCls} />
                </div>
              </div>
              <div>
                <label htmlFor="password" className={labelCls}>Password</label>
                <div className="relative">
                  <Lock className={iconCls} />
                  <input id="password" type="password" required name="password" autoComplete="current-password" value={password}
                    onChange={(e) => setPassword(e.target.value)} placeholder="Your password" className={inputCls} />
                </div>
              </div>
              <button type="submit" disabled={loading}
                className="w-full h-10 px-4 bg-gold-500 text-white text-sm flex items-center justify-between disabled:opacity-50">
                <span>{loading ? 'Signing in...' : 'Sign in'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form className="rd-stagger space-y-4" onSubmit={handleSignup} autoComplete="off">
              <div>
                <label htmlFor="fullname" className={labelCls}>Full name <span className="text-red-500">*</span></label>
                <div className="relative">
                  <User className={iconCls} />
                  <input id="fullname" type="text" required name="fullname" autoComplete="name" value={fullName}
                    onChange={(e) => setFullName(e.target.value)} placeholder="e.g. Rahul Sharma" className={inputCls} />
                </div>
              </div>
              <div>
                <label htmlFor="signup_email" className={labelCls}>Email address <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Mail className={iconCls} />
                  <input id="signup_email" type="email" required name="signup_email" autoComplete="email" value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)} placeholder="e.g. rahul@gmail.com" className={inputCls} />
                </div>
              </div>
              <div>
                <label htmlFor="signup_pwd" className={labelCls}>Password <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Lock className={iconCls} />
                  <input id="signup_pwd" type="password" required minLength={6} name="signup_pwd" autoComplete="new-password"
                    value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} placeholder="At least 6 characters" className={inputCls} />
                </div>
              </div>
              <div>
                <label htmlFor="signup_phone" className={labelCls}>Phone number</label>
                <div className="relative">
                  <Phone className={iconCls} />
                  <input id="signup_phone" type="tel" name="signup_phone" autoComplete="tel" value={phone}
                    onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" className={inputCls} />
                </div>
              </div>
              <button type="submit" disabled={loading}
                className="w-full h-10 px-4 bg-gold-500 text-white text-sm flex items-center justify-between disabled:opacity-50">
                <span>{loading ? 'Creating account...' : 'Create account & start ordering'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <p className="text-sm text-stone-500 text-center">
            {mode === 'LOGIN' ? 'New to NetDine? ' : 'Already have an account? '}
            <button type="button" onClick={() => switchMode(mode === 'LOGIN' ? 'SIGNUP' : 'LOGIN')} className="text-gold-600 font-medium underline underline-offset-2">
              {mode === 'LOGIN' ? 'Create a free account' : 'Sign in'}
            </button>
          </p>

          <p className="text-xs text-stone-500 text-center">
            Need help? Call <a href={SITE.phoneHref} className="text-stone-900 underline underline-offset-2">{SITE.phone}</a> or{' '}
            <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-stone-900 underline underline-offset-2">WhatsApp us</a>.
          </p>
        </div>
      </main>
    </div>
  );
};
