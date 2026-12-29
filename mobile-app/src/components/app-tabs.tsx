import { Tabs } from 'expo-router';
import { Text, View } from 'react-native';
import { GlassView } from 'expo-glass-effect';
import { useCart } from '@/context/cart-context';
import { useAppearance } from '@/context/appearance-context';

const icons: Record<string,string> = { index:'⌂', store:'◈', categories:'▦', cart:'⌑', profile:'◉' };
function TabGlass(){const {colors}=useAppearance();return <GlassView glassEffectStyle="regular" colorScheme="dark" style={{flex:1,backgroundColor:colors.glass,borderTopWidth:1,borderTopColor:colors.line}}/>;}
export default function AppTabs() {
 const {items}=useCart();
 const {colors}=useAppearance();
 const cartCount=items.reduce((sum,item)=>sum+item.quantity,0);
 return <Tabs screenOptions={({route})=>({
  headerShown:false,
  tabBarActiveTintColor:colors.text,
  tabBarInactiveTintColor:colors.muted,
  tabBarStyle:{position:'absolute',backgroundColor:'transparent',borderTopWidth:0,height:82,paddingTop:12,paddingBottom:22,elevation:0},
  tabBarBackground:()=> <TabGlass/>,
  tabBarLabelStyle:{fontSize:9,fontWeight:'700',letterSpacing:0.7},
  tabBarIcon:({color,size,focused})=><View style={{width:34,height:30,alignItems:'center',justifyContent:'center',borderRadius:14,backgroundColor:focused?colors.glass:'transparent'}}><Text style={{color,fontSize:size+3,fontWeight:'600'}}>{icons[route.name]}</Text></View>,
  sceneStyle:{backgroundColor:colors.background},
  animation:'fade',
 })}>
  <Tabs.Screen name="index" options={{title:'Home'}}/>
  <Tabs.Screen name="store" options={{title:'Discover'}}/>
  <Tabs.Screen name="categories" options={{title:'Edit'}}/>
  <Tabs.Screen name="cart" options={{title:'Bag',tabBarBadge:cartCount>0?cartCount:undefined,tabBarBadgeStyle:{backgroundColor:colors.accent,color:colors.accentText,fontSize:9}}}/>
  <Tabs.Screen name="profile" options={{title:'You'}}/>
  <Tabs.Screen name="wishlist" options={{href:null}}/>
 </Tabs>;
}
