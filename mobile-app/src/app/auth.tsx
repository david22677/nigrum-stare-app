import { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppearance } from '@/context/appearance-context';
import { useAuth } from '@/context/auth-context';

export default function AuthScreen() {
  const router = useRouter();
  const { colors } = useAppearance();
  const { requestCode, verifyCode } = useAuth();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const send = async () => {
    const value = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) { setError('Enter a valid email address.'); return; }
    setBusy(true); setError(''); setMessage('');
    try {
      await requestCode(value);
      setSent(true);
      setMessage('A six-digit sign-in code has been sent to your email.');
    } catch (e) { setError(e instanceof Error ? e.message : 'We could not send your code.'); }
    finally { setBusy(false); }
  };

  const verify = async () => {
    if (!/^\d{6}$/.test(code.trim())) { setError('Enter the six-digit code from your email.'); return; }
    setBusy(true); setError('');
    try {
      await verifyCode(email, code);
      router.replace('/profile');
    } catch (e) { setError(e instanceof Error ? e.message : 'That code could not be verified.'); }
    finally { setBusy(false); }
  };

  return <KeyboardAvoidingView style={[s.page,{backgroundColor:colors.background}]} behavior={Platform.OS==='ios'?'padding':undefined}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.content}>
      <TouchableOpacity onPress={()=>router.back()}><Text style={[s.back,{color:colors.muted}]}>‹  BACK</Text></TouchableOpacity>
      <Text style={[s.brand,{color:colors.muted}]}>NIGRUM STARE</Text>
      <Text style={[s.heading,{color:colors.text}]}>{sent?'Check your email':'Welcome back'}</Text>
      <Text style={[s.copy,{color:colors.muted}]}>{sent?'Enter the six-digit code we sent to '+email+'.':'Sign in or create your account with a one-time email code. No password needed.'}</Text>
      {!sent ? <View style={s.field}>
        <Text style={[s.label,{color:colors.muted}]}>EMAIL ADDRESS</Text>
        <TextInput value={email} onChangeText={setEmail} placeholder="you@example.com" placeholderTextColor={colors.muted} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} autoComplete="email" style={[s.input,{color:colors.text,borderBottomColor:colors.line}]}/>
      </View> : <View style={s.field}>
        <Text style={[s.label,{color:colors.muted}]}>SIX-DIGIT CODE</Text>
        <TextInput value={code} onChangeText={v=>setCode(v.replace(/\D/g,'').slice(0,6))} placeholder="000000" placeholderTextColor={colors.muted} keyboardType="number-pad" textContentType="oneTimeCode" maxLength={6} style={[s.input,s.code,{color:colors.text,borderBottomColor:colors.line}]}/>
        <TouchableOpacity onPress={()=>{setSent(false);setCode('');setError('');setMessage('');}} style={s.change}><Text style={[s.changeText,{color:colors.muted}]}>Change email address</Text></TouchableOpacity>
      </View>}
      {!!error && <Text style={s.error}>{error}</Text>}
      {!!message && <Text style={[s.message,{color:colors.muted}]}>{message}</Text>}
      <TouchableOpacity disabled={busy} onPress={sent?verify:send} style={[s.button,{backgroundColor:colors.accent,opacity:busy?0.65:1}]}>
        {busy?<ActivityIndicator color={colors.text}/>:<Text style={[s.buttonText,{color:colors.text}]}>{sent?'Verify and sign in':'Send one-time code'}</Text>}
      </TouchableOpacity>
      {sent && <TouchableOpacity disabled={busy} onPress={send} style={s.resend}><Text style={[s.changeText,{color:colors.text}]}>Resend code</Text></TouchableOpacity>}
      <Text style={[s.foot,{color:colors.muted}]}>By continuing, you agree to use your email to secure your NIGRUM STARE account.</Text>
    </ScrollView>
  </KeyboardAvoidingView>;
}
const s=StyleSheet.create({page:{flex:1},content:{flexGrow:1,paddingHorizontal:24,paddingTop:62,paddingBottom:50},back:{fontSize:9,letterSpacing:1,marginBottom:56},brand:{fontSize:8,letterSpacing:2},heading:{fontSize:28,fontWeight:'500',marginTop:12},copy:{fontSize:11,lineHeight:19,marginTop:10,marginBottom:36,maxWidth:310},field:{marginBottom:18},label:{fontSize:8,letterSpacing:1.4},input:{fontSize:13,paddingVertical:13,borderBottomWidth:1,marginTop:8},code:{fontSize:24,letterSpacing:8},change:{alignSelf:'flex-start',marginTop:13},changeText:{fontSize:10},error:{color:'#D46B6B',fontSize:10,marginTop:6},message:{fontSize:10,lineHeight:16,marginTop:8},button:{minHeight:50,alignItems:'center',justifyContent:'center',marginTop:18},buttonText:{fontSize:11,fontWeight:'500'},resend:{alignSelf:'center',padding:16},foot:{fontSize:9,lineHeight:16,textAlign:'center',marginTop:'auto',paddingTop:60}});
