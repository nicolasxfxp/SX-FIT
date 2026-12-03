import React from 'react';
import {Text} from 'react-native';
import {Screen,Heading,Panel} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';
export default function EvolucaoScreen(){const {completed,plan}=useSX();return <Screen><Heading title="Minha evolução" subtitle="Seu progresso começa com consistência."/><Panel><Text style={{color:C.muted}}>Treinos concluídos</Text><Text style={{color:C.purple,fontSize:42,fontWeight:'900'}}>{completed.length}</Text></Panel><Panel><Text style={{color:C.muted}}>Dias planejados</Text><Text style={{color:C.text,fontSize:30,fontWeight:'900'}}>{plan.filter(x=>x.type==='treino').length}</Text></Panel></Screen>}