import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View>
        <Text style={styles.brand}>NIGRUM STARE</Text>
        <Text style={styles.tagline}>WEAR YOUR EDGE</Text>
      </View>
      <View style={styles.hero}>
        <Text style={styles.welcome}>WELCOME TO</Text>
        <Text style={styles.title}>NIGRUM{"\n"}STARE.</Text>
        <Text style={styles.description}>Luxury streetwear forged from thread to edge. Clothing shaped by precision, individuality and edge.</Text>
        <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={() => router.push('/store')}>
          <Text style={styles.buttonText}>EXPLORE COLLECTION  ↗</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.bottom}>
        <Text style={styles.footer}>BUILT FOR THE BOLD.</Text>
        <Text style={styles.edition}>INDEPENDENT STREETWEAR · EST. NIGRUM STARE</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#080808', paddingHorizontal: 25, paddingTop: 75, paddingBottom: 28, justifyContent: 'space-between' },
  brand: { color: '#FFFFFF', fontSize: 22, fontWeight: '900', letterSpacing: 4, textAlign: 'center' },
  tagline: { color: '#999999', fontSize: 9, letterSpacing: 5, textAlign: 'center', marginTop: 9 },
  hero: { alignItems: 'flex-start' },
  welcome: { color: '#888888', fontSize: 12, letterSpacing: 5, marginBottom: 15 },
  title: { color: '#FFFFFF', fontSize: 57, fontWeight: '900', lineHeight: 63, letterSpacing: -2 },
  description: { color: '#A0A0A0', fontSize: 14, lineHeight: 23, marginTop: 22, maxWidth: 290 },
  button: { backgroundColor: '#FFFFFF', paddingVertical: 17, paddingHorizontal: 24, marginTop: 30 },
  buttonText: { color: '#080808', fontSize: 11, fontWeight: '900', letterSpacing: 1.5 },
  bottom: { alignItems: 'center', gap: 10 },
  footer: { color: '#777777', fontSize: 9, letterSpacing: 4, textAlign: 'center' },
  edition: { color: '#555555', fontSize: 7, letterSpacing: 1.5, textAlign: 'center' },
});
