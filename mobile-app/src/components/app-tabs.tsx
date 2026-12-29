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
function TabGlass(){const {colors}=useAppearance();return <GlassView glassEffectStyle="regular" colorScheme="dark" style={{flex:1,backgroundColor:colors.glass,borderWidth:1,borderColor:colors.line,borderRadius:26}}/>;}
export default function AppTabs() {
 const {items}=useCart();const {colors}=useAppearance();const cartCount=items.reduce((sum,item)=>sum+item.quantity,0);
 return <Tabs screenOptions={({route})=>({
  headerShown:false,tabBarActiveTintColor:'#FFFFFF',tabBarInactiveTintColor:colors.muted,
  tabBarStyle:{position:'absolute',left:18,right:18,bottom:22,backgroundColor:'transparent',borderTopWidth:0,height:68,paddingTop:7,paddingBottom:7,elevation:12,borderRadius:26,overflow:'hidden',shadowColor:'#000000',shadowOffset:{width:0,height:6},shadowOpacity:0.22,shadowRadius:14},
  tabBarBackground:()=> <TabGlass/>,tabBarLabelStyle:{fontSize:9,fontWeight:'700',letterSpacing:0.6},
  tabBarIcon:({color,focused})=><View style={{width:36,height:29,alignItems:'center',justifyContent:'center',borderRadius:12,backgroundColor:focused?colors.elevated:'transparent'}}><SymbolView name={symbols[route.name]} tintColor={color} size={19}/></View>,
  sceneStyle:{backgroundColor:colors.background},tabBarHideOnKeyboard:true,
 })}>
  <Tabs.Screen name="index" options={{title:'Home'}}/>
  <Tabs.Screen name="store" options={{title:'Discover'}}/>
  <Tabs.Screen name="categories" options={{title:'Categories'}}/>
  <Tabs.Screen name="cart" options={{title:'Bag',tabBarBadge:cartCount>0?cartCount:undefined,tabBarBadgeStyle:{backgroundColor:colors.accent,color:colors.accentText,fontSize:9}}}/>
  <Tabs.Screen name="profile" options={{title:'You'}}/>
  <Tabs.Screen name="wishlist" options={{href:null}}/>
  <Tabs.Screen name="product/[id]" options={{href:null,tabBarStyle:{display:'none'}}}/>
 </Tabs>;
}
