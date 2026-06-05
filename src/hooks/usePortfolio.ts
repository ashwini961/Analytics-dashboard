import { useMemo } from "react";
import { useAppSelector } from "@/store/hooks";
import type { PortfolioSummary } from "@/types/portfolio";
import type { CryptoCoin } from "@/types/crypto";

export function usePortfolioSummary(coins: CryptoCoin[]): PortfolioSummary {
  const holdings = useAppSelector((state) => state.portfolio.holdings);

  return useMemo(() => {
    let totalValue = 0;
    let totalInvestment = 0;

    holdings.forEach((holding) => {
      const coin = coins.find((c) => c.id === holding.coinId);
      const currentPrice = coin?.current_price ?? holding.purchasePrice;
      totalValue += currentPrice * holding.quantity;
      totalInvestment += holding.purchasePrice * holding.quantity;
    });

    const totalProfitLoss = totalValue - totalInvestment;
    const profitLossPercentage = totalInvestment > 0 ? (totalProfitLoss / totalInvestment) * 100 : 0;

    return { totalValue, totalInvestment, totalProfitLoss, profitLossPercentage };
  }, [holdings, coins]);
}
