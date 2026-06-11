// store.ts
console.log("STORE FILE LOADED");
import { useSyncExternalStore } from "react";
import { INITIAL_PRODUCTS } from "@/lib/products";

export type OrderStatus = "pending" | "baking" | "ready" | "rejected";

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  size: string;
  flavor: string;
  message: string;
  notes: string;
  pickupDate: string;
  pickupTime: string;
  inspirationName?: string;
  status: OrderStatus;
  createdAt: number;
  inspirationImage?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  inStock: boolean;
}

interface State {
  orders: Order[];
  products: Product[];
}

const listeners = new Set<() => void>();

let state: State = {
  orders: [],
  products: INITIAL_PRODUCTS, // ✅ FIX: always available
};

const notify = () => listeners.forEach((l) => l());

export const store = {
  getState: () => state,

  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  },

  setProducts: (products: Product[]) => {
    state = { ...state, products };
    notify();
  },

  addOrder: (o: Omit<Order, "id" | "status" | "createdAt">) => {
    const order: Order = {
      ...o,
      id: Math.random().toString(36).slice(2, 9).toUpperCase(),
      status: "pending",
      createdAt: Date.now(),
    };
    state = { ...state, orders: [order, ...state.orders] };
    notify();
    return order;
  },

  setOrderStatus: (id: string, status: OrderStatus) => {
    state = {
      ...state,
      orders: state.orders.map((o) =>
        o.id === id ? { ...o, status } : o
      ),
    };
    notify();
  },

  toggleStock: (id: string) => {
    state = {
      ...state,
      products: state.products.map((p) =>
        p.id === id ? { ...p, inStock: !p.inStock } : p
      ),
    };
    notify();
  },
};

export const useStore = <T,>(selector: (s: State) => T): T => {
  const getSnapshot = () => store.getState();

  return useSyncExternalStore(
    store.subscribe,
    () => selector(getSnapshot()),
    () => selector(getSnapshot())
  );
};