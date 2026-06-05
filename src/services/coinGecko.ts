import api from "./api";
import type { CryptoCoin, CoinDetail, MarketChart, TrendingCoin } from "@/types/crypto";
import { CURRENCY } from "@/utils/constants";

export async function fetchCoins(page = 1, perPage = 20): Promise<CryptoCoin[]> {
  const { data } = await api.get<CryptoCoin[]>("/coins/markets", {
    params: {
      vs_currency: CURRENCY,
      order: "market_cap_desc",
      per_page: perPage,
      page,
      sparkline: true,
      price_change_percentage: "7d",
    },
  });
  return data;
}

export async function fetchCoinDetail(id: string): Promise<CoinDetail> {
  const { data } = await api.get<CoinDetail>(`/coins/${id}`, {
    params: {
      localization: false,
      tickers: false,
      market_data: true,
      community_data: false,
      developer_data: false,
      sparkline: true,
    },
  });
  return data;
}

export async function fetchMarketChart(id: string, days: number): Promise<MarketChart> {
  const { data } = await api.get<MarketChart>(`/coins/${id}/market_chart`, {
    params: {
      vs_currency: CURRENCY,
      days,
    },
  });
  return data;
}

export async function fetchTrending(): Promise<TrendingCoin[]> {
  const { data } = await api.get<{ coins: TrendingCoin[] }>("/search/trending");
  return data.coins;
}

export async function fetchCoinsByIds(ids: string[]): Promise<CryptoCoin[]> {
  const { data } = await api.get<CryptoCoin[]>("/coins/markets", {
    params: {
      vs_currency: CURRENCY,
      ids: ids.join(","),
      order: "market_cap_desc",
      sparkline: false,
    },
  });
  return data;
}
