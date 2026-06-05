import type { CryptoCoin, SortOption } from "@/types/crypto";

export function sortCoins(coins: CryptoCoin[], sortBy: SortOption): CryptoCoin[] {
  const sorted = [...coins];
  switch (sortBy) {
    case "market_cap_desc":
      return sorted.sort((a, b) => b.market_cap - a.market_cap);
    case "market_cap_asc":
      return sorted.sort((a, b) => a.market_cap - b.market_cap);
    case "price_desc":
      return sorted.sort((a, b) => b.current_price - a.current_price);
    case "price_asc":
      return sorted.sort((a, b) => a.current_price - b.current_price);
    case "change_desc":
      return sorted.sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h);
    case "change_asc":
      return sorted.sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h);
    default:
      return sorted;
  }
}

export function filterCoins(coins: CryptoCoin[], query: string): CryptoCoin[] {
  if (!query.trim()) return coins;
  const q = query.toLowerCase();
  return coins.filter(
    (c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q)
  );
}

export function paginateCoins(coins: CryptoCoin[], page: number, perPage: number): CryptoCoin[] {
  const start = (page - 1) * perPage;
  return coins.slice(start, start + perPage);
}

export function getTopGainers(coins: CryptoCoin[], count = 5): CryptoCoin[] {
  return [...coins]
    .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
    .slice(0, count);
}

export function getTopLosers(coins: CryptoCoin[], count = 5): CryptoCoin[] {
  return [...coins]
    .sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h)
    .slice(0, count);
}
