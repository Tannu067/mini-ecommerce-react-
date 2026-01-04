import { createContext, useContext, useMemo, useState, useEffect } from 'react';

const CartContext = createContext();

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}

const CART_KEY = 'mini-ecommerce-cart';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem(CART_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

const addItem = (product) => {
  setItems((prev) => {
    const existing = prev.find(i => i.id === product.id);
    if (existing) {
      const newQty = Math.min(existing.quantity + 1, product.stock);
      return prev.map(i =>
        i.id === product.id ? { ...i, quantity: newQty } : i
      );
    }
    return [...prev, { ...product, quantity: 1 }];
  });
};

  const removeItem = (productId) => {
    setItems(prev => prev.filter(i => i.id !== productId));
  };

const updateQuantity = (productId, quantity, stock) => {
  const safeQty = Math.max(1, Math.min(quantity, stock));
  setItems(prev =>
    prev.map(i =>
      i.id === productId ? { ...i, quantity: safeQty } : i
    )
  );
};

  const clearCart = () => setItems([]);

  const { totalItems, totalPrice } = useMemo(() => {
    let count = 0;
    let price = 0;
    for (const item of items) {
      count += item.quantity;
      price += item.quantity * item.price;
    }
    return { totalItems: count, totalPrice: price };
  }, [items]);

  const value = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
