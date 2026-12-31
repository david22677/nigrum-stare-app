import { Stack, Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useCart } from '@/context/cart-context';
import { useAppearance } from '@/context/appearance-context';
import { useAuth } from '@/context/auth-context';

const symbols = {
 index:{ios:'house',android:'home',web:'home'},
 store:{ios:'square.grid.2x2',android:'grid_view',web:'grid_view'},
 categories:{ios:'square.stack',android:'category',web:'category'},
 cart:{ios:'bag',android:'shopping_bag',web:'shopping_bag'},
 profile:{ios:'person.crop.circle',android:'account_circle',web:'account_circle'},
} as const;
export default function AppTabs() {
 const {items}=useCart();
 const {colors}=useAppearance();
 const {user}=useAuth();
 const cartCount=items.reduce((sum,item)=>sum+item.quantity,0);
 if(!user) return <Stack screenOptions={{headerShown:false}}><Stack.Screen name="index"/><Stack.Screen name="welcome"/><Stack.Screen name="auth"/></Stack>;
 return <Tabs screenOptions={({route})=>({
  headerShown:false,
  tabBarActiveTintColor:colors.text,
  tabBarInactiveTintColor:colors.muted,
  tabBarStyle:{position:'absolute',left:0,right:0,bottom:0,backgroundColor:colors.surface,borderTopWidth:1,borderTopColor:colors.line,height:78,paddingTop:10,paddingBottom:10,elevation:0,shadowOpacity:0,...(!user?{display:'none' as const}:{})},
  tabBarLabelStyle:{fontSize:10,fontWeight:'500',letterSpacing:0.2,marginTop:3},
  tabBarIcon:({color})=>{const symbol=symbols[route.name as keyof typeof symbols];return symbol?<SymbolView name={symbol} tintColor={color} size={20}/>:null;},
  sceneStyle:{backgroundColor:colors.background},
  tabBarHideOnKeyboard:true,
 })}>
  <Tabs.Screen name="index" options={{title:'Home'}}/>
  <Tabs.Screen name="store" options={{title:'Discover'}}/>
  <Tabs.Screen name="categories" options={{title:'Categories'}}/>
  <Tabs.Screen name="cart" options={{title:'Bag',tabBarBadge:cartCount>0?cartCount:undefined,tabBarBadgeStyle:{backgroundColor:colors.accent,color:colors.text,fontSize:9}}}/>
  <Tabs.Screen name="profile" options={{title:'You'}}/>
  <Tabs.Screen name="auth" options={{href:"/auth",tabBarButton:()=>null,tabBarStyle:{display:"none"}}}/>
  <Tabs.Screen name="orders" options={{href:null,tabBarStyle:{display:'none'}}}/>
  <Tabs.Screen name="checkout" options={{href:null,tabBarStyle:{display:"none"}}}/>
  <Tabs.Screen name="payment-result" options={{href:null,tabBarStyle:{display:"none"}}}/>
  <Tabs.Screen name="wishlist" options={{href:null}}/>
  <Tabs.Screen name="product/[id]" options={{href:null,tabBarStyle:{display:'none'}}}/>
 </Tabs>;
}
