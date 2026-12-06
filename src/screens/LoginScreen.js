import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, View, Alert } from 'react-native';
import { Screen, Heading, Button, Logo, fieldStyle } from '../components/UI';
import { useSX } from '../context/SXContext';
import { COLORS as C } from '../theme';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function LoginScreen({ navigation }) {
  const [email,setEmail]=useState('');
  const [senha,setSenha]=useState('');
  const [loading,setLoading]=useState(false);
  const { updateUser }=useSX();

  const entrar = async () => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !senha) return Alert.alert('SX FIT','Preencha seu e-mail e sua senha.');
    if (!isSupabaseConfigured) {
      return Alert.alert('Modo demonstração','Para usar login com conta real, configure o Supabase. Para apresentar o aplicativo, use o botão “ENTRAR NA DEMONSTRAÇÃO”.');
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email: normalizedEmail, password: senha });
      if (error) throw error;
      updateUser({ email: data.user.email || normalizedEmail, name: data.user.user_metadata?.full_name || normalizedEmail.split('@')[0] || 'Atleta' });
      navigation.replace('Home');
    } catch (error) {
      Alert.alert('Não foi possível entrar', error.message || 'Verifique seus dados e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const entrarDemo = () => {
    updateUser({ name: 'Atleta Demonstração', email: 'demo@sxfit.app' });
    navigation.replace('Home');
  };

  return <Screen>
    <KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined} style={{flex:1}}>
      <ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center'}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Logo />
        <View style={{marginBottom:25}}>
          <Heading title="Bem-vindo de volta" subtitle="Faça login para continuar sua evolução."/>
        </View>
        <TextInput value={email} onChangeText={setEmail} placeholder="✉  Seu e-mail" placeholderTextColor={C.muted} autoCapitalize="none" keyboardType="email-address" autoCorrect={false} style={fieldStyle}/>
        <TextInput value={senha} onChangeText={setSenha} placeholder="♙  Sua senha" placeholderTextColor={C.muted} secureTextEntry style={fieldStyle}/>
        <TouchableOpacity onPress={()=>navigation.navigate('EsqueceuSenha')} style={{alignSelf:'flex-end',paddingVertical:8}}>
          <Text style={{color:C.purple,fontWeight:'700'}}>Esqueceu sua senha?</Text>
        </TouchableOpacity>
        <Button title={loading ? "ENTRANDO..." : "ENTRAR"} onPress={entrar} />
        {!isSupabaseConfigured ? <>
          <View style={{backgroundColor:'#21162F',borderWidth:1,borderColor:'#7043A0',borderRadius:14,padding:12,marginTop:14}}>
            <Text style={{color:'#D8C0F5',fontSize:11,textAlign:'center',lineHeight:17}}>VERSÃO DE APRESENTAÇÃO • acesso demonstrativo sem cadastro</Text>
          </View>
          <Button title="ENTRAR NA DEMONSTRAÇÃO" secondary onPress={entrarDemo}/>
        </> : null}
        <View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',marginVertical:19}}>
          <View style={{height:1,backgroundColor:'#373044',flex:1}}/><Text style={{color:C.muted,marginHorizontal:14}}>ou</Text><View style={{height:1,backgroundColor:'#373044',flex:1}}/>
        </View>
        <Button title="CRIAR CONTA" secondary onPress={()=>navigation.navigate('Cadastro')}/>
      </ScrollView>
    </KeyboardAvoidingView>
  </Screen>;
}
