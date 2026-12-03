import React from 'react';
import {Text,ScrollView,View,TouchableOpacity} from 'react-native';
import {Screen,Heading,Button,Panel,BottomNav} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';
export default function HomeScreen({navigation}) {
 const {user,plan,completed}=useSX();
 const next=plan.find(x=>!completed.includes(x.id)&&x.type!=='descanso');
 return <Screen><ScrollView showsVerticalScrollIndicator={false}>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:20}}>
   <View><Text style={{color:C.text,fontSize:21,fontWeight:'900'}}>SX <Text style={{color:C.purple}}>FIT</Text></Text><Text style={{color:C.muted,fontSize:10,marginTop:3}}>SEU TREINO. SUA EVOLUÇÃO.</Text></View>
   <TouchableOpacity onPress={()=>navigation.navigate('Perfil')} style={{width:43,height:43,borderRadius:22,backgroundColor:'#28183D',borderWidth:1,borderColor:C.purple,alignItems:'center',justifyContent:'center'}}><Text style={{color:C.purple,fontSize:20}}>◉</Text></TouchableOpacity>
  </View>
  <Text style={{color:C.muted,fontSize:12}}>OLÁ, ATLETA 👋</Text><Text style={{color:C.text,fontSize:25,fontWeight:'900',marginTop:4,marginBottom:17}}>{user.name||'Vamos evoluir hoje?'}</Text>
  <TouchableOpacity onPress={()=>navigation.navigate('SXIA')} style={{backgroundColor:'#24133B',borderRadius:20,padding:18,marginBottom:17,borderWidth:1,borderColor:'#6335A0'}}>
   <Text style={{color:'#CDAAFF',fontSize:10,fontWeight:'900',letterSpacing:1}}>SUA ASSISTENTE INTELIGENTE</Text><Text style={{color:'#fff',fontSize:21,fontWeight:'900',marginTop:8}}>Olá! Vamos evoluir hoje?</Text><Text style={{color:'#C5B7D8',fontSize:12,marginTop:5}}>Treinos e alimentação com a SX IA.</Text>
   <View style={{alignSelf:'flex-start',backgroundColor:C.purple,borderRadius:20,paddingVertical:9,paddingHorizontal:15,marginTop:13}}><Text style={{color:'#fff',fontWeight:'900',fontSize:11}}>FALAR COM A SX IA ›</Text></View>
  </TouchableOpacity>
  <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:10}}><Text style={{color:C.text,fontSize:18,fontWeight:'900'}}>Seu treino de hoje</Text><TouchableOpacity onPress={()=>navigation.navigate('MinhaSemana')}><Text style={{color:C.purple,fontSize:12,fontWeight:'800'}}>Ver semana ›</Text></TouchableOpacity></View>
  <Panel><Text style={{color:C.purple,fontSize:10,fontWeight:'900',letterSpacing:1}}>{next?'TREINO PROGRAMADO':'COMECE AGORA'}</Text><Text style={{color:C.text,fontSize:19,fontWeight:'900',marginTop:6}}>{next?next.name:'Monte sua rotina de treino'}</Text><Text style={{color:C.muted,fontSize:12,marginTop:5}}>{next?(next.exercises||[]).length+' exercícios • Academia ou casa':'Escolha seu objetivo e seus dias de treino.'}</Text><Button title={next?'COMEÇAR TREINO':'MONTAR MEU TREINO'} onPress={()=>navigation.navigate(next?'ExecutarTreino':'Treinos',next?{workout:next}:{})}/></Panel>
  <Text style={{color:C.text,fontSize:18,fontWeight:'900',marginBottom:10}}>Explore o SX FIT</Text>
  <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'}}>
   {[['Treinos','▤','Monte sua rotina','Treinos'],['Corrida','➤','Supere sua meta','Corrida'],['SX IA','✦','Tire suas dúvidas','SXIA'],['Evolução','⌁','Veja seu progresso','Evolucao']].map(([name,ic,desc,route])=><TouchableOpacity key={route} onPress={()=>navigation.navigate(route)} style={{width:'48%',backgroundColor:'#15131E',borderColor:'#302044',borderWidth:1,borderRadius:17,padding:15,marginBottom:12}}><Text style={{fontSize:23,color:C.purple}}>{ic}</Text><Text style={{color:C.text,fontWeight:'900',fontSize:14,marginTop:9}}>{name}</Text><Text style={{color:C.muted,fontSize:11,marginTop:4}}>{desc}</Text></TouchableOpacity>)}
  </View>
  <Panel><Text style={{color:C.muted,fontSize:12}}>TREINOS CONCLUÍDOS</Text><Text style={{color:C.purple,fontSize:30,fontWeight:'900',marginTop:4}}>{completed.length}</Text><Text style={{color:C.muted,fontSize:11}}>Cada treino conta. Continue!</Text></Panel>
 </ScrollView><BottomNav navigation={navigation} active="Home"/></Screen>;
}