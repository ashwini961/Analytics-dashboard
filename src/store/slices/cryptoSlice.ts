import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CryptoCoin, CoinDetail, SortOption } from "@/types/crypto";
import { ITEMS_PER_PAGE } from "@/utils/constants";

interface CryptoState {
  coins: CryptoCoin[];
  selectedCoin: CoinDetail | null;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  sortBy: SortOption;
  currentPage: number;
  itemsPerPage: number;
}

const initialState: CryptoState = {
  coins: [],
  selectedCoin: null,
  loading: false,
  error: null,
  searchQuery: "",
  sortBy: "market_cap_desc",
  currentPage: 1,
  itemsPerPage: ITEMS_PER_PAGE,
};

const cryptoSlice = createSlice({
  name: "crypto",
  initialState,
  reducers: {
    setCoins(state, action: PayloadAction<CryptoCoin[]>) {
      state.coins = action.payload;
      state.loading = false;
      state.error = null;
    },
    setSelectedCoin(state, action: PayloadAction<CoinDetail | null>) {
      state.selectedCoin = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
      state.loading = false;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setSortBy(state, action: PayloadAction<SortOption>) {
      state.sortBy = action.payload;
    },
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
  },
});

export const { setCoins, setSelectedCoin, setLoading, setError, setSearchQuery, setSortBy, setCurrentPage } = cryptoSlice.actions;
export default cryptoSlice.reducer;
