import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated,{FadeInDown} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { products } from '@/data/products';
import { useAppearance } from '@/context/appearance-context';
const categories=[{label:'T-shirts',value:'T-SHIRT',product:0},{label:'Hoodies',value:'HOODIE',product:1},{label:'Sets',value:'SET',product:2},{label:'Italian pants',value:'PANTS',product:4},{label:'Shirts',value:'SHIRT',product:5},{label:'Kaftans',value:'KAFTAN',product:6},{label:'Accessories',value:'ACCESSORY',product:7}];
export default function CategoriesScreen(){const router=useRouter();const {colors}=useAppearance();return <View style={[s.page,{backgroundColor:colors.background}]}><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
 <Text style={[s.eyebrow,{color:colors.muted}]}>EXPLORE THE COLLECTION</Text><Text style={[s.heading,{color:colors.text}]}>Categories</Text>
 <View style={s.list}>{categories.map((item,i)=><Animated.View key={item.value} entering={FadeInDown.delay(i*35).duration(300)}><TouchableOpacity activeOpacity={0.88} onPress={()=>router.push({pathname:'/store',params:{category:item.value}})} style={[s.row,{borderBottomColor:colors.line}]}><Image source={products[item.product].image} style={s.image} resizeMode="cover"/><View style={s.labelWrap}><Text style={[s.label,{color:colors.text}]}>{item.label}</Text><Text style={[s.count,{color:colors.muted}]}>View pieces</Text></View><Text style={[s.arrow,{color:colors.muted}]}>↗</Text></TouchableOpacity></Animated.View>)}</View>
 </ScrollView></View>}
const s=StyleSheet.create({page:{flex:1},content:{paddingHorizontal:18,paddingTop:62,paddingBottom:110},eyebrow:{fontSize:8,letterSpacing:1.6},heading:{fontSize:27,fontWeight:'500',marginTop:8,marginBottom:23},list:{},row:{flexDirection:'row',alignItems:'center',paddingVertical:12,borderBottomWidth:1,gap:15},image:{width:76,height:90,backgroundColor:'#0B2018'},labelWrap:{flex:1},label:{fontSize:14,fontWeight:'500'},count:{fontSize:10,marginTop:6},arrow:{fontSize:17}});
