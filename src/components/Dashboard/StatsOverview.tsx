"use client";

import { memo } from "react";
import { TrendingUp, Wallet, BarChart3, DollarSign } from "lucide-react";
import Card from "@/components/UI/Card";
import { formatPrice, formatPercentage } from "@/utils/formatters";

interface StatsOverviewProps {
  totalMarketCap: number;
  totalVolume: number;
  btcDominance?: number;
  activeCoins: number;
}

const StatCard = memo(function StatCard({
  icon,
  label,
  value,
  subtitle,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtitle?: string;
}) {
  return (
    <Card className="flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
        <div className="text-blue-600 dark:text-blue-400">{icon}</div>
      </div>
      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{value}</p>
        {subtitle && (
          <p className="text-xs text-gray-400 dark:text-gray-500">{subtitle}</p>
        )}
      </div>
    </Card>
  );
});

const StatsOverview = memo(function StatsOverview({
  totalMarketCap,
  totalVolume,
  btcDominance,
  activeCoins,
}: StatsOverviewProps) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <StatCard
        icon={<BarChart3 className="h-6 w-6" />}
        label="Total Market Cap"
        value={formatPrice(totalMarketCap)}
      />
      <StatCard
        icon={<TrendingUp className="h-6 w-6" />}
        label="24h Volume"
        value={formatPrice(totalVolume)}
      />
      <StatCard
        icon={<DollarSign className="h-6 w-6" />}
        label="BTC Dominance"
        value={btcDominance ? `${btcDominance.toFixed(1)}%` : "N/A"}
      />
      <StatCard
        icon={<Wallet className="h-6 w-6" />}
        label="Active Coins"
        value={activeCoins.toLocaleString()}
      />
    </div>
  );
});

export default StatsOverview;
