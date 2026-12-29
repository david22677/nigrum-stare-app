import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useCart } from '@/context/cart-context';
import { useAppearance } from '@/context/appearance-context';
import { products } from '@/data/products';

const formatNaira = (value:number) => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(value);

export default function CartScreen(){
 const {items,total,removeItem,changeQuantity,clearCart}=useCart();const router=useRouter();const {colors}=useAppearance();
 return <View style={[s.page,{backgroundColor:colors.background}]}>
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
   <Text style={[s.eyebrow,{color:colors.muted}]}>YOUR SELECTION</Text><Text style={[s.heading,{color:colors.text}]}>Shopping bag</Text>
   {items.length===0?<View style={s.empty}><Text style={[s.emptyTitle,{color:colors.text}]}>Your bag is empty.</Text><Text style={[s.muted,{color:colors.muted}]}>Discover pieces from the collection.</Text><TouchableOpacity onPress={()=>router.push('/store')} style={[s.shop,{borderBottomColor:colors.text}]}><Text style={[s.shopText,{color:colors.text}]}>Explore the collection  ↗</Text></TouchableOpacity></View>:<>
    <View>{items.map(item=>{const product=products.find(p=>p.id===item.id);return <View key={item.id+item.size} style={[s.item,{borderBottomColor:colors.line}]}>
      <TouchableOpacity onPress={()=>router.push({pathname:'/product/[id]',params:{id:item.id}})}><Image source={product?.image} style={s.thumb} resizeMode="cover"/></TouchableOpacity>
      <View style={s.details}><Text style={[s.itemName,{color:colors.text}]}>{item.name}</Text><Text style={[s.muted,{color:colors.muted}]}>Size {item.size}</Text><Text style={[s.price,{color:colors.text}]}>{formatNaira(item.price*item.quantity)}</Text>
       <View style={s.controls}><TouchableOpacity onPress={()=>changeQuantity(item.id,item.size,-1)}><Text style={[s.qtyAction,{color:colors.text}]}>−</Text></TouchableOpacity><Text style={[s.qty,{color:colors.text}]}>{item.quantity}</Text><TouchableOpacity onPress={()=>changeQuantity(item.id,item.size,1)}><Text style={[s.qtyAction,{color:colors.text}]}>+</Text></TouchableOpacity><TouchableOpacity onPress={()=>removeItem(item.id,item.size)}><Text style={[s.remove,{color:colors.muted}]}>Remove</Text></TouchableOpacity></View>
      </View>
     </View>})}</View>
    <View style={[s.summary,{borderTopColor:colors.line}]}><View style={s.summaryRow}><Text style={[s.totalLabel,{color:colors.muted}]}>Subtotal</Text><Text style={[s.total,{color:colors.text}]}>{formatNaira(total)}</Text></View><Text style={[s.muted,{color:colors.muted}]}>Shipping and taxes calculated at checkout.</Text><TouchableOpacity onPress={()=>router.push('/checkout')} style={[s.checkout,{backgroundColor:colors.accent}]}><Text style={[s.checkoutText,{color:colors.text}]}>Continue to checkout  ↗</Text></TouchableOpacity><TouchableOpacity onPress={clearCart} style={s.clear}><Text style={[s.remove,{color:colors.muted}]}>Clear bag</Text></TouchableOpacity></View>
   </>}
  </ScrollView>
 </View>;
}
const s=StyleSheet.create({page:{flex:1},content:{paddingHorizontal:18,paddingTop:62,paddingBottom:110},eyebrow:{fontSize:8,letterSpacing:1.6},heading:{fontSize:27,fontWeight:'500',marginTop:8,marginBottom:23},empty:{alignItems:'flex-start',paddingTop:55},emptyTitle:{fontSize:17,fontWeight:'500'},muted:{fontSize:11,marginTop:7,lineHeight:18},shop:{borderBottomWidth:1,paddingBottom:5,marginTop:23},shopText:{fontSize:11},item:{flexDirection:'row',gap:15,paddingVertical:16,borderBottomWidth:1},thumb:{width:104,height:128,backgroundColor:'#0B2018'},details:{flex:1,justifyContent:'center'},itemName:{fontSize:11,fontWeight:'500'},price:{fontSize:12,marginTop:9},controls:{flexDirection:'row',alignItems:'center',gap:13,marginTop:12},qtyAction:{fontSize:18},qty:{fontSize:11},remove:{fontSize:10},summary:{borderTopWidth:1,marginTop:22,paddingTop:18},summaryRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},totalLabel:{fontSize:11},total:{fontSize:16,fontWeight:'500'},checkout:{paddingVertical:16,alignItems:'center',marginTop:20},checkoutText:{fontSize:11,fontWeight:'500'},clear:{alignSelf:'flex-end',paddingTop:16}});
