import React,{useState} from 'react';
import {Text,TouchableOpacity,ScrollView,View} from 'react-native';
import {Screen,Heading,Button,Panel,BottomNav} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';
const catalogo={
 Academia:[['Treino de Peito','Peito • Tríceps','Supino reto, supino inclinado e crucifixo'],['Hipertrofia','Corpo inteiro','Exercícios para ganho de massa muscular'],['Definição','Musculação','Treino combinado com foco em condicionamento'],['Funcional','Corpo inteiro','Movimentos para força e resistência']],
 'Em casa':[['Treino em casa','Corpo inteiro','Agachamento, flexão e abdominal'],['Hipertrofia em casa','Força','Exercícios com peso corporal e mochila'],['Abdômen','Core','Prancha, abdominal e elevação de pernas'],['Condicionamento','Cardio','Polichinelo, corrida parada e agachamento']]
};
export default function TreinosScreen({navigation}) {
 const [local,setLocal]=useState('Academia'),[nivel,setNivel]=useState('Iniciante'),[objetivo,setObjetivo]=useState('Ganhar massa'),[dias,setDias]=useState(3);
 const {savePlan}=useSX();
 const gerar=()=>{
  const nomes=local==='Academia'?['Treino A — Corpo inteiro','Treino B — Corpo inteiro','Treino C — Corpo inteiro']:['Treino A — Casa','Treino B — Casa','Treino C — Casa'];
  const ex=local==='Academia'?[['Agachamento','Supino','Remada','Abdominal'],['Leg press','Supino inclinado','Puxada frontal','Prancha'],['Levantamento terra','Desenvolvimento','Remada baixa','Abdominal']]:[['Agachamento livre','Flexão','Remada com mochila','Abdominal'],['Afundo','Flexão inclinada','Elevação pélvica','Prancha'],['Agachamento','Flexão fechada','Superman','Abdominal']];
  const week=Array.from({length:7},(_,i)=>({id:'day-'+i,day:['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'][i],type:i<dias?'treino':'descanso',name:i<dias?nomes[i%3]:'Descanso',exercises:i<dias?ex[i%3]:[]}));
  savePlan(week);navigation.navigate('MinhaSemana');
 };
 const chip=(label,selected,fn)=><TouchableOpacity onPress={fn} style={{paddingVertical:9,paddingHorizontal:12,borderRadius:22,backgroundColor:selected?C.purple:'#211D2B',borderWidth:1,borderColor:selected?C.purple:'#373044',marginRight:7,marginBottom:7}}><Text style={{color:'#fff',fontSize:11,fontWeight:'800'}}>{label}</Text></TouchableOpacity>;
 return <Screen><ScrollView showsVerticalScrollIndicator={false}>
  <Text style={{color:C.purple,fontSize:11,fontWeight:'900',letterSpacing:1.5,marginBottom:7}}>SX FIT / TREINAMENTO</Text><Heading title="Treinos" subtitle="Escolha seu estilo e construa sua evolução."/>
  <View style={{flexDirection:'row',backgroundColor:'#17141F',borderRadius:25,padding:4,marginBottom:18}}>{['Academia','Em casa'].map(x=><TouchableOpacity key={x} onPress={()=>setLocal(x)} style={{flex:1,backgroundColor:local===x?C.purple:'transparent',padding:12,borderRadius:22,alignItems:'center'}}><Text style={{color:'#fff',fontWeight:'900'}}>{x}</Text></TouchableOpacity>)}</View>
  <Text style={{color:C.text,fontWeight:'900',fontSize:17,marginBottom:11}}>Escolha seu treino</Text>
  {catalogo[local].map(([name,sub,desc])=><TouchableOpacity key={name} onPress={()=>setObjetivo(name.toLowerCase().includes('hipertrofia')?'Ganhar massa':'Condicionamento')} style={{backgroundColor:'#15131E',borderWidth:1,borderColor:'#302044',borderRadius:17,padding:15,marginBottom:10,flexDirection:'row',alignItems:'center'}}>
   <View style={{width:43,height:43,borderRadius:14,backgroundColor:'#2B1942',alignItems:'center',justifyContent:'center',marginRight:13}}><Text style={{fontSize:20,color:C.purple}}>✦</Text></View><View style={{flex:1}}><Text style={{color:C.text,fontWeight:'900',fontSize:14}}>{name}</Text><Text style={{color:C.purple,fontSize:11,marginTop:3}}>{sub}</Text><Text style={{color:C.muted,fontSize:10,marginTop:4}}>{desc}</Text></View><Text style={{color:C.purple,fontSize:23}}>›</Text>
  </TouchableOpacity>)}
  <Panel><Text style={{color:C.text,fontSize:17,fontWeight:'900',marginBottom:5}}>Personalize sua semana</Text><Text style={{color:C.muted,fontSize:12,marginBottom:10}}>Nível</Text><View style={{flexDirection:'row',flexWrap:'wrap'}}>{['Iniciante','Intermediário','Profissional'].map(x=>chip(x,nivel===x,()=>setNivel(x)))}</View><Text style={{color:C.muted,fontSize:12,marginTop:6,marginBottom:9}}>Objetivo</Text><View style={{flexDirection:'row',flexWrap:'wrap'}}>{['Ganhar massa','Perder peso','Ganhar força','Condicionamento'].map(x=>chip(x,objetivo===x,()=>setObjetivo(x)))}</View><Text style={{color:C.muted,fontSize:12,marginTop:6,marginBottom:9}}>Dias por semana</Text><View style={{flexDirection:'row'}}>{[2,3,4,5].map(x=>chip(String(x),dias===x,()=>setDias(x)))}</View><Button title="GERAR MINHA SEMANA" onPress={gerar}/></Panel>
 </ScrollView><BottomNav navigation={navigation} active="Treinos"/></Screen>;
}