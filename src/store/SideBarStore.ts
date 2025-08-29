import { SideBarOption } from "@/types/types";
import { create } from "zustand";

interface SideBarState {
  currOption: SideBarOption;
  setOption: (option: SideBarOption) => void;
}

const useSideBarStore = create<SideBarState>((set) => ({
  currOption: "Home", //default will be home
  setOption: (option) => set({ currOption: option }),
}));

export default useSideBarStore;
