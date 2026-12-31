import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, AlertCircle, Archive, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AuthPage = () => {
  const navigate = useNavigate();
  const { signin, signup, isSupabaseConfigured } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setFormError('');
    setNotice('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError('');
    setNotice('');
    try {
      if (isSignup) {
        const res = await signup(formData.name, formData.email, formData.password);
        if (res?.needsEmailConfirmation) {
          setNotice('Account created. Check your email to confirm your address before signing in.');
          setIsSignup(false);
          return;
        }
      } else {
        await signin(formData.email, formData.password);
      }
      navigate('/dashboard');
    } catch (err) {
      setFormError(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text flex flex-col justify-between px-6 py-8">
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-theme-accent text-theme-accent-foreground flex items-center justify-center">
            <Archive className="w-4 h-4" />
          </div>
          <span className="font-serif-title text-body font-semibold tracking-tight text-theme-text">
            The Graveyard
          </span>
        </div>
        <span className="text-meta text-theme-text-subtle">Digital Project Archive</span>
      </header>

      <main className="max-w-5xl w-full mx-auto py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-block border-l-2 border-theme-accent pl-3">
            <span className="text-meta uppercase tracking-widest text-theme-accent font-medium">
              Personal Archive
            </span>
          </div>
          <h1 className="font-serif-title text-display font-medium text-theme-text">
            Not every project gets a second life.
          </h1>
          <p className="text-body text-theme-text-muted max-w-lg leading-relaxed">
            Record what you built, document why you stopped, track lifecycle transitions, and revisit ideas when the timing is right.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="surface-elevated rounded-lg p-8 shadow-md space-y-6">
            <div>
              <h2 className="font-serif-title text-section font-medium text-theme-text">
                {isSignup ? 'Create account' : 'Sign in'}
              </h2>
              <p className="text-meta text-theme-text-muted mt-1">
                {isSignup ? 'Start your persistent project archive.' : 'Access your saved projects and history.'}
              </p>
            </div>

            {!isSupabaseConfigured && (
              <div className="p-3 rounded border border-theme-accent/40 bg-theme-accent-surface text-meta text-theme-text flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-theme-accent flex-shrink-0 mt-0.5" />
                <span>
                  Supabase credentials are not configured yet. Add <code>VITE_SUPABASE_URL</code> and{' '}
                  <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> to <code>.env</code> and apply{' '}
                  <code>supabase/migrations/001_initial_schema.sql</code>.
                </span>
              </div>
            )}

            {formError && (
              <div className="p-3 rounded border border-theme-destructive/40 bg-theme-destructive-surface text-meta text-theme-destructive flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {notice && (
              <div className="p-3 rounded border border-theme-sage/40 bg-theme-sage-surface text-meta text-theme-text">
                {notice}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignup && (
                <div>
                  <label className="block text-meta text-theme-text-muted mb-2">Display name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-theme-text-subtle absolute left-3 top-3" />
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full pl-10 pr-3 py-2 rounded bg-theme-bg-secondary border border-theme-border text-body text-theme-text placeholder-theme-text-subtle focus:border-theme-accent focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-meta text-theme-text-muted mb-2">Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-theme-text-subtle absolute left-3 top-3" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-3 py-2 rounded bg-theme-bg-secondary border border-theme-border text-body text-theme-text placeholder-theme-text-subtle focus:border-theme-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-meta text-theme-text-muted mb-2">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-theme-text-subtle absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    minLength={6}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="At least 6 characters"
                    className="w-full pl-10 pr-10 py-2 rounded bg-theme-bg-secondary border border-theme-border text-body text-theme-text placeholder-theme-text-subtle focus:border-theme-accent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-3 text-theme-text-subtle hover:text-theme-text"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || !isSupabaseConfigured}
                className="w-full py-2.5 px-4 rounded bg-theme-accent hover:bg-theme-accent-hover text-theme-accent-foreground text-body font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                <span>{submitting ? 'Please wait...' : isSignup ? 'Create account' : 'Sign in'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="pt-4 border-t border-theme-border text-meta text-theme-text-muted text-center">
              {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                type="button"
                onClick={() => {
                  setIsSignup((v) => !v);
                  setFormError('');
                  setNotice('');
                }}
                className="text-theme-accent hover:text-theme-accent-hover font-medium ml-1"
              >
                {isSignup ? 'Sign in' : 'Create one'}
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="max-w-5xl w-full mx-auto pt-6 border-t border-theme-border text-meta text-theme-text-subtle flex items-center justify-between">
        <span>The Graveyard</span>
        <span>Persistent archive powered by Supabase</span>
      </footer>
    </div>
  );
};

export default AuthPage;
