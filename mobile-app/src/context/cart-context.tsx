import React, { createContext, useContext, useMemo, useState } from 'react';

export type CartItem = { id: string; name: string; price: number; size: string; quantity: number };
type CartValue = {
 items: CartItem[];
 addItem: (item: Omit<CartItem, 'quantity'>) => void;
 removeItem: (id: string, size: string) => void;
 changeQuantity: (id: string, size: string, change: number) => void;
 clearCart: () => void;
 total: number;
};
const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
 const [items, setItems] = useState<CartItem[]>([]);
 const value = useMemo(() => ({
  items,
  addItem: (item: Omit<CartItem, 'quantity'>) => setItems(old => {
   const found = old.find(x => x.id === item.id && x.size === item.size);
   return found
    ? old.map(x => x.id === item.id && x.size === item.size ? { ...x, quantity: x.quantity + 1 } : x)
    : [...old, { ...item, quantity: 1 }];
  }),
  removeItem: (id: string, size: string) => setItems(old => old.filter(x => !(x.id === id && x.size === size))),
  changeQuantity: (id: string, size: string, change: number) => setItems(old =>
   old.flatMap(x => {
    if (x.id !== id || x.size !== size) return [x];
    const quantity = x.quantity + change;
    return quantity > 0 ? [{ ...x, quantity }] : [];
   })
  ),
  clearCart: () => setItems([]),
  total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
 }), [items]);
 return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
 const value = useContext(CartContext);
 if (!value) throw new Error('useCart must be inside CartProvider');
 return value;
}
