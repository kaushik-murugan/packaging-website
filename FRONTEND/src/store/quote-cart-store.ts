"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { QuoteCartItem } from "@/types";

interface QuoteCartState {
  items: QuoteCartItem[];
  addItem: (item: QuoteCartItem) => void;
  removeItem: (localId: string) => void;
  updateQuantity: (localId: string, quantity: number) => void;
  clearCart: () => void;
}

export const useQuoteCartStore = create<QuoteCartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => ({
          items: [...state.items, item],
        })),
      removeItem: (localId) =>
        set((state) => ({
          items: state.items.filter((item) => item.localId !== localId),
        })),
      updateQuantity: (localId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.localId === localId ? { ...item, quantity } : item
          ),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "unique-printers-quote-cart",
    }
  )
);
