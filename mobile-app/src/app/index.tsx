import { Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { products } from '@/data/products';
import { useAppearance } from '@/context/appearance-context';
import { GlassSurface } from '@/components/glass-surface';

export default function HomeScreen(){
 const router=useRouter();
 const {colors,appearance,toggleAppearance}=useAppearance();
 const hero=products[3];
 return <View style={[s.page,{backgroundColor:colors.background}]}>
  <StatusBar barStyle="light-content"/>
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
   <Animated.View entering={FadeInDown.duration(650)} style={s.top}>
    <View><Text style={[s.brand,{color:colors.text}]}>NIGRUM STARE</Text><Text style={[s.tag,{color:colors.muted}]}>WEAR YOUR EDGE</Text></View>
    <TouchableOpacity onPress={toggleAppearance} activeOpacity={0.8}><GlassSurface interactive style={s.themePill}><View style={s.switchRow}><View style={[s.switchDot,{backgroundColor:colors.accent}]}/><Text style={[s.switchText,{color:colors.text}]}>{appearance==='mono'?'OBSIDIAN':'FOREST'}</Text><Text style={[s.switchArrow,{color:colors.muted}]}>↗</Text></View></GlassSurface></TouchableOpacity>
   </Animated.View>
   <Animated.View entering={FadeInDown.delay(100).duration(750)} style={s.hero}>
    <Image source={hero.image} style={s.heroImage} resizeMode="cover"/>
    <View style={s.heroShade}/>
    <View style={s.heroTop}><Text style={s.heroKicker}>COLLECTION 01 / 2027</Text><Text style={s.heroIndex}>NS—004</Text></View>
    <View style={s.heroBottom}><Text style={s.heroOverline}>BUILT FOR PRESENCE</Text><Text style={s.heroTitle}>OWN YOUR{ '\n' }SILHOUETTE.</Text><Text style={s.heroCopy}>Luxury streetwear. Considered form. Unmistakable identity.</Text>
     <TouchableOpacity style={[s.heroButton,{backgroundColor:colors.accent}]} onPress={()=>router.push('/store')}><Text style={[s.heroButtonText,{color:colors.accentText}]}>DISCOVER THE COLLECTION  ↗</Text></TouchableOpacity>
    </View>
    <GlassSurface style={s.heroGlass}><Text style={s.glassLabel}>NIGRUM STARE</Text><Text style={s.glassSub}>DESIGN WITHOUT COMPROMISE</Text></GlassSurface>
   </Animated.View>
   <Animated.View entering={FadeInDown.delay(180).duration(650)} style={s.sectionHead}>
    <View><Text style={[s.kicker,{color:colors.muted}]}>CURATED FOR YOU</Text><Text style={[s.sectionTitle,{color:colors.text}]}>THE EDIT.</Text></View>
    <TouchableOpacity onPress={()=>router.push('/store')}><Text style={[s.seeAll,{color:colors.text}]}>VIEW ALL  ↗</Text></TouchableOpacity>
   </Animated.View>
   <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.products}>
    {products.slice(0,4).map((item,i)=><TouchableOpacity key={item.id} activeOpacity={0.88} style={s.product} onPress={()=>router.push({pathname:'/product/[id]',params:{id:item.id}})}>
      <Image source={item.image} style={s.productImage} resizeMode="cover"/>
      <View style={[s.productMeta,{backgroundColor:colors.surface}]}><Text numberOfLines={1} style={[s.productName,{color:colors.text}]}>{item.name}</Text><Text style={[s.productPrice,{color:colors.muted}]}>$ {item.price.toFixed(2)}</Text></View>
     </TouchableOpacity>)}
   </ScrollView>
   <Animated.View entering={FadeInDown.delay(260).duration(650)} style={[s.manifesto,{borderColor:colors.line}]}>
    <Text style={[s.kicker,{color:colors.muted}]}>OUR POINT OF VIEW</Text><Text style={[s.manifestoTitle,{color:colors.text}]}>LESS, BUT{ '\n'}NEVER ORDINARY.</Text><Text style={[s.manifestoCopy,{color:colors.muted}]}>Every piece is an expression of restraint, confidence and individuality. Designed to move with you. Made to be remembered.</Text>
   </Animated.View>
   <Text style={[s.footer,{color:colors.muted}]}>NIGRUM STARE  ·  WEAR YOUR EDGE</Text>
  </ScrollView>
 </View>;
}
const s=StyleSheet.create({
 page:{flex:1},content:{paddingTop:62,paddingBottom:112},top:{paddingHorizontal:22,flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:22},brand:{fontSize:16,fontWeight:'900',letterSpacing:3},tag:{fontSize:8,letterSpacing:3,marginTop:5},themePill:{borderRadius:30,paddingHorizontal:13,paddingVertical:10},switchRow:{flexDirection:'row',alignItems:'center',gap:7},switchDot:{width:7,height:7,borderRadius:5},switchText:{fontSize:8,fontWeight:'800',letterSpacing:1},switchArrow:{fontSize:12},
 hero:{height:560,marginHorizontal:14,borderRadius:28,overflow:'hidden',backgroundColor:'#202020',justifyContent:'space-between'},heroImage:{...StyleSheet.absoluteFillObject,width:'100%',height:'100%'},heroShade:{...StyleSheet.absoluteFillObject,backgroundColor:'rgba(0,0,0,0.28)'},heroTop:{flexDirection:'row',justifyContent:'space-between',padding:20},heroKicker:{color:'#fff',fontSize:8,letterSpacing:2},heroIndex:{color:'#fff',fontSize:8,letterSpacing:2},heroBottom:{padding:22,paddingBottom:26},heroOverline:{color:'#ddd',fontSize:9,letterSpacing:3,marginBottom:12},heroTitle:{color:'#fff',fontSize:43,fontWeight:'900',lineHeight:45,letterSpacing:-1.5},heroCopy:{color:'#eee',fontSize:12,lineHeight:19,marginTop:12,maxWidth:260},heroButton:{alignSelf:'flex-start',paddingHorizontal:18,paddingVertical:15,borderRadius:4,marginTop:20},heroButtonText:{fontSize:9,fontWeight:'900',letterSpacing:1},heroGlass:{position:'absolute',top:65,right:14,padding:12,borderRadius:14},glassLabel:{color:'#fff',fontSize:8,fontWeight:'900',letterSpacing:2},glassSub:{color:'#ddd',fontSize:6,letterSpacing:1,marginTop:5},
 sectionHead:{paddingHorizontal:22,marginTop:38,marginBottom:16,flexDirection:'row',alignItems:'flex-end',justifyContent:'space-between'},kicker:{fontSize:8,letterSpacing:3},sectionTitle:{fontSize:27,fontWeight:'900',letterSpacing:1,marginTop:6},seeAll:{fontSize:9,fontWeight:'800',letterSpacing:1,marginBottom:4},products:{paddingHorizontal:14,gap:12},product:{width:190,borderRadius:17,overflow:'hidden'},productImage:{width:'100%',height:230,backgroundColor:'#222'},productMeta:{padding:12},productName:{fontSize:9,fontWeight:'900',letterSpacing:0.7},productPrice:{fontSize:10,marginTop:6},manifesto:{marginHorizontal:22,marginTop:42,borderTopWidth:1,borderBottomWidth:1,paddingVertical:26},manifestoTitle:{fontSize:32,fontWeight:'900',lineHeight:34,letterSpacing:-1,marginTop:12},manifestoCopy:{fontSize:12,lineHeight:21,marginTop:13,maxWidth:310},footer:{fontSize:8,letterSpacing:2,textAlign:'center',marginTop:35}
});
