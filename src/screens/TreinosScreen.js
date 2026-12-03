import React,{useState} from 'react';
import {Text,TouchableOpacity,ScrollView,View} from 'react-native';
import {Screen,Button,BottomNav} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';

const DAYS=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
const OPTIONS={
 Academia:{
  full:[
   ['Agachamento','Supino reto','Puxada frontal','Desenvolvimento','Abdominal'],
   ['Leg press','Supino inclinado','Remada baixa','Elevação lateral','Prancha'],
   ['Levantamento terra','Cadeira extensora','Crucifixo','Rosca direta','Tríceps pulley'],
   ['Agachamento livre','Remada curvada','Supino máquina','Mesa flexora','Abdominal']
  ],
  upper:[
   ['Supino reto','Supino inclinado','Puxada frontal','Remada baixa','Rosca direta','Tríceps pulley'],
   ['Desenvolvimento','Elevação lateral','Remada curvada','Crucifixo','Rosca martelo','Tríceps corda']
  ],
  lower:[
   ['Agachamento','Leg press','Cadeira extensora','Mesa flexora','Panturrilha'],
   ['Levantamento terra romeno','Afundo','Cadeira flexora','Elevação pélvica','Panturrilha']
  ],
  push:['Supino reto','Supino inclinado','Desenvolvimento','Elevação lateral','Tríceps pulley'],
  pull:['Puxada frontal','Remada baixa','Remada curvada','Rosca direta','Rosca martelo'],
  legs:['Agachamento','Leg press','Cadeira extensora','Mesa flexora','Panturrilha']
 },
 'Em casa':{
  full:[
   ['Agachamento livre','Flexão de braços','Remada com mochila','Elevação pélvica','Abdominal'],
   ['Afundo alternado','Flexão inclinada','Superman','Prancha','Panturrilha em pé'],
   ['Agachamento sumô','Flexão com joelhos apoiados','Remada unilateral com mochila','Ponte de glúteos','Abdominal bicicleta'],
   ['Agachamento com pausa','Flexão fechada','Bird dog','Prancha lateral','Polichinelo']
  ],
  upper:[
   ['Flexão de braços','Flexão inclinada','Remada com mochila','Elevação lateral com garrafas','Tríceps no apoio'],
   ['Flexão com joelhos apoiados','Superman','Remada unilateral com mochila','Rosca com garrafas','Prancha']
  ],
  lower:[
   ['Agachamento livre','Afundo alternado','Elevação pélvica','Panturrilha em pé','Prancha'],
   ['Agachamento sumô','Agachamento unilateral assistido','Ponte de glúteos','Abdução de quadril','Panturrilha']
  ],
  push:['Flexão de braços','Flexão inclinada','Desenvolvimento com garrafas','Elevação lateral com garrafas','Tríceps no apoio'],
  pull:['Remada com mochila','Remada unilateral com mochila','Superman','Rosca com garrafas','Bird dog'],
  legs:['Agachamento livre','Afundo alternado','Agachamento sumô','Elevação pélvica','Panturrilha em pé']
 }
};

function buildWorkoutDays(days,place,level,goal){
 const bank=OPTIONS[place];
 let splits=[];
 if(days===2) splits=[['Corpo inteiro A',bank.full[0]],['Corpo inteiro B',bank.full[1]]];
 else if(days===3) splits=[['Corpo inteiro A',bank.full[0]],['Corpo inteiro B',bank.full[1]],['Corpo inteiro C',bank.full[2]]];
 else if(days===4) splits=[['Membros superiores A',bank.upper[0]],['Membros inferiores A',bank.lower[0]],['Membros superiores B',bank.upper[1]],['Membros inferiores B',bank.lower[1]]];
 else splits=[['Peito, ombros e tríceps',bank.push],['Costas e bíceps',bank.pull],['Pernas',bank.legs],['Corpo inteiro',bank.full[2]],['Condicionamento',bank.full[3]]];
 const sets=level==='Iniciante'?2:level==='Intermediário'?3:4;
 const reps=goal==='Força'?'6–8':goal==='Emagrecimento'?'12–15':goal==='Condicionamento'?'12–15':'8–12';
 const activeDays=days===2?[0,3]:days===3?[0,2,4]:days===4?[0,1,3,5]:[0,1,2,4,5];
 let workoutIndex=0;
 return DAYS.map((day,index)=>{
  const isTraining=activeDays.includes(index);
  if(!isTraining)return {id:'day-'+index,day,type:'descanso',name:'Dia de descanso',exercises:[],sets,reps,level,goal,location:place};
  const split=splits[workoutIndex%splits.length];const id='day-'+index;workoutIndex++;
  return {id,day,type:'treino',name:split[0],focus:split[0],exercises:split[1],sets,reps,level,goal,location:place};
 });
}

