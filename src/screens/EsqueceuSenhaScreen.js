import React,{useState} from 'react';
import {Text,TextInput,TouchableOpacity,Alert,KeyboardAvoidingView,Platform,ScrollView,ActivityIndicator} from 'react-native';
import {Screen,Heading,Button,Logo,fieldStyle} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';

export default function EsqueceuSenhaScreen({navigation}){
 const [email,setEmail]=useState(''),[loading,setLoading]=useState(false);
 const {resetPassword}=useSX();
 const send=async()=>{
  const clean=email.trim().toLowerCase();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean))return Alert.alert('E-mail inválido','Digite o e-mail cadastrado.');
  setLoading(true);
  try{await resetPassword(clean);Alert.alert('Confira seu e-mail','Se houver uma conta cadastrada para esse endereço, você receberá as instruções de recuperação.');}
  catch(error){Alert.alert('Não foi possível enviar',error.message||'Tente novamente.');}
  finally{setLoading(false);}
 };
 return <Screen><KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined} style={{flex:1}}>
  <ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center'}} keyboardShouldPersistTaps="handled">
   <TouchableOpacity onPress={()=>navigation.goBack()} style={{marginBottom:25}}><Text style={{color:C.text,fontSize:25}}>‹</Text></TouchableOpacity>
   <Logo tagline={false}/><Heading title="Recuperar senha" subtitle="Digite seu e-mail para receber um link seguro de recuperação."/>
   <TextInput value={email} onChangeText={setEmail} placeholder="✉  Seu e-mail" placeholderTextColor={C.muted} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" style={fieldStyle}/>
   <Button title={loading?'ENVIANDO...':'ENVIAR LINK DE RECUPERAÇÃO'} onPress={send}/>
   {loading?<ActivityIndicator color={C.purple} style={{marginTop:10}}/>:null}
   <TouchableOpacity onPress={()=>navigation.navigate('Login')} style={{alignItems:'center',padding:18}}><Text style={{color:C.purple,fontWeight:'700'}}>‹  Voltar ao login</Text></TouchableOpacity>
  </ScrollView>
 </KeyboardAvoidingView></Screen>;
}
