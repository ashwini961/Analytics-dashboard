import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { loadWatchlist, saveWatchlist } from "@/services/localStorage";

function loadDarkMode(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("darkMode") === "true";
}

function saveDarkMode(value: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("darkMode", String(value));
}

interface UIState {
  darkMode: boolean;
  sidebarOpen: boolean;
  watchlist: string[];
}

const initialState: UIState = {
  darkMode: loadDarkMode(),
  sidebarOpen: false,
  watchlist: loadWatchlist(),
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
      saveDarkMode(state.darkMode);
    },
    setSidebarOpen(state, action: PayloadAction<boolean>) {
      state.sidebarOpen = action.payload;
    },
    toggleWatchlist(state, action: PayloadAction<string>) {
      const index = state.watchlist.indexOf(action.payload);
      if (index === -1) {
        state.watchlist.push(action.payload);
      } else {
        state.watchlist.splice(index, 1);
      }
      saveWatchlist(state.watchlist);
    },
    removeFromWatchlist(state, action: PayloadAction<string>) {
      state.watchlist = state.watchlist.filter((id) => id !== action.payload);
      saveWatchlist(state.watchlist);
    },
  },
});

export const { toggleDarkMode, setSidebarOpen, toggleWatchlist, removeFromWatchlist } = uiSlice.actions;
export default uiSlice.reducer;
