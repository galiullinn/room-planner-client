import { create, type StateCreator } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Theme } from "./theme.types";

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
};

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;

  root.classList.add("no-transition");
  root.dataset.theme = theme;

  requestAnimationFrame(() => {
    root.classList.remove("no-transition");
  });
};

const themeStore: StateCreator<ThemeState> = (set, get) => ({
  theme: "light",
  toggleTheme: () => {
    const nextTheme: Theme = get().theme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
    set({ theme: nextTheme });
  },
});

const useThemeStore = create<ThemeState>()(
  persist(themeStore, {
    name: "theme-storage",
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => ({ theme: state.theme }),
    onRehydrateStorage: () => (state) => {
      if (state) applyTheme(state.theme);
    },
  }),
);

export const useTheme = () => useThemeStore((state) => state.theme);
export const toggleTheme = () => useThemeStore.getState().toggleTheme();