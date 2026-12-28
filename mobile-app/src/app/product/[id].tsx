import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';

const products = [
 {id:'ns01',name:'SIGNATURE T-SHIRT',price:140,type:'T-SHIRT',description:'A considered everyday essential, built around a clean silhouette and a confident finish.'},
 {id:'ns02',name:'CLASSIC HOODIE',price:220,type:'HOODIE',description:'A refined streetwear layer designed for comfort, structure and everyday presence.'},
 {id:'ns03',name:'SWEATSHIRT & SHORTS SET',price:195,type:'SET',description:'A coordinated two-piece look with a relaxed feel and a clean, effortless profile.'},
 {id:'ns04',name:'HEAVYWEIGHT HOODIE',price:235,type:'HOODIE',description:'A substantial hoodie with a strong shape and a minimal, elevated finish.'},
 {id:'ns05',name:'ITALIAN PANTS',price:160,type:'PANTS',description:'A tailored-inspired streetwear staple with a clean line and versatile styling.'},
 {id:'ns06',name:'ESSENTIAL SHIRT',price:125,type:'SHIRT',description:'A versatile wardrobe essential made for understated, confident styling.'},
 {id:'ns07',name:'MODERN KAFTAN',price:180,type:'KAFTAN',description:'A modern take on a timeless silhouette, balancing ease with a distinctive presence.'},
 {id:'ns08',name:'TRUCKER CAP',price:70,type:'ACCESSORY',description:'A finishing piece designed to bring a sharp edge to everyday looks.'},
];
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
  <View style={s.visual}><Text style={s.code}>NIGRUM STARE / {product.id.toUpperCase()}</Text><Text style={s.mark}>N.</Text><Text style={s.type}>{product.type}</Text><TouchableOpacity style={s.heart} onPress={()=>toggleFavourite(product)}><Text style={s.heartText}>{isFavourite(product.id)?'♥  SAVED':'♡  SAVE PIECE'}</Text></TouchableOpacity></View>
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
 page:{flex:1,backgroundColor:'#080808'},content:{padding:22,paddingTop:62,paddingBottom:50},
 back:{color:'#aaa',fontSize:10,letterSpacing:2,marginBottom:22},
 visual:{height:330,backgroundColor:'#171717',alignItems:'center',justifyContent:'center',marginBottom:28},
 code:{position:'absolute',top:16,left:14,color:'#777',fontSize:8,letterSpacing:2},heart:{position:'absolute',top:10,right:10,padding:10,backgroundColor:'#080808'},heartText:{color:'#fff',fontSize:9,letterSpacing:1},
 mark:{color:'#eee',fontSize:100,fontWeight:'900'},type:{position:'absolute',bottom:16,color:'#888',fontSize:9,letterSpacing:4},
 eyebrow:{color:'#777',fontSize:9,letterSpacing:3},name:{color:'#fff',fontSize:27,fontWeight:'900',letterSpacing:1,marginTop:10},
 price:{color:'#ddd',fontSize:16,marginTop:10},description:{color:'#999',fontSize:13,lineHeight:22,marginTop:18,marginBottom:28},
 label:{color:'#eee',fontSize:10,letterSpacing:2,marginBottom:12},sizes:{flexDirection:'row',gap:10,marginBottom:24},
 size:{width:48,height:44,borderWidth:1,borderColor:'#444',alignItems:'center',justifyContent:'center'},active:{backgroundColor:'#fff',borderColor:'#fff'},
 one:{height:44,borderWidth:1,borderColor:'#444',justifyContent:'center',paddingHorizontal:14,marginBottom:24},oneText:{color:'#ddd',fontSize:10,letterSpacing:2},
 add:{backgroundColor:'#fff',paddingVertical:17,alignItems:'center'},addText:{color:'#080808',fontSize:11,fontWeight:'900',letterSpacing:2},
 note:{color:'#666',fontSize:8,letterSpacing:2,textAlign:'center',marginTop:25}
});