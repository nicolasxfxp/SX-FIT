import React,{useState} from 'react';
import {Text,TouchableOpacity,ScrollView} from 'react-native';
import {Screen,Heading,Button,Panel} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';
export default function TreinosScreen({navigation}){
 const [nivel,setNivel]=useState('Iniciante');const [objetivo,setObjetivo]=useState('Ganhar massa');const [local,setLocal]=useState('Academia');const [dias,setDias]=useState(3);const {savePlan}=useSX();
 const options=(title,values,value,set)=> <Panel><Text style={{color:C.text,fontWeight:'800',marginBottom:12}}>{title}</Text><ViewRow>{values.map(v=><TouchableOpacity key={v} onPress={()=>set(v)} style={{backgroundColor:value===v?'#382452': '#242430',padding:10,borderRadius:10,marginRight:7,marginBottom:7,borderWidth:1,borderColor:value===v?C.purple:C.border}}><Text style={{color:C.text,fontSize:12}}>{v}</Text></TouchableOpacity>)}</ViewRow></Panel>;
 const gerar=()=>{const nomes=local==='Academia'?['Treino A — Corpo inteiro','Treino B — Corpo inteiro','Treino C — Corpo inteiro']:['Treino A — Casa','Treino B — Casa','Treino C — Casa'];const exercicios=local==='Academia'?[['Agachamento','Supino','Remada','Abdominal'],['Leg press','Supino inclinado','Puxada frontal','Prancha'],['Levantamento terra','Desenvolvimento','Remada baixa','Abdominal']]:[['Agachamento livre','Flexão','Remada com mochila','Abdominal'],['Afundo','Flexão inclinada','Elevação pélvica','Prancha'],['Agachamento','Flexão fechada','Superman','Abdominal']];const week=Array.from({length:7},(_,i)=>({id:'day-'+i,day:['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'][i],type:i<dias?'treino':'descanso',name:i<dias?nomes[i%3]:'Descanso',exercises:i<dias?exercicios[i%3]:[]}));savePlan(week);navigation.navigate('MinhaSemana');};
 return <Screen><ScrollView showsVerticalScrollIndicator={false}><Heading title="Monte seu treino" subtitle="Vamos criar uma rotina de acordo com seu objetivo."/>
 {options('Nível',['Iniciante','Intermediário','Profissional'],nivel,setNivel)}
 {options('Objetivo',['Ganhar massa','Perder peso','Ganhar força','Condicionamento'],objetivo,setObjetivo)}
 {options('Onde vai treinar?',['Academia','Em casa'],local,setLocal)}
 {options('Dias por semana',[2,3,4,5].map(String),String(dias),v=>setDias(Number(v)))}
 <Button title="GERAR MINHA SEMANA" onPress={gerar}/></ScrollView></Screen>;
}
function ViewRow({children}){return <View style={{flexDirection:'row',flexWrap:'wrap'}}>{children}</View>}
import {View} from 'react-native';