import { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated,{FadeInDown} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useCart,CartItem } from '@/context/cart-context';
import { useAppearance } from '@/context/appearance-context';
import { products } from '@/data/products';

const formatNaira=(value:number)=>new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(value);
export default function CartScreen(){
 const {items,total,removeItem,changeQuantity,clearCart,restoreItem}=useCart();const router=useRouter();const {colors}=useAppearance();const [removed,setRemoved]=useState<CartItem|null>(null);
 const remove=(item:CartItem)=>{removeItem(item.id,item.size);setRemoved(item);};
 const clear=()=>Alert.alert('Clear shopping bag?','This will remove all pieces from your bag.',[{text:'Keep items',style:'cancel'},{text:'Clear bag',style:'destructive',onPress:()=>{clearCart();setRemoved(null);}}]);
 return <View style={[s.page,{backgroundColor:colors.background}]}>
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
   <Text style={[s.eyebrow,{color:colors.muted}]}>YOUR SELECTION</Text><Text style={[s.heading,{color:colors.text}]}>Shopping bag</Text>
   {items.length===0?<View style={s.empty}><Text style={[s.emptyTitle,{color:colors.text}]}>Your bag is empty.</Text><Text style={[s.muted,{color:colors.muted}]}>Discover pieces from the collection.</Text><TouchableOpacity onPress={()=>router.push('/store')} style={[s.shop,{borderBottomColor:colors.text}]}><Text style={[s.shopText,{color:colors.text}]}>Explore the collection  ↗</Text></TouchableOpacity></View>:<>
    <View>{items.map(item=>{const product=products.find(p=>p.id===item.id);return <Animated.View key={item.id+item.size} entering={FadeInDown.duration(220)} style={[s.item,{borderBottomColor:colors.line}]}>
      <TouchableOpacity onPress={()=>router.push({pathname:'/product/[id]',params:{id:item.id}})}><Image source={product?.image} style={s.thumb} resizeMode="cover" /></TouchableOpacity>
      <View style={s.details}><Text style={[s.itemName,{color:colors.text}]}>{item.name}</Text><Text style={[s.muted,{color:colors.muted}]}>Size {item.size}</Text><Text style={[s.price,{color:colors.text}]}>{formatNaira(item.price*item.quantity)}</Text>
       <View style={s.controls}><TouchableOpacity accessibilityLabel="Decrease quantity" onPress={()=>changeQuantity(item.id,item.size,-1)}><Text style={[s.qtyAction,{color:colors.text}]}>−</Text></TouchableOpacity><Text style={[s.qty,{color:colors.text}]}>{item.quantity}</Text><TouchableOpacity accessibilityLabel="Increase quantity" onPress={()=>changeQuantity(item.id,item.size,1)}><Text style={[s.qtyAction,{color:colors.text}]}>+</Text></TouchableOpacity><TouchableOpacity onPress={()=>remove(item)}><Text style={[s.remove,{color:colors.muted}]}>Remove</Text></TouchableOpacity></View>
      </View>
     </Animated.View>})}</View>
    <View style={[s.summary,{borderTopColor:colors.line}]}><View style={s.summaryRow}><Text style={[s.totalLabel,{color:colors.muted}]}>Subtotal</Text><Text style={[s.total,{color:colors.text}]}>{formatNaira(total)}</Text></View><Text style={[s.muted,{color:colors.muted}]}>Shipping and taxes calculated at checkout.</Text><TouchableOpacity onPress={()=>router.push('/checkout')} style={[s.checkout,{backgroundColor:colors.accent}]}><Text style={[s.checkoutText,{color:colors.text}]}>Continue to checkout  ↗</Text></TouchableOpacity><TouchableOpacity onPress={clear} style={s.clear}><Text style={[s.remove,{color:colors.muted}]}>Clear bag</Text></TouchableOpacity></View>
   </>}
   {!!removed&&<View style={[s.undo,{backgroundColor:colors.surface,borderColor:colors.line}]}><Text style={[s.undoText,{color:colors.text}]}>{removed.name} removed</Text><TouchableOpacity onPress={()=>{restoreItem(removed);setRemoved(null);}}><Text style={[s.undoAction,{color:colors.text}]}>UNDO</Text></TouchableOpacity></View>}
  </ScrollView>
 </View>;
}
const s=StyleSheet.create({page:{flex:1},content:{paddingHorizontal:18,paddingTop:62,paddingBottom:110},eyebrow:{fontSize:8,letterSpacing:1.6},heading:{fontSize:27,fontWeight:'500',marginTop:8,marginBottom:23},empty:{alignItems:'flex-start',paddingTop:55},emptyTitle:{fontSize:17,fontWeight:'500'},muted:{fontSize:11,marginTop:7,lineHeight:18},shop:{borderBottomWidth:1,paddingBottom:5,marginTop:23},shopText:{fontSize:11},item:{flexDirection:'row',gap:15,paddingVertical:16,borderBottomWidth:1},thumb:{width:104,height:128,backgroundColor:'#0B2018'},details:{flex:1,justifyContent:'center'},itemName:{fontSize:11,fontWeight:'500'},price:{fontSize:12,marginTop:9},controls:{flexDirection:'row',alignItems:'center',gap:13,marginTop:12},qtyAction:{fontSize:18},qty:{fontSize:11},remove:{fontSize:10},summary:{borderTopWidth:1,marginTop:22,paddingTop:18},summaryRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},totalLabel:{fontSize:11},total:{fontSize:16,fontWeight:'500'},checkout:{paddingVertical:16,alignItems:'center',marginTop:20,borderRadius:28},checkoutText:{fontSize:11,fontWeight:'500'},clear:{alignSelf:'flex-end',paddingTop:16},undo:{position:'absolute',bottom:6,left:0,right:0,borderWidth:1,padding:13,flexDirection:'row',justifyContent:'space-between',alignItems:'center'},undoText:{fontSize:10},undoAction:{fontSize:9,fontWeight:'700',letterSpacing:1}});
