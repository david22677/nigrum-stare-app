import { Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { products } from '@/data/products';
import { useAppearance } from '@/context/appearance-context';

export default function HomeScreen(){
 const router=useRouter();
 const {colors}=useAppearance();
 const hero=products[3];
 return <View style={[s.page,{backgroundColor:colors.background}]}>
  <StatusBar barStyle="light-content"/>
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
   <Animated.View entering={FadeIn.duration(500)} style={s.top}>
    <Image source={require('../../assets/brand/nigrum-logo.png')} style={s.logo} resizeMode="contain"/>
    <Text style={[s.edition,{color:colors.muted}]}>EST. MMXXIV</Text>
   </Animated.View>
   <Animated.View entering={FadeInDown.duration(650)} style={s.hero}>
    <Image source={hero.image} style={s.heroImage} resizeMode="cover"/>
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
    <Text style={[s.price,{color:colors.muted}]}>$ {item.price.toFixed(2)}</Text>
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
 page:{flex:1},content:{paddingTop:58,paddingBottom:110},top:{paddingHorizontal:22,flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:24},logo:{width:160,height:54},edition:{fontSize:8,letterSpacing:1.5},
 hero:{height:490,marginHorizontal:14,backgroundColor:'#0B2018',justifyContent:'flex-end'},heroImage:{...StyleSheet.absoluteFill,width:'100%',height:'100%'},heroFoot:{padding:22,paddingTop:100,backgroundColor:'rgba(11,32,24,0.48)'},heroKicker:{color:'#F1F0E9',fontSize:8,letterSpacing:2},heroTitle:{color:'#F1F0E9',fontSize:25,fontWeight:'500',marginTop:10},heroLink:{alignSelf:'flex-start',paddingBottom:5,borderBottomWidth:1,borderBottomColor:'rgba(241,240,233,0.7)',marginTop:17},heroLinkText:{color:'#F1F0E9',fontSize:11},
 sectionHead:{paddingHorizontal:22,marginTop:38,marginBottom:17,flexDirection:'row',alignItems:'flex-end',justifyContent:'space-between'},kicker:{fontSize:8,letterSpacing:1.7},sectionTitle:{fontSize:21,fontWeight:'500',marginTop:7},viewAll:{fontSize:10},grid:{paddingHorizontal:14,flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:17},product:{width:'48%'},productImage:{width:'100%',aspectRatio:1.02,backgroundColor:'#0B2018'},productName:{fontSize:10,fontWeight:'500',marginTop:10,letterSpacing:0.2},price:{fontSize:10,marginTop:5},note:{marginTop:42,marginHorizontal:22,paddingTop:25,borderTopWidth:1},noteTitle:{fontSize:21,fontWeight:'500',marginTop:10},noteCopy:{fontSize:12,lineHeight:20,marginTop:9,maxWidth:310},footer:{fontSize:8,letterSpacing:1.6,textAlign:'center',marginTop:38}
});
