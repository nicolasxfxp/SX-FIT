import React from 'react';
import {Text,ScrollView,View,TouchableOpacity} from 'react-native';
import {Screen,Heading,Panel,Button} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';

export default function MinhaSemanaScreen({navigation}){
 const {plan,completed}=useSX();
 const trainingDays=plan.filter(item=>item.type==='treino').length;
 return <Screen><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom:20}}>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:15}}>
   <TouchableOpacity onPress={()=>navigation.navigate('Home')} activeOpacity={0.8} style={{width:42,height:42,borderRadius:14,backgroundColor:'#171321',borderWidth:1,borderColor:'#493064',alignItems:'center',justifyContent:'center'}}>
    <Text style={{color:C.purple,fontSize:25,fontWeight:'700'}}>‹</Text>
   </TouchableOpacity>
   <Text style={{color:C.purple,fontSize:10,fontWeight:'900',letterSpacing:1.2}}>SX FIT / SUA ROTINA</Text>
   <View style={{width:42}}/>
  </View>
  <Heading title="Minha semana" subtitle="Seu plano personalizado, organizado dia após dia."/>
  {plan.length>0?<Panel>
   <Text style={{color:C.text,fontSize:16,fontWeight:'900'}}>Seu planejamento</Text>
   <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:13}}>
    <View><Text style={{color:C.purple,fontSize:24,fontWeight:'900'}}>{trainingDays}</Text><Text style={{color:C.muted,fontSize:10}}>DIAS DE TREINO</Text></View>
    <View><Text style={{color:C.purple,fontSize:24,fontWeight:'900'}}>{completed.length}</Text><Text style={{color:C.muted,fontSize:10}}>CONCLUÍDOS</Text></View>
    <View><Text style={{color:C.purple,fontSize:24,fontWeight:'900'}}>{Math.max(0,trainingDays-completed.length)}</Text><Text style={{color:C.muted,fontSize:10}}>PENDENTES</Text></View>
   </View>
   <Text style={{color:C.muted,fontSize:11,marginTop:13}}>{plan[0]?.location||'Treino'} • {plan[0]?.level||'Nível'} • {plan[0]?.goal||'Objetivo'}</Text>
  </Panel>:null}
  {!plan.length?<Panel><Text style={{color:C.muted,fontSize:13,lineHeight:20}}>Você ainda não montou sua semana. Escolha onde deseja treinar, seu nível e seu objetivo para gerar seu plano.</Text><Button title="MONTAR MEU TREINO" onPress={()=>navigation.navigate('Treinos')}/></Panel>:plan.map(item=>{
   const isDone=completed.includes(item.id);
   return <Panel key={item.id} style={{borderColor:item.type==='descanso'?'#292535':isDone?C.success:'#493064'}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
     <Text style={{color:C.purple,fontSize:11,fontWeight:'900',letterSpacing:1}}>{item.day.toUpperCase()}</Text>
     <Text style={{color:item.type==='descanso'?C.muted:isDone?C.success:C.purple,fontSize:10,fontWeight:'900'}}>{item.type==='descanso'?'DESCANSO':isDone?'✓ CONCLUÍDO':'TREINO'}</Text>
    </View>
    <Text style={{color:C.text,fontWeight:'900',fontSize:17,marginTop:7}}>{item.name}</Text>
    {item.type==='descanso'?<Text style={{color:C.muted,fontSize:12,marginTop:6}}>Recupere suas energias para o próximo treino.</Text>:<>
     <Text style={{color:C.muted,fontSize:11,marginTop:6}}>{(item.exercises||[]).length} exercícios • {item.sets} séries • {item.reps} repetições</Text>
     <Text style={{color:C.muted,fontSize:11,marginTop:4}}>{(item.exercises||[]).slice(0,3).join(' • ')}{item.exercises?.length>3?' ...':''}</Text>
     <Button title={isDone?'VER TREINO NOVAMENTE':'COMEÇAR TREINO'} secondary onPress={()=>navigation.navigate('ExecutarTreino',{workout:item})}/>
    </>}
   </Panel>;
  })}
  {plan.length>0?<Button title="ALTERAR MEU PLANO" onPress={()=>navigation.navigate('Treinos')}/>:null}
 </ScrollView></Screen>;
}