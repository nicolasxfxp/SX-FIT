import React,{useState} from 'react';
import {Text,TextInput} from 'react-native';
import {Screen,Heading,Button} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';
export default function CadastroScreen({navigation}){
 const [nome,setNome]=useState('');const [email,setEmail]=useState('');const [senha,setSenha]=useState('');const {updateUser}=useSX();
 const field={backgroundColor:C.card,color:C.text,padding:16,borderRadius:13,marginBottom:12,borderWidth:1,borderColor:C.border};
 return <Screen><Heading title="Criar conta" subtitle="Comece hoje sua evolução."/>
 <TextInput value={nome} onChangeText={setNome} placeholder="Seu nome" placeholderTextColor={C.muted} style={field}/>
 <TextInput value={email} onChangeText={setEmail} placeholder="E-mail" placeholderTextColor={C.muted} autoCapitalize="none" style={field}/>
 <TextInput value={senha} onChangeText={setSenha} placeholder="Senha" placeholderTextColor={C.muted} secureTextEntry style={field}/>
 <Button title="CRIAR MINHA CONTA" onPress={()=>{updateUser({name:nome||'Atleta',email});navigation.replace('Home')}}/>
 <Button title="VOLTAR" secondary onPress={()=>navigation.goBack()}/></Screen>;
}