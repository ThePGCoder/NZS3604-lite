import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface StoreState {
  span: number;
  loadedDimension: number;
  loadingType: string;
  roofWeight: string;
  wallWeight: string;
  solution: JSX.Element[];
  setSpan: (value: number) => void;
  setLoadedDimension: (value: number) => void;
  setLoadingType: (value: string) => void;
  setRoofWeight: (value: string) => void;
  setWallWeight: (value: string) => void;
  setSolution: (value: JSX.Element[]) => void;
}

const useStore = create(
  persist<StoreState>(
    (set) => ({
      span: 0,
      loadedDimension: 0,
      loadingType: "",
      roofWeight: "Light Roof",
      wallWeight: "Light Wall",
      solution: [],
      setSpan: (value) => set({ span: value }),
      setLoadedDimension: (value) => set({ loadedDimension: value }),
      setLoadingType: (value) => set({ loadingType: value }),
      setRoofWeight: (value) => set({ roofWeight: value }),
      setWallWeight: (value) => set({ wallWeight: value }),
      setSolution: (value) => set({ solution: value }),
    }),
    {
      name: "app-storage", // Unique storage key
      storage: createJSONStorage(() => localStorage), // ✅ Proper LocalStorage handling
    }
  )
);

export default useStore;
