import React,{useState} from 'react';
import {Text,TextInput,ScrollView,TouchableOpacity,View} from 'react-native';
import {Screen,BottomNav} from '../components/UI';
import {COLORS as C} from '../theme';
export default function SXIAScreen({navigation}) {
 const [question,setQuestion]=useState('');
 const [messages,setMessages]=useState([{role:'assistant',text:'Olá! Eu sou a SX IA, sua assistente fitness. Posso ajudar com treinos, exercícios e alimentação. O que vamos melhorar hoje?'}]);
 const send=()=>{if(!question.trim())return;setMessages(old=>[...old,{role:'user',text:question.trim()},{role:'assistant',text:'Sua mensagem foi recebida. Para gerar respostas inteligentes de verdade, precisamos finalizar a conexão segura com a API da SX IA.'}]);setQuestion('');};
 const suggestions=['Montar meu treino semanal','O que comer no pré-treino?','Exercícios para fazer em casa'];
 return <Screen><View style={{flexDirection:'row',alignItems:'center',marginBottom:15}}><View style={{width:45,height:45,borderRadius:15,backgroundColor:'#2A1742',alignItems:'center',justifyContent:'center',marginRight:12,borderWidth:1,borderColor:C.purple}}><Text style={{color:C.purple,fontSize:25}}>✦</Text></View><View><Text style={{color:C.text,fontSize:20,fontWeight:'900'}}>SX <Text style={{color:C.purple}}>IA</Text></Text><Text style={{color:'#8FDEA9',fontSize:11,marginTop:3}}>● Assistente fitness</Text></View></View>
 <ScrollView style={{flex:1}} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
  <View style={{backgroundColor:'#211433',padding:17,borderRadius:18,borderWidth:1,borderColor:'#493064',marginBottom:17}}><Text style={{color:C.purple,fontWeight:'900',fontSize:11,letterSpacing:1}}>SUA PARCEIRA DE EVOLUÇÃO</Text><Text style={{color:'#fff',fontSize:19,fontWeight:'900',marginTop:8}}>Olá! Vamos evoluir hoje?</Text><Text style={{color:'#C7B9D7',fontSize:12,lineHeight:19,marginTop:7}}>Tire dúvidas sobre exercícios, monte sua rotina e converse sobre alimentação saudável.</Text></View>
  {messages.map((m,i)=><View key={i} style={{alignSelf:m.role==='user'?'flex-end':'stretch',maxWidth:'92%',backgroundColor:m.role==='user'?'#382052':'#17151F',borderWidth:1,borderColor:m.role==='user'?'#674091':'#30283B',padding:14,borderRadius:16,marginBottom:10}}><Text style={{color:C.purple,fontSize:10,fontWeight:'900',marginBottom:5}}>{m.role==='assistant'?'SX IA':'VOCÊ'}</Text><Text style={{color:C.text,fontSize:13,lineHeight:20}}>{m.text}</Text></View>)}
  <Text style={{color:C.muted,fontSize:11,fontWeight:'800',marginTop:7,marginBottom:9}}>SUGESTÕES PARA COMEÇAR</Text>
  {suggestions.map(x=><TouchableOpacity key={x} onPress={()=>setQuestion(x)} style={{padding:12,borderRadius:13,borderWidth:1,borderColor:'#302044',marginBottom:8,flexDirection:'row',justifyContent:'space-between'}}><Text style={{color:C.text,fontSize:12}}>{x}</Text><Text style={{color:C.purple}}>›</Text></TouchableOpacity>)}
 </ScrollView>
 <View style={{flexDirection:'row',alignItems:'center',backgroundColor:'#17151F',borderWidth:1,borderColor:'#3A2B4C',borderRadius:16,paddingHorizontal:12,marginTop:10}}><TextInput value={question} onChangeText={setQuestion} placeholder="Pergunte à SX IA..." placeholderTextColor={C.muted} style={{flex:1,color:C.text,paddingVertical:13,fontSize:13}}/><TouchableOpacity onPress={send} style={{backgroundColor:C.purple,width:38,height:38,borderRadius:12,alignItems:'center',justifyContent:'center'}}><Text style={{color:'#fff',fontSize:19,fontWeight:'900'}}>↑</Text></TouchableOpacity></View>
 <BottomNav navigation={navigation} active="Home"/>
 </Screen>;
}