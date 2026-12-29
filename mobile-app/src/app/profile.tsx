import { ScrollView,StyleSheet,Text,TouchableOpacity,View } from 'react-native';
import Animated,{FadeInDown} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useAppearance } from '@/context/appearance-context';
import { GlassSurface } from '@/components/glass-surface';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';

export default function ProfileScreen(){
 const {colors,appearance,toggleAppearance}=useAppearance();const router=useRouter();const {items}=useCart();const {favourites}=useWishlist();
 const links=[{label:'SAVED PIECES',detail:favourites.length+' saved',action:()=>router.push('/wishlist')},{label:'YOUR BAG',detail:items.reduce((n,x)=>n+x.quantity,0)+' items',action:()=>router.push('/cart')},{label:'HELP & SUPPORT',detail:'We are here to help',action:()=>{}}];
 return <View style={[s.page,{backgroundColor:colors.background}]}><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
  <Text style={[s.eyebrow,{color:colors.muted}]}>THE NIGRUM STARE EXPERIENCE</Text><Text style={[s.heading,{color:colors.text}]}>YOUR SPACE.</Text>
  <Animated.View entering={FadeInDown.duration(550)}><GlassSurface style={s.profileCard}><View style={[s.avatar,{backgroundColor:colors.soft}]}><Text style={[s.avatarText,{color:colors.text}]}>N.</Text></View><View style={{flex:1}}><Text style={[s.welcome,{color:colors.text}]}>WELCOME TO THE EDGE.</Text><Text style={[s.sub,{color:colors.muted}]}>Your style. Your selection. Your space.</Text></View><Text style={[s.arrow,{color:colors.muted}]}>↗</Text></GlassSurface></Animated.View>
  <Text style={[s.section,{color:colors.muted}]}>YOUR ACCOUNT</Text>
  {links.map((item,i)=><Animated.View key={item.label} entering={FadeInDown.delay(i*60).duration(400)}><TouchableOpacity onPress={item.action} style={[s.link,{borderBottomColor:colors.line}]}><View><Text style={[s.linkText,{color:colors.text}]}>{item.label}</Text><Text style={[s.linkDetail,{color:colors.muted}]}>{item.detail}</Text></View><Text style={[s.arrow,{color:colors.muted}]}>↗</Text></TouchableOpacity></Animated.View>)}
  <Text style={[s.section,{color:colors.muted}]}>PERSONALISE YOUR EXPERIENCE</Text>
  <TouchableOpacity onPress={toggleAppearance} activeOpacity={0.85}><GlassSurface style={s.themeCard} interactive><View><Text style={[s.linkText,{color:colors.text}]}>INTERFACE APPEARANCE</Text><Text style={[s.linkDetail,{color:colors.muted}]}>Switch between Obsidian and Field.</Text></View><View style={[s.themeChip,{backgroundColor:colors.accent}]}><Text style={[s.themeChipText,{color:colors.accentText}]}>{appearance==='mono'?'OBSIDIAN':'FIELD'} ↗</Text></View></GlassSurface></TouchableOpacity>
  <Text style={[s.footer,{color:colors.muted}]}>NIGRUM STARE  ·  WEAR YOUR EDGE</Text>
 </ScrollView></View>;
}
const s=StyleSheet.create({page:{flex:1},content:{padding:20,paddingTop:65,paddingBottom:120},eyebrow:{fontSize:8,letterSpacing:2},heading:{fontSize:34,fontWeight:'900',letterSpacing:-1,marginTop:8,marginBottom:25},profileCard:{padding:17,borderRadius:20,flexDirection:'row',alignItems:'center',gap:14},avatar:{width:58,height:58,borderRadius:19,alignItems:'center',justifyContent:'center'},avatarText:{fontSize:30,fontWeight:'900'},welcome:{fontSize:10,fontWeight:'900',letterSpacing:0.7},sub:{fontSize:10,marginTop:6},arrow:{fontSize:19},section:{fontSize:8,letterSpacing:2,marginTop:32,marginBottom:12},link:{paddingVertical:17,borderBottomWidth:1,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},linkText:{fontSize:10,fontWeight:'900',letterSpacing:1},linkDetail:{fontSize:10,marginTop:5},themeCard:{borderRadius:17,padding:16,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},themeChip:{paddingHorizontal:12,paddingVertical:9,borderRadius:20},themeChipText:{fontSize:8,fontWeight:'900',letterSpacing:0.8},footer:{fontSize:8,letterSpacing:2,textAlign:'center',marginTop:42}});
