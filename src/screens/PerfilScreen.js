import React from 'react';
import {Text} from 'react-native';
import {Screen,Heading,Panel,Button} from '../components/UI';
import {COLORS as C} from '../theme';
import {useSX} from '../context/SXContext';
export default function PerfilScreen({navigation}){const {user,resetProgress}=useSX();return <Screen><Heading title="Meu perfil" subtitle="Suas informações no SX FIT."/><Panel><Text style={{color:C.text,fontSize:22,fontWeight:'900'}}>{user.name}</Text><Text style={{color:C.muted,marginTop:6}}>{user.email||'E-mail não informado'}</Text></Panel><Button title="ZERAR MEU PROGRESSO" secondary onPress={resetProgress}/><Button title="SAIR DA CONTA" onPress={()=>navigation.replace('Login')}/></Screen>}