import React,{useState} from 'react';
import {Text,TouchableOpacity,ScrollView,View,Alert} from 'react-native';
import {Screen,Heading,Panel,Button} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';

export default function ExecutarTreinoScreen({route,navigation}){
 const workout=route.params?.workout||{};
 const {completeWorkout}=useSX();
 const [done,setDone]=useState({});
 const exercises=workout.exercises||[];
 const sets=Number(workout.sets)||3;
 const total=exercises.length*sets;
 const count=Object.values(done).filter(Boolean).length;
 const allDone=total>0&&count===total;

 return <Screen><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom:20}}>
  <Heading title={workout.name||'Executar treino'} subtitle={(workout.location||'Treino')+' • '+(workout.goal||'Seu objetivo')}/>
  <Panel>
   <Text style={{color:C.purple,fontSize:25,fontWeight:'900'}}>{count}/{total}</Text>
   <Text style={{color:C.muted,fontSize:12,marginTop:3}}>Séries concluídas</Text>
   <View style={{height:7,backgroundColor:'#292333',borderRadius:8,overflow:'hidden',marginTop:12}}><View style={{height:7,width:(total?count/total*100:0)+'%',backgroundColor:C.purple,borderRadius:8}}/></View>
   <Text style={{color:C.muted,fontSize:11,marginTop:9}}>{workout.level||'Nível selecionado'} • {sets} séries • {workout.reps||'8–12'} repetições</Text>
  </Panel>
  {exercises.map((name,i)=><Panel key={name}>
   <Text style={{color:C.text,fontSize:16,fontWeight:'900'}}>{i+1}. {name}</Text>
   <Text style={{color:C.muted,marginTop:5,fontSize:12}}>{sets} séries • {workout.reps||'8–12'} repetições</Text>
   <View style={{flexDirection:'row',flexWrap:'wrap',marginTop:12}}>
    {Array.from({length:sets},(_,n)=><TouchableOpacity key={n} onPress={()=>setDone(old=>({...old,[i+'-'+n]:!old[i+'-'+n]}))} style={{backgroundColor:done[i+'-'+n]?C.purple:'#292333',borderWidth:1,borderColor:done[i+'-'+n]?C.purple:'#41354F',paddingVertical:11,paddingHorizontal:13,borderRadius:11,marginRight:7,marginBottom:7}}>
     <Text style={{color:'#fff',fontSize:12,fontWeight:'800'}}>Série {n+1} {done[i+'-'+n]?'✓':''}</Text>
    </TouchableOpacity>)}
   </View>
  </Panel>)}
  <Button title={allDone?'CONCLUIR TREINO':'FINALIZAR TREINO'} onPress={()=>{
   if(!workout.id)return Alert.alert('SX FIT','Não foi possível identificar este treino. Volte para Minha Semana e abra novamente.');
   if(!allDone)return Alert.alert('Treino em andamento','Marque todas as séries como concluídas antes de finalizar.');
   completeWorkout(workout.id);
   Alert.alert('SX FIT','Parabéns! Treino concluído e progresso salvo.',[{text:'Continuar',onPress:()=>navigation.navigate('MinhaSemana')}]);
  }}/>
 </ScrollView></Screen>;
}