export default function TreinosScreen({navigation}) {
 const [local,setLocal]=useState('Academia');
 const [nivel,setNivel]=useState('Iniciante');
 const [objetivo,setObjetivo]=useState('Ganho de massa');
 const [dias,setDias]=useState(3);
 const [loading,setLoading]=useState(false);
 const {savePlan}=useSX();

 const choose=(value,selected,onPress,style={})=><TouchableOpacity onPress={onPress} activeOpacity={0.8} style={[{paddingVertical:10,paddingHorizontal:13,borderRadius:24,backgroundColor:selected?'#28133F':'#11111A',borderWidth:selected?1.5:1,borderColor:selected?C.purple:'#292535',marginRight:7,marginBottom:8,flexDirection:'row',alignItems:'center',justifyContent:'center'},style]}>
  <View style={{width:13,height:13,borderRadius:7,borderWidth:1.5,borderColor:selected?C.purple:'#665B76',backgroundColor:selected?C.purple:'transparent',marginRight:7}}/>
  <Text style={{color:selected?'#FFFFFF':'#B8B3C3',fontSize:12,fontWeight:selected?'800':'600'}}>{value}</Text>
 </TouchableOpacity>;

 const generate=()=>{
  if(loading)return;
  setLoading(true);
  const week=buildWorkoutDays(dias,local,nivel,objetivo);
  savePlan(week);
  setLoading(false);
  navigation.navigate('MinhaSemana');
 };

 return <Screen>
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom:15}}>
   <View style={{marginBottom:22}}>
    <Text style={{color:C.text,fontSize:29,fontWeight:'900',letterSpacing:-0.5}}>Treinos</Text>
    <Text style={{color:C.muted,fontSize:14,marginTop:5}}>Escolha como deseja treinar</Text>
   </View>

   <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:23}}>
    <TouchableOpacity activeOpacity={0.85} onPress={()=>setLocal('Academia')} style={{width:'48.5%',minHeight:158,backgroundColor:'#0D0B13',borderRadius:19,borderWidth:local==='Academia'?1.7:1,borderColor:local=== 'Academia'?C.purple:'#30233E',alignItems:'center',justifyContent:'center',padding:13}}>
     <Text style={{fontSize:42,color:C.purple,marginBottom:9}}>🏋</Text>
     <Text style={{color:C.text,fontSize:17,fontWeight:'900'}}>Academia</Text>
     <Text style={{color:C.muted,fontSize:11,textAlign:'center',lineHeight:16,marginTop:6}}>Treinos com aparelhos e pesos</Text>
     {local==='Academia'?<Text style={{color:C.purple,fontSize:9,fontWeight:'900',marginTop:8}}>✓ SELECIONADO</Text>:null}
    </TouchableOpacity>
    <TouchableOpacity activeOpacity={0.85} onPress={()=>setLocal('Em casa')} style={{width:'48.5%',minHeight:158,backgroundColor:'#0D0B13',borderRadius:19,borderWidth:local==='Em casa'?1.7:1,borderColor:local==='Em casa'?C.purple:'#30233E',alignItems:'center',justifyContent:'center',padding:13}}>
     <Text style={{fontSize:42,color:C.purple,marginBottom:9}}>⌂</Text>
     <Text style={{color:C.text,fontSize:17,fontWeight:'900'}}>Em casa</Text>
     <Text style={{color:C.muted,fontSize:11,textAlign:'center',lineHeight:16,marginTop:6}}>Treinos sem ou com equipamentos</Text>
     {local==='Em casa'?<Text style={{color:C.purple,fontSize:9,fontWeight:'900',marginTop:8}}>✓ SELECIONADO</Text>:null}
    </TouchableOpacity>
   </View>

   <Text style={{color:C.text,fontSize:19,fontWeight:'900',marginBottom:17}}>Configure seu treino</Text>
   <Text style={{color:C.text,fontSize:15,fontWeight:'800',marginBottom:10}}>Nível</Text>
   <View style={{flexDirection:'row',flexWrap:'wrap',marginBottom:14}}>
    {['Iniciante','Intermediário','Avançado'].map(x=>choose(x,nivel===x,()=>setNivel(x)))}
   </View>

   <Text style={{color:C.text,fontSize:15,fontWeight:'800',marginBottom:10}}>Objetivo</Text>
   <View style={{flexDirection:'row',flexWrap:'wrap',marginBottom:12}}>
    {['Ganho de massa','Emagrecimento','Força','Condicionamento'].map(x=>choose(x,objetivo===x,()=>setObjetivo(x),{width:'48%',marginRight:'2%',paddingVertical:13,justifyContent:'flex-start'}))}
   </View>

   <Text style={{color:C.text,fontSize:15,fontWeight:'800',marginBottom:10}}>Dias de treino por semana</Text>
   <View style={{flexDirection:'row',flexWrap:'wrap',marginBottom:13}}>
    {[2,3,4,5].map(x=>choose(x+' dias',dias===x,()=>setDias(x)))}
   </View>
   <Text style={{color:C.muted,fontSize:11,lineHeight:17,marginBottom:17}}>Vamos distribuir seus treinos durante a semana e reservar dias para descanso.</Text>

   <Button title={loading?'MONTANDO SEUS TREINOS...':'VER TREINOS'} onPress={generate}/>
  </ScrollView>
  <BottomNav navigation={navigation} active="Treinos"/>
 </Screen>;
}