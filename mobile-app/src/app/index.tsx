import { Alert, Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { products } from '@/data/products';
import { useAppearance } from '@/context/appearance-context';
import { useAuth } from '@/context/auth-context';

const formatNaira = (value:number) => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(value);


export default function HomeScreen(){
 const router=useRouter();
 const {colors}=useAppearance();
 const {user,loading}=useAuth();
 const {height:windowHeight}=useWindowDimensions();
 const heroImage=require('../../assets/brand/nigrum-home-hero-new.jpeg');
 if(loading) return <View style={s.loading}/>;
 if(!user) return <View style={s.welcome}>
  <StatusBar barStyle="light-content"/>
  <Image source={heroImage} style={s.welcomeImage} resizeMode="cover"/>
  <View style={s.welcomeShade}/>
  <Animated.View entering={FadeInDown.duration(700)} style={s.welcomeContent}>
   <View style={s.welcomeBrand}>
    <Image source={require('../../assets/brand/nigrum-logo.png')} style={s.welcomeLogo} resizeMode="contain"/>
    <Text style={s.welcomeTagline}>WEAR YOUR EDGE</Text>
   </View>
   <View style={s.welcomeActions}>
    <TouchableOpacity activeOpacity={0.82} onPress={()=>Alert.alert('Apple sign-in','Apple sign-in will be available after the Apple provider is configured in Supabase.')} style={s.providerButton}>
     <Text style={s.appleMark}></Text><Text style={s.providerText}>Continue with Apple</Text>
    </TouchableOpacity>
    <TouchableOpacity activeOpacity={0.82} onPress={()=>Alert.alert('Google sign-in','Google sign-in will be available after the Google provider is configured in Supabase.')} style={s.providerButton}>
     <Text style={s.googleMark}>G</Text><Text style={s.providerText}>Continue with Google</Text>
    </TouchableOpacity>
    <TouchableOpacity activeOpacity={0.82} onPress={()=>router.push('/auth')} style={s.emailButton}>
     <Text style={s.emailButtonText}>Continue with email</Text>
    </TouchableOpacity>
   </View>
   <View style={s.legalRow}><Text style={s.legalText}>Privacy policy</Text><Text style={s.legalDot}>·</Text><Text style={s.legalText}>Terms of service</Text></View>
  </Animated.View>
 </View>;
 return <View style={[s.page,{backgroundColor:colors.background}]}>
  <StatusBar barStyle="light-content"/>
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
   <Animated.View entering={FadeInDown.duration(650)} style={[s.hero,{height:windowHeight}]}>
    <Image source={heroImage} style={s.heroImage} resizeMode="cover"/>
    <View style={s.heroShade}/>
    <Animated.View entering={FadeIn.duration(500)} style={s.top}>
     <Image source={require('../../assets/brand/nigrum-logo.png')} style={s.logo} resizeMode="contain"/>
     <Text style={s.edition}>EST. MMXXIV</Text>
    </Animated.View>
    <View style={s.heroFoot}>
     <Text style={s.heroKicker}>THE NEW COLLECTION</Text>
     <Text style={s.heroTitle}>Form. Function. Identity.</Text>
     <TouchableOpacity onPress={()=>router.push('/store')} style={s.heroLink}><Text style={s.heroLinkText}>Explore the collection  ↗</Text></TouchableOpacity>
    </View>
   </Animated.View>
   <View style={s.sectionHead}>
    <View><Text style={[s.kicker,{color:colors.muted}]}>A STUDY IN SIMPLICITY</Text><Text style={[s.sectionTitle,{color:colors.text}]}>Selected pieces</Text></View>
    <TouchableOpacity onPress={()=>router.push('/store')}><Text style={[s.viewAll,{color:colors.muted}]}>View all ↗</Text></TouchableOpacity>
   </View>
   <View style={s.grid}>{products.slice(0,4).map((item,i)=><TouchableOpacity key={item.id} activeOpacity={0.9} style={s.product} onPress={()=>router.push({pathname:'/product/[id]',params:{id:item.id}})}>
    <Image source={item.image} style={s.productImage} resizeMode="cover"/>
    <Text numberOfLines={1} style={[s.productName,{color:colors.text}]}>{item.name}</Text>
    <Text style={[s.price,{color:colors.muted}]}>{formatNaira(item.price)}</Text>
   </TouchableOpacity>)}</View>
   <View style={[s.note,{borderTopColor:colors.line}]}>
    <Text style={[s.kicker,{color:colors.muted}]}>THE NIGRUM STARE APPROACH</Text>
    <Text style={[s.noteTitle,{color:colors.text}]}>Considered in every detail.</Text>
    <Text style={[s.noteCopy,{color:colors.muted}]}>A considered expression of design. Each piece is thoughtfully conceived, carefully refined and crafted with intention before it reaches you.</Text>
   </View>
   <Text style={[s.footer,{color:colors.muted}]}>NIGRUM STARE  ·  WEAR YOUR EDGE</Text>
  </ScrollView>
 </View>;
}
const s=StyleSheet.create({
 page:{flex:1},loading:{flex:1,backgroundColor:'#080808'},welcome:{flex:1,backgroundColor:'#080808',justifyContent:'center',alignItems:'center',overflow:'hidden'},welcomeImage:{position:'absolute',top:0,left:0,right:0,bottom:0,width:'100%',height:'100%'},welcomeShade:{position:'absolute',top:0,left:0,right:0,bottom:0,backgroundColor:'rgba(0,0,0,0.66)'},welcomeContent:{width:'100%',maxWidth:480,flex:1,alignItems:'center',justifyContent:'space-between',paddingHorizontal:24,paddingTop:78,paddingBottom:34},welcomeBrand:{alignItems:'center',marginTop:5},welcomeLogo:{width:220,height:82},welcomeTagline:{color:'#EAEAEA',fontSize:9,letterSpacing:4,marginTop:-5},welcomeActions:{width:'100%',gap:12,marginTop:'auto',marginBottom:26},providerButton:{height:58,borderRadius:32,backgroundColor:'#F8F8F8',flexDirection:'row',alignItems:'center',justifyContent:'center',gap:12},appleMark:{fontSize:24,color:'#080808',lineHeight:28},googleMark:{fontSize:20,fontWeight:'700',color:'#4285F4'},providerText:{fontSize:15,fontWeight:'600',color:'#080808'},emailButton:{height:58,borderRadius:32,backgroundColor:'rgba(45,45,48,0.94)',borderWidth:1,borderColor:'rgba(255,255,255,0.12)',alignItems:'center',justifyContent:'center'},emailButtonText:{fontSize:15,fontWeight:'600',color:'#FFFFFF'},legalRow:{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:13},legalText:{fontSize:10,color:'rgba(255,255,255,0.7)'},legalDot:{fontSize:11,color:'rgba(255,255,255,0.45)'},content:{paddingTop:0,paddingBottom:110},top:{position:'absolute',top:58,left:0,right:0,zIndex:2,paddingHorizontal:22,flexDirection:'row',justifyContent:'space-between',alignItems:'center'},logo:{width:160,height:54},edition:{fontSize:8,letterSpacing:1.5,color:'#F1F0E9'},
 hero:{width:'100%',backgroundColor:'#0B2018',justifyContent:'flex-end',overflow:'hidden'},heroImage:{position:'absolute',top:0,left:0,right:0,bottom:0,width:'100%',height:'100%'},heroShade:{position:'absolute',top:0,left:0,right:0,bottom:0,width:'100%',height:'100%',backgroundColor:'rgba(0,0,0,0.48)'},heroFoot:{...StyleSheet.absoluteFill,justifyContent:'flex-end',paddingHorizontal:26,paddingBottom:145,paddingTop:160},heroKicker:{color:'#F1F0E9',fontSize:8,letterSpacing:2},heroTitle:{color:'#F1F0E9',fontSize:25,fontWeight:'500',marginTop:10},heroLink:{alignSelf:'flex-start',paddingBottom:5,borderBottomWidth:1,borderBottomColor:'rgba(241,240,233,0.7)',marginTop:17},heroLinkText:{color:'#F1F0E9',fontSize:11},
 sectionHead:{paddingHorizontal:22,marginTop:28,marginBottom:12,flexDirection:'row',alignItems:'flex-end',justifyContent:'space-between'},kicker:{fontSize:8,letterSpacing:1.7},sectionTitle:{fontSize:19,fontWeight:'500',marginTop:5},viewAll:{fontSize:9},grid:{paddingHorizontal:14,flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:12},product:{width:'48%'},productImage:{width:'100%',height:160,backgroundColor:'#0B2018'},productName:{fontSize:9,fontWeight:'500',marginTop:6,letterSpacing:0.15},price:{fontSize:9,marginTop:3},note:{marginTop:42,marginHorizontal:22,paddingTop:25,borderTopWidth:1},noteTitle:{fontSize:21,fontWeight:'500',marginTop:10},noteCopy:{fontSize:12,lineHeight:20,marginTop:9,maxWidth:310},footer:{fontSize:8,letterSpacing:1.6,textAlign:'center',marginTop:38}
});
