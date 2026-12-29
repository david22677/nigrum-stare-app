import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { useAppearance } from '@/context/appearance-context';
import { products } from '@/data/products';
const sizes=['S','M','L','XL'];
const formatNaira = (value:number) => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(value);
const formatNaira = (value:number) => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(value);
export default function ProductDetailScreen(){
 const {id}=useLocalSearchParams<{id:string}>();const router=useRouter();const {colors}=useAppearance();const product=products.find(p=>p.id===id);
 const [size,setSize]=useState('M');const {addItem}=useCart();const {toggleFavourite,isFavourite}=useWishlist();
 if(!product)return <View style={[s.page,{backgroundColor:colors.background}]}><Text style={{color:colors.text}}>Product not found.</Text><TouchableOpacity onPress={()=>router.back()}><Text style={{color:colors.muted}}>Go back</Text></TouchableOpacity></View>;
 const oneSize=product.type==='ACCESSORY';
 return <View style={[s.page,{backgroundColor:colors.background}]}><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
  <View style={s.top}><TouchableOpacity onPress={()=>router.back()}><Text style={[s.back,{color:colors.text}]}>‹  Back</Text></TouchableOpacity><Text style={[s.code,{color:colors.muted}]}>{product.id.toUpperCase()}</Text></View>
  <View style={s.visual}><Image source={product.image} style={s.image} resizeMode="cover"/><TouchableOpacity onPress={()=>toggleFavourite({id:product.id,name:product.name,price:product.price,type:product.type})} style={s.save}><Text style={[s.saveText,{color:colors.text}]}>{isFavourite(product.id)?'♥':'♡'}</Text></TouchableOpacity></View>
  <Text style={[s.type,{color:colors.muted}]}>{product.type}</Text><Text style={[s.name,{color:colors.text}]}>{product.name}</Text><Text style={[s.price,{color:colors.text}]}>{formatNaira(product.price)}</Text>
  <Text style={[s.description,{color:colors.muted}]}>{product.description}</Text>
  <View style={s.labelRow}><Text style={[s.label,{color:colors.text}]}>Select size</Text><Text style={[s.sizeNote,{color:colors.muted}]}>{oneSize?'ONE SIZE':'SIZE GUIDE'}</Text></View>
  {oneSize?<Text style={[s.one,{color:colors.text,borderBottomColor:colors.line}]}>One size</Text>:<View style={s.sizes}>{sizes.map(item=><TouchableOpacity key={item} onPress={()=>setSize(item)} style={[s.size,{borderBottomColor:size===item?colors.text:'transparent'}]}><Text style={{color:size===item?colors.text:colors.muted,fontSize:12}}>{item}</Text></TouchableOpacity>)}</View>}
  <Text style={[s.details,{color:colors.muted}]}>Designed with intention. Carefully considered in silhouette, material and finish. Every detail earns its place.</Text>
 </ScrollView>
 <View style={[s.bottom,{backgroundColor:colors.surface,borderTopColor:colors.line}]}><View><Text style={[s.bottomPrice,{color:colors.text}]}>{formatNaira(product.price)}</Text><Text style={[s.bottomHint,{color:colors.muted}]}>{oneSize?'One size':'Size '+size}</Text></View><TouchableOpacity style={[s.add,{backgroundColor:colors.accent}]} onPress={()=>addItem({id:product.id,name:product.name,price:product.price,size:oneSize?'ONE SIZE':size})}><Text style={[s.addText,{color:colors.text}]}>Add to bag</Text></TouchableOpacity></View>
 </View>;
}
const s=StyleSheet.create({page:{flex:1},content:{paddingHorizontal:18,paddingTop:60,paddingBottom:125},top:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:18},back:{fontSize:11},code:{fontSize:8,letterSpacing:1},visual:{width:'100%',aspectRatio:0.82,backgroundColor:'#0B2018',marginBottom:24},image:{width:'100%',height:'100%'},save:{position:'absolute',top:12,right:12,padding:8},saveText:{fontSize:22},type:{fontSize:9,letterSpacing:1.4},name:{fontSize:23,fontWeight:'500',marginTop:8},price:{fontSize:14,marginTop:7},description:{fontSize:12,lineHeight:20,marginTop:15,marginBottom:27},labelRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},label:{fontSize:11},sizeNote:{fontSize:8,letterSpacing:1},sizes:{flexDirection:'row',gap:23,marginTop:15},size:{minWidth:24,alignItems:'center',paddingBottom:8,borderBottomWidth:1},one:{fontSize:11,paddingVertical:13,borderBottomWidth:1,marginTop:8},details:{fontSize:11,lineHeight:19,marginTop:26},bottom:{position:'absolute',bottom:0,left:0,right:0,paddingHorizontal:18,paddingTop:13,paddingBottom:25,borderTopWidth:1,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},bottomPrice:{fontSize:14,fontWeight:'500'},bottomHint:{fontSize:9,marginTop:4},add:{width:'58%',paddingVertical:14,alignItems:'center'},addText:{fontSize:11}});
