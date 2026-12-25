import { create, type StateCreator } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { ViewMode } from "./scene.types";

interface SceneState {
  viewMode: ViewMode;
  gridVisibility: boolean;
  toggleViewMode: () => void;
  toggleGridVisibility: () => void;
};

const sceneStore: StateCreator<SceneState> = (set, get) => ({
  viewMode: "3d",
  gridVisibility: true,
  toggleViewMode: () => {
    set({ viewMode: get().viewMode === "2d" ? "3d" : "2d" });
  },
  toggleGridVisibility: () => {
    set({ gridVisibility: !get().gridVisibility });
  },
});

const useSceneStore = create<SceneState>()(
  persist(sceneStore, {
    name: "scene-storage",
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => ({ 
      viewMode: state.viewMode,
      gridVisibility: state.gridVisibility,
    }),
  }),
);

export const useViewMode = () => useSceneStore((state) => state.viewMode);
export const useGridVisibility = () => useSceneStore((state) => state.gridVisibility);
export const toggleViewMode = () => useSceneStore.getState().toggleViewMode();
export const toggleGridVisibility = () => useSceneStore.getState().toggleGridVisibility();