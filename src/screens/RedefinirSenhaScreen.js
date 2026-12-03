import React,{useState} from 'react';
import {Text,TextInput,Alert,KeyboardAvoidingView,Platform,ScrollView,ActivityIndicator} from 'react-native';
import {Screen,Heading,Button,Logo,fieldStyle} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';

export default function RedefinirSenhaScreen({navigation}){
 const [password,setPassword]=useState(''),[confirm,setConfirm]=useState(''),[loading,setLoading]=useState(false);
 const {updatePassword}=useSX();
 const save=async()=>{
  if(password.length<8||!/[A-Za-z]/.test(password)||!/[0-9]/.test(password))return Alert.alert('Senha fraca','Use pelo menos 8 caracteres, incluindo letras e números.');
  if(password!==confirm)return Alert.alert('Senhas diferentes','Confira a confirmação da senha.');
  setLoading(true);
  try{await updatePassword(password);Alert.alert('Senha atualizada','Sua senha foi alterada com segurança.',[{text:'Entrar no SX FIT',onPress:()=>navigation.replace('Home')}]);}
  catch(error){Alert.alert('Não foi possível alterar a senha',error.message||'Abra novamente o link recebido por e-mail.');}
  finally{setLoading(false);}
 };
 return <Screen><KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined} style={{flex:1}}>
  <ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center'}} keyboardShouldPersistTaps="handled">
   <Logo tagline={false}/><Heading title="Nova senha" subtitle="Crie uma nova senha para proteger sua conta SX FIT."/>
   <TextInput value={password} onChangeText={setPassword} placeholder="Nova senha (mínimo 8 caracteres)" placeholderTextColor={C.muted} secureTextEntry textContentType="newPassword" style={fieldStyle}/>
   <TextInput value={confirm} onChangeText={setConfirm} placeholder="Confirmar nova senha" placeholderTextColor={C.muted} secureTextEntry textContentType="newPassword" style={fieldStyle}/>
   <Button title={loading?'SALVANDO...':'SALVAR NOVA SENHA'} onPress={save}/>
   {loading?<ActivityIndicator color={C.purple} style={{marginTop:10}}/>:null}
  </ScrollView>
 </KeyboardAvoidingView></Screen>;
}
