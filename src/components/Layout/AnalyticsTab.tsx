"use client";

import { Suspense, lazy } from "react";
import type { CryptoCoin } from "@/types/crypto";

const PriceLineChart = lazy(() => import("@/components/Charts/PriceLineChart"));
const TrendAreaChart = lazy(() => import("@/components/Charts/TrendAreaChart"));

export default function AnalyticsTab({ coins }: { coins: CryptoCoin[] }) {
  const firstCoinWithSparkline = coins.find((c) => c.sparkline_in_7d?.price);

  const chartData7d = firstCoinWithSparkline?.sparkline_in_7d?.price
    ? firstCoinWithSparkline.sparkline_in_7d.price.map(
        (p: number, i: number) =>
          [Date.now() - (6 - i) * 86400000, p] as [number, number]
      )
    : null;

  return (
    <div className="space-y-6">
      <Suspense
        fallback={
          <div className="h-80 animate-pulse rounded-xl bg-gray-200 dark:bg-gray-700" />
        }
      >
        <PriceLineChart
          data={chartData7d}
          loading={false}
          coinName={firstCoinWithSparkline?.name}
        />
        <TrendAreaChart
          data={chartData7d}
          loading={false}
          coinName={firstCoinWithSparkline?.name}
        />
      </Suspense>
    </div>
  );
}
