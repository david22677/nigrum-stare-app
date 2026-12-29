import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useCart } from '@/context/cart-context';
import { useAppearance } from '@/context/appearance-context';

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
 const [saved,setSaved] = useState(false);
 const update = (key:string,value:string) => { setForm(old=>({...old,[key]:value})); setSaved(false); };
 const save = () => {
  const missing = fields.filter(([key])=>!form[key]?.trim());
  if (!items.length) { Alert.alert('Your bag is empty','Add a piece before checking out.'); return; }
  if (missing.length) { Alert.alert('Complete your details','Please fill in all contact and delivery fields.'); return; }
  const email = form.email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { Alert.alert('Check your email','Enter a valid email address.'); return; }
  setSaved(true);
  Alert.alert('Delivery details saved','Your details are ready. Paystack payment will be activated after the secure server connection and account setup are complete.');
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
    <Text style={[s.total,{color:colors.text}]}>$ {total.toFixed(2)}</Text>
    <Text style={[s.hint,{color:colors.muted}]}>Shipping calculated after delivery details are reviewed.</Text>
   </View>
   <Text style={[s.section,{color:colors.text}]}>Contact & delivery</Text>
   {fields.map(([key,label,placeholder])=><View key={key} style={s.field}>
    <Text style={[s.label,{color:colors.muted}]}>{label}</Text>
    <TextInput value={form[key]||''} onChangeText={v=>update(key,v)} placeholder={placeholder} placeholderTextColor={colors.muted} keyboardType={key==='email'?'email-address':key==='phone'?'phone-pad':'default'} autoCapitalize={key==='email'?'none':'words'} style={[s.input,{color:colors.text,borderBottomColor:colors.line}]}/>
   </View>)}
   <View style={[s.payment,{borderColor:colors.line}]}>
    <Text style={[s.label,{color:colors.muted}]}>PAYMENT METHOD</Text>
    <Text style={[s.payName,{color:colors.text}]}>Paystack</Text>
    <Text style={[s.hint,{color:colors.muted}]}>Secure card payment in USD ($). Payment activation is the next integration step.</Text>
   </View>
   <TouchableOpacity onPress={save} style={[s.button,{backgroundColor:colors.accent}]}>
    <Text style={[s.buttonText,{color:colors.text}]}>{saved?'Details saved ✓':'Save delivery details'}</Text>
   </TouchableOpacity>
   <Text style={[s.hint,{color:colors.muted,textAlign:'center'}]}>No payment is taken on this step.</Text>
  </ScrollView>
 </View>;
}
const s=StyleSheet.create({
 page:{flex:1},content:{paddingHorizontal:20,paddingTop:58,paddingBottom:60},back:{fontSize:9,letterSpacing:1,marginBottom:30},eyebrow:{fontSize:8,letterSpacing:2},heading:{fontSize:29,fontWeight:'500',marginTop:7},intro:{fontSize:11,marginTop:7,marginBottom:22},
 summary:{borderWidth:1,padding:16,marginBottom:28},label:{fontSize:8,letterSpacing:1.3},pieces:{fontSize:11,marginTop:12},total:{fontSize:21,fontWeight:'500',marginTop:4},hint:{fontSize:9,lineHeight:16,marginTop:7},section:{fontSize:14,fontWeight:'500',marginBottom:18},field:{marginBottom:19},input:{fontSize:12,paddingVertical:10,borderBottomWidth:1},payment:{borderWidth:1,padding:15,marginTop:8},payName:{fontSize:13,fontWeight:'500',marginTop:10},button:{paddingVertical:16,alignItems:'center',marginTop:24},buttonText:{fontSize:11,fontWeight:'500'}
});
