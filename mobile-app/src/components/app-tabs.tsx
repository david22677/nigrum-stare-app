import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { GlassView } from 'expo-glass-effect';
import { useCart } from '@/context/cart-context';
import { useAppearance } from '@/context/appearance-context';

const symbols: Record<string,{ios:string;android:string;web:string}> = {
 index:{ios:'house.fill',android:'home',web:'home'},
 store:{ios:'square.grid.2x2.fill',android:'grid_view',web:'grid_view'},
 categories:{ios:'square.stack.3d.up.fill',android:'category',web:'category'},
 cart:{ios:'bag.fill',android:'shopping_bag',web:'shopping_bag'},
 profile:{ios:'person.crop.circle.fill',android:'account_circle',web:'account_circle'},
};
function TabGlass(){const {colors}=useAppearance();return <GlassView glassEffectStyle="regular" colorScheme="dark" style={{flex:1,backgroundColor:colors.glass,borderTopWidth:1,borderTopColor:colors.line}}/>;}
export default function AppTabs() {
 const {items}=useCart();const {colors}=useAppearance();const cartCount=items.reduce((sum,item)=>sum+item.quantity,0);
 return <Tabs screenOptions={({route})=>({
  headerShown:false,tabBarActiveTintColor:colors.text,tabBarInactiveTintColor:colors.muted,
  tabBarStyle:{position:'absolute',backgroundColor:'transparent',borderTopWidth:0,height:82,paddingTop:10,paddingBottom:22,elevation:0},
  tabBarBackground:()=> <TabGlass/>,tabBarLabelStyle:{fontSize:9,fontWeight:'700',letterSpacing:0.6},
  tabBarIcon:({color,focused})=><View style={{width:38,height:32,alignItems:'center',justifyContent:'center',borderRadius:13,backgroundColor:focused?colors.glass:'transparent'}}><SymbolView name={symbols[route.name]} tintColor={color} size={21}/></View>,
  sceneStyle:{backgroundColor:colors.background},tabBarHideOnKeyboard:true,
 })}>
  <Tabs.Screen name="index" options={{title:'Home'}}/>
  <Tabs.Screen name="store" options={{title:'Discover'}}/>
  <Tabs.Screen name="categories" options={{title:'Categories'}}/>
  <Tabs.Screen name="cart" options={{title:'Bag',tabBarBadge:cartCount>0?cartCount:undefined,tabBarBadgeStyle:{backgroundColor:colors.accent,color:colors.accentText,fontSize:9}}}/>
  <Tabs.Screen name="profile" options={{title:'You'}}/>
  <Tabs.Screen name="wishlist" options={{href:null}}/>\n  <Tabs.Screen name="product/[id]" options={{href:null,tabBarStyle:{display:"none"}}}/>
 </Tabs>;
}
