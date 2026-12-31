import { Alert, Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { products } from '@/data/products';
import { useAppearance } from '@/context/appearance-context';
import { useAuth } from '@/context/auth-context';
import { useEffect } from 'react';

const formatNaira = (value:number) => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(value);


export default function HomeScreen(){
 const router=useRouter();
 const {colors}=useAppearance();
 const {user,loading}=useAuth();
 useEffect(()=>{if(!loading&&!user)router.replace('/welcome');},[loading,user,router]);
 if(loading||!user)return <View style={[s.page,{backgroundColor:colors.background}]}/>;
 const {height:windowHeight}=useWindowDimensions();
 const heroImage=require('../../assets/brand/nigrum-home-hero-new.jpeg');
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
 page:{flex:1},content:{paddingTop:0,paddingBottom:110},top:{position:'absolute',top:58,left:0,right:0,zIndex:2,paddingHorizontal:22,flexDirection:'row',justifyContent:'space-between',alignItems:'center'},logo:{width:160,height:54},edition:{fontSize:8,letterSpacing:1.5,color:'#F1F0E9'},
 hero:{width:'100%',backgroundColor:'#0B2018',justifyContent:'flex-end',overflow:'hidden'},heroImage:{position:'absolute',top:0,left:0,right:0,bottom:0,width:'100%',height:'100%'},heroShade:{position:'absolute',top:0,left:0,right:0,bottom:0,width:'100%',height:'100%',backgroundColor:'rgba(0,0,0,0.48)'},heroFoot:{...StyleSheet.absoluteFill,justifyContent:'flex-end',paddingHorizontal:26,paddingBottom:145,paddingTop:160},heroKicker:{color:'#F1F0E9',fontSize:8,letterSpacing:2},heroTitle:{color:'#F1F0E9',fontSize:25,fontWeight:'500',marginTop:10},heroLink:{alignSelf:'flex-start',paddingBottom:5,borderBottomWidth:1,borderBottomColor:'rgba(241,240,233,0.7)',marginTop:17},heroLinkText:{color:'#F1F0E9',fontSize:11},
 sectionHead:{paddingHorizontal:22,marginTop:28,marginBottom:12,flexDirection:'row',alignItems:'flex-end',justifyContent:'space-between'},kicker:{fontSize:8,letterSpacing:1.7},sectionTitle:{fontSize:19,fontWeight:'500',marginTop:5},viewAll:{fontSize:9},grid:{paddingHorizontal:14,flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:12},product:{width:'48%'},productImage:{width:'100%',height:160,backgroundColor:'#0B2018'},productName:{fontSize:9,fontWeight:'500',marginTop:6,letterSpacing:0.15},price:{fontSize:9,marginTop:3},note:{marginTop:42,marginHorizontal:22,paddingTop:25,borderTopWidth:1},noteTitle:{fontSize:21,fontWeight:'500',marginTop:10},noteCopy:{fontSize:12,lineHeight:20,marginTop:9,maxWidth:310},footer:{fontSize:8,letterSpacing:1.6,textAlign:'center',marginTop:38}
});
