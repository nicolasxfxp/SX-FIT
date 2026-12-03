import React,{useState} from 'react';
import {Text} from 'react-native';
import {Screen,Heading,Panel,Button} from '../components/UI';
import {COLORS as C} from '../theme';
export default function CorridaScreen(){
 const [mode,setMode]=useState('Livre');const [running,setRunning]=useState(false);
 return <Screen><Heading title="Corrida" subtitle="Escolha como deseja correr hoje."/>
 <Panel><Text style={{color:C.text,fontWeight:'800',fontSize:18}}>Modo {mode}</Text><Text style={{color:C.muted,marginTop:8}}>Acompanhe seu treino de corrida e mantenha seu ritmo.</Text><Button title="MODO LIVRE" secondary onPress={()=>{setMode('Livre');setRunning(false)}}/><Button title="MODO POR META" secondary onPress={()=>{setMode('Por meta');setRunning(false)}}/></Panel>
 <Panel><Text style={{color:C.purple,fontSize:34,fontWeight:'900'}}>0,00 km</Text><Text style={{color:C.muted}}>Distância demonstrativa</Text><Button title={running?'FINALIZAR':'INICIAR CORRIDA'} onPress={()=>setRunning(!running)}/></Panel>
 <Text style={{color:C.muted,fontSize:12}}>GPS, mapa e métricas em tempo real serão integrados na próxima etapa.</Text></Screen>;
}