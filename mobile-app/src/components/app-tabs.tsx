import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useCart } from '@/context/cart-context';

const icons: Record<string, string> = { index: '⌂', store: '▣', search: '⌕', cart: '🛒' };

export default function AppTabs() {
  const { items } = useCart();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarShowLabel: false,
      tabBarActiveTintColor: '#001F18',
      tabBarInactiveTintColor: '#001F18',
      tabBarStyle: { position: 'absolute', left: 26, right: 26, bottom: 18, height: 68, borderRadius: 38, backgroundColor: '#07513F', borderTopWidth: 0, elevation: 0, paddingTop: 8, paddingBottom: 8 },
      tabBarIcon: ({ focused, color }) => <Text style={{ color, fontSize: 30, opacity: focused ? 1 : 0.72, backgroundColor: focused ? '#47796C' : 'transparent', overflow: 'hidden', borderRadius: 30, width: 58, height: 52, textAlign: 'center', textAlignVertical: 'center' }}>{icons[route.name]}</Text>,
    })}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="store" options={{ title: 'Shop' }} />
      <Tabs.Screen name="search" options={{ title: 'Search' }} />
      <Tabs.Screen name="cart" options={{ title: 'Cart', tabBarBadge: cartCount > 0 ? cartCount : undefined, tabBarBadgeStyle: { backgroundColor: '#FFFFFF', color: '#003126', fontSize: 9 } }} />
      <Tabs.Screen name="categories" options={{ href: null }} />
      <Tabs.Screen name="profile" options={{ href: null }} />
    </Tabs>
  );
}