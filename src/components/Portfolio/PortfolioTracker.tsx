"use client";

import { memo, useState, useCallback } from "react";
import Image from "next/image";
import { Trash2, TrendingUp, TrendingDown } from "lucide-react";
import type { PortfolioHolding } from "@/types/portfolio";
import type { CryptoCoin } from "@/types/crypto";
import Card from "@/components/UI/Card";
import Button from "@/components/UI/Button";
import Badge from "@/components/UI/Badge";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { removeHolding } from "@/store/slices/portfolioSlice";
import { formatPrice, formatPercentage } from "@/utils/formatters";
import { usePortfolioSummary } from "@/hooks/usePortfolio";
import AddHoldingForm from "./AddHoldingForm";
import PortfolioPieChart from "@/components/Charts/PortfolioPieChart";

interface PortfolioTrackerProps {
  coins: CryptoCoin[];
}

const HoldingItem = memo(function HoldingItem({
  holding,
  currentPrice,
}: {
  holding: PortfolioHolding;
  currentPrice: number;
}) {
  const dispatch = useAppDispatch();
  const value = currentPrice * holding.quantity;
  const investment = holding.purchasePrice * holding.quantity;
  const profitLoss = value - investment;
  const profitLossPct = investment > 0 ? (profitLoss / investment) * 100 : 0;
  const isPositive = profitLoss >= 0;

  return (
    <div className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-700/50">
      <div className="flex items-center gap-3">
        <Image
          src={holding.coinImage}
          alt={holding.coinName}
          width={32}
          height={32}
          className="rounded-full"
        />
        <div>
          <p className="font-medium text-gray-900 dark:text-gray-100">
            {holding.coinName}
          </p>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {holding.quantity} {holding.coinSymbol.toUpperCase()}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {formatPrice(value)}
          </p>
          <span className="flex items-center gap-1 text-xs">
            {isPositive ? (
              <TrendingUp className="h-3 w-3 text-green-500" />
            ) : (
              <TrendingDown className="h-3 w-3 text-red-500" />
            )}
            <span className={isPositive ? "text-green-500" : "text-red-500"}>
              {formatPercentage(profitLossPct)}
            </span>
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => dispatch(removeHolding(holding.id))}
        >
          <Trash2 className="h-4 w-4 text-red-500" />
        </Button>
      </div>
    </div>
  );
});

const PortfolioTracker = memo(function PortfolioTracker({ coins }: PortfolioTrackerProps) {
  const holdings = useAppSelector((state) => state.portfolio.holdings);
  const summary = usePortfolioSummary(coins);
  const [showForm, setShowForm] = useState(false);

  const getCurrentPrice = useCallback(
    (coinId: string) => {
      return coins.find((c) => c.id === coinId)?.current_price ?? 0;
    },
    [coins]
  );

  return (
    <div className="space-y-6">
      <Card>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Portfolio Tracker
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Track your cryptocurrency investments
            </p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel" : "Add Holding"}
          </Button>
        </div>

        {showForm && (
          <div className="mb-6">
            <AddHoldingForm coins={coins} onClose={() => setShowForm(false)} />
          </div>
        )}

        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-lg bg-blue-50 p-3 dark:bg-blue-900/20">
            <p className="text-xs text-blue-600 dark:text-blue-400">Total Value</p>
            <p className="text-lg font-bold text-blue-700 dark:text-blue-300">
              {formatPrice(summary.totalValue)}
            </p>
          </div>
          <div className="rounded-lg bg-gray-50 p-3 dark:bg-gray-700/50">
            <p className="text-xs text-gray-600 dark:text-gray-400">Investment</p>
            <p className="text-lg font-bold text-gray-700 dark:text-gray-300">
              {formatPrice(summary.totalInvestment)}
            </p>
          </div>
          <div className="rounded-lg bg-purple-50 p-3 dark:bg-purple-900/20">
            <p className="text-xs text-purple-600 dark:text-purple-400">P&L</p>
            <p
              className={`text-lg font-bold ${
                summary.totalProfitLoss >= 0
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }`}
            >
              {formatPrice(summary.totalProfitLoss)}
            </p>
          </div>
          <div className="rounded-lg bg-orange-50 p-3 dark:bg-orange-900/20">
            <p className="text-xs text-orange-600 dark:text-orange-400">P&L %</p>
            <p
              className={`text-lg font-bold ${
                summary.profitLossPercentage >= 0
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }`}
            >
              {formatPercentage(summary.profitLossPercentage)}
            </p>
          </div>
        </div>

        {holdings.length === 0 ? (
          <div className="py-8 text-center text-gray-400 dark:text-gray-500">
            No holdings yet. Click &quot;Add Holding&quot; to start tracking your portfolio.
          </div>
        ) : (
          <div className="space-y-2">
            {holdings.map((h) => (
              <HoldingItem
                key={h.id}
                holding={h}
                currentPrice={getCurrentPrice(h.coinId)}
              />
            ))}
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PortfolioPieChart holdings={holdings} coins={coins} />
        <Card>
          <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
            Performance Summary
          </h3>
          <div className="space-y-3">
            {holdings.map((h) => {
              const price = getCurrentPrice(h.coinId);
              const value = price * h.quantity;
              const inv = h.purchasePrice * h.quantity;
              const pct = inv > 0 ? ((value - inv) / inv) * 100 : 0;
              return (
                <div key={h.id} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {h.coinName}
                  </span>
                  <Badge variant={pct >= 0 ? "success" : "danger"}>
                    {formatPercentage(pct)}
                  </Badge>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
});

export default PortfolioTracker;
