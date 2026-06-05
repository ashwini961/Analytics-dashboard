import { useQuery } from "@tanstack/react-query";
import { fetchCoins, fetchCoinDetail, fetchMarketChart, fetchTrending } from "@/services/coinGecko";
import { REFETCH_INTERVAL } from "@/utils/constants";

export function useCoins(page = 1) {
  return useQuery({
    queryKey: ["coins", page],
    queryFn: () => fetchCoins(page),
    refetchInterval: REFETCH_INTERVAL,
    staleTime: 30000,
  });
}

export function useCoinDetail(id: string) {
  return useQuery({
    queryKey: ["coinDetail", id],
    queryFn: () => fetchCoinDetail(id),
    enabled: !!id,
    staleTime: 60000,
  });
}

export function useMarketChart(id: string, days: number) {
  return useQuery({
    queryKey: ["marketChart", id, days],
    queryFn: () => fetchMarketChart(id, days),
    enabled: !!id,
    staleTime: 60000,
  });
}

export function useTrending() {
  return useQuery({
    queryKey: ["trending"],
    queryFn: fetchTrending,
    refetchInterval: REFETCH_INTERVAL,
    staleTime: 30000,
  });
}
