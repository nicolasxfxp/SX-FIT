import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Linking } from 'react-native';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const SXContext = createContext(null);
const initial = { user: { name: 'Atleta' }, plan: [], completed: [], runs: [], workoutHistory: [] };

export function SXProvider({ children }) {
  const [data, setData] = useState(initial);
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [ready, setReady] = useState(false);
  const [loadedUserId, setLoadedUserId] = useState(null);

  useEffect(() => {
    if (!supabase) { setAuthLoading(false); return undefined; }
    let active = true;
    const handleUrl = async url => {
      try {
        if (!url) return;
        const code = new URL(url).searchParams.get('code');
        if (code) await supabase.auth.exchangeCodeForSession(code);
      } catch (_) {}
    };
    Linking.getInitialURL().then(handleUrl).catch(() => {});
    const urlSubscription = Linking.addEventListener('url', event => handleUrl(event.url));
    supabase.auth.getSession()
      .then(({ data: result }) => { if (active) setSession(result.session); })
      .catch(() => { if (active) setSession(null); })
      .finally(() => { if (active) setAuthLoading(false); });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (active) setSession(nextSession);
    });
    return () => { active = false; listener.subscription.unsubscribe(); urlSubscription.remove(); };
  }, []);

  const userId = session?.user?.id || null;
  useEffect(() => {
    let active = true;
    setReady(false);
    if (!userId) {
      setData(initial);
      setLoadedUserId(null);
      setReady(true);
      return () => { active = false; };
    }
    AsyncStorage.getItem('@sxfit:state:v2:' + userId)
      .then(raw => {
        if (!active) return;
        if (!raw) { setData(initial); return; }
        const parsed = JSON.parse(raw);
        setData({
          ...initial, ...parsed,
          plan: Array.isArray(parsed.plan) ? parsed.plan : [],
          completed: Array.isArray(parsed.completed) ? parsed.completed : [],
          runs: Array.isArray(parsed.runs) ? parsed.runs : [],
          workoutHistory: Array.isArray(parsed.workoutHistory) ? parsed.workoutHistory : []
        });
      })
      .catch(() => { if (active) setData(initial); })
      .finally(() => { if (active) { setLoadedUserId(userId); setReady(true); } });
    return () => { active = false; };
  }, [userId]);

  useEffect(() => {
    if (ready && userId && loadedUserId === userId) AsyncStorage.setItem('@sxfit:state:v2:' + userId, JSON.stringify(data)).catch(() => {});
  }, [data, ready, userId, loadedUserId]);

  const requireAuth = () => {
    if (!supabase) throw new Error('O serviço de contas ainda não foi configurado. Configure as variáveis do Supabase antes de continuar.');
  };
  const signIn = async (email, password) => {
    requireAuth();
    const { data: result, error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    if (error) throw error;
    return result;
  };
  const signUp = async (name, email, password) => {
    requireAuth();
    const { data: result, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(), password,
      options: { data: { name: name.trim() } }
    });
    if (error) throw error;
    return result;
  };
  const resetPassword = async email => {
    requireAuth();
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), { redirectTo: 'sxfit://reset-password' });
    if (error) throw error;
  };
  const updatePassword = async password => {
    requireAuth();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
  };
  const signOut = async () => {
    requireAuth();
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  const updateUser = changes => setData(old => ({ ...old, user: { ...old.user, ...changes } }));
  const savePlan = plan => setData(old => ({ ...old, plan, completed: [] }));
  const completeWorkout = id => setData(old => {
    if (old.completed.includes(id)) return old;
    const workout = (old.plan || []).find(item => item.id === id);
    const historyItem = { id: String(Date.now()), workoutId: id, name: workout?.name || 'Treino concluído', date: new Date().toISOString(), exercisesCount: workout?.exercises?.length || 0 };
    return { ...old, completed: [...old.completed, id], workoutHistory: [historyItem, ...(old.workoutHistory || [])] };
  });
  const saveRun = run => setData(old => ({ ...old, runs: [run, ...(old.runs || [])] }));
  const resetProgress = () => setData(old => ({ ...old, completed: [], workoutHistory: [], runs: [] }));

  const user = useMemo(() => ({
    id: session?.user?.id || null,
    email: session?.user?.email || '',
    name: session?.user?.user_metadata?.name || data.user?.name || session?.user?.email?.split('@')[0] || 'Atleta'
  }), [session, data.user]);

  return <SXContext.Provider value={{
    ...data, user, session, authLoading, ready, authConfigured: isSupabaseConfigured,
    signIn, signUp, resetPassword, updatePassword, signOut, updateUser, savePlan, completeWorkout, saveRun, resetProgress
  }}>{children}</SXContext.Provider>;
}

export function useSX() {
  const value = useContext(SXContext);
  if (!value) throw new Error('useSX precisa estar dentro de SXProvider');
  return value;
}
