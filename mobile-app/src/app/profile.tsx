import { ScrollView, StyleSheet, Text, View } from 'react-native';

const links = ['MY ORDERS', 'DELIVERY INFORMATION', 'SAVED ITEMS', 'HELP & SUPPORT'];

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.brand}>NIGRUM STARE</Text>
      <Text style={styles.tagline}>WEAR YOUR EDGE</Text>
      <View style={styles.headingBlock}>
        <Text style={styles.eyebrow}>YOUR SPACE</Text>
        <Text style={styles.heading}>ACCOUNT.</Text>
        <Text style={styles.copy}>Sign in to manage your orders and keep your details in one place.</Text>
      </View>
      <View style={styles.signIn}>
        <Text style={styles.signInTitle}>WELCOME BACK.</Text>
        <Text style={styles.signInCopy}>Account sign-in and registration will be connected in a later step.</Text>
        <View style={styles.button}><Text style={styles.buttonText}>SIGN IN — COMING SOON</Text></View>
      </View>
      <Text style={styles.sectionTitle}>ACCOUNT SERVICES</Text>
      {links.map((link) => (
        <View key={link} style={styles.link}>
          <Text style={styles.linkText}>{link}</Text>
          <Text style={styles.arrow}>↗</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#080808' },
  content: { paddingHorizontal: 22, paddingTop: 65, paddingBottom: 35 },
  brand: { color: '#FFFFFF', fontSize: 20, fontWeight: '900', letterSpacing: 4, textAlign: 'center' },
  tagline: { color: '#888888', fontSize: 9, letterSpacing: 4, textAlign: 'center', marginTop: 8 },
  headingBlock: { marginTop: 55, marginBottom: 25 },
  eyebrow: { color: '#888888', fontSize: 10, letterSpacing: 3, marginBottom: 10 },
  heading: { color: '#FFFFFF', fontSize: 36, fontWeight: '900' },
  copy: { color: '#999999', fontSize: 13, lineHeight: 21, marginTop: 10 },
  signIn: { borderWidth: 1, borderColor: '#333333', padding: 20, marginBottom: 35 },
  signInTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '900', letterSpacing: 2 },
  signInCopy: { color: '#999999', fontSize: 12, lineHeight: 19, marginTop: 9 },
  button: { backgroundColor: '#FFFFFF', padding: 14, alignItems: 'center', marginTop: 18 },
  buttonText: { color: '#080808', fontSize: 10, fontWeight: '900', letterSpacing: 1.5 },
  sectionTitle: { color: '#777777', fontSize: 9, letterSpacing: 2.5, marginBottom: 8 },
  link: { borderTopWidth: 1, borderTopColor: '#292929', minHeight: 55, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  linkText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  arrow: { color: '#999999', fontSize: 16 },
});