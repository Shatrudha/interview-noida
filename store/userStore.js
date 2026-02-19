import { create } from "zustand";
import axios from "@/utils/axiosInstance";

export const useUserStore = create((set) => ({
  users: [],
  total: 0,

  fetchUsers: async (skip = 0, search = "") => {
    const url = search
      ? `/users/search?q=${search}`
      : `/users?limit=10&skip=${skip}`;

    const res = await axios.get(url);

    set({
      users: res.data.users,
      total: res.data.total,
    });
  },
}));
