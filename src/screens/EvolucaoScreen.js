import React from 'react';
import { Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Screen, Heading, Panel, BottomNav } from '../components/UI';
import { COLORS as C } from '../theme';
import { useSX } from '../context/SXContext';

const km = value => Number(value || 0).toFixed(2).replace('.', ',');
const dateLabel = value => {
  try { return new Date(value).toLocaleDateString('pt-BR', { day:'2-digit', month:'short', year:'numeric' }); }
  catch (e) { return 'Data indisponível'; }
};

export default function EvolucaoScreen({ navigation }) {
  const { completed = [], plan = [], runs = [], workoutHistory = [] } = useSX();
  const totalKm = runs.reduce((sum, run) => sum + Number(run.distanceKm || 0), 0);
  const totalCalories = runs.reduce((sum, run) => sum + Number(run.calories || 0), 0);
  const totalSeconds = runs.reduce((sum, run) => sum + Number(run.durationSeconds || 0), 0);
  const formatTime = value => {
    const h = Math.floor(value/3600), m = Math.floor((value%3600)/60), s = value%60;
    return h ? [h,m,s].map(v=>String(v).padStart(2,'0')).join(':') : [m,s].map(v=>String(v).padStart(2,'0')).join(':');
  };
  return <Screen>
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={{ flexDirection:'row', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
        <TouchableOpacity onPress={()=>navigation.goBack()} style={{ width:40,height:40,borderRadius:13,backgroundColor:'#171321',borderWidth:1,borderColor:'#493064',alignItems:'center',justifyContent:'center' }}><Text style={{ color:C.purple,fontSize:25 }}>‹</Text></TouchableOpacity>
        <Text style={{ color:C.purple,fontSize:10,fontWeight:'900',letterSpacing:1.3 }}>SX FIT / PERFORMANCE</Text><View style={{ width:40 }}/>
      </View>
      <Heading title="Minha evolução" subtitle="Cada treino e cada quilômetro fazem parte da sua história."/>
      <Panel>
        <Text style={{ color:C.text,fontSize:16,fontWeight:'900',marginBottom:14 }}>Seu resumo</Text>
        <View style={{ flexDirection:'row',justifyContent:'space-between',marginBottom:17 }}>
          <View><Text style={{ color:C.purple,fontSize:29,fontWeight:'900' }}>{workoutHistory.length}</Text><Text style={{ color:C.muted,fontSize:9,fontWeight:'800' }}>TREINOS FEITOS</Text></View>
          <View><Text style={{ color:C.purple,fontSize:29,fontWeight:'900' }}>{runs.length}</Text><Text style={{ color:C.muted,fontSize:9,fontWeight:'800' }}>CORRIDAS</Text></View>
          <View><Text style={{ color:C.purple,fontSize:29,fontWeight:'900' }}>{km(totalKm)}</Text><Text style={{ color:C.muted,fontSize:9,fontWeight:'800' }}>QUILÔMETROS</Text></View>
        </View>
        <View style={{ height:1,backgroundColor:'#30283B',marginBottom:13 }}/>
        <View style={{ flexDirection:'row',justifyContent:'space-between' }}>
          <View><Text style={{ color:C.text,fontSize:19,fontWeight:'900' }}>{totalCalories}</Text><Text style={{ color:C.muted,fontSize:9 }}>KCAL ESTIMADAS</Text></View>
          <View><Text style={{ color:C.text,fontSize:19,fontWeight:'900' }}>{formatTime(totalSeconds)}</Text><Text style={{ color:C.muted,fontSize:9 }}>TEMPO CORRENDO</Text></View>
          <View><Text style={{ color:C.text,fontSize:19,fontWeight:'900' }}>{plan.filter(x=>x.type==='treino').length}</Text><Text style={{ color:C.muted,fontSize:9 }}>DIAS PLANEJADOS</Text></View>
        </View>
      </Panel>
      <Text style={{ color:C.text,fontSize:17,fontWeight:'900',marginBottom:10 }}>Histórico de corridas</Text>
      {runs.length===0 ? <Panel><Text style={{ color:C.text,fontWeight:'800' }}>Sua primeira corrida está esperando!</Text><Text style={{ color:C.muted,fontSize:12,marginTop:6,lineHeight:18 }}>Quando você concluir uma corrida com GPS, distância, tempo e calorias estimadas aparecerão aqui automaticamente.</Text><TouchableOpacity onPress={()=>navigation.navigate('Corrida')} style={{ marginTop:13,backgroundColor:C.purple,padding:12,borderRadius:13,alignItems:'center' }}><Text style={{ color:'#fff',fontWeight:'900' }}>COMEÇAR A CORRER</Text></TouchableOpacity></Panel> :
        runs.map(run=><Panel key={run.id} style={{ marginBottom:10 }}>
          <View style={{ flexDirection:'row',justifyContent:'space-between',alignItems:'center' }}><Text style={{ color:C.purple,fontSize:10,fontWeight:'900' }}>{run.mode==='Por meta'?'CORRIDA POR META':'MODO LIVRE'}</Text><Text style={{ color:C.muted,fontSize:10 }}>{dateLabel(run.date)}</Text></View>
          <Text style={{ color:C.text,fontSize:23,fontWeight:'900',marginTop:7 }}>{km(run.distanceKm)} km</Text>
          <View style={{ flexDirection:'row',justifyContent:'space-between',marginTop:8 }}>
            <Text style={{ color:C.muted,fontSize:11 }}>⏱ {formatTime(run.durationSeconds||0)}</Text>
            <Text style={{ color:C.muted,fontSize:11 }}>🔥 {run.calories||0} kcal est.</Text>
            <Text style={{ color:C.muted,fontSize:11 }}>⚡ {run.paceMinKm?Number(run.paceMinKm).toFixed(1).replace('.',','):'--'} min/km</Text>
          </View>
        </Panel>)
      }
      {workoutHistory.length>0 ? <><Text style={{ color:C.text,fontSize:17,fontWeight:'900',marginTop:10,marginBottom:10 }}>Treinos concluídos</Text>{workoutHistory.slice(0,8).map(item=><Panel key={item.id} style={{ marginBottom:8 }}><Text style={{ color:C.text,fontWeight:'800',fontSize:13 }}>{item.name}</Text><Text style={{ color:C.muted,fontSize:10,marginTop:4 }}>{dateLabel(item.date)} • {item.exercisesCount} exercícios</Text></Panel>)}</> : null}
      <Text style={{ color:C.muted,fontSize:10,lineHeight:16,marginTop:5,marginBottom:15 }}>As calorias são estimativas das corridas registradas neste aparelho. Calorias de musculação não são somadas porque ainda não existe uma medição confiável para elas.</Text>
    </ScrollView>
    <BottomNav navigation={navigation} active="Perfil"/>
  </Screen>;
}