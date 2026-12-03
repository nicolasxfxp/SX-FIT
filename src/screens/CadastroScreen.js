import React,{useEffect,useState} from 'react';
import {Text,TextInput,TouchableOpacity,KeyboardAvoidingView,Platform,ScrollView,Alert,ActivityIndicator} from 'react-native';
import {Screen,Heading,Button,Logo,fieldStyle} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';

export default function CadastroScreen({navigation}){
 const [nome,setNome]=useState(''),[email,setEmail]=useState(''),[senha,setSenha]=useState(''),[confirmar,setConfirmar]=useState(''),[loading,setLoading]=useState(false);
 const {signUp,authConfigured,session,ready}=useSX();
 useEffect(()=>{if(session&&ready)navigation.replace('Home');},[session,ready,navigation]);
 const register=async()=>{
  const cleanName=nome.trim(),cleanEmail=email.trim().toLowerCase();
  if(cleanName.length<2)return Alert.alert('Nome inválido','Digite seu nome.');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail))return Alert.alert('E-mail inválido','Digite um endereço de e-mail válido.');
  if(senha.length<8||!/[A-Za-z]/.test(senha)||!/[0-9]/.test(senha))return Alert.alert('Senha fraca','Use pelo menos 8 caracteres, incluindo letras e números.');
  if(senha!==confirmar)return Alert.alert('Senhas diferentes','Confira a confirmação da senha.');
  if(loading)return;
  setLoading(true);
  try{
   const result=await signUp(cleanName,cleanEmail,senha);
   if(result.session){}
   else Alert.alert('Confirme seu e-mail','Enviamos um link de confirmação. Confirme seu endereço para depois entrar no SX FIT.',[{text:'Entendi',onPress:()=>navigation.replace('Login')}]);
  }catch(error){Alert.alert('Não foi possível criar a conta',error.message||'Tente novamente.');}
  finally{setLoading(false);}
 };
 return <Screen><KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined} style={{flex:1}}>
  <ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center'}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
   <Logo tagline={false} size={38}/><Heading title="Crie sua conta" subtitle="Cadastre-se com segurança para começar sua jornada."/>
   {!authConfigured?<Text style={{color:'#FFD6A8',fontSize:12,marginBottom:12}}>Configure o Supabase no arquivo .env antes de criar contas reais.</Text>:null}
   <TextInput value={nome} onChangeText={setNome} placeholder="♙  Seu nome" placeholderTextColor={C.muted} autoCapitalize="words" maxLength={60} style={fieldStyle}/>
   <TextInput value={email} onChangeText={setEmail} placeholder="✉  Seu e-mail" placeholderTextColor={C.muted} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" textContentType="emailAddress" style={fieldStyle}/>
   <TextInput value={senha} onChangeText={setSenha} placeholder="♙  Senha (mínimo 8 caracteres)" placeholderTextColor={C.muted} secureTextEntry textContentType="newPassword" style={fieldStyle}/>
   <TextInput value={confirmar} onChangeText={setConfirmar} placeholder="♙  Confirmar senha" placeholderTextColor={C.muted} secureTextEntry textContentType="newPassword" style={fieldStyle}/>
   <Button title={loading?'CRIANDO CONTA...':'CADASTRAR COM SEGURANÇA'} onPress={register}/>
   {loading?<ActivityIndicator color={C.purple} style={{marginTop:10}}/>:null}
   <TouchableOpacity onPress={()=>navigation.navigate('Login')} style={{alignItems:'center',padding:16}}><Text style={{color:C.muted}}>Já tem uma conta? <Text style={{color:C.purple,fontWeight:'800'}}>Entrar</Text></Text></TouchableOpacity>
  </ScrollView>
 </KeyboardAvoidingView></Screen>;
}
