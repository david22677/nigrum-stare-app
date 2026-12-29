import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useWishlist } from '@/context/wishlist-context';
import { useAppearance } from '@/context/appearance-context';
import { products } from '@/data/products';
export default function WishlistScreen(){
 const router=useRouter();const {favourites,toggleFavourite}=useWishlist();const {colors}=useAppearance();
 return <View style={[s.page,{backgroundColor:colors.background}]}><ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
  <Text style={[s.eyebrow,{color:colors.muted}]}>YOUR PERSONAL EDIT</Text><Text style={[s.heading,{color:colors.text}]}>Saved pieces</Text>
  {favourites.length===0?<View style={s.empty}><Text style={[s.emptyTitle,{color:colors.text}]}>Nothing saved yet.</Text><Text style={[s.sub,{color:colors.muted}]}>Keep the pieces you would like to revisit.</Text><TouchableOpacity onPress={()=>router.push('/store')} style={[s.link,{borderBottomColor:colors.text}]}><Text style={[s.linkText,{color:colors.text}]}>Discover the collection  ↗</Text></TouchableOpacity></View>:<View style={s.grid}>{favourites.map(item=>{const product=products.find(p=>p.id===item.id);return <View key={item.id} style={s.card}><TouchableOpacity onPress={()=>router.push({pathname:'/product/[id]',params:{id:item.id}})}><Image source={product?.image} style={s.image} resizeMode="cover"/></TouchableOpacity><Text style={[s.name,{color:colors.text}]}>{item.name}</Text><Text style={[s.price,{color:colors.muted}]}>$ {item.price.toFixed(2)}</Text><TouchableOpacity onPress={()=>toggleFavourite(item)}><Text style={[s.remove,{color:colors.muted}]}>Remove  ×</Text></TouchableOpacity></View>})}</View>}
 </ScrollView></View>;
}
const s=StyleSheet.create({page:{flex:1},content:{padding:18,paddingTop:62,paddingBottom:110},eyebrow:{fontSize:8,letterSpacing:1.6},heading:{fontSize:27,fontWeight:'500',marginTop:8,marginBottom:22},empty:{paddingTop:45},emptyTitle:{fontSize:17,fontWeight:'500'},sub:{fontSize:11,marginTop:8},link:{alignSelf:'flex-start',borderBottomWidth:1,paddingBottom:5,marginTop:22},linkText:{fontSize:11},grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:24},card:{width:'48%'},image:{width:'100%',aspectRatio:0.78,backgroundColor:'#0B2018'},name:{fontSize:10,fontWeight:'500',marginTop:10},price:{fontSize:10,marginTop:5},remove:{fontSize:10,marginTop:10}});
