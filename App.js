import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SXProvider } from './src/context/SXContext';
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import CadastroScreen from './src/screens/CadastroScreen';
import EsqueceuSenhaScreen from './src/screens/EsqueceuSenhaScreen';
import HomeScreen from './src/screens/HomeScreen';
import TreinosScreen from './src/screens/TreinosScreen';
import MinhaSemanaScreen from './src/screens/MinhaSemanaScreen';
import ExecutarTreinoScreen from './src/screens/ExecutarTreinoScreen';
import CorridaScreen from './src/screens/CorridaScreen';
import SXIAScreen from './src/screens/SXIAScreen';
import EvolucaoScreen from './src/screens/EvolucaoScreen';
import PerfilScreen from './src/screens/PerfilScreen';
import RedefinirSenhaScreen from './src/screens/RedefinirSenhaScreen';

const Stack = createNativeStackNavigator();
const linking = { prefixes: ['sxfit://'], config: { screens: { RedefinirSenha: 'reset-password' } } };
const theme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: '#09090D', card: '#15151D', text: '#FFFFFF', border: '#252532', primary: '#9B5CFF' }
};

export default function App() {
  return (
    <SXProvider>
      <NavigationContainer theme={theme} linking={linking}>
        <StatusBar style="light" />
        <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown:false, animation:'fade', contentStyle:{backgroundColor:'#09090D'} }}>
          <Stack.Screen name="Splash" component={SplashScreen}/>
          <Stack.Screen name="Login" component={LoginScreen}/>
          <Stack.Screen name="Cadastro" component={CadastroScreen}/>
          <Stack.Screen name="EsqueceuSenha" component={EsqueceuSenhaScreen}/>
          <Stack.Screen name="RedefinirSenha" component={RedefinirSenhaScreen}/>
          <Stack.Screen name="Home" component={HomeScreen}/>
          <Stack.Screen name="Treinos" component={TreinosScreen}/>
          <Stack.Screen name="MinhaSemana" component={MinhaSemanaScreen}/>
          <Stack.Screen name="ExecutarTreino" component={ExecutarTreinoScreen}/>
          <Stack.Screen name="Corrida" component={CorridaScreen}/>
          <Stack.Screen name="SXIA" component={SXIAScreen}/>
          <Stack.Screen name="Evolucao" component={EvolucaoScreen}/>
          <Stack.Screen name="Perfil" component={PerfilScreen}/>
        </Stack.Navigator>
      </NavigationContainer>
    </SXProvider>
  );
}