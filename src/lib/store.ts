import { create } from "zustand";
import { persist } from "zustand/middleware";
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

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      orders: [],
      products: INITIAL_PRODUCTS,

      setProducts: (products) => set({ products }),

      addOrder: (o) => {
        const order: Order = {
          ...o,
          id: Math.random().toString(36).slice(2, 9).toUpperCase(),
          status: "pending",
          createdAt: Date.now(),
        };
        set((state) => ({ orders: [order, ...state.orders] }));
        return order;
      },

      setOrderStatus: (id, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === id ? { ...o, status } : o
          ),
        })),

      toggleStock: (id) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, inStock: !p.inStock } : p
          ),
        })),
    }),
    {
      name: "ktp-craft-store",
      // Only persist orders — products reload from INITIAL_PRODUCTS on refresh
      partialize: (state) => ({ orders: state.orders }),
    }
  )
);