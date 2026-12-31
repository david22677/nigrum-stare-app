import React,{useRef} from 'react';
import {Pressable,StyleSheet,Text,TextInput,View} from 'react-native';
import Animated,{FadeIn,withSpring,useAnimatedStyle,useSharedValue} from 'react-native-reanimated';
import {useAppearance} from '@/context/appearance-context';

type Props={value:string;onChange:(value:string)=>void;error?:boolean};
function CodeCell({digit,active,error}:{digit:string;active:boolean;error:boolean}){
 const {colors}=useAppearance();
 const scale=useSharedValue(1);
 const animated=useAnimatedStyle(()=>({transform:[{scale:scale.value}]}));
 React.useEffect(()=>{scale.value=withSpring(digit?1.04:1,{damping:13,stiffness:220});},[digit,scale]);
 return <Animated.View entering={FadeIn.duration(160)} style={[animated,s.cell,{borderColor:error?'#D46B6B':active?colors.text:colors.line,backgroundColor:active?colors.surface:'transparent'}]}>
  <Text style={[s.digit,{color:colors.text}]}>{digit}</Text>
 </Animated.View>;
}
export function OtpCodeInput({value,onChange,error=false}:Props){
 const input=useRef<TextInput>(null);
 const {colors}=useAppearance();
 return <Pressable onPress={()=>input.current?.focus()} style={s.wrap} accessibilityLabel="Six digit verification code">
  <View style={s.cells} pointerEvents="none">{Array.from({length:6},(_,i)=><CodeCell key={i} digit={value[i]||''} active={i===Math.min(value.length,5)} error={error}/>)}</View>
  <TextInput ref={input} value={value} onChangeText={v=>onChange(v.replace(/\D/g,'').slice(0,6))} keyboardType="number-pad" textContentType="oneTimeCode" autoComplete="one-time-code" importantForAutofill="yes" maxLength={6} caretHidden style={[s.autofill,{color:colors.text}]} accessibilityLabel="Enter six digit code"/>
 </Pressable>;
}
const s=StyleSheet.create({wrap:{position:'relative',height:58,justifyContent:'center'},cells:{flexDirection:'row',justifyContent:'space-between',gap:8},cell:{flex:1,height:52,borderWidth:1,alignItems:'center',justifyContent:'center',borderRadius:8},digit:{fontSize:22,fontWeight:'600'},autofill:{position:'absolute',left:0,right:0,top:0,bottom:0,opacity:0.02,fontSize:24}});
