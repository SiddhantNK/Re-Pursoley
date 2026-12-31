import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

/**
 * AuthContext — Supabase Authentication
 *
 * Uses Supabase Auth for sign up, sign in, sign out, and persistent sessions.
 * Falls back cleanly with clear error state when Supabase env vars are not set.
 */

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

const formatUser = (supabaseUser) => {
  if (!supabaseUser) return null;
  return {
    id: supabaseUser.id,
    email: supabaseUser.email || '',
    name:
      supabaseUser.user_metadata?.display_name ||
      supabaseUser.user_metadata?.name ||
      supabaseUser.email?.split('@')[0] ||
      'Keeper',
    createdAt: supabaseUser.created_at,
  };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loginJustSucceeded, setLoginJustSucceeded] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setIsLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!mounted) return;
      if (sessionError) {
        setError(sessionError.message);
      } else {
        setUser(formatUser(data?.session?.user));
      }
      setIsLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setUser(formatUser(session?.user));
      setIsLoading(false);
    });

    return () => {
      mounted = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  const signup = async (name, email, password) => {
    setError(null);
    if (!isSupabaseConfigured || !supabase) {
      const msg = 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your .env file.';
      setError(msg);
      throw new Error(msg);
    }

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: name?.trim() || email.split('@')[0],
        },
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      throw signUpError;
    }

    const formatted = formatUser(data.user);
    if (data.session) {
      setUser(formatted);
      setLoginJustSucceeded(true);
    }
    return { user: formatted, needsEmailConfirmation: !data.session };
  };

  const signin = async (email, password) => {
    setError(null);
    if (!isSupabaseConfigured || !supabase) {
      const msg = 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your .env file.';
      setError(msg);
      throw new Error(msg);
    }

    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError(signInError.message);
      throw signInError;
    }

    const formatted = formatUser(data.user);
    setUser(formatted);
    setLoginJustSucceeded(true);
    return formatted;
  };

  const logout = async () => {
    setError(null);
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setLoginJustSucceeded(false);
  };

  const updateProfile = async (updates) => {
    if (!isSupabaseConfigured || !supabase || !user) return;
    const { data, error: updateError } = await supabase.auth.updateUser({
      data: { display_name: updates.name || user.name },
    });
    if (updateError) {
      setError(updateError.message);
      throw updateError;
    }
    await supabase
      .from('profiles')
      .upsert({ id: user.id, display_name: updates.name || user.name });
    setUser(formatUser(data.user));
  };

  const clearLoginSuccess = () => setLoginJustSucceeded(false);

  const value = {
    user,
    isLoading,
    error,
    isSupabaseConfigured,
    signup,
    signin,
    logout,
    updateProfile,
    isAuthenticated: Boolean(user),
    loginJustSucceeded,
    clearLoginSuccess,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
