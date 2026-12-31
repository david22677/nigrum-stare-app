import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import Animated,{FadeInDown} from 'react-native-reanimated';
import { useAppearance } from '@/context/appearance-context';
import { useAuth, CustomerOrder } from '@/context/auth-context';

const naira = (kobo:number) => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(kobo/100);

export default function OrdersScreen() {
  const router=useRouter();
  const {colors}=useAppearance();
  const {user,loading,fetchOrders}=useAuth();
  const [orders,setOrders]=useState<CustomerOrder[]>([]);
  const [busy,setBusy]=useState(true);
  const [error,setError]=useState('');
  const load=useCallback(async()=>{
    if(loading)return;
    if(!user){setBusy(false);return;}
    setBusy(true);setError('');
    try{setOrders(await fetchOrders());}
    catch(e){setError(e instanceof Error?e.message:'We could not load your orders.');}
    finally{setBusy(false);}
  },[loading,user,fetchOrders]);
  useEffect(()=>{load();},[load]);
  return <View style={[s.page,{backgroundColor:colors.background}]}>
    <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
      <TouchableOpacity onPress={()=>router.back()}><Text style={[s.back,{color:colors.muted}]}>‹  BACK TO YOUR SPACE</Text></TouchableOpacity>
      <Text style={[s.eyebrow,{color:colors.muted}]}>NIGRUM STARE</Text>
      <Text style={[s.heading,{color:colors.text}]}>Your orders</Text>
      <Text style={[s.intro,{color:colors.muted}]}>A record of your purchases and payment status.</Text>
      {!user&&!loading?<View style={s.empty}>
        <Text style={[s.emptyTitle,{color:colors.text}]}>Sign in to view your orders</Text>
        <Text style={[s.intro,{color:colors.muted}]}>Use your email to access purchases made with this account.</Text>
        <TouchableOpacity onPress={()=>router.push('/auth')} style={[s.button,{backgroundColor:colors.accent}]}><Text style={[s.buttonText,{color:colors.text}]}>Sign in</Text></TouchableOpacity>
      </View>:busy?<ActivityIndicator style={{marginTop:45}} color={colors.text}/>:error?<View style={s.empty}>
        <Text style={[s.emptyTitle,{color:colors.text}]}>Orders unavailable</Text>
        <Text style={[s.intro,{color:colors.muted}]}>{error}</Text>
        <TouchableOpacity onPress={load} style={[s.button,{backgroundColor:colors.accent}]}><Text style={[s.buttonText,{color:colors.text}]}>Try again</Text></TouchableOpacity>
      </View>:orders.length===0?<View style={s.empty}>
        <Text style={[s.emptyTitle,{color:colors.text}]}>Nothing here yet</Text>
        <Text style={[s.intro,{color:colors.muted}]}>Your completed and pending orders will appear here.</Text>
        <TouchableOpacity onPress={()=>router.push('/store')} style={[s.button,{backgroundColor:colors.accent}]}><Text style={[s.buttonText,{color:colors.text}]}>Explore the collection</Text></TouchableOpacity>
      </View>:orders.map(order=>{const status=order.status.toLowerCase();const stage=status==='delivered'?3:status==='shipped'||status==='dispatched'?2:status==='processing'||status==='paid'?1:0;const steps=['Placed','Paid','Dispatched','Delivered'];return <Animated.View entering={FadeInDown.duration(240)} key={order.reference} style={[s.card,{borderColor:colors.line,backgroundColor:colors.surface}]}>
        <View style={s.cardTop}><View style={{flex:1}}><Text style={[s.orderLabel,{color:colors.muted}]}>ORDER REFERENCE</Text><Text style={[s.reference,{color:colors.text}]}>{order.reference}</Text></View><Text style={[s.status,{color:order.status==='paid'?'#7BAA8D':colors.muted}]}>{order.status==='paid'?'PAID':order.status.replace(/_/g,' ').toUpperCase()}</Text></View>
        <Text style={[s.date,{color:colors.muted}]}>{new Date(order.created_at).toLocaleDateString('en-NG',{day:'numeric',month:'long',year:'numeric'})}</Text>
        {(order.items||[]).map((item,i)=><Text key={item.id+'-'+item.size+'-'+i} style={[s.item,{color:colors.text}]}>{item.quantity} × {item.name} · {item.size}</Text>)}
        <View style={s.track}>
          <Text style={[s.trackLabel,{color:colors.muted}]}>ORDER PROGRESS</Text>
          <View style={s.trackRow}>{steps.map((step,i)=><View key={step} style={s.trackStep}><View style={[s.trackDot,{backgroundColor:i<=stage?colors.text:colors.line}]}/><Text style={[s.trackText,{color:i<=stage?colors.text:colors.muted}]}>{step}</Text></View>)}</View>
          <Text style={[s.trackNote,{color:colors.muted}]}>{stage>=2?'Dispatch progress is reflected in the latest order status.':stage===1?'Payment is confirmed. Dispatch updates will appear here when available.':'Your order is awaiting payment confirmation.'}</Text>
        </View>
        <View style={[s.totalRow,{borderTopColor:colors.line}]}><Text style={[s.totalLabel,{color:colors.muted}]}>TOTAL</Text><Text style={[s.total,{color:colors.text}]}>{naira(order.amount_cents)}</Text></View>
      </Animated.View>})}
      <Text style={[s.foot,{color:colors.muted}]}>Delivery updates will appear here once dispatch tracking is connected.</Text>
    </ScrollView>
  </View>;
}
const s=StyleSheet.create({page:{flex:1},content:{paddingHorizontal:20,paddingTop:58,paddingBottom:110},back:{fontSize:9,letterSpacing:1,marginBottom:30},eyebrow:{fontSize:8,letterSpacing:2},heading:{fontSize:28,fontWeight:'500',marginTop:8},intro:{fontSize:11,lineHeight:18,marginTop:8},empty:{marginTop:58,alignItems:'flex-start'},emptyTitle:{fontSize:17,fontWeight:'500'},button:{paddingHorizontal:22,paddingVertical:15,marginTop:22},buttonText:{fontSize:10,fontWeight:'500'},card:{borderWidth:1,padding:15,marginTop:18},cardTop:{flexDirection:'row',alignItems:'center'},orderLabel:{fontSize:7,letterSpacing:1.3},reference:{fontSize:10,marginTop:6},status:{fontSize:8,letterSpacing:1},date:{fontSize:9,marginTop:12,marginBottom:13},item:{fontSize:10,lineHeight:18},totalRow:{borderTopWidth:1,marginTop:13,paddingTop:12,flexDirection:'row',justifyContent:'space-between',alignItems:'center'},totalLabel:{fontSize:8,letterSpacing:1.2},total:{fontSize:14,fontWeight:'500'},track:{marginTop:17,paddingTop:13,borderTopWidth:StyleSheet.hairlineWidth,borderTopColor:'rgba(160,160,160,0.25)'},trackLabel:{fontSize:7,letterSpacing:1.1},trackRow:{flexDirection:'row',justifyContent:'space-between',marginTop:12},trackStep:{alignItems:'center',gap:5},trackDot:{width:7,height:7,borderRadius:4},trackText:{fontSize:7},trackNote:{fontSize:8,lineHeight:14,marginTop:9},foot:{fontSize:9,lineHeight:16,marginTop:28}});
