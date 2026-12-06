import React,{useState} from 'react';
import {Text,TextInput,TouchableOpacity,Alert,KeyboardAvoidingView,Platform,ScrollView} from 'react-native';
import {Screen,Heading,Button,Logo,fieldStyle} from '../components/UI';
import {COLORS as C} from '../theme';
import {supabase} from '../lib/supabase';

export default function EsqueceuSenhaScreen({navigation}){
 const [email,setEmail]=useState('');
 const [loading,setLoading]=useState(false);
 const enviar=async()=>{
  const normalizedEmail=email.trim().toLowerCase();
  if(!normalizedEmail) return Alert.alert('SX FIT','Digite seu e-mail.');
  setLoading(true);
  try{
   const {error}=await supabase.auth.resetPasswordForEmail(normalizedEmail);
   if(error) throw error;
   Alert.alert('E-mail enviado','Se existir uma conta com esse endereço, você receberá as instruções para redefinir sua senha.');
  }catch(error){
   Alert.alert('Não foi possível enviar',error.message||'Tente novamente.');
  }finally{setLoading(false);}
 };
 return <Screen>
  <KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined} style={{flex:1}}>
   <ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center'}} keyboardShouldPersistTaps="handled">
    <TouchableOpacity onPress={()=>navigation.goBack()} style={{marginBottom:25}}><Text style={{color:C.text,fontSize:25}}>‹</Text></TouchableOpacity>
    <Logo tagline={false}/>
    <Heading title="Recuperar senha" subtitle="Digite seu e-mail para receber as instruções de recuperação."/>
    <TextInput value={email} onChangeText={setEmail} placeholder="✉  Seu e-mail" placeholderTextColor={C.muted} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" style={fieldStyle}/>
    <Button title={loading?"ENVIANDO...":"ENVIAR"} onPress={enviar}/>
    <TouchableOpacity onPress={()=>navigation.navigate('Login')} style={{alignItems:'center',padding:18}}><Text style={{color:C.purple,fontWeight:'700'}}>‹  Voltar ao login</Text></TouchableOpacity>
   </ScrollView>
  </KeyboardAvoidingView>
 </Screen>;
}
