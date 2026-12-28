import React, { createContext, useContext, useMemo, useState } from 'react';

export type Favourite = { id: string; name: string; price: number; type: string };
type WishlistValue = { favourites: Favourite[]; toggleFavourite: (item: Favourite) => void; isFavourite: (id: string) => boolean };
const WishlistContext = createContext<WishlistValue | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
 const [favourites, setFavourites] = useState<Favourite[]>([]);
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