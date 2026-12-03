import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS as C } from '../theme';

export function Screen({ children }) {
  return <View style={s.screen}>{children}</View>;
}
export function Heading({ title, subtitle }) {
  return <View style={{ marginBottom: 22 }}><Text style={s.heading}>{title}</Text>{subtitle ? <Text style={s.sub}>{subtitle}</Text> : null}</View>;
}
export function Button({ title, onPress, secondary=false }) {
  return <TouchableOpacity onPress={onPress} style={[s.button, secondary && s.secondary]}><Text style={[s.buttonText, secondary && { color:C.purple }]}>{title}</Text></TouchableOpacity>;
}
export function Panel({ children }) {
  return <View style={s.panel}>{children}</View>;
}
export const styles = s;
const s = StyleSheet.create({
 screen:{flex:1,backgroundColor:C.background,padding:22,paddingTop:58},
 heading:{fontSize:29,fontWeight:'900',color:C.text},
 sub:{fontSize:14,color:C.muted,marginTop:6,lineHeight:20},
 panel:{backgroundColor:C.card,borderRadius:18,padding:18,marginBottom:14,borderWidth:1,borderColor:C.border},
 button:{backgroundColor:C.purple,padding:16,borderRadius:14,alignItems:'center',marginTop:10},
 secondary:{backgroundColor:'#211832',borderWidth:1,borderColor:C.purple},
 buttonText:{color:'#fff',fontWeight:'800',fontSize:15}
});