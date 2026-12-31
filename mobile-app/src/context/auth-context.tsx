import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const API = 'https://nigrum-stare-payments.vercel.app/api';
const SUPABASE_URL = 'https://kpbltrbajgjhjgncxoix.supabase.co';
const STORAGE_KEY = '@nigrum_stare_auth';
type User = { id: string; email: string; full_name?: string };
type Session = { access_token: string; refresh_token: string; expires_at: number; user: User };
export type CustomerOrder = {
  reference: string;
  items: Array<{ id: string; name: string; size: string; quantity: number; unitPrice: number }>;
  amount_cents: number;
  currency: string;
  status: string;
  created_at: string;
  paid_at: string | null;
};
type AuthValue = {
  user: User | null;
  loading: boolean;
  requestCode: (email: string) => Promise<void>;
  verifyCode: (email: string, token: string) => Promise<void>;
  signInWithGoogle: () => void;
  completeOAuth: (accessToken: string, refreshToken: string) => Promise<void>;
  updateProfile: (fullName: string) => Promise<void>;
  fetchOrders: () => Promise<CustomerOrder[]>;
  signOut: () => Promise<void>;
};
const AuthContext = createContext<AuthValue | null>(null);

async function post(path: string, body: Record<string, string>) {
  const response = await fetch(`${API}/auth/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}

function toSession(data: any): Session {
  if (!data.access_token || !data.refresh_token || !data.user?.id || !data.user?.email) {
    throw new Error('The sign-in response was incomplete. Please try again.');
  }
  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600),
    user: { ...data.user, full_name: data.user.full_name || data.user.name || '' },
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    // Never leave the app trapped on the loading route if browser storage stalls.
    const fallbackTimer = setTimeout(() => { if (active) setLoading(false); }, 5000);
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (!saved) return;
        const parsed: Session = JSON.parse(saved);
        if (!parsed.refresh_token || !parsed.user?.email) return;
        let current = parsed;
        if (parsed.expires_at < Math.floor(Date.now() / 1000) + 60) {
          current = toSession(await post('refresh', { refresh_token: parsed.refresh_token }));
        }
        if (active) {
          setSession(current);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(current));
        }
      } catch {
        await AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
      } finally {
        clearTimeout(fallbackTimer);
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; clearTimeout(fallbackTimer); };
  }, []);

  const value = useMemo<AuthValue>(() => ({
    user: session?.user ?? null,
    loading,
    requestCode: async (email) => { await post('request-code', { email: email.trim().toLowerCase() }); },
    verifyCode: async (email, token) => {
      const next = toSession(await post('verify-code', { email: email.trim().toLowerCase(), token: token.trim() }));
      setSession(next);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    },
    signInWithGoogle: () => {
      if (Platform.OS !== 'web' || typeof window === 'undefined') {
        throw new Error('Google sign-in is currently available in the browser version of NIGRUM STARE.');
      }
      const redirectTo = `${window.location.origin}/oauth-callback`;
      const authorizeUrl = `${SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redirectTo)}`;
      window.location.assign(authorizeUrl);
    },
    completeOAuth: async (accessToken, refreshToken) => {
      const next = toSession(await post('oauth-session', { access_token: accessToken, refresh_token: refreshToken }));
      setSession(next);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    },
    updateProfile: async (fullName) => {
      if (!session) throw new Error('Sign in to update your account.');
      const result = await post('update-profile', { access_token: session.access_token, full_name: fullName.trim() });
      const next = { ...session, user: { ...session.user, full_name: result.full_name || fullName.trim() } };
      setSession(next);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    },
    fetchOrders: async () => {
      if (!session) throw new Error('Sign in to view your orders.');
      let current = session;
      if (current.expires_at < Math.floor(Date.now() / 1000) + 60) {
        current = toSession(await post('refresh', { refresh_token: current.refresh_token }));
        setSession(current);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(current));
      }
      const response = await fetch(`${API}/orders`, { headers: { Authorization: `Bearer ${current.access_token}` } });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'We could not load your orders.');
      return Array.isArray(data.orders) ? data.orders as CustomerOrder[] : [];
    },
    signOut: async () => {
      const accessToken = session?.access_token;
      setSession(null);
      await AsyncStorage.removeItem(STORAGE_KEY).catch((error) => {
        console.warn('Could not clear the saved sign-in session:', error);
      });
      if (accessToken) {
        void fetch(`${API}/auth/sign-out`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${accessToken}` },
        }).catch(() => undefined);
      }
    },
  }), [session, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be inside AuthProvider');
  return value;
}
