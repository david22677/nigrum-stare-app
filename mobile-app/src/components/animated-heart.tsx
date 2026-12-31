import React from 'react';
import {Pressable,StyleSheet} from 'react-native';
import Animated,{useAnimatedStyle,useSharedValue,withSequence,withSpring} from 'react-native-reanimated';

type Props={active:boolean;color:string;onPress:()=>void;size?:number};
export function AnimatedHeart({active,color,onPress,size=21}:Props){
 const scale=useSharedValue(1);
 const animated=useAnimatedStyle(()=>({transform:[{scale:scale.value}]}));
 const toggle=()=>{scale.value=withSequence(withSpring(1.28,{damping:7,stiffness:300}),withSpring(1,{damping:10,stiffness:190}));onPress();};
 return <Pressable onPress={toggle} accessibilityRole="button" accessibilityLabel={active?'Remove from saved pieces':'Save piece'} hitSlop={8}>
  <Animated.Text style={[s.heart,{color,fontSize:size},animated]}>{active?'♥':'♡'}</Animated.Text>
 </Pressable>;
}
const s=StyleSheet.create({heart:{lineHeight:28}});
