import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/auth-context';

export default function OAuthCallbackScreen() {
  const router = useRouter();
  const { completeOAuth } = useAuth();
  const completeOAuthRef = useRef(completeOAuth);
  completeOAuthRef.current = completeOAuth;
  const [message, setMessage] = useState('Completing your Google sign-in…');
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    let active = true;
    (async () => {
      try {
        if (Platform.OS !== 'web' || typeof window === 'undefined') {
          throw new Error('Please complete Google sign-in in your browser.');
        }
        const params = new URLSearchParams(window.location.hash.replace(/^#/, ''));
        const error = params.get('error_description') || params.get('error');
        if (error) throw new Error(error.replace(/\+/g, ' '));
        const accessToken = params.get('access_token');
        const refreshToken = params.get('refresh_token');
        if (!accessToken || !refreshToken) {
          throw new Error('Google did not return a sign-in session. Please try again.');
        }
        window.history.replaceState({}, document.title, window.location.pathname);
        await completeOAuthRef.current(accessToken, refreshToken);
        if (active) router.replace('/');
      } catch (error) {
        if (active) {
          setMessage(error instanceof Error ? error.message : 'Google sign-in failed. Please try again.');
          setTimeout(() => { if (active) router.replace('/welcome'); }, 3500);
        }
      }
    })();
    return () => { active = false; };
  }, [router]);

  return <View style={s.page}><ActivityIndicator color="#FFFFFF"/><Text style={s.message}>{message}</Text></View>;
}
const s = StyleSheet.create({ page:{flex:1,backgroundColor:'#080808',alignItems:'center',justifyContent:'center',padding:30},message:{color:'#FFFFFF',fontSize:13,textAlign:'center',marginTop:18,lineHeight:20} });
