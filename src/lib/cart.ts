/**
 * Cart store — Delhi Wally
 *
 * Guest cart persisted in localStorage under GUEST_CART_KEY. The active store
 * is provided through CartStoreContext (see CartProvider in CartManager.tsx)
 * and read with useCartStore(selector).
 *
 * Security note: prices are stored from the official product catalog (products.ts).
 * The cart price is for DISPLAY only. The server re-validates at checkout.
 */

'use client';

import { createContext, useContext } from 'react';
import type { StoreApi } from 'zustand';
import { createStore } from 'zustand/vanilla';
import { useStore } from 'zustand/react';
import { persist, createJSONStorage } from 'zustand/middleware';

// ── Types ──────────────────────────────────────────────────────────────────

export interface CartItem {
  /** Unique key = productId + ':' + size, e.g. '1:100g' */
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  size: '50g' | '100g' | '200g';
  /** Price from official catalog at the moment item was added (INR) */
  unitPrice: number;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'key' | 'quantity'> & { quantity?: number }) => void;
  removeItem: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  increment: (key: string) => void;
  decrement: (key: string) => void;
  clearCart: () => void;
  totalCount: () => number;
  subtotal: () => number;
}

// ── Constants ──────────────────────────────────────────────────────────────

const MAX_QUANTITY = 99;

export const GUEST_CART_KEY = 'tt-cart:guest';

// ── Store factory ──────────────────────────────────────────────────────────

export function buildCartStore(storageKey: string): StoreApi<CartState> {
  return createStore<CartState>()(
    persist(
      (set, get) => ({
        items: [],

        addItem: (incoming) => {
          const key = `${incoming.productId}:${incoming.size}`;
          const qtyToAdd = Math.max(1, Math.min(incoming.quantity ?? 1, MAX_QUANTITY));
          set((state) => {
            const existing = state.items.find((i) => i.key === key);
            if (existing) {
              return {
                items: state.items.map((i) =>
                  i.key === key
                    ? { ...i, quantity: Math.min(i.quantity + qtyToAdd, MAX_QUANTITY) }
                    : i
                ),
              };
            }
            return { items: [...state.items, { ...incoming, key, quantity: qtyToAdd }] };
          });
        },

        removeItem: (key) =>
          set((state) => ({ items: state.items.filter((i) => i.key !== key) })),

        setQuantity: (key, quantity) => {
          if (quantity <= 0) { get().removeItem(key); return; }
          set((state) => ({
            items: state.items.map((i) =>
              i.key === key ? { ...i, quantity: Math.min(quantity, MAX_QUANTITY) } : i
            ),
          }));
        },

        increment: (key) =>
          set((state) => ({
            items: state.items.map((i) =>
              i.key === key ? { ...i, quantity: Math.min(i.quantity + 1, MAX_QUANTITY) } : i
            ),
          })),

        decrement: (key) => {
          const item = get().items.find((i) => i.key === key);
          if (!item) return;
          if (item.quantity <= 1) { get().removeItem(key); }
          else {
            set((state) => ({
              items: state.items.map((i) =>
                i.key === key ? { ...i, quantity: i.quantity - 1 } : i
              ),
            }));
          }
        },

        clearCart: () => set({ items: [] }),

        totalCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
        subtotal: () => get().items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
      }),
      {
        name: storageKey,
        storage: createJSONStorage(() => {
          if (typeof window === 'undefined') {
            return { getItem: () => null, setItem: () => {}, removeItem: () => {} };
          }
          return localStorage;
        }),
        partialize: (state) => ({ items: state.items }),
      }
    )
  );
}

// ── React context ──────────────────────────────────────────────────────────
//
// CartProvider always wraps the entire app tree before any consumer renders,
// so the null default is never actually accessed. We avoid calling
// buildCartStore() here because that would execute at module load time on
// the server, before localStorage exists.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CartStoreContext = createContext<StoreApi<CartState>>(null as any);

/**
 * Primary hook for all cart consumers.
 * Reads from whichever store is currently active in CartStoreContext.
 *
 * Usage (unchanged from before):
 *   const items = useCartStore((s) => s.items);
 *   const addItem = useCartStore((s) => s.addItem);
 */
export function useCartStore<T>(selector: (state: CartState) => T): T {
  const store = useContext(CartStoreContext);
  return useStore(store, selector);
}
