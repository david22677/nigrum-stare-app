import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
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
  <Animated.View entering={ZoomIn.duration(650)} style={styles.markWrap}><Text style={styles.mark}>N.</Text></Animated.View>
  <Animated.View entering={FadeIn.delay(260).duration(500)}><Text style={styles.brand}>NIGRUM STARE</Text><Text style={styles.tagline}>WEAR YOUR EDGE</Text></Animated.View>
  <View style={styles.bottom}><View style={styles.rule}/><Text style={styles.edition}>INDEPENDENT STREETWEAR  /  2027</Text></View>
 </Animated.View>;
}

export function AnimatedIcon(){return <View style={styles.icon}><Text style={styles.mark}>N.</Text></View>;}

const styles=StyleSheet.create({
 overlay:{...StyleSheet.absoluteFillObject,zIndex:10000,backgroundColor:'#08090A',alignItems:'center',justifyContent:'center'},
 markWrap:{width:112,height:112,borderWidth:1,borderColor:'rgba(255,255,255,0.24)',borderRadius:34,alignItems:'center',justifyContent:'center',marginBottom:25},
 mark:{color:'#F7F7F5',fontSize:64,fontWeight:'900',letterSpacing:-5},
 brand:{color:'#F7F7F5',fontSize:15,fontWeight:'900',letterSpacing:4,textAlign:'center'},
 tagline:{color:'#92979C',fontSize:8,letterSpacing:4,textAlign:'center',marginTop:9},
 bottom:{position:'absolute',bottom:48,alignItems:'center'},
 rule:{width:38,height:1,backgroundColor:'rgba(255,255,255,0.35)',marginBottom:12},
 edition:{color:'#777D82',fontSize:7,letterSpacing:2},
 icon:{width:72,height:72,borderRadius:24,backgroundColor:'#08090A',alignItems:'center',justifyContent:'center'},
});
