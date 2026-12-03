import React,{useState} from 'react';
import {Text,TouchableOpacity,ScrollView,Alert} from 'react-native';
import {Screen,Heading,Panel,Button} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';
export default function ExecutarTreinoScreen({route,navigation}){
 const workout=route.params?.workout||{};const {completeWorkout}=useSX();const [done,setDone]=useState({});
 const exercises=workout.exercises||[];const total=exercises.length*3;const count=Object.values(done).filter(Boolean).length;
 return <Screen><ScrollView><Heading title={workout.name||'Executar treino'} subtitle="Marque as séries conforme concluir."/>
 <Panel><Text style={{color:C.purple,fontSize:24,fontWeight:'900'}}>{count}/{total||0}</Text><Text style={{color:C.muted}}>Séries concluídas</Text></Panel>
 {exercises.map((name,i)=><Panel key={name}><Text style={{color:C.text,fontSize:17,fontWeight:'800'}}>{name}</Text><Text style={{color:C.muted,marginTop:5}}>3 séries</Text><View style={{flexDirection:'row',marginTop:12}}>{[0,1,2].map(n=><TouchableOpacity key={n} onPress={()=>setDone(old=>({...old,[i+'-'+n]:!old[i+'-'+n]}))} style={{backgroundColor:done[i+'-'+n]?C.purple:'#292936',padding:12,borderRadius:10,marginRight:8}}><Text style={{color:C.text}}>Série {n+1} {done[i+'-'+n]?'✓':''}</Text></TouchableOpacity>)}</View></Panel>)}
 <Button title="CONCLUIR TREINO" onPress={()=>{if(workout.id)completeWorkout(workout.id);Alert.alert('SX FIT','Treino concluído!',[{text:'Continuar',onPress:()=>navigation.navigate('MinhaSemana')}]);}}/>
 </ScrollView></Screen>;
}
import {View} from 'react-native';