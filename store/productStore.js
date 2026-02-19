import { create } from "zustand";
import axios from "@/utils/axiosInstance";

export const useProductStore = create((set) => ({
  products: [],
  categories: [],

  fetchProducts: async (skip = 0, search = "") => {
    const url = search
      ? `/products/search?q=${search}`
      : `/products?limit=10&skip=${skip}`;

    const res = await axios.get(url);
    set({ products: res.data.products });
  },

  fetchCategories: async () => {
    const res = await axios.get("/products/categories");
    set({ categories: res.data });
  },
}));
