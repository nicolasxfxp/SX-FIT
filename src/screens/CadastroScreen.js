import React,{useState} from 'react';
import {Text,TextInput,TouchableOpacity,KeyboardAvoidingView,Platform,ScrollView} from 'react-native';
import {Screen,Heading,Button,Logo,fieldStyle} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';

export default function CadastroScreen({navigation}){
 const [nome,setNome]=useState('');
 const [email,setEmail]=useState('');
 const [senha,setSenha]=useState('');
 const [confirmar,setConfirmar]=useState('');
 const {updateUser}=useSX();
 return <Screen>
  <KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined} style={{flex:1}}>
   <ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center'}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
    <Logo tagline={false} size={38}/>
    <Heading title="Crie sua conta" subtitle="Sua jornada começa agora."/>
    <TextInput value={nome} onChangeText={setNome} placeholder="♙  Seu nome" placeholderTextColor={C.muted} style={fieldStyle}/>
    <TextInput value={email} onChangeText={setEmail} placeholder="✉  Seu e-mail" placeholderTextColor={C.muted} autoCapitalize="none" keyboardType="email-address" style={fieldStyle}/>
    <TextInput value={senha} onChangeText={setSenha} placeholder="♙  Sua senha" placeholderTextColor={C.muted} secureTextEntry style={fieldStyle}/>
    <TextInput value={confirmar} onChangeText={setConfirmar} placeholder="♙  Confirmar senha" placeholderTextColor={C.muted} secureTextEntry style={fieldStyle}/>
    <Button title="CADASTRAR" onPress={()=>{updateUser({name:nome||'Atleta',email});navigation.replace('Home')}}/>
    <TouchableOpacity onPress={()=>navigation.navigate('Login')} style={{alignItems:'center',padding:16}}>
      <Text style={{color:C.muted}}>Já tem uma conta? <Text style={{color:C.purple,fontWeight:'800'}}>Entrar</Text></Text>
    </TouchableOpacity>
   </ScrollView>
  </KeyboardAvoidingView>
 </Screen>;
}