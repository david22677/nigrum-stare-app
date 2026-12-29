import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated,{FadeInDown} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useCart } from '@/context/cart-context';
import { useAppearance } from '@/context/appearance-context';
import { GlassSurface } from '@/components/glass-surface';
import { products } from '@/data/products';

export default function CartScreen(){
 const {items,total,removeItem,changeQuantity,clearCart}=useCart();const router=useRouter();const {colors}=useAppearance();
 return <View style={[s.page,{backgroundColor:colors.background}]}>
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
   <Text style={[s.eyebrow,{color:colors.muted}]}>YOUR PERSONAL SELECTION</Text><Text style={[s.heading,{color:colors.text}]}>THE BAG.</Text>
   {items.length===0?<View style={s.empty}><GlassSurface style={s.emptyMark}><Text style={[s.mark,{color:colors.text}]}>N.</Text></GlassSurface><Text style={[s.emptyTitle,{color:colors.text}]}>NOTHING IN HERE. YET.</Text><Text style={[s.muted,{color:colors.muted}]}>Your next favourite piece is waiting.</Text><TouchableOpacity style={[s.button,{backgroundColor:colors.accent}]} onPress={()=>router.push('/store')}><Text style={[s.buttonText,{color:colors.accentText}]}>EXPLORE THE COLLECTION  ↗</Text></TouchableOpacity></View>:<>
    <View style={s.items}>{items.map((item,i)=>{const product=products.find(p=>p.id===item.id);return <Animated.View entering={FadeInDown.delay(i*60).duration(400)} key={item.id+item.size} style={[s.item,{borderBottomColor:colors.line}]}>
      <TouchableOpacity onPress={()=>router.push({pathname:'/product/[id]',params:{id:item.id}})}><Image source={product?.image} style={s.thumb} resizeMode="cover"/></TouchableOpacity>
      <View style={s.details}><Text style={[s.itemName,{color:colors.text}]}>{item.name}</Text><Text style={[s.muted,{color:colors.muted}]}>SIZE {item.size}</Text><Text style={[s.price,{color:colors.text}]}>$ {(item.price*item.quantity).toFixed(2)}</Text>
       <View style={s.controls}><TouchableOpacity style={[s.qtyButton,{borderColor:colors.line}]} onPress={()=>changeQuantity(item.id,item.size,-1)}><Text style={[s.qtyText,{color:colors.text}]}>−</Text></TouchableOpacity><Text style={[s.qty,{color:colors.text}]}>{item.quantity}</Text><TouchableOpacity style={[s.qtyButton,{borderColor:colors.line}]} onPress={()=>changeQuantity(item.id,item.size,1)}><Text style={[s.qtyText,{color:colors.text}]}>+</Text></TouchableOpacity><TouchableOpacity onPress={()=>removeItem(item.id,item.size)}><Text style={[s.remove,{color:colors.muted}]}>REMOVE</Text></TouchableOpacity></View>
      </View>
     </Animated.View>})}</View>
    <GlassSurface style={s.summary}><View style={s.summaryRow}><Text style={[s.totalLabel,{color:colors.muted}]}>SUBTOTAL</Text><Text style={[s.total,{color:colors.text}]}>$ {total.toFixed(2)}</Text></View><View style={[s.separator,{backgroundColor:colors.line}]}/><Text style={[s.muted,{color:colors.muted}]}>Shipping and taxes calculated at checkout.</Text><View style={[s.notice,{borderColor:colors.line}]}><Text style={[s.noticeTitle,{color:colors.text}]}>CHECKOUT COMING SOON</Text><Text style={[s.muted,{color:colors.muted,lineHeight:18}]}>Your bag is saved. Secure payment and delivery options will be enabled before launch.</Text></View></GlassSurface>
    <TouchableOpacity onPress={clearCart} style={s.clear}><Text style={[s.remove,{color:colors.muted}]}>CLEAR BAG</Text></TouchableOpacity>
   </>}
  </ScrollView>
 </View>;
}
const s=StyleSheet.create({page:{flex:1},content:{paddingHorizontal:18,paddingTop:65,paddingBottom:120},eyebrow:{fontSize:8,letterSpacing:2},heading:{fontSize:36,fontWeight:'900',letterSpacing:-1,marginTop:8,marginBottom:25},empty:{alignItems:'center',paddingTop:55},emptyMark:{width:112,height:112,borderRadius:35,alignItems:'center',justifyContent:'center',marginBottom:26},mark:{fontSize:55,fontWeight:'900'},emptyTitle:{fontSize:12,fontWeight:'900',letterSpacing:1.5},muted:{fontSize:11,marginTop:8},button:{width:'100%',padding:17,alignItems:'center',borderRadius:12,marginTop:28},buttonText:{fontSize:9,fontWeight:'900',letterSpacing:1},items:{gap:0},item:{flexDirection:'row',gap:15,paddingVertical:15,borderBottomWidth:1},thumb:{width:112,height:136,borderRadius:13,backgroundColor:'#222'},details:{flex:1,justifyContent:'center'},itemName:{fontSize:10,fontWeight:'900',letterSpacing:0.5},price:{fontSize:13,fontWeight:'700',marginTop:9},controls:{flexDirection:'row',alignItems:'center',gap:11,marginTop:12},qtyButton:{width:29,height:28,borderWidth:1,borderRadius:9,alignItems:'center',justifyContent:'center'},qtyText:{fontSize:16},qty:{fontSize:11,minWidth:12,textAlign:'center'},remove:{fontSize:8,letterSpacing:1,marginLeft:4},summary:{padding:18,borderRadius:18,marginTop:24},summaryRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},totalLabel:{fontSize:9,fontWeight:'800',letterSpacing:1},total:{fontSize:19,fontWeight:'900'},separator:{height:1,marginVertical:15},notice:{borderWidth:1,borderRadius:12,padding:13,marginTop:17},noticeTitle:{fontSize:9,fontWeight:'900',letterSpacing:1},clear:{alignItems:'center',padding:18}});
