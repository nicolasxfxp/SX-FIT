import React,{useState} from 'react';
import {Text,TextInput,ScrollView,TouchableOpacity} from 'react-native';
import {Screen,Heading,Panel,Button} from '../components/UI';
import {COLORS as C} from '../theme';
export default function SXIAScreen(){
 const [question,setQuestion]=useState('');const [messages,setMessages]=useState([{role:'assistant',text:'Olá! Eu sou a SX IA. Posso ajudar com seus treinos e sua alimentação. A conexão com a inteligência artificial será ativada quando configurarmos a API.'}]);
 const send=()=>{if(!question.trim())return;setMessages(old=>[...old,{role:'user',text:question.trim()},{role:'assistant',text:'Recebi sua pergunta! Para responder com inteligência artificial de verdade, precisamos configurar a chave da API com segurança no servidor.'}]);setQuestion('')};
 return <Screen><Heading title="SX IA" subtitle="Sua assistente de treino e alimentação."/>
 <ScrollView style={{flex:1}}>{messages.map((m,i)=><Panel key={i}><Text style={{color:C.purple,fontWeight:'800'}}>{m.role==='assistant'?'SX IA':'Você'}</Text><Text style={{color:C.text,marginTop:7,lineHeight:21}}>{m.text}</Text></Panel>)}</ScrollView>
 <TextInput value={question} onChangeText={setQuestion} placeholder="Pergunte sobre treino ou alimentação..." placeholderTextColor={C.muted} style={{backgroundColor:C.card,color:C.text,padding:15,borderRadius:13,borderWidth:1,borderColor:C.border}}/>
 <Button title="ENVIAR" onPress={send}/>
 </Screen>;
}