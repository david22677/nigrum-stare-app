import { useMemo, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated,{FadeInDown} from 'react-native-reanimated';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { useAppearance } from '@/context/appearance-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { products } from '@/data/products';

const formatNaira = (value:number) => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(value);
const formatNaira = (value:number) => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(value);
const filters=['ALL','T-SHIRT','HOODIE','SET','PANTS','SHIRT','KAFTAN','ACCESSORY'];
const sizes=['S','M','L','XL'];
export default function StoreScreen(){
 const router=useRouter();const {category}=useLocalSearchParams<{category?:string}>();const {colors}=useAppearance();
 const [selected,setSelected]=useState<Record<string,string>>({});const [query,setQuery]=useState('');
 const routeFilter=category||'ALL';
 const [filterState,setFilterState]=useState({routeFilter,activeFilter:routeFilter});
 const activeFilter=filterState.routeFilter===routeFilter?filterState.activeFilter:routeFilter;
 const chooseFilter=(value:string)=>setFilterState({routeFilter,activeFilter:value});
 const {addItem}=useCart();const {favourites,toggleFavourite,isFavourite}=useWishlist();
 const filtered=useMemo(()=>products.filter(p=>(activeFilter==='ALL'||p.type===activeFilter)&&(p.name+' '+p.type).toLowerCase().includes(query.trim().toLowerCase())),[activeFilter,query]);
 return <View style={[s.page,{backgroundColor:colors.background}]}>
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
   <View style={s.header}><View><Text style={[s.eyebrow,{color:colors.muted}]}>NIGRUM STARE / COLLECTION</Text><Text style={[s.heading,{color:colors.text}]}>Discover</Text></View><TouchableOpacity onPress={()=>router.push('/wishlist')}><Text style={[s.saved,{color:colors.text}]}>♡  {favourites.length}</Text></TouchableOpacity></View>
   <View style={[s.search,{borderBottomColor:colors.line}]}><Text style={[s.searchIcon,{color:colors.muted}]}>⌕</Text><TextInput value={query} onChangeText={setQuery} placeholder="Search pieces" placeholderTextColor={colors.muted} style={[s.searchInput,{color:colors.text}]} autoCapitalize="none" returnKeyType="search"/>{query.length>0&&<TouchableOpacity onPress={()=>setQuery('')}><Text style={[s.clear,{color:colors.muted}]}>×</Text></TouchableOpacity>}</View>
   <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filters}>{filters.map(item=><TouchableOpacity key={item} onPress={()=>chooseFilter(item)} style={[s.filter,{borderBottomColor:activeFilter===item?colors.text:'transparent'}]}><Text style={{color:activeFilter===item?colors.text:colors.muted,fontSize:9,letterSpacing:0.8}}>{item==='ALL'?'ALL PIECES':item}</Text></TouchableOpacity>)}</ScrollView>
   <Text style={[s.count,{color:colors.muted}]}>{filtered.length} PIECES</Text>
   <View style={s.grid}>{filtered.map((p,i)=><Animated.View key={p.id} entering={FadeInDown.delay(Math.min(i*35,210)).duration(300)} style={s.card}>
    <View style={s.visual}><TouchableOpacity activeOpacity={0.9} onPress={()=>router.push({pathname:'/product/[id]',params:{id:p.id}})}><Image source={p.image} style={s.image} resizeMode="cover"/></TouchableOpacity><TouchableOpacity onPress={()=>toggleFavourite({id:p.id,name:p.name,price:p.price,type:p.type})} style={s.heart}><Text style={{color:colors.text,fontSize:20}}>{isFavourite(p.id)?'♥':'♡'}</Text></TouchableOpacity></View>
    <TouchableOpacity onPress={()=>router.push({pathname:'/product/[id]',params:{id:p.id}})}><Text numberOfLines={1} style={[s.name,{color:colors.text}]}>{p.name}</Text></TouchableOpacity>
    <Text style={[s.price,{color:colors.muted}]}>{formatNaira(p.price)}</Text>
    {p.type!=='ACCESSORY'?<View style={s.sizes}>{sizes.map(z=><TouchableOpacity key={z} onPress={()=>setSelected(v=>({...v,[p.id]:z}))} style={[s.size,{borderBottomColor:(selected[p.id]||'M')===z?colors.text:'transparent'}]}><Text style={{color:(selected[p.id]||'M')===z?colors.text:colors.muted,fontSize:9}}>{z}</Text></TouchableOpacity>)}</View>:<Text style={[s.one,{color:colors.muted}]}>ONE SIZE</Text>}
    <TouchableOpacity style={[s.add,{borderBottomColor:colors.line}]} onPress={()=>{const size=p.type==='ACCESSORY'?'ONE SIZE':(selected[p.id]||'M');addItem({id:p.id,name:p.name,price:p.price,size})}}><Text style={[s.addText,{color:colors.text}]}>Add to bag  +</Text></TouchableOpacity>
   </Animated.View>)}</View>
   {filtered.length===0&&<Text style={[s.empty,{color:colors.muted}]}>No pieces found. Try another search.</Text>}
  </ScrollView>
 </View>;
}
const s=StyleSheet.create({page:{flex:1},content:{paddingTop:60,paddingHorizontal:16,paddingBottom:110},header:{flexDirection:'row',justifyContent:'space-between',alignItems:'flex-end',marginBottom:22},eyebrow:{fontSize:8,letterSpacing:1.6},heading:{fontSize:27,fontWeight:'500',marginTop:8},saved:{fontSize:12,paddingBottom:5},search:{height:43,borderBottomWidth:1,flexDirection:'row',alignItems:'center'},searchIcon:{fontSize:20,marginRight:10},searchInput:{flex:1,fontSize:12},clear:{fontSize:21},filters:{gap:22,paddingVertical:17},filter:{paddingBottom:8,borderBottomWidth:1},count:{fontSize:8,letterSpacing:1.2,marginBottom:13},grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:25},card:{width:'48%'},visual:{width:'100%',aspectRatio:0.78,backgroundColor:'#0B2018'},image:{width:'100%',height:'100%'},heart:{position:'absolute',top:7,right:9,padding:5},name:{fontSize:10,fontWeight:'500',marginTop:10},price:{fontSize:10,marginTop:5},sizes:{flexDirection:'row',gap:11,marginTop:10},size:{minWidth:17,alignItems:'center',paddingBottom:5,borderBottomWidth:1},one:{fontSize:9,marginTop:13,height:16},add:{alignSelf:'flex-start',borderBottomWidth:1,paddingBottom:5,marginTop:12},addText:{fontSize:10},empty:{textAlign:'center',paddingVertical:55,fontSize:12}});
