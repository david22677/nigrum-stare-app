import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useWishlist } from '@/context/wishlist-context';

export default function WishlistScreen() {
 const router = useRouter();
 const { favourites, toggleFavourite } = useWishlist();
 return <ScrollView style={s.page} contentContainerStyle={s.content}>
  <Text style={s.eyebrow}>YOUR PERSONAL EDIT</Text>
  <Text style={s.heading}>SAVED PIECES.</Text>
  <Text style={s.sub}>The pieces you want to come back to.</Text>
  {favourites.length === 0 ? <View style={s.empty}>
   <Text style={s.mark}>♡</Text>
   <Text style={s.emptyTitle}>NOTHING SAVED YET.</Text>
   <Text style={s.muted}>Save pieces from the Store to keep them here.</Text>
   <TouchableOpacity style={s.button} onPress={() => router.push('/store')}><Text style={s.buttonText}>EXPLORE THE STORE</Text></TouchableOpacity>
  </View> : favourites.map(item => <View key={item.id} style={s.item}>
   <TouchableOpacity style={s.thumb} onPress={() => router.push({pathname:'/product/[id]',params:{id:item.id}})}><Text style={s.thumbMark}>N.</Text><Text style={s.thumbType}>{item.type}</Text></TouchableOpacity>
   <View style={s.details}>
    <TouchableOpacity onPress={() => router.push({pathname:'/product/[id]',params:{id:item.id}})}><Text style={s.name}>{item.name}</Text></TouchableOpacity>
    <Text style={s.price}>$ {item.price.toFixed(2)}</Text>
    <TouchableOpacity onPress={() => toggleFavourite(item)}><Text style={s.remove}>REMOVE FROM SAVED</Text></TouchableOpacity>
   </View>
  </View>)}
 </ScrollView>;
}
const s=StyleSheet.create({
 page:{flex:1,backgroundColor:'#080808'},content:{padding:24,paddingTop:65,paddingBottom:40},
 eyebrow:{color:'#777',fontSize:9,letterSpacing:3},heading:{color:'#fff',fontSize:32,fontWeight:'900',marginTop:12},sub:{color:'#999',fontSize:12,marginTop:8,marginBottom:28},
 empty:{alignItems:'center',paddingTop:55},mark:{color:'#fff',fontSize:65,marginBottom:20},emptyTitle:{color:'#fff',fontSize:12,fontWeight:'900',letterSpacing:2},muted:{color:'#888',fontSize:11,marginTop:10,textAlign:'center'},
 button:{backgroundColor:'#fff',padding:16,alignItems:'center',marginTop:25,width:'100%'},buttonText:{color:'#080808',fontSize:10,fontWeight:'900',letterSpacing:1},
 item:{flexDirection:'row',gap:15,paddingVertical:16,borderBottomWidth:1,borderBottomColor:'#333'},thumb:{width:105,height:125,backgroundColor:'#191919',alignItems:'center',justifyContent:'center'},thumbMark:{color:'#eee',fontSize:38,fontWeight:'900'},thumbType:{position:'absolute',bottom:9,color:'#777',fontSize:8,letterSpacing:2},
 details:{flex:1,justifyContent:'center'},name:{color:'#fff',fontSize:11,fontWeight:'900',letterSpacing:1},price:{color:'#bbb',fontSize:12,marginTop:9,marginBottom:14},remove:{color:'#888',fontSize:8,letterSpacing:1}
});