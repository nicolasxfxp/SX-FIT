import React from 'react';
import {Text,ScrollView} from 'react-native';
import {Screen,Heading,Button,Panel} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';
export default function HomeScreen({navigation}){
 const {user,plan,completed}=useSX();const next=plan.find(x=>!completed.includes(x.id)&&x.type!=='descanso');
 return <Screen><ScrollView showsVerticalScrollIndicator={false}>
 <Text style={{color:C.purple,fontWeight:'900',fontSize:17}}>SX FIT</Text>
 <Heading title={`Olá, ${user.name||'Atleta'}!`} subtitle="Seu foco de hoje constrói sua evolução."/>
 <Panel><Text style={{color:C.text,fontSize:19,fontWeight:'800'}}>SX IA</Text><Text style={{color:C.muted,marginTop:6}}>Sua assistente de treino e alimentação.</Text><Button title="CONVERSAR COM A SX IA" onPress={()=>navigation.navigate('SXIA')}/></Panel>
 <Panel><Text style={{color:C.text,fontWeight:'800',fontSize:18}}>Treino do dia</Text><Text style={{color:C.muted,marginTop:8}}>{next?next.name:'Nenhum treino programado ainda.'}</Text><Button title={next?'COMEÇAR TREINO':'MONTAR MEU TREINO'} onPress={()=>navigation.navigate(next?'ExecutarTreino':'Treinos',next?{workout:next}:{})}/></Panel>
 <Panel><Text style={{color:C.text,fontSize:16,fontWeight:'800'}}>Sua evolução</Text><Text style={{color:C.purple,fontSize:28,fontWeight:'900',marginTop:8}}>{completed.length} treinos concluídos</Text></Panel>
 <Button title="MEUS TREINOS" secondary onPress={()=>navigation.navigate('Treinos')}/>
 <Button title="MINHA SEMANA" secondary onPress={()=>navigation.navigate('MinhaSemana')}/>
 <Button title="CORRIDA" secondary onPress={()=>navigation.navigate('Corrida')}/>
 <Button title="EVOLUÇÃO" secondary onPress={()=>navigation.navigate('Evolucao')}/>
 <Button title="MEU PERFIL" secondary onPress={()=>navigation.navigate('Perfil')}/>
 </ScrollView></Screen>;
}