
import { Tabs } from 'expo-router';
import { Text } from 'react-native';

const icons: Record<string, string> = {
  index: '⌂',
  store: '▤',
  categories: '◇',
  cart: '□',
  profile: '○',
};

export default function AppTabs() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#777777',
        tabBarStyle: {
          backgroundColor: '#080808',
          borderTopColor: '#222222',
          height: 65,
          paddingBottom: 8,
          paddingTop: 7,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          letterSpacing: 1,
        },
        tabBarIcon: ({ color, size }) => (
          <Text style={{ color, fontSize: size + 5 }}>
            {icons[route.name]}
          </Text>
        ),
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="store" options={{ title: 'Store' }} />
      <Tabs.Screen name="categories" options={{ title: 'Categories' }} />
      <Tabs.Screen name="cart" options={{ title: 'Cart' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
