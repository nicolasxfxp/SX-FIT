import React,{useState} from 'react';
import {Text,TextInput,TouchableOpacity,Alert,KeyboardAvoidingView,Platform,ScrollView} from 'react-native';
import {Screen,Heading,Button,Logo,fieldStyle} from '../components/UI';
import {COLORS as C} from '../theme';

export default function EsqueceuSenhaScreen({navigation}){
 const [email,setEmail]=useState('');
 return <Screen>
  <KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined} style={{flex:1}}>
   <ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center'}} keyboardShouldPersistTaps="handled">
    <TouchableOpacity onPress={()=>navigation.goBack()} style={{marginBottom:25}}><Text style={{color:C.text,fontSize:25}}>‹</Text></TouchableOpacity>
    <Logo tagline={false}/>
    <Heading title="Recuperar senha" subtitle="Digite seu e-mail para receber as instruções de recuperação."/>
    <TextInput value={email} onChangeText={setEmail} placeholder="✉  Seu e-mail" placeholderTextColor={C.muted} autoCapitalize="none" keyboardType="email-address" style={fieldStyle}/>
    <Button title="ENVIAR" onPress={()=>Alert.alert('SX FIT','A recuperação por e-mail será ativada quando o serviço de autenticação estiver configurado.')}/>
    <TouchableOpacity onPress={()=>navigation.navigate('Login')} style={{alignItems:'center',padding:18}}><Text style={{color:C.purple,fontWeight:'700'}}>‹  Voltar ao login</Text></TouchableOpacity>
   </ScrollView>
  </KeyboardAvoidingView>
 </Screen>;
}