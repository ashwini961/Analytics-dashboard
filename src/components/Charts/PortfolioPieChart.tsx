"use client";

import { memo, useMemo } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import Card from "@/components/UI/Card";
import type { PortfolioHolding } from "@/types/portfolio";
import type { CryptoCoin } from "@/types/crypto";
import { PIE_CHART_COLORS } from "@/utils/constants";

interface PortfolioPieChartProps {
  holdings: PortfolioHolding[];
  coins: CryptoCoin[];
}

const PortfolioPieChart = memo(function PortfolioPieChart({
  holdings,
  coins,
}: PortfolioPieChartProps) {
  const chartData = useMemo(() => {
    if (holdings.length === 0) return [];

    const data = holdings
      .map((h) => {
        const coin = coins.find((c) => c.id === h.coinId);
        const value = (coin?.current_price ?? h.purchasePrice) * h.quantity;
        return {
          name: h.coinName,
          value,
        };
      })
      .filter((d) => d.value > 0)
      .sort((a, b) => b.value - a.value);

    return data;
  }, [holdings, coins]);

  if (holdings.length === 0) {
    return (
      <Card>
        <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
          Portfolio Distribution
        </h3>
        <div className="flex h-48 items-center justify-center text-gray-400 dark:text-gray-500">
          Add holdings to see portfolio distribution
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
        Portfolio Distribution
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={PIE_CHART_COLORS[index % PIE_CHART_COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "#1f2937",
              border: "none",
              borderRadius: "8px",
              color: "#f3f4f6",
            }}
            formatter={(value: number) => [
              `$${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
              "Value",
            ]}
          />
          <Legend
            formatter={(value: string) => (
              <span className="text-sm text-gray-700 dark:text-gray-300">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
});

export default PortfolioPieChart;
