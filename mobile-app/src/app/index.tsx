
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.brand}>NIGRUM STARE</Text>
      <Text style={styles.tagline}>WEAR YOUR EDGE</Text>

      <View style={styles.hero}>
        <Text style={styles.welcome}>WELCOME TO</Text>
        <Text style={styles.title}>NIGRUM{"\n"}STARE.</Text>
        <Text style={styles.description}>
          Luxury streetwear forged from thread to edge.
          Clothing shaped by precision, individuality and edge.
        </Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>EXPLORE COLLECTION</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>BUILT FOR THE BOLD.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080808',
    paddingHorizontal: 25,
    paddingTop: 75,
    paddingBottom: 30,
    justifyContent: 'space-between',
  },
  brand: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 4,
    textAlign: 'center',
  },
  tagline: {
    color: '#999999',
    fontSize: 9,
    letterSpacing: 5,
    textAlign: 'center',
    marginTop: 9,
  },
  hero: {
    alignItems: 'flex-start',
  },
  welcome: {
    color: '#888888',
    fontSize: 12,
    letterSpacing: 5,
    marginBottom: 15,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 57,
    fontWeight: '900',
    lineHeight: 63,
    letterSpacing: -2,
  },
  description: {
    color: '#A0A0A0',
    fontSize: 14,
    lineHeight: 23,
    marginTop: 22,
    maxWidth: 290,
  },
  button: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 17,
    paddingHorizontal: 24,
    marginTop: 30,
  },
  buttonText: {
    color: '#080808',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },
  footer: {
    color: '#777777',
    fontSize: 9,
    letterSpacing: 4,
    textAlign: 'center',
  },
});
