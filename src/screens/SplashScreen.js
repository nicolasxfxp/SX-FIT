import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { COLORS as C } from '../theme';
import { supabase } from '../lib/supabase';
import { useSX } from '../context/SXContext';

export default function SplashScreen({ navigation }) {
  const { updateUser } = useSX();

  useEffect(() => {
    let active = true;
    const abrirApp = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (!active) return;
        const user = data.session?.user;
        if (user) {
          const email = user.email || '';
          updateUser({
            email,
            name: user.user_metadata?.full_name || email.split('@')[0] || 'Atleta'
          });
          navigation.replace('Home');
        } else {
          navigation.replace('Login');
        }
      } catch {
        if (active) navigation.replace('Login');
      }
    };
    const timer = setTimeout(abrirApp, 900);
    return () => { active = false; clearTimeout(timer); };
  }, [navigation, updateUser]);

  return <View style={{flex:1,backgroundColor:C.background,alignItems:'center',justifyContent:'center'}}>
    <Text style={{color:C.text,fontSize:48,fontWeight:'900',letterSpacing:3}}>SX <Text style={{color:C.purple}}>FIT</Text></Text>
    <Text style={{color:C.muted,letterSpacing:3,marginTop:8}}>SEU TREINO. SUA EVOLUÇÃO.</Text>
    <ActivityIndicator color={C.purple} style={{marginTop:42}} />
  </View>;
}
