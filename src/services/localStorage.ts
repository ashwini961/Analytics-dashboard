import type { PortfolioHolding } from "@/types/portfolio";

const STORAGE_KEY = "crypto_portfolio_holdings";
const WATCHLIST_KEY = "crypto_watchlist";

export function loadHoldings(): PortfolioHolding[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveHoldings(holdings: PortfolioHolding[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(holdings));
}

export function loadWatchlist(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(WATCHLIST_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveWatchlist(ids: string[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(WATCHLIST_KEY, JSON.stringify(ids));
}
