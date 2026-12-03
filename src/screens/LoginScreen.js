import React, { useState } from 'react';
import { Text, TextInput, Alert } from 'react-native';
import { Screen, Heading, Button, styles } from '../components/UI';
import { useSX } from '../context/SXContext';
import { COLORS as C } from '../theme';
export default function LoginScreen({ navigation }) {
 const [email,setEmail]=useState(''); const [senha,setSenha]=useState('');
 const { updateUser }=useSX();
 return <Screen><Text style={{color:C.text,fontSize:34,fontWeight:'900',marginBottom:42}}>SX <Text style={{color:C.purple}}>FIT</Text></Text>
 <Heading title="Bem-vindo de volta" subtitle="Entre para continuar sua evolução."/>
 <TextInput value={email} onChangeText={setEmail} placeholder="Seu e-mail" placeholderTextColor={C.muted} autoCapitalize="none" keyboardType="email-address" style={field}/>
 <TextInput value={senha} onChangeText={setSenha} placeholder="Sua senha" placeholderTextColor={C.muted} secureTextEntry style={field}/>
 <Button title="ENTRAR NA MINHA CONTA" onPress={()=>{updateUser({email,name:email.split('@')[0]||'Atleta'});navigation.replace('Home')}}/>
 <Button title="CRIAR CONTA" secondary onPress={()=>navigation.navigate('Cadastro')}/>
 </Screen>;
}
const field={backgroundColor:C.card,color:C.text,padding:16,borderRadius:13,marginBottom:12,borderWidth:1,borderColor:C.border};