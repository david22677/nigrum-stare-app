import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import Animated,{FadeIn,FadeOut,ZoomIn} from 'react-native-reanimated';

export function AnimatedSplashOverlay(){
 const [visible,setVisible]=useState(true);
 useEffect(()=>{
  SplashScreen.hideAsync().catch(()=>{});
  const timer=setTimeout(()=>setVisible(false),1250);
  return ()=>clearTimeout(timer);
 },[]);
 if(!visible)return null;
 return <Animated.View entering={FadeIn.duration(220)} exiting={FadeOut.duration(450)} style={styles.overlay}>
  <Animated.View entering={ZoomIn.duration(650)} style={styles.logoWrap}><Image source={require('../../assets/brand/nigrum-logo.png')} style={styles.logo} resizeMode="contain"/></Animated.View>
  <View style={styles.bottom}><View style={styles.rule}/><Text style={styles.edition}>INDEPENDENT STREETWEAR  /  2027</Text></View>
 </Animated.View>;
}

export function AnimatedIcon(){return <View style={styles.icon}><Image source={require('../../assets/brand/nigrum-logo.png')} style={styles.iconLogo} resizeMode="contain"/></View>;}

const styles=StyleSheet.create({
 overlay:{...StyleSheet.absoluteFillObject,zIndex:10000,backgroundColor:'#10251C',alignItems:'center',justifyContent:'center'},
 logoWrap:{width:260,height:100,alignItems:'center',justifyContent:'center'},
 logo:{width:'100%',height:'100%'},
 iconLogo:{width:58,height:24},
 bottom:{position:'absolute',bottom:48,alignItems:'center'},
 rule:{width:38,height:1,backgroundColor:'rgba(255,255,255,0.5)',marginBottom:12},
 edition:{color:'#D1DDD3',fontSize:7,letterSpacing:2},
 icon:{width:72,height:72,borderRadius:24,backgroundColor:'#10251C',alignItems:'center',justifyContent:'center'},
});
