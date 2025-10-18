import { create } from "zustand";

export interface Product {
  title: string;
  id: number;
  thumbnail: string;
  price: number;
  category: string;
  description: string;
  quantity?: number;
}

interface ProductType {
  products: Product[];
  cart: Product[];
  getAll: () => Promise<void>;
  addToCart: (data: Product) => void;
  deleteCart: (id: number) => void;
  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  clearCart: () => void;
}

export const useProductStore = create<ProductType>((set, get) => ({
  products: [],
  cart: [],

  getAll: async () => {
    let res = await fetch("https://dummyjson.com/products");
    let data = await res.json();
    set({ products: [...data.products] });
  },

  addToCart: (data: Product) => {
    const currentCart = get().cart;
    const existing = currentCart.find((item) => item.id === data.id);

    if (existing) {
      const updatedCart = currentCart.map((item) =>
        item.id === data.id
          ? { ...item, quantity: (item.quantity ?? 1) + 1 }
          : item
      );
      set({ cart: updatedCart });
    } else {
      set({ cart: [...currentCart, { ...data, quantity: 1 }] });
    }
  },

  increaseQuantity: (id: number) => {
    const updatedCart = get().cart.map((item) =>
      item.id === id ? { ...item, quantity: (item.quantity ?? 1) + 1 } : item
    );
    set({ cart: updatedCart });
  },

  decreaseQuantity: (id: number) => {
    const updatedCart = get().cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max((item.quantity ?? 1) - 1, 1) }
          : item
      )
      .filter((item) => item.quantity && item.quantity > 0);
    set({ cart: updatedCart });
  },

  deleteCart: (id: number) => {
    const updateCart = get().cart.filter((item) => item.id !== id);
    set({ cart: updateCart });
  },

  clearCart: () => {
    set({ cart: [] });
  },
}));
