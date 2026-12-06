import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SXContext = createContext(null);
const KEY = '@sxfit:state:v1';
const initial = { user: { name: 'Atleta', email: '' }, plan: [], completed: [], runs: [], workoutHistory: [] };

export function SXProvider({ children }) {
  const [data, setData] = useState(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(KEY).then(raw => {
      if (!mounted || !raw) return;
      const parsed = JSON.parse(raw);
      setData({
        ...initial,
        ...parsed,
        user: { ...initial.user, ...(parsed.user || {}) },
        plan: Array.isArray(parsed.plan) ? parsed.plan : [],
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        runs: Array.isArray(parsed.runs) ? parsed.runs : [],
        workoutHistory: Array.isArray(parsed.workoutHistory) ? parsed.workoutHistory : []
      });
    }).catch(() => {}).finally(() => {
      if (mounted) setReady(true);
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(data)).catch(() => {});
  }, [data, ready]);

  const updateUser = useCallback(user => {
    setData(old => ({ ...old, user: { ...old.user, ...user } }));
  }, []);

  const savePlan = useCallback(plan => {
    setData(old => ({ ...old, plan, completed: [] }));
  }, []);

  const completeWorkout = useCallback(id => setData(old => {
    if (old.completed.includes(id)) return old;
    const workout = (old.plan || []).find(item => item.id === id);
    const historyItem = {
      id: String(Date.now()),
      workoutId: id,
      name: workout?.name || 'Treino concluído',
      date: new Date().toISOString(),
      exercisesCount: workout?.exercises?.length || 0
    };
    return {
      ...old,
      completed: [...old.completed, id],
      workoutHistory: [historyItem, ...(old.workoutHistory || [])]
    };
  }), []);

  const saveRun = useCallback(run => {
    setData(old => ({ ...old, runs: [run, ...(old.runs || [])] }));
  }, []);

  const resetProgress = useCallback(() => {
    setData(old => ({ ...old, completed: [] }));
  }, []);

  return (
    <SXContext.Provider value={{ ...data, ready, updateUser, savePlan, completeWorkout, saveRun, resetProgress }}>
      {children}
    </SXContext.Provider>
  );
}

export function useSX() {
  const value = useContext(SXContext);
  if (!value) throw new Error('useSX precisa estar dentro de SXProvider');
  return value;
}
