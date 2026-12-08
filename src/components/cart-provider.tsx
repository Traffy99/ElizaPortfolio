"use client";

import { createContext, useContext, useEffect, useState } from "react";

const KEY = "es-basket";

type CartValue = {
  ids: string[];
  add: (id: string) => void;
  remove: (id: string) => void;
  has: (id: string) => boolean;
};

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setIds(saved.filter((id) => typeof id === "string"));
    } catch {
      setIds([]);
    }
  }, []);

  function write(next: string[]) {
    setIds(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  const value: CartValue = {
    ids,
    has: (id) => ids.includes(id),
    add: (id) => {
      if (ids.includes(id)) return;
      write([...ids, id]);
    },
    remove: (id) => write(ids.filter((item) => item !== id)),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const value = useContext(CartContext);
  if (!value) throw new Error("Cart is missing");
  return value;
}
