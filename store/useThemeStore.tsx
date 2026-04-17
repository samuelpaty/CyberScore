"use client";

import { create } from "zustand";

type ThemeState = {
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (val: boolean) => void;
};

export const useThemeStore = create<ThemeState>((set) => ({
  isDark: false,

  toggleTheme: () =>
    set((state) => {
      const newTheme = !state.isDark;

      if (newTheme) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }

      return { isDark: newTheme };
    }),

  setTheme: (val) => {
    if (val) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }

    set({ isDark: val });
  },
}));