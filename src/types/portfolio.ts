export interface PortfolioHolding {
  id: string;
  coinId: string;
  coinName: string;
  coinSymbol: string;
  coinImage: string;
  quantity: number;
  purchasePrice: number;
}

export interface PortfolioState {
  holdings: PortfolioHolding[];
}

export interface PortfolioSummary {
  totalValue: number;
  totalInvestment: number;
  totalProfitLoss: number;
  profitLossPercentage: number;
}
