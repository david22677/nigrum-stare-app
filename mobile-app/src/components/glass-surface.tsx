import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { GlassView } from 'expo-glass-effect';
import { useAppearance } from '@/context/appearance-context';

export function GlassSurface({children,style,interactive=false}:{children:React.ReactNode;style?:StyleProp<ViewStyle>;interactive?:boolean}) {
 const {colors}=useAppearance();
 return <GlassView glassEffectStyle="regular" colorScheme="dark" isInteractive={interactive} style={[styles.glass,{backgroundColor:colors.glass,borderColor:colors.line},style]}>{children}</GlassView>;
}
const styles=StyleSheet.create({glass:{borderWidth:1,overflow:'hidden'}});
