import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SXContext = createContext(null);
const KEY = '@sxfit:state:v1';
const initial = { user: { name: 'Atleta', email: '' }, plan: [], completed: [] };

export function SXProvider({ children }) {
  const [data, setData] = useState(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then(raw => {
      if (raw) setData({ ...initial, ...JSON.parse(raw) });
    }).catch(() => {}).finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(data)).catch(() => {});
  }, [data, ready]);

  const updateUser = user => setData(old => ({ ...old, user: { ...old.user, ...user } }));
  const savePlan = plan => setData(old => ({ ...old, plan, completed: [] }));
  const completeWorkout = id => setData(old => ({
    ...old,
    completed: old.completed.includes(id) ? old.completed : [...old.completed, id]
  }));
  const resetProgress = () => setData(old => ({ ...old, completed: [] }));

  return (
    <SXContext.Provider value={{ ...data, ready, updateUser, savePlan, completeWorkout, resetProgress }}>
      {children}
    </SXContext.Provider>
  );
}

export function useSX() {
  const value = useContext(SXContext);
  if (!value) throw new Error('useSX precisa estar dentro de SXProvider');
  return value;
}