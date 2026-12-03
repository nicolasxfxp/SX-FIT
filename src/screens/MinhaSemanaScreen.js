import React from 'react';
import {Text,ScrollView} from 'react-native';
import {Screen,Heading,Panel,Button} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';
export default function MinhaSemanaScreen({navigation}){
 const {plan,completed}=useSX();
 return <Screen><ScrollView><Heading title="Minha semana" subtitle="Acompanhe seus treinos e dias de descanso."/>
 {!plan.length?<Panel><Text style={{color:C.muted}}>Você ainda não montou sua semana.</Text><Button title="MONTAR TREINO" onPress={()=>navigation.navigate('Treinos')}/></Panel>:plan.map(item=><Panel key={item.id}>
 <Text style={{color:C.purple,fontWeight:'900'}}>{item.day.toUpperCase()}</Text><Text style={{color:C.text,fontWeight:'800',fontSize:17,marginTop:5}}>{item.name}</Text>
 <Text style={{color:completed.includes(item.id)?'#42D392':C.muted,marginTop:5}}>{item.type==='descanso'?'Dia de descanso':completed.includes(item.id)?'✓ Treino concluído':'Não concluído'}</Text>
 {item.type==='treino'?<Button title="VER TREINO" secondary onPress={()=>navigation.navigate('ExecutarTreino',{workout:item})}/>:null}
 </Panel>)}
 <Button title="GERAR NOVO TREINO" onPress={()=>navigation.navigate('Treinos')}/></ScrollView></Screen>;
}