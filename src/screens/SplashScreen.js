import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { COLORS as C } from '../theme';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useSX } from '../context/SXContext';

export default function SplashScreen({ navigation }) {
  const { updateUser, ready, user } = useSX();

  useEffect(() => {
    if (!ready) return undefined;
    let active = true;

    const abrirApp = async () => {
      try {
        if (!isSupabaseConfigured) {
          if (user?.email) navigation.replace('Home');
          else navigation.replace('Login');
          return;
        }

        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        if (!active) return;

        const currentUser = data.session?.user;
        if (currentUser) {
          const email = currentUser.email || '';
          updateUser({
            email,
            name: currentUser.user_metadata?.full_name || email.split('@')[0] || 'Atleta'
          });
          navigation.replace('Home');
        } else {
          navigation.replace('Login');
        }
      } catch (error) {
        console.warn('SX FIT: não foi possível recuperar a sessão:', error?.message);
        if (active) navigation.replace('Login');
      }
    };

    const timer = setTimeout(abrirApp, 650);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [navigation, ready, updateUser, user?.email]);

  return (
    <View style={{ flex: 1, backgroundColor: C.background, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: C.text, fontSize: 48, fontWeight: '900', letterSpacing: 3 }}>
        SX <Text style={{ color: C.purple }}>FIT</Text>
      </Text>
      <Text style={{ color: C.muted, letterSpacing: 3, marginTop: 8 }}>SEU TREINO. SUA EVOLUÇÃO.</Text>
      <ActivityIndicator color={C.purple} style={{ marginTop: 42 }} />
    </View>
  );
}
