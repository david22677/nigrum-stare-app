import React from 'react';
import { ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';
import Animated,{useAnimatedStyle,useSharedValue,withSpring} from 'react-native-reanimated';
import {useAppearance} from '@/context/appearance-context';

type Props={label:string;onPress:()=>void;loading?:boolean;disabled?:boolean;style?:StyleProp<ViewStyle>;variant?:'filled'|'quiet'};
export function AnimatedAction({label,onPress,loading=false,disabled=false,style,variant='filled'}:Props){
 const {colors}=useAppearance();
 const scale=useSharedValue(1);
 const animated=useAnimatedStyle(()=>({transform:[{scale:scale.value}]}));
 return <Animated.View style={[animated,style]}>
  <Pressable accessibilityRole="button" accessibilityState={{disabled:disabled||loading,busy:loading}} disabled={disabled||loading} onPressIn={()=>{scale.value=withSpring(0.97,{damping:16,stiffness:240});}} onPressOut={()=>{scale.value=withSpring(1,{damping:14,stiffness:190});}} onPress={onPress} style={[s.button,variant==='filled'?{backgroundColor:colors.accent}:{borderWidth:1,borderColor:colors.line},(disabled||loading)&&s.disabled]}>
   {loading?<ActivityIndicator color={colors.text}/>:<Text style={[s.label,{color:colors.text}]}>{label}</Text>}
  </Pressable>
 </Animated.View>;
}
const s=StyleSheet.create({button:{minHeight:48,paddingHorizontal:22,alignItems:'center',justifyContent:'center',borderRadius:28},label:{fontSize:11,fontWeight:'600',letterSpacing:0.15},disabled:{opacity:0.55}});
