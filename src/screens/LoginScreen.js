import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { Screen, Heading, Button, Logo, fieldStyle } from '../components/UI';
import { useSX } from '../context/SXContext';
import { COLORS as C } from '../theme';

export default function LoginScreen({ navigation }) {
  const [email,setEmail]=useState('');
  const [senha,setSenha]=useState('');
  const { updateUser }=useSX();
  return <Screen>
    <KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined} style={{flex:1}}>
      <ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center'}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Logo />
        <View style={{marginBottom:25}}>
          <Heading title="Bem-vindo de volta" subtitle="Faça login para continuar sua evolução."/>
        </View>
        <TextInput value={email} onChangeText={setEmail} placeholder="✉  Seu e-mail" placeholderTextColor={C.muted} autoCapitalize="none" keyboardType="email-address" style={fieldStyle}/>
        <TextInput value={senha} onChangeText={setSenha} placeholder="♙  Sua senha" placeholderTextColor={C.muted} secureTextEntry style={fieldStyle}/>
        <TouchableOpacity onPress={()=>navigation.navigate('EsqueceuSenha')} style={{alignSelf:'flex-end',paddingVertical:8}}>
          <Text style={{color:C.purple,fontWeight:'700'}}>Esqueceu sua senha?</Text>
        </TouchableOpacity>
        <Button title="ENTRAR" onPress={()=>{updateUser({email,name:email.split('@')[0]||'Atleta'});navigation.replace('Home')}}/>
        <View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',marginVertical:19}}>
          <View style={{height:1,backgroundColor:'#373044',flex:1}}/><Text style={{color:C.muted,marginHorizontal:14}}>ou</Text><View style={{height:1,backgroundColor:'#373044',flex:1}}/>
        </View>
        <Button title="CRIAR CONTA" secondary onPress={()=>navigation.navigate('Cadastro')}/>
      </ScrollView>
    </KeyboardAvoidingView>
  </Screen>;
}