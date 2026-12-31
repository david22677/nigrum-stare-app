import { Alert, Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useEffect } from 'react';
import { useAuth } from '@/context/auth-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useRouter } from 'expo-router';

export default function WelcomeScreen(){
 const router=useRouter();
 const {user,loading}=useAuth();
 useEffect(()=>{if(!loading&&user)router.replace('/');},[loading,user,router]);
 const heroImage=require('../../assets/brand/nigrum-home-hero-new.jpeg');
 return <View style={s.welcome}>
  <StatusBar barStyle="light-content"/>
  <Image source={heroImage} style={s.welcomeImage} resizeMode="cover"/>
  <View style={s.welcomeShade}/>
  <Animated.View entering={FadeInDown.duration(700)} style={s.welcomeContent}>
   <View style={s.welcomeBrand}>
    <Image source={require('../../assets/brand/nigrum-logo.png')} style={s.welcomeLogo} resizeMode="contain"/>
    <Text style={s.welcomeTagline}>WEAR YOUR EDGE</Text>
   </View>
   <View style={s.welcomeActions}>
    <TouchableOpacity activeOpacity={0.82} onPress={()=>Alert.alert('Apple sign-in','Apple sign-in will be available after the Apple provider is configured in Supabase.')} style={s.providerButton}><Text style={s.appleMark}></Text><Text style={s.providerText}>Continue with Apple</Text></TouchableOpacity>
    <TouchableOpacity activeOpacity={0.82} onPress={()=>Alert.alert('Google sign-in','Google sign-in will be available after the Google provider is configured in Supabase.')} style={s.providerButton}><Text style={s.googleMark}>G</Text><Text style={s.providerText}>Continue with Google</Text></TouchableOpacity>
    <TouchableOpacity activeOpacity={0.82} onPress={()=>router.push('/auth')} style={s.emailButton}><Text style={s.emailButtonText}>Email sign in</Text></TouchableOpacity>
   </View>
   <View style={s.legalRow}><Text style={s.legalText}>Privacy policy</Text><Text style={s.legalDot}>·</Text><Text style={s.legalText}>Terms of service</Text></View>
  </Animated.View>
 </View>;
}
const s=StyleSheet.create({
 welcome:{flex:1,backgroundColor:'#080808',justifyContent:'center',alignItems:'center',overflow:'hidden'},
 welcomeImage:{position:'absolute',top:0,left:0,right:0,bottom:0,width:'100%',height:'100%'},
 welcomeShade:{position:'absolute',top:0,left:0,right:0,bottom:0,backgroundColor:'rgba(0,0,0,0.66)'},
 welcomeContent:{width:'100%',maxWidth:480,flex:1,alignItems:'center',justifyContent:'space-between',paddingHorizontal:24,paddingTop:78,paddingBottom:34},
 welcomeBrand:{alignItems:'center',marginTop:5},welcomeLogo:{width:220,height:82},welcomeTagline:{color:'#EAEAEA',fontSize:9,letterSpacing:4,marginTop:-5},
 welcomeActions:{width:'100%',gap:12,marginTop:'auto',marginBottom:26},
 providerButton:{height:58,borderRadius:32,backgroundColor:'#F8F8F8',flexDirection:'row',alignItems:'center',justifyContent:'center',gap:12},
 appleMark:{fontSize:24,color:'#080808',lineHeight:28},googleMark:{fontSize:20,fontWeight:'700',color:'#4285F4'},providerText:{fontSize:15,fontWeight:'600',color:'#080808'},
 emailButton:{height:58,borderRadius:32,backgroundColor:'rgba(45,45,48,0.94)',borderWidth:1,borderColor:'rgba(255,255,255,0.12)',alignItems:'center',justifyContent:'center'},emailButtonText:{fontSize:15,fontWeight:'600',color:'#FFFFFF'},
 legalRow:{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:13},legalText:{fontSize:10,color:'rgba(255,255,255,0.7)'},legalDot:{fontSize:11,color:'rgba(255,255,255,0.45)'}
});
