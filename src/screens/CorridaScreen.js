import React, { useEffect, useRef, useState } from 'react';
import { Alert, Share, Text, TextInput, TouchableOpacity, View, ScrollView, Platform } from 'react-native';
import MapView, { Marker, Polyline, UrlTile } from 'react-native-maps';
import * as Location from 'expo-location';
import { Screen, Heading, Button, Panel, BottomNav } from '../components/UI';
import { COLORS as C } from '../theme';
import { useSX } from '../context/SXContext';

const DEFAULT_REGION = { latitude: -15.78, longitude: -47.93, latitudeDelta: 25, longitudeDelta: 25 };
const toRad = value => value * Math.PI / 180;
function metersBetween(a, b) {
  const R = 6371000;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude), lat2 = toRad(b.latitude);
  const x = Math.sin(dLat/2)**2 + Math.cos(lat1)*Math.cos(lat2)*Math.sin(dLon/2)**2;
  return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1-x));
}
const kmText = n => Number(n || 0).toFixed(2).replace('.', ',');

export default function CorridaScreen({ navigation }) {
  const { saveRun } = useSX();
  const [mode, setMode] = useState('Por meta');
  const [goal, setGoal] = useState('3');
  const [customGoal, setCustomGoal] = useState('');
  const [customOpen, setCustomOpen] = useState(false);
  const [permission, setPermission] = useState(false);
  const [region, setRegion] = useState(DEFAULT_REGION);
  const [track, setTrack] = useState([]);
  const [distance, setDistance] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [summary, setSummary] = useState(null);
  const [starting, setStarting] = useState(false);
  const watcher = useRef(null);
  const mapRef = useRef(null);
  const pointsRef = useRef([]);
  const distanceRef = useRef(0);
  const startTime = useRef(null);
  const elapsedRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime.current) / 1000);
      elapsedRef.current = elapsed;
      setSeconds(elapsed);
    }, 1000);
    return () => clearInterval(timer);
  }, [running]);

  // Mostra o mapa assim que a tela abre e tenta localizar o atleta.
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        let result = await Location.getForegroundPermissionsAsync();
        if (result.status !== 'granted') {
          result = await Location.requestForegroundPermissionsAsync();
        }
        if (!active || result.status !== 'granted') return;
        setPermission(true);
        const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        if (!active) return;
        const point = { latitude: position.coords.latitude, longitude: position.coords.longitude };
        const nextRegion = { ...point, latitudeDelta: 0.012, longitudeDelta: 0.012 };
        setRegion(nextRegion);
        mapRef.current?.animateToRegion(nextRegion, 700);
      } catch (error) {
        // O mapa continua visível na região inicial mesmo sem GPS.
      }
    })();
    return () => {
      active = false;
      if (watcher.current) watcher.current.remove();
    };
  }, []);

  const formatTime = value => {
    const h = Math.floor(value / 3600);
    const m = Math.floor((value % 3600) / 60);
    const s = value % 60;
    return h > 0 ? [h,m,s].map(v=>String(v).padStart(2,'0')).join(':') : [m,s].map(v=>String(v).padStart(2,'0')).join(':');
  };

  const startRun = async () => {
    if (starting || running) return;
    setStarting(true);
    try {
      const services = await Location.hasServicesEnabledAsync();
      if (!services) {
        Alert.alert('Ative o GPS', 'Ligue a localização do celular para registrar seu percurso.');
        return;
      }
      const result = await Location.requestForegroundPermissionsAsync();
      if (result.status !== 'granted') {
        Alert.alert('Permissão necessária', 'O SX FIT precisa da sua localização durante a corrida para mostrar sua posição, medir a distância e desenhar o percurso no mapa. Você pode permitir nas configurações do celular.');
        return;
      }
      setPermission(true);
      const first = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      const firstPoint = { latitude: first.coords.latitude, longitude: first.coords.longitude };
      pointsRef.current = [firstPoint];
      distanceRef.current = 0;
      setTrack([firstPoint]);
      setDistance(0);
      setSeconds(0);
      setSummary(null);
      setRegion({ ...firstPoint, latitudeDelta: 0.008, longitudeDelta: 0.008 });
      mapRef.current?.animateToRegion({ ...firstPoint, latitudeDelta: 0.008, longitudeDelta: 0.008 }, 700);
      startTime.current = Date.now();
      elapsedRef.current = 0;
      setRunning(true);
      watcher.current = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, timeInterval: 1000, distanceInterval: 4, mayShowUserSettingsDialog: true },
        position => {
          const point = { latitude: position.coords.latitude, longitude: position.coords.longitude };
          const points = pointsRef.current;
          if (!points.length) {
            pointsRef.current = [point];
            setTrack([point]);
            return;
          }
          const segment = metersBetween(points[points.length - 1], point);
          // Ignora pequenas oscilações do GPS para reduzir saltos e distância falsa.
          if (segment < 3 || segment > 250) return;
          const nextDistance = distanceRef.current + segment / 1000;
          const nextPoints = [...points, point];
          pointsRef.current = nextPoints;
          distanceRef.current = nextDistance;
          setTrack(nextPoints);
          setDistance(nextDistance);
          setRegion(old => old ? { ...old, ...point } : { ...point, latitudeDelta: 0.008, longitudeDelta: 0.008 });
          mapRef.current?.animateToRegion({ ...point, latitudeDelta: 0.008, longitudeDelta: 0.008 }, 500);
          if (mode === 'Por meta' && target > 0 && nextDistance >= target) {
            finishRun(true);
          }
        }
      );
    } catch (error) {
      Alert.alert('Não foi possível iniciar', 'Confira a permissão de localização e tente novamente.');
    } finally {
      setStarting(false);
    }
  };

  const finishRun = async (reachedGoal = false) => {
    if (!running && !reachedGoal) return;
    if (watcher.current) {
      watcher.current.remove();
      watcher.current = null;
    }
    const km = distanceRef.current;
    const duration = Math.max(1, Math.floor((Date.now() - startTime.current) / 1000));
    const calories = Math.round(km * 60); // estimativa geral, não medição fisiológica
    const pace = km > 0 ? duration / 60 / km : 0;
    const record = {
      id: String(Date.now()),
      date: new Date().toISOString(),
      mode,
      goalKm: mode === 'Por meta' ? Number(goal) || null : null,
      distanceKm: Number(km.toFixed(3)),
      durationSeconds: duration,
      calories,
      paceMinKm: Number(pace.toFixed(2)),
      route: pointsRef.current
    };
    setRunning(false);
    setSummary(record);
    saveRun(record);
  };

  const shareRun = async () => {
    if (!summary) return;
    const message = '🏃 Minha corrida com SX FIT!\n' +
      '📍 Distância: ' + kmText(summary.distanceKm) + ' km\n' +
      '⏱️ Tempo: ' + formatTime(summary.durationSeconds) + '\n' +
      '🔥 Calorias estimadas: ' + summary.calories + ' kcal\n' +
      '💜 Treine. Evolua. Conquiste. #SXFIT';
    try { await Share.share({ message }); } catch (e) { Alert.alert('Compartilhamento', 'Não foi possível compartilhar agora.'); }
  };

  const selectMode = value => {
    if (running) {
      Alert.alert('Corrida em andamento', 'Finalize a corrida antes de trocar de modo.');
      return;
    }
    setMode(value);
    setSummary(null);
  };

  const target = Number(goal) || 0;
  const progress = mode === 'Por meta' && target > 0 ? Math.min(1, distance / target) : 0;
  const caloriesNow = Math.round(distance * 60);
  const paceNow = distance > 0 ? seconds / 60 / distance : 0;
  const chip = value => (
    <TouchableOpacity key={value} onPress={() => { setGoal(value); setCustomOpen(false); }} style={{ width:'31%', padding:12, marginBottom:9, borderRadius:13, alignItems:'center', backgroundColor:goal===value&&!customOpen?C.purple:'#211D2B', borderWidth:1, borderColor:goal===value&&!customOpen?C.purple:'#373044' }}>
      <Text style={{ color:'#fff', fontWeight:'900', fontSize:12 }}>{value} km</Text>
    </TouchableOpacity>
  );

  return <Screen>
    <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
      <Text style={{ color:C.purple, fontSize:11, fontWeight:'900', letterSpacing:1.5, marginBottom:7 }}>SX FIT / PERFORMANCE</Text>
      <Heading title="Corrida" subtitle="Cada passo leva você mais longe." />
      <View style={{ flexDirection:'row', backgroundColor:'#17141F', borderRadius:25, padding:4, marginBottom:17 }}>
        {['Por meta','Modo livre'].map(x=><TouchableOpacity key={x} onPress={()=>selectMode(x)} style={{ flex:1, backgroundColor:mode===x?C.purple:'transparent', padding:12, borderRadius:22, alignItems:'center' }}><Text style={{ color:'#fff', fontWeight:'900', fontSize:12 }}>{x}</Text></TouchableOpacity>)}
      </View>

      {mode==='Por meta' && !running ? <Panel>
        <Text style={{ color:C.text, fontSize:17, fontWeight:'900' }}>Escolha sua meta</Text>
        <Text style={{ color:C.muted, fontSize:12, marginTop:5, marginBottom:15 }}>Ao atingir a distância escolhida, a corrida será finalizada automaticamente.</Text>
        <View style={{ flexDirection:'row', flexWrap:'wrap', justifyContent:'space-between' }}>{['1','2','3','4','5'].map(chip)}
          <TouchableOpacity onPress={()=>setCustomOpen(v=>!v)} style={{ width:'31%', padding:12, marginBottom:9, borderRadius:13, alignItems:'center', backgroundColor:customOpen?C.purple:'#211D2B', borderWidth:1, borderColor:customOpen?C.purple:'#373044' }}><Text style={{ color:'#fff', fontWeight:'900', fontSize:12 }}>Personalizada</Text></TouchableOpacity>
        </View>
        {customOpen ? <View><Text style={{ color:C.muted, fontSize:11, marginBottom:6 }}>Distância desejada em quilômetros</Text><TextInput value={customGoal} onChangeText={setCustomGoal} keyboardType="decimal-pad" placeholder="Ex.: 7,5" placeholderTextColor={C.muted} style={{ backgroundColor:'#11111A', color:'#fff', borderRadius:12, borderWidth:1, borderColor:C.purple, padding:13 }}/><TouchableOpacity onPress={()=>{const n=Number(customGoal.replace(',','.'));if(n>0&&n<=100){setGoal(String(n));setCustomOpen(false);}else Alert.alert('Meta inválida','Digite uma distância entre 0,1 e 100 km.');}} style={{ backgroundColor:C.purple, padding:11, borderRadius:12, alignItems:'center', marginTop:8 }}><Text style={{ color:'#fff', fontWeight:'900' }}>CONFIRMAR META</Text></TouchableOpacity></View>:null}
        <Text style={{ color:C.purple, fontSize:11, marginTop:4 }}>Meta selecionada: {goal} km</Text>
      </Panel> : null}

      {mode==='Modo livre' && !running ? <Panel><Text style={{ color:C.text, fontSize:17, fontWeight:'900' }}>Modo livre</Text><Text style={{ color:C.muted, fontSize:12, marginTop:6 }}>Corra no seu ritmo. Você decide quando terminar.</Text></Panel> : null}

      <View style={{ borderRadius:20, overflow:'hidden', borderWidth:1, borderColor:'#493064', marginBottom:14, backgroundColor:'#15121E' }}>
        <MapView
          ref={mapRef}
          style={{ width:'100%', height:270 }}
          initialRegion={DEFAULT_REGION}
          region={region || DEFAULT_REGION}
          mapType={Platform.OS === 'android' ? 'none' : 'standard'}
          showsUserLocation={permission}
          followsUserLocation={running}
          showsMyLocationButton={permission}
          showsCompass
          onMapReady={() => {
            if (region && permission) mapRef.current?.animateToRegion(region, 500);
          }}
        >
          <UrlTile urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png" maximumZ={19} zIndex={-1} />
          {track.length>1 ? <Polyline coordinates={track} strokeColor="#A855F7" strokeWidth={5}/> : null}
          {track.length>0 ? <Marker coordinate={track[0]} title="Início da corrida" pinColor="#42D392"/> : null}
          {track.length>1 && !running ? <Marker coordinate={track[track.length-1]} title="Fim da corrida" pinColor="#A855F7"/> : null}
        </MapView>
        <Text style={{color:'#8F899B',fontSize:9,textAlign:'right',paddingHorizontal:9,paddingTop:4}}>© OpenStreetMap contributors</Text>
        <View style={{ padding:18, alignItems:'center' }}>
          <Text style={{ color:C.muted, fontSize:10, fontWeight:'900', letterSpacing:1 }}>DISTÂNCIA PERCORRIDA</Text>
          <Text style={{ color:'#fff', fontSize:43, fontWeight:'900', marginTop:3 }}>{kmText(distance)} <Text style={{ fontSize:17, color:C.purple }}>km</Text></Text>
          {mode==='Por meta' ? <View style={{ width:'100%', height:7, borderRadius:8, backgroundColor:'#30263D', marginTop:9, overflow:'hidden' }}><View style={{ width:(progress*100)+'%', height:7, backgroundColor:C.purple, borderRadius:8 }}/></View> : null}
          {mode==='Por meta' ? <Text style={{ color:C.muted, fontSize:10, marginTop:5 }}>Meta: {goal} km • {Math.round(progress*100)}% concluído</Text> : null}
          <View style={{ flexDirection:'row', justifyContent:'space-around', width:'100%', marginTop:16 }}>
            <View style={{ alignItems:'center' }}><Text style={{ color:C.purple, fontWeight:'900', fontSize:19 }}>{formatTime(seconds)}</Text><Text style={{ color:C.muted, fontSize:10 }}>TEMPO</Text></View>
            <View style={{ alignItems:'center' }}><Text style={{ color:C.purple, fontWeight:'900', fontSize:19 }}>{caloriesNow}</Text><Text style={{ color:C.muted, fontSize:10 }}>KCAL EST.</Text></View>
            <View style={{ alignItems:'center' }}><Text style={{ color:C.purple, fontWeight:'900', fontSize:19 }}>{paceNow>0?paceNow.toFixed(1).replace('.',','):'--'}</Text><Text style={{ color:C.muted, fontSize:10 }}>MIN/KM</Text></View>
          </View>
          {!running ? <Button title={starting?'AGUARDE...':'ATIVAR GPS E COMEÇAR'} onPress={startRun}/> : <Button title="CONCLUIR CORRIDA" onPress={finishRun} secondary/>}
          {running ? <Text style={{ color:'#8FDEA9', fontSize:10, fontWeight:'800', marginTop:9 }}>● GPS ATIVO • CORRIDA EM ANDAMENTO</Text> : null}
        </View>
      </View>

      {summary ? <Panel>
        <Text style={{ color:C.success, fontSize:10, fontWeight:'900', letterSpacing:1 }}>CORRIDA SALVA COM SUCESSO</Text>
        <Text style={{ color:'#fff', fontSize:20, fontWeight:'900', marginTop:7 }}>Você mandou muito bem! 💜</Text>
        <View style={{ flexDirection:'row', justifyContent:'space-between', marginTop:16 }}>
          <View><Text style={{ color:C.purple, fontSize:22, fontWeight:'900' }}>{kmText(summary.distanceKm)} km</Text><Text style={{ color:C.muted, fontSize:9 }}>DISTÂNCIA</Text></View>
          <View><Text style={{ color:C.purple, fontSize:22, fontWeight:'900' }}>{formatTime(summary.durationSeconds)}</Text><Text style={{ color:C.muted, fontSize:9 }}>TEMPO</Text></View>
          <View><Text style={{ color:C.purple, fontSize:22, fontWeight:'900' }}>{summary.calories}</Text><Text style={{ color:C.muted, fontSize:9 }}>KCAL EST.</Text></View>
        </View>
        <Button title="COMPARTILHAR RESULTADO" onPress={shareRun}/>
        <Button title="NOVA CORRIDA" secondary onPress={()=>{setDistance(0);distanceRef.current=0;pointsRef.current=[];setTrack([]);setSeconds(0);setSummary(null);setRegion(null);setPermission(false);}}/>
      </Panel> : null}
      <Text style={{ color:C.muted, fontSize:10, lineHeight:16, marginBottom:12 }}>A corrida usa GPS em primeiro plano. Mantenha a localização ativada e permita o acesso durante o uso. Calorias são uma estimativa geral (60 kcal/km), não uma medição corporal. O GPS pode variar em locais fechados ou com sinal fraco.</Text>
    </ScrollView>
    <BottomNav navigation={navigation} active="Corrida"/>
  </Screen>;
}