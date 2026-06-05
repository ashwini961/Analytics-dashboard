import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PortfolioHolding } from "@/types/portfolio";
import { loadHoldings, saveHoldings } from "@/services/localStorage";

interface PortfolioState {
  holdings: PortfolioHolding[];
}

const initialState: PortfolioState = {
  holdings: loadHoldings(),
};

const portfolioSlice = createSlice({
  name: "portfolio",
  initialState,
  reducers: {
    addHolding(state, action: PayloadAction<PortfolioHolding>) {
      state.holdings.push(action.payload);
      saveHoldings(state.holdings);
    },
    removeHolding(state, action: PayloadAction<string>) {
      state.holdings = state.holdings.filter((h) => h.id !== action.payload);
      saveHoldings(state.holdings);
    },
    updateHolding(state, action: PayloadAction<PortfolioHolding>) {
      const index = state.holdings.findIndex((h) => h.id === action.payload.id);
      if (index !== -1) {
        state.holdings[index] = action.payload;
        saveHoldings(state.holdings);
      }
    },
    clearHoldings(state) {
      state.holdings = [];
      saveHoldings([]);
    },
  },
});

export const { addHolding, removeHolding, updateHolding, clearHoldings } = portfolioSlice.actions;
export default portfolioSlice.reducer;
