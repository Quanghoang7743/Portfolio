
import { create } from "zustand";

export const enum CV_ACTIONS {
   SELECT_CV = "SELECT_CV",
}

interface CVFilterState {
    selected: { [key: string]: any } | null; // Hoặc thay 'any' bằng kiểu cụ thể
    action: CV_ACTIONS | null;
    isLoading: boolean;
    setSelected: (cv: { [key: string]: any }) => void;
    setAction: (value: CV_ACTIONS) => void;
    setIsLoading: (value: boolean) => void;
    requestAction: (action: CV_ACTIONS, cv: { [key: string]: any }) => void;
    clear: () => void;
}

const useCVSelectedStore = create<CVFilterState>((set, get) => ({
    isLoading: false,
    setIsLoading: (value) => set({ isLoading: value }),
    selected: null,
    setSelected: (value: { [key: string]: any }) => set(() => ({ selected: value })),
    action: null,
    setAction: (value: CV_ACTIONS) => set(() => ({ action: value })),
    requestAction: (action: CV_ACTIONS, cv: { [key: string]: any }) => {
        set(() => ({ selected: cv }));
        set(() => ({ action: action }));
    },
    clear: () => {
        set(() => ({ selected: null }));
        set(() => ({ action: null }));
    },
}));

export default useCVSelectedStore;