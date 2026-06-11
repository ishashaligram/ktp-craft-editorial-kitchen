import { create } from "zustand";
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
  inspirationImage?: string;
  status: OrderStatus;
  createdAt: number;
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

interface StoreState {
  orders: Order[];
  products: Product[];

  setProducts: (products: Product[]) => void;
  addOrder: (o: Omit<Order, "id" | "status" | "createdAt">) => Order;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  toggleStock: (id: string) => void;
}

// Safe localStorage helpers — won't crash if storage is blocked
const STORAGE_KEY = "ktp-craft-orders";

function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveOrders(orders: Order[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Storage blocked or full — silently ignore, orders still work in memory
  }
}

export const useStore = create<StoreState>((set) => ({
  orders: loadOrders(),
  products: INITIAL_PRODUCTS,

  setProducts: (products) => set({ products }),

  addOrder: (o) => {
    const order: Order = {
      ...o,
      id: Math.random().toString(36).slice(2, 9).toUpperCase(),
      status: "pending",
      createdAt: Date.now(),
    };
    set((state) => {
      const orders = [order, ...state.orders];
      saveOrders(orders);
      return { orders };
    });
    return order;
  },

  setOrderStatus: (id, status) =>
    set((state) => {
      const orders = state.orders.map((o) =>
        o.id === id ? { ...o, status } : o
      );
      saveOrders(orders);
      return { orders };
    }),

  toggleStock: (id) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, inStock: !p.inStock } : p
      ),
    })),
}));