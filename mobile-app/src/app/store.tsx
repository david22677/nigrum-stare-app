import { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { products } from '@/data/products';

const sizes=['S','M','L','XL'];
export default function StoreScreen(){
 const router=useRouter();
 const {category}=useLocalSearchParams<{category?:string}>();
 const [selected,setSelected]=useState<Record<string,string>>({});
 const [query,setQuery]=useState('');
 const {addItem}=useCart();
 const {favourites,toggleFavourite,isFavourite}=useWishlist();
 const categoryProducts=category?products.filter(p=>p.type===category):products;
 const filtered=categoryProducts.filter(p=>(p.name+' '+p.type).toLowerCase().includes(query.trim().toLowerCase()));
 return <ScrollView style={s.page} contentContainerStyle={s.content}>
  <Text style={s.eyebrow}>NIGRUM STARE / THE COLLECTION</Text>
  <Text style={s.heading}>{category||'THE STORE.'}</Text>
  <Text style={s.sub}>{category?'Selected pieces from this category.':'Essential pieces. Distinct presence.'}</Text>
  <TouchableOpacity style={s.wishlistLink} onPress={()=>router.push('/wishlist')}><Text style={s.wishlistLinkText}>♡  SAVED PIECES ({favourites.length})</Text></TouchableOpacity>
  <View style={s.search}><Text style={s.searchIcon}>⌕</Text><TextInput value={query} onChangeText={setQuery} placeholder="SEARCH THE COLLECTION" placeholderTextColor="#666" style={s.searchInput} autoCapitalize="none" returnKeyType="search"/><TouchableOpacity onPress={()=>setQuery('')}><Text style={s.searchClear}>{query?'CLEAR':''}</Text></TouchableOpacity></View>
  <Text style={s.resultCount}>{filtered.length} {filtered.length===1?'PIECE':'PIECES'} FOUND</Text>
  {category&&<TouchableOpacity onPress={()=>router.push('/store')} style={s.clear}><Text style={s.clearText}>← VIEW ALL PRODUCTS</Text></TouchableOpacity>}
  <View style={s.grid}>{filtered.map((p,i)=><View key={p.id} style={s.card}>
   <TouchableOpacity activeOpacity={0.9} onPress={()=>router.push({pathname:'/product/[id]',params:{id:p.id}})} style={s.visual}>
    <Image source={p.image} style={s.productImage} resizeMode="cover"/>
    <View style={s.imageShade}/><Text style={s.num}>NS — 0{i+1}</Text><Text style={s.type}>{p.type}</Text>
   </TouchableOpacity>
   <TouchableOpacity style={s.heart} onPress={()=>toggleFavourite(p)}><Text style={s.heartText}>{isFavourite(p.id)?'♥':'♡'}</Text></TouchableOpacity>
   <TouchableOpacity onPress={()=>router.push({pathname:'/product/[id]',params:{id:p.id}})}><Text style={s.name}>{p.name}</Text></TouchableOpacity>
   <Text style={s.price}>$ {p.price.toFixed(2)}</Text>
   {p.type!=='ACCESSORY'?<View style={s.sizes}>{sizes.map(z=><TouchableOpacity key={z} onPress={()=>setSelected(v=>({...v,[p.id]:z}))} style={[s.size,(selected[p.id]||'M')===z&&s.active]}><Text style={{color:(selected[p.id]||'M')===z?'#080808':'#aaa',fontSize:9}}>{z}</Text></TouchableOpacity>)}</View>:<Text style={s.one}>ONE SIZE</Text>}
   <TouchableOpacity style={s.add} onPress={()=>{const size=p.type==='ACCESSORY'?'ONE SIZE':(selected[p.id]||'M');addItem({id:p.id,name:p.name,price:p.price,size});Alert.alert('ADDED TO BAG',p.name+' · '+size)}}><Text style={s.addText}>ADD TO BAG +</Text></TouchableOpacity>
  </View>)}</View>
  {filtered.length===0&&<View style={s.emptyState}><Text style={s.empty}>NO MATCHES FOUND.</Text><Text style={s.emptyHint}>Try another name or category.</Text><TouchableOpacity onPress={()=>{setQuery('');if(category)router.push('/store')}}><Text style={s.clearText}>CLEAR SEARCH</Text></TouchableOpacity></View>}
 </ScrollView>;
}
const s=StyleSheet.create({
 page:{flex:1,backgroundColor:'#080808'},content:{padding:18,paddingTop:62,paddingBottom:40},eyebrow:{color:'#777',fontSize:9,letterSpacing:3},heading:{color:'#fff',fontSize:32,fontWeight:'900',marginTop:12},sub:{color:'#999',fontSize:13,marginTop:8,marginBottom:25},
 wishlistLink:{alignSelf:'flex-start',borderWidth:1,borderColor:'#444',paddingVertical:10,paddingHorizontal:13,marginTop:-12,marginBottom:20},wishlistLinkText:{color:'#ddd',fontSize:9,letterSpacing:1},
 heart:{position:'absolute',top:8,right:8,width:30,height:30,backgroundColor:'#080808dd',alignItems:'center',justifyContent:'center',zIndex:2},heartText:{color:'#fff',fontSize:18},
 clear:{marginBottom:20},clearText:{color:'#aaa',fontSize:9,letterSpacing:1},search:{height:48,borderWidth:1,borderColor:'#333',flexDirection:'row',alignItems:'center',paddingHorizontal:13,marginBottom:14},searchIcon:{color:'#aaa',fontSize:22,marginRight:9},searchInput:{flex:1,color:'#fff',fontSize:10,letterSpacing:1},searchClear:{color:'#aaa',fontSize:8,letterSpacing:1},resultCount:{color:'#666',fontSize:8,letterSpacing:2,marginBottom:18},
 grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',gap:14},card:{width:'47%',marginBottom:12},visual:{height:205,backgroundColor:'#171717',alignItems:'center',justifyContent:'center',marginBottom:12,overflow:'hidden'},productImage:{width:'100%',height:'100%',position:'absolute'},imageShade:{...StyleSheet.absoluteFillObject,backgroundColor:'#00000012'},num:{position:'absolute',top:10,left:9,color:'#eee',fontSize:8,letterSpacing:1},type:{position:'absolute',bottom:10,left:10,color:'#fff',fontSize:8,letterSpacing:2,backgroundColor:'#080808aa',paddingHorizontal:7,paddingVertical:5},
 name:{color:'#fff',fontSize:10,fontWeight:'800',letterSpacing:1,minHeight:27},price:{color:'#aaa',fontSize:12,marginTop:4,marginBottom:10},sizes:{flexDirection:'row',gap:5,marginBottom:10},size:{borderWidth:1,borderColor:'#444',width:29,height:27,alignItems:'center',justifyContent:'center'},active:{backgroundColor:'#fff',borderColor:'#fff'},one:{color:'#aaa',fontSize:9,marginBottom:10,height:27,textAlignVertical:'center'},add:{backgroundColor:'#fff',paddingVertical:12,alignItems:'center'},addText:{color:'#080808',fontSize:9,fontWeight:'900',letterSpacing:1},
 emptyState:{paddingVertical:42,alignItems:'center'},empty:{color:'#fff',fontSize:13,fontWeight:'800',letterSpacing:2},emptyHint:{color:'#888',fontSize:11,marginTop:9,marginBottom:18}
});
