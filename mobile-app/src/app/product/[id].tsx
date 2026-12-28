import { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { products } from '@/data/products';

const sizes=['S','M','L','XL'];
export default function ProductDetailScreen(){
 const {id}=useLocalSearchParams<{id:string}>();
 const router=useRouter();
 const product=products.find(p=>p.id===id);
 const [size,setSize]=useState('M');
 const {addItem}=useCart();
 const {toggleFavourite,isFavourite}=useWishlist();
 if(!product)return <View style={s.page}><Text style={s.name}>PRODUCT NOT FOUND</Text><TouchableOpacity onPress={()=>router.back()}><Text style={s.back}>GO BACK</Text></TouchableOpacity></View>;
 const oneSize=product.type==='ACCESSORY';
 return <ScrollView style={s.page} contentContainerStyle={s.content}>
  <TouchableOpacity onPress={()=>router.back()}><Text style={s.back}>←  BACK TO STORE</Text></TouchableOpacity>
  <View style={s.visual}>
   <Image source={product.image} style={s.productImage} resizeMode="cover"/>
   <View style={s.imageShade}/><Text style={s.code}>NIGRUM STARE / {product.id.toUpperCase()}</Text>
   <TouchableOpacity style={s.heart} onPress={()=>toggleFavourite(product)}><Text style={s.heartText}>{isFavourite(product.id)?'♥  SAVED':'♡  SAVE PIECE'}</Text></TouchableOpacity>
  </View>
  <Text style={s.eyebrow}>THE COLLECTION / 2026</Text>
  <Text style={s.name}>{product.name}</Text>
  <Text style={s.price}>$ {product.price.toFixed(2)}</Text>
  <Text style={s.description}>{product.description}</Text>
  <Text style={s.label}>SELECT SIZE {oneSize?'· ONE SIZE':''}</Text>
  {oneSize?<View style={s.one}><Text style={s.oneText}>ONE SIZE</Text></View>:<View style={s.sizes}>{sizes.map(item=><TouchableOpacity key={item} onPress={()=>setSize(item)} style={[s.size,size===item&&s.active]}><Text style={{color:size===item?'#080808':'#ccc',fontWeight:'700'}}>{item}</Text></TouchableOpacity>)}</View>}
  <TouchableOpacity style={s.add} onPress={()=>{addItem({id:product.id,name:product.name,price:product.price,size:oneSize?'ONE SIZE':size});Alert.alert('ADDED TO BAG',product.name+' has been added to your bag.')}}><Text style={s.addText}>ADD TO BAG  +</Text></TouchableOpacity>
  <Text style={s.note}>DESIGNED WITH INTENTION. WORN WITH CONFIDENCE.</Text>
 </ScrollView>;
}
const s=StyleSheet.create({
 page:{flex:1,backgroundColor:'#080808'},content:{padding:18,paddingTop:62,paddingBottom:50},back:{color:'#aaa',fontSize:10,letterSpacing:2,marginBottom:22},
 visual:{height:430,backgroundColor:'#171717',alignItems:'center',justifyContent:'center',marginBottom:28,overflow:'hidden'},productImage:{width:'100%',height:'100%',position:'absolute'},imageShade:{...StyleSheet.absoluteFillObject,backgroundColor:'#00000010'},
 code:{position:'absolute',top:16,left:14,color:'#fff',fontSize:8,letterSpacing:2,backgroundColor:'#08080899',padding:7},heart:{position:'absolute',top:10,right:10,padding:10,backgroundColor:'#080808dd'},heartText:{color:'#fff',fontSize:9,letterSpacing:1},
 eyebrow:{color:'#777',fontSize:9,letterSpacing:3},name:{color:'#fff',fontSize:27,fontWeight:'900',letterSpacing:1,marginTop:10},price:{color:'#ddd',fontSize:16,marginTop:10},description:{color:'#999',fontSize:13,lineHeight:22,marginTop:18,marginBottom:28},
 label:{color:'#eee',fontSize:10,letterSpacing:2,marginBottom:12},sizes:{flexDirection:'row',gap:10,marginBottom:24},size:{width:48,height:44,borderWidth:1,borderColor:'#444',alignItems:'center',justifyContent:'center'},active:{backgroundColor:'#fff',borderColor:'#fff'},
 one:{height:44,borderWidth:1,borderColor:'#444',justifyContent:'center',paddingHorizontal:14,marginBottom:24},oneText:{color:'#ddd',fontSize:10,letterSpacing:2},add:{backgroundColor:'#fff',paddingVertical:17,alignItems:'center'},addText:{color:'#080808',fontSize:11,fontWeight:'900',letterSpacing:2},note:{color:'#666',fontSize:8,letterSpacing:2,textAlign:'center',marginTop:25}
});
