import { ScrollView, StyleSheet, Text, View } from 'react-native';

const categories = [
  { number: '01', name: 'T-SHIRTS', detail: 'Everyday essentials, elevated.' },
  { number: '02', name: 'HOODIES', detail: 'Heavyweight layers with presence.' },
  { number: '03', name: 'SWEATSHIRTS & SETS', detail: 'A complete point of view.' },
  { number: '04', name: 'ITALIAN PANTS', detail: 'Clean lines. Relaxed structure.' },
  { number: '05', name: 'SHIRTS', detail: 'Sharp staples for every setting.' },
  { number: '06', name: 'KAFTANS', detail: 'Ease, shape and distinction.' },
  { number: '07', name: 'CAPS & HEADWEAR', detail: 'The finishing detail.' },
];

export default function CategoriesScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.brand}>NIGRUM STARE</Text>
      <Text style={styles.tagline}>WEAR YOUR EDGE</Text>
      <View style={styles.headingBlock}>
        <Text style={styles.eyebrow}>FIND YOUR FORM</Text>
        <Text style={styles.heading}>CATEGORIES.</Text>
      </View>
      {categories.map((category) => (
        <View key={category.number} style={styles.category}>
          <Text style={styles.number}>{category.number}</Text>
          <View style={styles.categoryText}>
            <Text style={styles.name}>{category.name}</Text>
            <Text style={styles.detail}>{category.detail}</Text>
          </View>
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
  headingBlock: { marginTop: 58, marginBottom: 25 },
  eyebrow: { color: '#888888', fontSize: 10, letterSpacing: 3, marginBottom: 10 },
  heading: { color: '#FFFFFF', fontSize: 34, fontWeight: '900', letterSpacing: -1 },
  category: { minHeight: 82, borderTopWidth: 1, borderTopColor: '#292929', flexDirection: 'row', alignItems: 'center', paddingVertical: 17 },
  number: { color: '#777777', fontSize: 10, width: 35 },
  categoryText: { flex: 1 },
  name: { color: '#FFFFFF', fontSize: 14, fontWeight: '800', letterSpacing: 1.5 },
  detail: { color: '#888888', fontSize: 11, marginTop: 6 },
  arrow: { color: '#FFFFFF', fontSize: 19, marginLeft: 12 },
});