import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS as C } from '../theme';

export function Screen({ children }) {
  return <View style={s.screen}>{children}</View>;
}
export function Heading({ title, subtitle }) {
  return <View style={s.headingWrap}>
    <Text style={s.heading}>{title}</Text>
    {subtitle ? <Text style={s.sub}>{subtitle}</Text> : null}
  </View>;
}
export function Button({ title, onPress, secondary=false }) {
  return <TouchableOpacity activeOpacity={0.82} onPress={onPress} style={[s.button, secondary && s.secondary]}>
    <Text style={[s.buttonText, secondary && s.secondaryText]}>{title}</Text>
  </TouchableOpacity>;
}
export function Panel({ children }) {
  return <View style={s.panel}>{children}</View>;
}
export function Logo({ tagline=true, size=42 }) {
  return <View style={s.logoWrap}>
    <Text style={[s.logo,{fontSize:size}]}>S<Text style={s.logoX}>X</Text></Text>
    <Text style={[s.logoFit,{fontSize:size*0.38}]}>F I T</Text>
    {tagline ? <Text style={s.tagline}>TREINE  •  EVOLUA  •  CONQUISTE</Text> : null}
  </View>;
}
export const styles = s;
export const fieldStyle = {
  backgroundColor:'#11111A', color:C.text, paddingHorizontal:17, paddingVertical:16,
  borderRadius:14, marginBottom:13, borderWidth:1, borderColor:'#302044',
  fontSize:15
};
const s = StyleSheet.create({
 screen:{flex:1,backgroundColor:C.background,paddingHorizontal:20,paddingTop:58,paddingBottom:22},
 headingWrap:{marginBottom:22},
 heading:{fontSize:28,fontWeight:'900',color:C.text,letterSpacing:-0.5},
 sub:{fontSize:14,color:C.muted,marginTop:7,lineHeight:21},
 panel:{backgroundColor:'#14121D',borderRadius:19,padding:18,marginBottom:14,borderWidth:1,borderColor:'#302044'},
 button:{backgroundColor:C.purple,paddingVertical:16,paddingHorizontal:18,borderRadius:30,alignItems:'center',justifyContent:'center',marginTop:10,shadowColor:C.purple,shadowOpacity:0.25,shadowRadius:12,elevation:5},
 secondary:{backgroundColor:'transparent',borderWidth:1,borderColor:C.purple,shadowOpacity:0,elevation:0},
 buttonText:{color:'#fff',fontWeight:'900',fontSize:14,letterSpacing:0.4},
 secondaryText:{color:C.purple},
 logoWrap:{alignItems:'center',marginBottom:34},
 logo:{color:'#FFFFFF',fontWeight:'900',fontStyle:'italic',letterSpacing:-3,lineHeight:48},
 logoX:{color:C.purple},
 logoFit:{color:'#FFFFFF',fontWeight:'800',letterSpacing:5,marginTop:-2},
 tagline:{color:'#AAA5B7',fontSize:8,letterSpacing:2,marginTop:13}
});