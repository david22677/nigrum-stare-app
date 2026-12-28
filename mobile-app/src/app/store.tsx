import { ScrollView, StyleSheet, Text, View } from 'react-native';

const products = [
  { name: 'SIGNATURE T-SHIRT', price: '$140', type: 'T-SHIRTS' },
  { name: 'CLASSIC HOODIE', price: '$220', type: 'HOODIES' },
  { name: 'SWEATSHIRT & SHORTS SET', price: '$195', type: 'SETS' },
  { name: 'PRO HEAVYWEIGHT HOODIE', price: '$235', type: 'HOODIES' },
  { name: 'ITALIAN PANTS', price: 'COMING SOON', type: 'BOTTOMS' },
  { name: 'CLASSIC KAFTAN', price: 'COMING SOON', type: 'CLOTHING' },
];

export default function StoreScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.brand}>NIGRUM STARE</Text>
      <Text style={styles.tagline}>WEAR YOUR EDGE</Text>
      <View style={styles.headingBlock}>
        <Text style={styles.eyebrow}>THE COLLECTION</Text>
        <Text style={styles.heading}>SHOP ALL.</Text>
        <Text style={styles.copy}>Considered pieces. Distinct presence. Made to stand apart.</Text>
      </View>
      <View style={styles.grid}>
        {products.map((product) => (
          <View key={product.name} style={styles.card}>
            <View style={styles.imagePlaceholder}>
              <Text style={styles.placeholderMark}>NS</Text>
              <Text style={styles.placeholderText}>NIGRUM STARE</Text>
            </View>
            <Text style={styles.type}>{product.type}</Text>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.price}>{product.price}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.note}>MORE PIECES. MORE EDGE. COMING SOON.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#080808' },
  content: { paddingHorizontal: 20, paddingTop: 65, paddingBottom: 40 },
  brand: { color: '#FFFFFF', fontSize: 20, fontWeight: '900', letterSpacing: 4, textAlign: 'center' },
  tagline: { color: '#888888', fontSize: 9, letterSpacing: 4, textAlign: 'center', marginTop: 8 },
  headingBlock: { marginTop: 55, marginBottom: 25 },
  eyebrow: { color: '#888888', fontSize: 10, letterSpacing: 3, marginBottom: 10 },
  heading: { color: '#FFFFFF', fontSize: 38, fontWeight: '900', letterSpacing: -1 },
  copy: { color: '#999999', fontSize: 13, lineHeight: 21, marginTop: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', marginBottom: 25 },
  imagePlaceholder: { height: 190, backgroundColor: '#171717', borderWidth: 1, borderColor: '#292929', alignItems: 'center', justifyContent: 'center' },
  placeholderMark: { color: '#F4F4F4', fontSize: 43, fontWeight: '900', letterSpacing: -3 },
  placeholderText: { color: '#777777', fontSize: 7, letterSpacing: 2, marginTop: 5 },
  type: { color: '#777777', fontSize: 8, letterSpacing: 2, marginTop: 11 },
  productName: { color: '#FFFFFF', fontSize: 11, fontWeight: '700', letterSpacing: 1, marginTop: 5 },
  price: { color: '#BBBBBB', fontSize: 11, marginTop: 7 },
  note: { color: '#777777', textAlign: 'center', fontSize: 9, letterSpacing: 2, marginTop: 10 },
});