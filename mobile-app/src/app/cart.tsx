import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useCart } from '@/context/cart-context';

export default function CartScreen() {
 const { items, total, removeItem, changeQuantity, clearCart } = useCart();
 const router = useRouter();
 return (
  <ScrollView style={s.page} contentContainerStyle={s.content}>
   <Text style={s.eyebrow}>YOUR SELECTION</Text>
   <Text style={s.heading}>THE BAG.</Text>
   {items.length === 0 ? (
    <View style={s.empty}>
     <Text style={s.mark}>N.</Text>
     <Text style={s.emptyTitle}>YOUR BAG IS EMPTY.</Text>
     <Text style={s.muted}>Discover pieces made to stand apart.</Text>
     <TouchableOpacity style={s.button} onPress={() => router.push('/store')}>
      <Text style={s.buttonText}>EXPLORE THE STORE</Text>
     </TouchableOpacity>
    </View>
   ) : (
    <>
     {items.map(item => (
      <View key={item.id + item.size} style={s.item}>
       <View style={s.thumb}><Text style={s.thumbText}>N.</Text></View>
       <View style={s.details}>
        <Text style={s.itemName}>{item.name}</Text>
        <Text style={s.muted}>SIZE {item.size}</Text>
        <Text style={s.price}>$ {(item.price * item.quantity).toFixed(2)}</Text>
        <View style={s.controls}>
         <TouchableOpacity accessibilityLabel="Decrease quantity" style={s.qtyButton} onPress={() => changeQuantity(item.id, item.size, -1)}>
          <Text style={s.qtyText}>−</Text>
         </TouchableOpacity>
         <Text style={s.qty}>{item.quantity}</Text>
         <TouchableOpacity accessibilityLabel="Increase quantity" style={s.qtyButton} onPress={() => changeQuantity(item.id, item.size, 1)}>
          <Text style={s.qtyText}>+</Text>
         </TouchableOpacity>
         <TouchableOpacity onPress={() => removeItem(item.id, item.size)} style={s.removeButton}>
          <Text style={s.remove}>REMOVE</Text>
         </TouchableOpacity>
        </View>
       </View>
      </View>
     ))}
     <View style={s.totalRow}>
      <Text style={s.totalLabel}>SUBTOTAL</Text>
      <Text style={s.total}>$ {total.toFixed(2)}</Text>
     </View>
     <Text style={s.muted}>Shipping and taxes calculated at checkout.</Text>
     <View style={s.notice}>
      <Text style={s.noticeTitle}>CHECKOUT IS NOT ACTIVE YET</Text>
      <Text style={s.noticeText}>Your selected items are here, but payment and delivery setup will be added before orders can be placed.</Text>
     </View>
     <TouchableOpacity onPress={clearCart} style={s.clear}><Text style={s.remove}>CLEAR BAG</Text></TouchableOpacity>
    </>
   )}
  </ScrollView>
 );
}

const s = StyleSheet.create({
 page:{flex:1,backgroundColor:'#080808'},content:{padding:24,paddingTop:65,paddingBottom:40},
 eyebrow:{color:'#777',fontSize:9,letterSpacing:3},heading:{color:'#fff',fontSize:38,fontWeight:'900',marginTop:12,marginBottom:30},
 empty:{alignItems:'center',paddingTop:65},mark:{color:'#fff',fontSize:65,fontWeight:'900',marginBottom:25},
 emptyTitle:{color:'#fff',fontSize:13,fontWeight:'900',letterSpacing:2},muted:{color:'#888',fontSize:12,marginTop:10},
 button:{backgroundColor:'#fff',padding:17,alignItems:'center',marginTop:28,width:'100%'},buttonText:{color:'#080808',fontSize:10,fontWeight:'900',letterSpacing:1},
 item:{flexDirection:'row',borderBottomWidth:1,borderBottomColor:'#333',paddingVertical:18,gap:15},
 thumb:{width:86,height:100,backgroundColor:'#191919',alignItems:'center',justifyContent:'center'},thumbText:{color:'#fff',fontSize:34,fontWeight:'900'},
 details:{flex:1,justifyContent:'center'},itemName:{color:'#fff',fontSize:11,fontWeight:'900',letterSpacing:1},price:{color:'#fff',fontSize:13,marginTop:8},
 controls:{flexDirection:'row',alignItems:'center',marginTop:10},qtyButton:{width:29,height:27,borderWidth:1,borderColor:'#555',alignItems:'center',justifyContent:'center'},
 qtyText:{color:'#fff',fontSize:16},qty:{color:'#fff',fontSize:11,minWidth:30,textAlign:'center'},removeButton:{marginLeft:12},remove:{color:'#999',fontSize:9,letterSpacing:1},
 totalRow:{flexDirection:'row',justifyContent:'space-between',marginTop:28},totalLabel:{color:'#fff',fontSize:11,fontWeight:'800',letterSpacing:1},total:{color:'#fff',fontSize:16,fontWeight:'900'},
 notice:{borderWidth:1,borderColor:'#444',padding:15,marginTop:22},noticeTitle:{color:'#fff',fontSize:10,fontWeight:'900',letterSpacing:1},noticeText:{color:'#999',fontSize:11,lineHeight:18,marginTop:8},
 clear:{alignItems:'center',padding:18}
});
