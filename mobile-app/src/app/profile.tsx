import { Alert, ScrollView,StyleSheet,Text,TouchableOpacity,View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppearance } from '@/context/appearance-context';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import { useAuth } from '@/context/auth-context';

export default function ProfileScreen(){
 const {colors,appearance,toggleAppearance}=useAppearance();const router=useRouter();const {items}=useCart();const {favourites}=useWishlist();const {user,loading,signOut}=useAuth();
 const bagCount=items.reduce((n,x)=>n+x.quantity,0);
 const rows=[
  {label:'Account information',detail:loading?'Checking account…':user?user.email:'Sign in or create an account',action:()=>router.push('/auth')},
  {label:'Saved pieces',detail:favourites.length+' saved',action:()=>router.push('/wishlist')},
  {label:'Shopping bag',detail:bagCount+' items',action:()=>router.push('/cart')},
  {label:'Orders',detail:'Order history and delivery updates',action:()=>Alert.alert('Order history','Your account sign-in is being connected first. Order history and delivery updates are the next step.')},
 ];
 const confirmSignOut=()=>Alert.alert('Sign out','Are you sure you want to sign out of your NIGRUM STARE account?',[{text:'Cancel',style:'cancel'},{text:'Sign out',style:'destructive',onPress:()=>signOut()}]);
 return <View style={[s.page,{backgroundColor:colors.background}]}><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
  <Text style={[s.eyebrow,{color:colors.muted}]}>NIGRUM STARE</Text><Text style={[s.heading,{color:colors.text}]}>Your space</Text>
  <Text style={[s.intro,{color:colors.muted}]}>{user?'Signed in as '+user.email:'A considered place for your account and selections.'}</Text>
  <Text style={[s.section,{color:colors.muted}]}>ACCOUNT</Text>
  {rows.map(item=><TouchableOpacity key={item.label} onPress={item.action} style={[s.row,{borderBottomColor:colors.line}]}><View style={{flex:1}}><Text style={[s.label,{color:colors.text}]}>{item.label}</Text><Text style={[s.detail,{color:colors.muted}]}>{item.detail}</Text></View><Text style={[s.arrow,{color:colors.muted}]}>↗</Text></TouchableOpacity>)}
  {user&&<TouchableOpacity onPress={confirmSignOut} style={[s.signOut,{borderBottomColor:colors.line}]}><Text style={[s.signOutText,{color:colors.muted}]}>Sign out</Text></TouchableOpacity>}
  <Text style={[s.section,{color:colors.muted}]}>PREFERENCES</Text>
  <TouchableOpacity onPress={toggleAppearance} style={[s.row,{borderBottomColor:colors.line}]}><View style={{flex:1}}><Text style={[s.label,{color:colors.text}]}>Appearance</Text><Text style={[s.detail,{color:colors.muted}]}>Current style: {appearance==='mono'?'Deep forest':'Forest'}</Text></View><Text style={[s.change,{color:colors.text}]}>Change</Text></TouchableOpacity>
  <View style={[s.footer,{borderTopColor:colors.line}]}><Text style={[s.footerBrand,{color:colors.text}]}>NIGRUM STARE</Text><Text style={[s.footerTag,{color:colors.muted}]}>WEAR YOUR EDGE</Text></View>
 </ScrollView></View>;
}
const s=StyleSheet.create({page:{flex:1},content:{paddingHorizontal:20,paddingTop:62,paddingBottom:110},eyebrow:{fontSize:8,letterSpacing:1.7},heading:{fontSize:27,fontWeight:'500',marginTop:8},intro:{fontSize:11,lineHeight:18,marginTop:8},section:{fontSize:8,letterSpacing:1.6,marginTop:34,marginBottom:8},row:{minHeight:68,paddingVertical:14,borderBottomWidth:1,flexDirection:'row',alignItems:'center'},label:{fontSize:12,fontWeight:'500'},detail:{fontSize:10,marginTop:5},arrow:{fontSize:16},change:{fontSize:10},signOut:{paddingVertical:17,borderBottomWidth:1},signOutText:{fontSize:10},footer:{alignItems:'center',borderTopWidth:1,marginTop:40,paddingTop:25},footerBrand:{fontSize:10,letterSpacing:2},footerTag:{fontSize:8,letterSpacing:1.8,marginTop:6}});
