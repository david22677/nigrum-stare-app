import { StyleSheet, Text, View } from 'react-native';

export default function CartScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.brand}>NIGRUM STARE</Text>
      <Text style={styles.tagline}>WEAR YOUR EDGE</Text>
      <View style={styles.center}>
        <Text style={styles.eyebrow}>YOUR SELECTION</Text>
        <Text style={styles.heading}>THE CART.</Text>
        <View style={styles.emptyIcon}><Text style={styles.icon}>NS</Text></View>
        <Text style={styles.emptyTitle}>YOUR CART IS EMPTY.</Text>
        <Text style={styles.copy}>Your next favourite piece is waiting to be discovered.</Text>
      </View>
      <Text style={styles.footer}>BUILT FOR THE BOLD.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#080808', paddingHorizontal: 22, paddingTop: 65, paddingBottom: 28 },
  brand: { color: '#FFFFFF', fontSize: 20, fontWeight: '900', letterSpacing: 4, textAlign: 'center' },
  tagline: { color: '#888888', fontSize: 9, letterSpacing: 4, textAlign: 'center', marginTop: 8 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  eyebrow: { color: '#888888', fontSize: 10, letterSpacing: 3 },
  heading: { color: '#FFFFFF', fontSize: 35, fontWeight: '900', marginTop: 9 },
  emptyIcon: { width: 86, height: 86, borderWidth: 1, borderColor: '#444444', alignItems: 'center', justifyContent: 'center', marginTop: 35, marginBottom: 25 },
  icon: { color: '#FFFFFF', fontSize: 27, fontWeight: '900', letterSpacing: -2 },
  emptyTitle: { color: '#FFFFFF', fontSize: 13, fontWeight: '800', letterSpacing: 2 },
  copy: { color: '#888888', fontSize: 12, lineHeight: 20, textAlign: 'center', maxWidth: 260, marginTop: 12 },
  footer: { color: '#777777', fontSize: 9, letterSpacing: 4, textAlign: 'center' },
});