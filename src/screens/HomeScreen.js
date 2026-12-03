import React from 'react';
import {Text,ScrollView,View,TouchableOpacity} from 'react-native';
import {Screen,Heading,Button,Panel,BottomNav} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';
export default function HomeScreen({navigation}) {
 const {user,plan,completed}=useSX();
 const weekdayIndex=(new Date().getDay()+6)%7;
 const today=plan.find(x=>x.id==='day-'+weekdayIndex)||null;
 const todayDone=today?completed.includes(today.id):false;
 return <Screen><ScrollView showsVerticalScrollIndicator={false}>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:20}}>
   <View><Text style={{color:C.text,fontSize:21,fontWeight:'900'}}>SX <Text style={{color:C.purple}}>FIT</Text></Text><Text style={{color:C.muted,fontSize:10,marginTop:3}}>SEU TREINO. SUA EVOLUÇÃO.</Text></View>
   <TouchableOpacity onPress={()=>navigation.navigate('Perfil')} style={{width:43,height:43,borderRadius:22,backgroundColor:'#28183D',borderWidth:1,borderColor:C.purple,alignItems:'center',justifyContent:'center'}}><Text style={{color:C.purple,fontSize:20}}>◉</Text></TouchableOpacity>
  </View>
  <Text style={{color:C.muted,fontSize:12}}>OLÁ, ATLETA 👋</Text><Text style={{color:C.text,fontSize:25,fontWeight:'900',marginTop:4,marginBottom:17}}>{user.name||'Vamos evoluir hoje?'}</Text>
  <TouchableOpacity activeOpacity={0.9} onPress={()=>navigation.navigate('SXIA')} style={{backgroundColor:'#1B102B',borderRadius:24,padding:18,marginBottom:20,borderWidth:1.5,borderColor:'#8B45E8',overflow:'hidden',shadowColor:'#9B5CFF',shadowOpacity:0.32,shadowRadius:18,shadowOffset:{width:0,height:5},elevation:8}}>
   <View style={{position:'absolute',right:-25,top:-34,width:155,height:155,borderRadius:78,backgroundColor:'#35145A',opacity:0.72}}/>
   <View style={{flexDirection:'row',alignItems:'center',marginBottom:15}}>
    <View style={{width:52,height:52,borderRadius:17,backgroundColor:'#351653',borderWidth:1.5,borderColor:'#A66AFF',alignItems:'center',justifyContent:'center',marginRight:12}}>
     <Text style={{fontSize:29,color:'#C99BFF',fontWeight:'900'}}>✦</Text>
    </View>
    <View style={{flex:1}}>
     <Text style={{color:'#FFFFFF',fontSize:23,fontWeight:'900',letterSpacing:0.6}}>SX <Text style={{color:'#B66BFF'}}>IA</Text></Text>
     <Text style={{color:'#A9E9BC',fontSize:10,fontWeight:'800',marginTop:3}}>●  SUA ASSISTENTE FITNESS</Text>
    </View>
    <View style={{backgroundColor:'#302044',paddingHorizontal:10,paddingVertical:6,borderRadius:20,borderWidth:1,borderColor:'#7542A6'}}><Text style={{color:'#D9B9FF',fontSize:9,fontWeight:'900'}}>INTELIGENTE</Text></View>
   </View>
   <Text style={{color:'#FFFFFF',fontSize:21,fontWeight:'900',lineHeight:27}}>Sua evolução começa com uma conversa.</Text>
   <Text style={{color:'#C8B8D9',fontSize:12,lineHeight:19,marginTop:7}}>Peça ajuda com seus treinos, exercícios e alimentação. A SX IA acompanha sua jornada.</Text>
   <View style={{flexDirection:'row',flexWrap:'wrap',marginTop:13,marginBottom:15}}>
    {['TREINOS','ALIMENTAÇÃO','DICAS FITNESS'].map(label=><View key={label} style={{backgroundColor:'#2B1940',borderRadius:20,paddingHorizontal:10,paddingVertical:6,marginRight:6,marginBottom:5}}><Text style={{color:'#D7B7FF',fontSize:9,fontWeight:'900'}}>{label}</Text></View>)}
   </View>
   <View style={{backgroundColor:'#9B5CFF',borderRadius:30,paddingVertical:13,alignItems:'center',flexDirection:'row',justifyContent:'center'}}>
    <Text style={{color:'#FFFFFF',fontSize:12,fontWeight:'900',letterSpacing:0.5}}>CONVERSAR COM A SX IA</Text><Text style={{color:'#FFFFFF',fontSize:17,fontWeight:'900',marginLeft:8}}>›</Text>
   </View>
  </TouchableOpacity>
  <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:10}}><Text style={{color:C.text,fontSize:18,fontWeight:'900'}}>Seu treino de hoje</Text><TouchableOpacity onPress={()=>navigation.navigate('MinhaSemana')}><Text style={{color:C.purple,fontSize:12,fontWeight:'800'}}>Ver semana ›</Text></TouchableOpacity></View>
  <Panel>
   <Text style={{color:C.purple,fontSize:10,fontWeight:'900',letterSpacing:1}}>{!plan.length?'SUA ROTINA':today?.type==='descanso'?'DIA DE RECUPERAÇÃO':todayDone?'TREINO CONCLUÍDO':'TREINO DE HOJE'}</Text>
   <Text style={{color:C.text,fontSize:19,fontWeight:'900',marginTop:6}}>{!plan.length?'Monte sua rotina de treino':today?.name||'Seu treino da semana'}</Text>
   <Text style={{color:C.muted,fontSize:12,marginTop:5}}>{!plan.length?'Escolha seu objetivo e seus dias de treino.':today?.type==='descanso'?'Hoje é dia de descanso. Recupere suas energias!':(today?.exercises||[]).length+' exercícios • '+(today?.location||'Treino')+' • '+(today?.sets||'')+' séries'}</Text>
   {today?.type==='treino'&&!todayDone?<Button title="COMEÇAR TREINO" onPress={()=>navigation.navigate('ExecutarTreino',{workout:today})}/>:null}
   {!plan.length?<Button title="MONTAR MEU TREINO" onPress={()=>navigation.navigate('Treinos')}/>:null}
   {todayDone?<Text style={{color:C.success,fontSize:12,fontWeight:'900',marginTop:12}}>✓ Parabéns! Você concluiu o treino de hoje.</Text>:null}
   {plan.length>0?<Button title="VER MINHA SEMANA" secondary onPress={()=>navigation.navigate('MinhaSemana')}/>:null}
  </Panel>
  <Text style={{color:C.text,fontSize:18,fontWeight:'900',marginBottom:10}}>Explore o SX FIT</Text>
  <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'}}>
   {[['Treinos','▤','Monte sua rotina','Treinos'],['Corrida','➤','Supere sua meta','Corrida'],['SX IA','✦','Tire suas dúvidas','SXIA'],['Evolução','⌁','Veja seu progresso','Evolucao']].map(([name,ic,desc,route])=><TouchableOpacity key={route} onPress={()=>navigation.navigate(route)} style={{width:'48%',backgroundColor:'#15131E',borderColor:'#302044',borderWidth:1,borderRadius:17,padding:15,marginBottom:12}}><Text style={{fontSize:23,color:C.purple}}>{ic}</Text><Text style={{color:C.text,fontWeight:'900',fontSize:14,marginTop:9}}>{name}</Text><Text style={{color:C.muted,fontSize:11,marginTop:4}}>{desc}</Text></TouchableOpacity>)}
  </View>
  <Panel><Text style={{color:C.muted,fontSize:12}}>TREINOS CONCLUÍDOS</Text><Text style={{color:C.purple,fontSize:30,fontWeight:'900',marginTop:4}}>{completed.length}</Text><Text style={{color:C.muted,fontSize:11}}>Cada treino conta. Continue!</Text></Panel>
 </ScrollView><BottomNav navigation={navigation} active="Home"/></Screen>;
}