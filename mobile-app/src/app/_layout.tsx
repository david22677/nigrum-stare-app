import { DarkTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { AppearanceProvider } from '@/context/appearance-context';
import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import { AuthProvider } from '@/context/auth-context';
import { CartProvider } from '@/context/cart-context';
import { WishlistProvider } from '@/context/wishlist-context';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
 return (
  <ThemeProvider value={DarkTheme}>
   <AppearanceProvider>
    <AuthProvider>
     <CartProvider>
      <WishlistProvider>
       <AnimatedSplashOverlay />
       <AppTabs />
      </WishlistProvider>
     </CartProvider>
    </AuthProvider>
   </AppearanceProvider>
  </ThemeProvider>
 );
}
