import React, { useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, View, Alert, ActivityIndicator } from 'react-native';
import { Screen, Heading, Button, Logo, fieldStyle } from '../components/UI';
import { useSX } from '../context/SXContext';
import { COLORS as C } from '../theme';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, authConfigured, session, ready } = useSX();

  useEffect(() => { if (session && ready) navigation.replace('Home'); }, [session, ready, navigation]);

  const enter = async () => {
    const normalized = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) return Alert.alert('E-mail inválido', 'Digite um endereço de e-mail válido.');
    if (senha.length < 8) return Alert.alert('Senha inválida', 'Sua senha deve ter pelo menos 8 caracteres.');
    if (loading) return;
    setLoading(true);
    try {
      await signIn(normalized, senha);
    } catch (error) {
      Alert.alert('Não foi possível entrar', error.message || 'Confira seus dados e tente novamente.');
    } finally { setLoading(false); }
  };

  return <Screen><KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined} style={{flex:1}}>
    <ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center'}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <Logo />
      <View style={{marginBottom:25}}><Heading title="Bem-vindo de volta" subtitle="Entre com sua conta SX FIT para continuar sua evolução."/></View>
      {!authConfigured ? <View style={{backgroundColor:'#2B1B13',borderColor:'#A66A32',borderWidth:1,borderRadius:13,padding:12,marginBottom:13}}><Text style={{color:'#FFD6A8',fontSize:12,lineHeight:18}}>O login real ainda não está configurado. Adicione a URL e a chave pública do Supabase no arquivo .env e gere novamente o app.</Text></View> : null}
      <TextInput value={email} onChangeText={setEmail} placeholder="✉  Seu e-mail" placeholderTextColor={C.muted} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" textContentType="emailAddress" style={fieldStyle}/>
      <TextInput value={senha} onChangeText={setSenha} placeholder="♙  Sua senha" placeholderTextColor={C.muted} secureTextEntry textContentType="password" style={fieldStyle}/>
      <TouchableOpacity onPress={()=>navigation.navigate('EsqueceuSenha')} style={{alignSelf:'flex-end',paddingVertical:8}}><Text style={{color:C.purple,fontWeight:'700'}}>Esqueceu sua senha?</Text></TouchableOpacity>
      <Button title={loading?'ENTRANDO...':'ENTRAR NA MINHA CONTA'} onPress={enter}/>
      {loading?<ActivityIndicator color={C.purple} style={{marginTop:10}}/>:null}
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',marginVertical:19}}><View style={{height:1,backgroundColor:'#373044',flex:1}}/><Text style={{color:C.muted,marginHorizontal:14}}>ou</Text><View style={{height:1,backgroundColor:'#373044',flex:1}}/></View>
      <Button title="CRIAR CONTA" secondary onPress={()=>navigation.navigate('Cadastro')}/>
    </ScrollView>
  </KeyboardAvoidingView></Screen>;
}
