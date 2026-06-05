import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { toggleWatchlist } from "@/store/slices/uiSlice";

export function useWatchlist() {
  const dispatch = useAppDispatch();
  const watchlist = useAppSelector((state) => state.ui.watchlist);

  const isInWatchlist = (coinId: string) => watchlist.includes(coinId);
  const toggle = (coinId: string) => dispatch(toggleWatchlist(coinId));

  return { watchlist, isInWatchlist, toggle };
}
