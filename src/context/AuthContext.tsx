import { useCallback, useEffect, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import type { Profile } from '@/types/database';
import { AuthContext, type AuthActionResult } from '@/context/auth-context';

function translateAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return 'Email atau password salah. Silakan periksa kembali.';
  }
  if (lower.includes('email not confirmed')) {
    return 'Email Anda belum diverifikasi. Silakan cek kotak masuk atau folder spam email Anda.';
  }
  if (lower.includes('user already registered')) {
    return 'Email ini sudah terdaftar. Silakan masuk menggunakan akun Anda.';
  }
  if (lower.includes('password should be at least')) {
    return 'Password minimal harus terdiri dari 6 karakter.';
  }
  if (lower.includes('unable to validate email address') || lower.includes('invalid email')) {
    return 'Format alamat email tidak valid.';
  }
  if (lower.includes('rate limit') || lower.includes('too many requests')) {
    return 'Terlalu banyak percobaan. Mohon tunggu sebentar lalu coba lagi.';
  }
  if (lower.includes('provider is not enabled')) {
    return 'Login Google belum diaktifkan pada pengaturan Authentication di Supabase Dashboard.';
  }
  return message;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (!error) {
      setProfile(data);
    }
  }, []);

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session?.user) {
        void loadProfile(data.session.user.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      if (nextSession?.user) {
        void loadProfile(nextSession.user.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [loadProfile]);

  const signUpWithEmail = useCallback(
    async (fullName: string, email: string, password: string): Promise<AuthActionResult> => {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/masuk`,
          data: {
            full_name: fullName.trim(),
          },
        },
      });

      if (error) {
        return { error: translateAuthError(error.message) };
      }

      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        return { error: 'Email ini sudah terdaftar. Silakan masuk menggunakan akun Anda.' };
      }

      if (!data.session) {
        return { error: null, needsEmailConfirmation: true };
      }

      return { error: null, needsEmailConfirmation: false };
    },
    []
  );

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<AuthActionResult> => {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        return { error: translateAuthError(error.message) };
      }
      return { error: null };
    },
    []
  );

  const signInWithGoogle = useCallback(async (): Promise<AuthActionResult> => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      return { error: translateAuthError(error.message) };
    }
    return { error: null };
  }, []);

  const sendPasswordReset = useCallback(async (email: string): Promise<AuthActionResult> => {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/masuk`,
    });

    if (error) {
      return { error: translateAuthError(error.message) };
    }
    return { error: null };
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setProfile(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        loading,
        signUpWithEmail,
        signInWithEmail,
        signInWithGoogle,
        sendPasswordReset,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
