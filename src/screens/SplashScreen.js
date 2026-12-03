import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { COLORS as C } from '../theme';
export default function SplashScreen({ navigation }) {
  useEffect(() => { const t = setTimeout(() => navigation.replace('Login'), 1300); return () => clearTimeout(t); }, [navigation]);
  return <View style={{flex:1,backgroundColor:C.background,alignItems:'center',justifyContent:'center'}}>
    <Text style={{color:C.text,fontSize:48,fontWeight:'900',letterSpacing:3}}>SX <Text style={{color:C.purple}}>FIT</Text></Text>
    <Text style={{color:C.muted,letterSpacing:3,marginTop:8}}>SEU TREINO. SUA EVOLUÇÃO.</Text>
    <ActivityIndicator color={C.purple} style={{marginTop:42}} />
  </View>;
}