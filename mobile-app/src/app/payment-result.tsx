import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Animated,{FadeIn,ZoomIn} from 'react-native-reanimated';
import { useCart } from '@/context/cart-context';
import { useAppearance } from '@/context/appearance-context';

const VERIFY_API = 'https://nigrum-stare-payments.vercel.app/api/paystack/verify';

export default function PaymentResultScreen() {
 const { reference } = useLocalSearchParams<{reference?:string}>();
 const router = useRouter();
 const { clearCart } = useCart();
 const { colors } = useAppearance();
 const [status,setStatus] = useState<'checking'|'paid'|'unpaid'>('checking');
 const [attempt,setAttempt] = useState(0);

 useEffect(() => {
  let active = true;
  if (!reference || typeof reference !== 'string') { setStatus('unpaid'); return () => { active = false; }; }
  fetch(VERIFY_API, {
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({reference}),
  }).then(async response => {
   const data = await response.json();
   if (!response.ok || data.paid !== true) throw new Error(data.message || data.error || 'Payment has not been confirmed.');
   if (active) { clearCart(); setStatus('paid'); }
  }).catch(() => { if (active) setStatus('unpaid'); });
  return () => { active = false; };
 },[reference,attempt]);

 return <View style={[s.page,{backgroundColor:colors.background}]}>
  {status==='checking' ? <Animated.View entering={FadeIn.duration(220)} style={s.feedback}><ActivityIndicator color={colors.text}/><Text style={[s.heading,{color:colors.text}]}>Verifying your payment</Text><Text style={[s.copy,{color:colors.muted}]}>Please keep this page open for a moment.</Text></Animated.View> : null}
  {status==='paid' ? <Animated.View entering={ZoomIn.duration(280)} style={s.feedback}><Text style={[s.successMark,{color:colors.text}]}>✓</Text><Text style={[s.eyebrow,{color:colors.muted}]}>NIGRUM STARE</Text><Text style={[s.heading,{color:colors.text}]}>Payment confirmed.</Text><Text style={[s.copy,{color:colors.muted}]}>Thank you. Your order has been received.</Text><TouchableOpacity style={[s.button,{backgroundColor:colors.accent}]} onPress={()=>router.replace('/')}><Text style={[s.buttonText,{color:colors.text}]}>Return to store</Text></TouchableOpacity></Animated.View> : null}
  {status==='unpaid' ? <Animated.View entering={FadeIn.duration(220)} style={s.feedback}><Text style={[s.errorMark,{color:'#D46B6B'}]}>!</Text><Text style={[s.eyebrow,{color:colors.muted}]}>NIGRUM STARE</Text><Text style={[s.heading,{color:colors.text}]}>Payment not confirmed.</Text><Text style={[s.copy,{color:colors.muted}]}>We haven't received confirmation from Paystack. Your bag has been kept. If you completed payment, contact us before trying again.</Text><TouchableOpacity style={[s.button,{backgroundColor:colors.accent}]} onPress={()=>router.replace('/checkout')}><Text style={[s.buttonText,{color:colors.text}]}>Return to checkout</Text></TouchableOpacity><TouchableOpacity onPress={()=>{setStatus('checking');setAttempt(v=>v+1);}} style={s.retry}><Text style={[s.retryText,{color:colors.muted}]}>Check payment again</Text></TouchableOpacity></Animated.View> : null}
 </View>;
}
const s=StyleSheet.create({page:{flex:1,alignItems:'center',justifyContent:'center',padding:28},feedback:{alignItems:'center',width:'100%'},successMark:{fontSize:38,marginBottom:10},errorMark:{fontSize:34,marginBottom:10},retry:{padding:15,marginTop:4},retryText:{fontSize:10},eyebrow:{fontSize:9,letterSpacing:2},heading:{fontSize:25,fontWeight:'500',textAlign:'center',marginTop:16},copy:{fontSize:12,lineHeight:20,textAlign:'center',marginTop:12,maxWidth:320},button:{paddingHorizontal:26,paddingVertical:15,marginTop:28},buttonText:{fontSize:11,fontWeight:'500'}});
