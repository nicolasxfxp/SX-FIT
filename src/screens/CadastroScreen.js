import React,{useState} from 'react';
import {Text,TextInput,TouchableOpacity,KeyboardAvoidingView,Platform,ScrollView,Alert} from 'react-native';
import {Screen,Heading,Button,Logo,fieldStyle} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';
import {supabase} from '../lib/supabase';

export default function CadastroScreen({navigation}){
 const [nome,setNome]=useState('');
 const [email,setEmail]=useState('');
 const [senha,setSenha]=useState('');
 const [confirmar,setConfirmar]=useState('');
 const [loading,setLoading]=useState(false);
 const {updateUser}=useSX();

 const cadastrar=async()=>{
  const normalizedEmail=email.trim().toLowerCase();
  if(!nome.trim()||!normalizedEmail||!senha||!confirmar) return Alert.alert('SX FIT','Preencha todos os campos.');
  if(senha.length<6) return Alert.alert('Senha muito curta','Use pelo menos 6 caracteres.');
  if(senha!==confirmar) return Alert.alert('Senhas diferentes','Confira a confirmação da senha.');
  setLoading(true);
  try{
   const {data,error}=await supabase.auth.signUp({
    email:normalizedEmail,
    password:senha,
    options:{data:{full_name:nome.trim()}}
   });
   if(error) throw error;
   updateUser({name:nome.trim(),email:normalizedEmail});
   if(data.session){
    navigation.replace('Home');
   }else{
    Alert.alert('Confirme seu e-mail','Enviamos um link de confirmação para seu e-mail. Depois de confirmar, volte ao SX FIT e entre na sua conta.',[{text:'OK',onPress:()=>navigation.replace('Login')}]);
   }
  }catch(error){
   Alert.alert('Não foi possível criar a conta',error.message||'Tente novamente.');
  }finally{
   setLoading(false);
  }
 };

 return <Screen>
  <KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined} style={{flex:1}}>
   <ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center'}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
    <Logo tagline={false} size={38}/>
    <Heading title="Crie sua conta" subtitle="Sua jornada começa agora."/>
    <TextInput value={nome} onChangeText={setNome} placeholder="♙  Seu nome" placeholderTextColor={C.muted} style={fieldStyle}/>
    <TextInput value={email} onChangeText={setEmail} placeholder="✉  Seu e-mail" placeholderTextColor={C.muted} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" style={fieldStyle}/>
    <TextInput value={senha} onChangeText={setSenha} placeholder="♙  Sua senha (mínimo 6 caracteres)" placeholderTextColor={C.muted} secureTextEntry style={fieldStyle}/>
    <TextInput value={confirmar} onChangeText={setConfirmar} placeholder="♙  Confirmar senha" placeholderTextColor={C.muted} secureTextEntry style={fieldStyle}/>
    <Button title={loading?"CRIANDO CONTA...":"CADASTRAR"} onPress={cadastrar}/>
    <TouchableOpacity onPress={()=>navigation.navigate('Login')} style={{alignItems:'center',padding:16}}>
      <Text style={{color:C.muted}}>Já tem uma conta? <Text style={{color:C.purple,fontWeight:'800'}}>Entrar</Text></Text>
    </TouchableOpacity>
   </ScrollView>
  </KeyboardAvoidingView>
 </Screen>;
}
