import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Favourite = { id: string; name: string; price: number; type: string };
type WishlistValue = { favourites: Favourite[]; toggleFavourite: (item: Favourite) => void; isFavourite: (id: string) => boolean };
const WishlistContext = createContext<WishlistValue | null>(null);
const STORAGE_KEY = '@nigrum_stare_wishlist';

export function WishlistProvider({ children }: { children: React.ReactNode }) {
 const [favourites, setFavourites] = useState<Favourite[]>([]);
 const [hydrated, setHydrated] = useState(false);

 useEffect(() => {
  let active = true;
  AsyncStorage.getItem(STORAGE_KEY)
   .then(saved => {
    if (!active || !saved) return;
    const parsed: unknown = JSON.parse(saved);
    if (Array.isArray(parsed)) setFavourites(parsed as Favourite[]);
   })
   .catch(() => {})
   .finally(() => { if (active) setHydrated(true); });
  return () => { active = false; };
 }, []);

 useEffect(() => {
  if (!hydrated) return;
  AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(favourites)).catch(() => {});
 }, [favourites, hydrated]);

 const value = useMemo(() => ({
  favourites,
  toggleFavourite: (item: Favourite) => setFavourites(old => old.some(x => x.id === item.id) ? old.filter(x => x.id !== item.id) : [...old, item]),
  isFavourite: (id: string) => favourites.some(x => x.id === id),
 }), [favourites]);
 return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}
export function useWishlist() {
 const value = useContext(WishlistContext);
 if (!value) throw new Error('useWishlist must be inside WishlistProvider');
 return value;
}