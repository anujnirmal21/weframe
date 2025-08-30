import { create } from "zustand";

interface UploadState {
  isChecked: boolean;
  searchTerm: string;
  setChecked: () => void;
  setSearchTerm: (val: string) => void;
}

const useUploadStore = create<UploadState>((set, get) => ({
  isChecked: false,
  searchTerm: "",
  setChecked: () => set({ isChecked: !get().isChecked }),
  setSearchTerm: (val: string) => set({ searchTerm: val }),
}));

export default useUploadStore;
