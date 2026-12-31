import { useMemo, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated,{FadeIn,FadeInDown,FadeOutUp} from 'react-native-reanimated';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { useAppearance } from '@/context/appearance-context';
import { useExperience } from '@/context/experience-context';
import { AnimatedAction } from '@/components/animated-action';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { products } from '@/data/products';

const formatNaira = (value:number) => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(value);
const filters=['ALL','T-SHIRT','HOODIE','SET','PANTS','SHIRT','KAFTAN','ACCESSORY'];
const sizes=['S','M','L','XL'];
export default function StoreScreen(){
 const router=useRouter();const {category}=useLocalSearchParams<{category?:string}>();const {colors}=useAppearance();
 const [selected,setSelected]=useState<Record<string,string>>({});const [query,setQuery]=useState('');const [searchOpen,setSearchOpen]=useState(false);const [menuOpen,setMenuOpen]=useState(false);const [notice,setNotice]=useState('');
 const routeFilter=category||'ALL';
 const [filterState,setFilterState]=useState({routeFilter,activeFilter:routeFilter});
 const activeFilter=filterState.routeFilter===routeFilter?filterState.activeFilter:routeFilter;
 const chooseFilter=(value:string)=>{setFilterState({routeFilter,activeFilter:value});setMenuOpen(false);};
 const {addItem}=useCart();const {favourites,toggleFavourite,isFavourite}=useWishlist();
 const {recentlyViewed,savedSizes,recentSearches,rememberProduct,rememberSize,rememberSearch}=useExperience();
 const filtered=useMemo(()=>products.filter(p=>(activeFilter==='ALL'||p.type===activeFilter)&&(p.name+' '+p.type).toLowerCase().includes(query.trim().toLowerCase())),[activeFilter,query]);
 const viewed=recentlyViewed.map(id=>products.find(p=>p.id===id)).filter((p):p is (typeof products)[number]=>!!p).slice(0,4);
 const openProduct=(id:string)=>{rememberProduct(id);router.push({pathname:'/product/[id]',params:{id}});};
 const add=(p:(typeof products)[number])=>{const size=p.type==='ACCESSORY'?'ONE SIZE':(selected[p.id]||savedSizes[p.id]||'M');addItem({id:p.id,name:p.name,price:p.price,size});setNotice(p.name+' added to your bag');};
 return <View style={[s.page,{backgroundColor:colors.background}]}>
  <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
   <View style={s.header}><View><Text style={[s.eyebrow,{color:colors.muted}]}>NIGRUM STARE / COLLECTION</Text><Text style={[s.heading,{color:colors.text}]}>Discover</Text></View><TouchableOpacity onPress={()=>router.push('/wishlist')}><Text style={[s.saved,{color:colors.text}]}>♡  {favourites.length}</Text></TouchableOpacity></View>
   <View style={s.searchRow}>
    <TouchableOpacity accessibilityLabel="Open search" onPress={()=>setSearchOpen(v=>!v)} style={[s.searchToggle,{borderBottomColor:colors.line}]}><Text style={[s.searchIcon,{color:colors.muted}]}>⌕</Text>{!searchOpen&&<Text style={[s.searchHint,{color:colors.muted}]}>Search the collection</Text>}<Text style={[s.searchExpand,{color:colors.muted}]}>{searchOpen?'×':'+'}</Text></TouchableOpacity>
    {searchOpen&&<Animated.View entering={FadeIn.duration(180)} exiting={FadeOutUp.duration(140)} style={[s.searchField,{borderBottomColor:colors.line}]}><TextInput autoFocus value={query} onChangeText={setQuery} onSubmitEditing={()=>rememberSearch(query)} placeholder="Search pieces" placeholderTextColor={colors.muted} style={[s.searchInput,{color:colors.text}]} autoCapitalize="none" returnKeyType="search"/><TouchableOpacity onPress={()=>{rememberSearch(query);setQuery('');setSearchOpen(false);}}><Text style={[s.clear,{color:colors.muted}]}>Done</Text></TouchableOpacity></Animated.View>}
   </View>
   {searchOpen&&recentSearches.length>0&&query.length===0&&<View style={s.recentSearches}><Text style={[s.tiny,{color:colors.muted}]}>RECENT SEARCHES</Text><View style={s.chips}>{recentSearches.map(item=><TouchableOpacity key={item} onPress={()=>setQuery(item)} style={[s.chip,{borderColor:colors.line}]}><Text style={[s.chipText,{color:colors.text}]}>{item}</Text></TouchableOpacity>)}</View></View>}
   <View style={s.filterHead}><Text style={[s.count,{color:colors.muted}]}>{activeFilter==='ALL'?'ALL PIECES':activeFilter.replace('-',' ')} · {filtered.length} PIECES</Text><TouchableOpacity onPress={()=>setMenuOpen(v=>!v)} style={s.filterToggle}><Text style={[s.filterToggleText,{color:colors.text}]}>{menuOpen?'Close filters':'Filter  ⌄'}</Text></TouchableOpacity></View>
   {menuOpen&&<Animated.View entering={FadeInDown.duration(220)} exiting={FadeOutUp.duration(160)} style={[s.dropdown,{backgroundColor:colors.surface,borderColor:colors.line}]}>{filters.map(item=><TouchableOpacity key={item} onPress={()=>chooseFilter(item)} style={[s.dropItem,{borderBottomColor:colors.line}]}><Text style={{color:activeFilter===item?colors.text:colors.muted,fontSize:10,letterSpacing:0.7}}>{item==='ALL'?'ALL PIECES':item}</Text><Text style={{color:colors.muted,fontSize:11}}>{activeFilter===item?'✓':''}</Text></TouchableOpacity>)}</Animated.View>}
   {viewed.length>0&&query.length===0&&activeFilter==='ALL'&&!menuOpen&&<View style={s.recentBlock}><Text style={[s.tiny,{color:colors.muted}]}>RECENTLY VIEWED</Text><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.recentRow}>{viewed.map(p=><TouchableOpacity key={p.id} onPress={()=>openProduct(p.id)} style={s.recentCard}><Image source={p.image} style={s.recentImage} resizeMode="cover"/><Text numberOfLines={1} style={[s.recentName,{color:colors.text}]}>{p.name}</Text></TouchableOpacity>)}</ScrollView></View>}
   <View style={s.grid}>{filtered.map((p,i)=><Animated.View key={p.id} entering={FadeInDown.delay(Math.min(i*35,210)).duration(300)} style={s.card}>
    <View style={s.visual}><TouchableOpacity activeOpacity={0.9} onPress={()=>openProduct(p.id)}><Image source={p.image} style={s.image} resizeMode="cover"/></TouchableOpacity><TouchableOpacity accessibilityLabel={isFavourite(p.id)?'Remove from saved pieces':'Save piece'} onPress={()=>toggleFavourite({id:p.id,name:p.name,price:p.price,type:p.type})} style={s.heart}><Animated.Text entering={FadeIn.duration(120)} style={{color:colors.text,fontSize:20}}>{isFavourite(p.id)?'♥':'♡'}</Animated.Text></TouchableOpacity></View>
    <TouchableOpacity onPress={()=>openProduct(p.id)}><Text numberOfLines={1} style={[s.name,{color:colors.text}]}>{p.name}</Text></TouchableOpacity>
    <Text style={[s.price,{color:colors.muted}]}>{formatNaira(p.price)}</Text>
    {p.type!=='ACCESSORY'?<View style={s.sizes}>{sizes.map(z=><TouchableOpacity key={z} onPress={()=>{setSelected(v=>({...v,[p.id]:z}));rememberSize(p.id,z);}} style={[s.size,{borderBottomColor:(selected[p.id]||savedSizes[p.id]||'M')===z?colors.text:'transparent'}]}><Text style={{color:(selected[p.id]||savedSizes[p.id]||'M')===z?colors.text:colors.muted,fontSize:9}}>{z}</Text></TouchableOpacity>)}</View>:<Text style={[s.one,{color:colors.muted}]}>ONE SIZE</Text>}
    <AnimatedAction label="Add to bag  +" onPress={()=>add(p)} variant="quiet" style={s.add}/>
   </Animated.View>)}</View>
   {filtered.length===0&&<Text style={[s.empty,{color:colors.muted}]}>No pieces found. Try another search.</Text>}
   {!!notice&&<TouchableOpacity onPress={()=>setNotice('')} style={[s.notice,{backgroundColor:colors.surface,borderColor:colors.line}]}><Text style={[s.noticeText,{color:colors.text}]}>{notice}  ·  Tap to dismiss</Text></TouchableOpacity>}
  </ScrollView>
 </View>;
}
const s=StyleSheet.create({page:{flex:1},content:{paddingTop:60,paddingHorizontal:16,paddingBottom:110},header:{flexDirection:'row',justifyContent:'space-between',alignItems:'flex-end',marginBottom:22},eyebrow:{fontSize:8,letterSpacing:1.6},heading:{fontSize:27,fontWeight:'500',marginTop:8},saved:{fontSize:12,paddingBottom:5},searchRow:{},searchToggle:{height:43,borderBottomWidth:1,flexDirection:'row',alignItems:'center'},searchIcon:{fontSize:20,marginRight:10},searchHint:{fontSize:11,flex:1},searchExpand:{fontSize:19,paddingHorizontal:6},searchField:{height:46,borderBottomWidth:1,flexDirection:'row',alignItems:'center'},searchInput:{flex:1,fontSize:12},clear:{fontSize:10,padding:8},recentSearches:{paddingTop:12},tiny:{fontSize:8,letterSpacing:1.3},chips:{flexDirection:'row',flexWrap:'wrap',gap:7,marginTop:8},chip:{borderWidth:1,borderRadius:16,paddingHorizontal:10,paddingVertical:6},chipText:{fontSize:9},filterHead:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingVertical:16},count:{fontSize:8,letterSpacing:1.1},filterToggle:{paddingVertical:5,paddingHorizontal:8},filterToggleText:{fontSize:9},dropdown:{borderWidth:1,paddingHorizontal:12,marginBottom:14},dropItem:{minHeight:39,borderBottomWidth:StyleSheet.hairlineWidth,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},recentBlock:{marginBottom:18},recentRow:{gap:12,paddingTop:9},recentCard:{width:76},recentImage:{width:76,height:90},recentName:{fontSize:8,marginTop:5},grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:25},card:{width:'48%'},visual:{width:'100%',aspectRatio:0.78,backgroundColor:'#0B2018'},image:{width:'100%',height:'100%'},heart:{position:'absolute',top:7,right:9,padding:5},name:{fontSize:10,fontWeight:'500',marginTop:10},price:{fontSize:10,marginTop:5},sizes:{flexDirection:'row',gap:11,marginTop:10},size:{minWidth:17,alignItems:'center',paddingBottom:5,borderBottomWidth:1},one:{fontSize:9,marginTop:13,height:16},add:{alignSelf:'flex-start',marginTop:10},empty:{textAlign:'center',paddingVertical:55,fontSize:12},notice:{position:'absolute',bottom:10,left:0,right:0,borderWidth:1,padding:13,alignItems:'center'},noticeText:{fontSize:10}});
