import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useCart } from '@/context/cart-context';
import { useAppearance } from '@/context/appearance-context';

const formatNaira = (value:number) => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(value);
const PAYMENT_API = 'https://nigrum-stare-payments.vercel.app/api/paystack/initialize';

const fields = [
 ['email','EMAIL ADDRESS','you@example.com'],
 ['name','FULL NAME','Name on delivery'],
 ['phone','PHONE NUMBER','+234'],
 ['address','STREET ADDRESS','House number and street'],
 ['city','CITY','City'],
 ['region','STATE / REGION','State or region'],
 ['country','COUNTRY','Nigeria'],
] as const;

export default function CheckoutScreen() {
 const router = useRouter();
 const { items, total } = useCart();
 const { colors } = useAppearance();
 const [form,setForm] = useState<Record<string,string>>({country:'Nigeria'});
 const [processing,setProcessing] = useState(false);
 const update = (key:string,value:string) => setForm(old=>({...old,[key]:value}));

 const pay = async () => {
  const missing = fields.filter(([key])=>!form[key]?.trim());
  if (!items.length) { Alert.alert('Your bag is empty','Add a piece before checking out.'); return; }
  if (missing.length) { Alert.alert('Complete your details','Please fill in all contact and delivery fields.'); return; }
  const email = form.email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { Alert.alert('Check your email','Enter a valid email address.'); return; }

  setProcessing(true);
  try {
   const response = await fetch(PAYMENT_API, {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
     customer:{
      email,
      name:form.name.trim(),
      phone:form.phone.trim(),
      address:form.address.trim(),
      city:form.city.trim(),
      region:form.region.trim(),
      country:form.country.trim(),
     },
     items:items.map(item=>({id:item.id,size:item.size,quantity:item.quantity})),
    }),
   });
   const result = await response.json();
   if (!response.ok || !result.authorizationUrl) {
    throw new Error(result.error || 'We could not start your payment. Please try again.');
   }
   await WebBrowser.openBrowserAsync(result.authorizationUrl);
  } catch (error) {
   const message = error instanceof Error ? error.message : 'Please check your connection and try again.';
   Alert.alert('Payment could not start',message);
  } finally {
   setProcessing(false);
  }
 };

 return <View style={[s.page,{backgroundColor:colors.background}]}>
  <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.content}>
   <TouchableOpacity onPress={()=>router.back()}><Text style={[s.back,{color:colors.muted}]}>‹  BACK TO BAG</Text></TouchableOpacity>
   <Text style={[s.eyebrow,{color:colors.muted}]}>NIGRUM STARE</Text>
   <Text style={[s.heading,{color:colors.text}]}>Checkout</Text>
   <Text style={[s.intro,{color:colors.muted}]}>Where should we deliver your selection?</Text>
   <View style={[s.summary,{borderColor:colors.line,backgroundColor:colors.surface}]}>
    <Text style={[s.label,{color:colors.muted}]}>ORDER SUMMARY</Text>
    <Text style={[s.pieces,{color:colors.text}]}>{items.reduce((n,x)=>n+x.quantity,0)} pieces</Text>
    <Text style={[s.total,{color:colors.text}]}>{formatNaira(total)}</Text>
    <Text style={[s.hint,{color:colors.muted}]}>Shipping is not included and will be confirmed separately before launch.</Text>
   </View>
   <Text style={[s.section,{color:colors.text}]}>Contact & delivery</Text>
   {fields.map(([key,label,placeholder])=><View key={key} style={s.field}>
    <Text style={[s.label,{color:colors.muted}]}>{label}</Text>
    <TextInput value={form[key]||''} onChangeText={v=>update(key,v)} placeholder={placeholder} placeholderTextColor={colors.muted} keyboardType={key==='email'?'email-address':key==='phone'?'phone-pad':'default'} autoCapitalize={key==='email'?'none':'words'} style={[s.input,{color:colors.text,borderBottomColor:colors.line}]}/>
   </View>)}
   <View style={[s.payment,{borderColor:colors.line}]}>
    <Text style={[s.label,{color:colors.muted}]}>PAYMENT METHOD</Text>
    <Text style={[s.payName,{color:colors.text}]}>Paystack</Text>
    <Text style={[s.hint,{color:colors.muted}]}>Secure card payment. You will be redirected to Paystack to complete payment.</Text>
   </View>
   <TouchableOpacity disabled={processing} onPress={pay} style={[s.button,{backgroundColor:colors.accent,opacity:processing?0.6:1}]}>
    <Text style={[s.buttonText,{color:colors.text}]}>{processing?'Connecting to Paystack…':'Continue to secure payment'}</Text>
   </TouchableOpacity>
   <Text style={[s.hint,{color:colors.muted,textAlign:'center'}]}>Your order is confirmed only after Paystack verifies payment.</Text>
  </ScrollView>
 </View>;
}
const s=StyleSheet.create({
 page:{flex:1},content:{paddingHorizontal:20,paddingTop:58,paddingBottom:60},back:{fontSize:9,letterSpacing:1,marginBottom:30},eyebrow:{fontSize:8,letterSpacing:2},heading:{fontSize:29,fontWeight:'500',marginTop:7},intro:{fontSize:11,marginTop:7,marginBottom:22},
 summary:{borderWidth:1,padding:16,marginBottom:28},label:{fontSize:8,letterSpacing:1.3},pieces:{fontSize:11,marginTop:12},total:{fontSize:21,fontWeight:'500',marginTop:4},hint:{fontSize:9,lineHeight:16,marginTop:7},section:{fontSize:14,fontWeight:'500',marginBottom:18},field:{marginBottom:19},input:{fontSize:12,paddingVertical:10,borderBottomWidth:1},payment:{borderWidth:1,padding:15,marginTop:8},payName:{fontSize:13,fontWeight:'500',marginTop:10},button:{paddingVertical:16,alignItems:'center',marginTop:24},buttonText:{fontSize:11,fontWeight:'500'}
});
