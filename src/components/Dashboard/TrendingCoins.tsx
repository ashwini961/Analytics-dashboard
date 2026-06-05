"use client";

import { memo } from "react";
import Image from "next/image";
import type { TrendingCoin } from "@/types/crypto";
import Card from "@/components/UI/Card";
import Badge from "@/components/UI/Badge";
import { formatPercentage } from "@/utils/formatters";

interface TrendingCoinsProps {
  coins: TrendingCoin[];
  loading: boolean;
}

const TrendingCoins = memo(function TrendingCoins({ coins, loading }: TrendingCoinsProps) {
  if (loading && coins.length === 0) {
    return (
      <Card>
        <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
          🔥 Trending Coins
        </h3>
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-10 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          ))}
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
        🔥 Trending Coins
      </h3>
      <div className="space-y-3">
        {coins.slice(0, 7).map((coin) => {
          const change = coin.item.data.price_change_percentage_24h?.usd ?? 0;
          const isPositive = change >= 0;
          return (
            <div
              key={coin.item.id}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Image
                  src={coin.item.thumb}
                  alt={coin.item.name}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {coin.item.name}
                  </p>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    #{coin.item.market_cap_rank}
                  </span>
                </div>
              </div>
              <Badge variant={isPositive ? "success" : "danger"}>
                {formatPercentage(change)}
              </Badge>
            </div>
          );
        })}
      </div>
    </Card>
  );
});

export default TrendingCoins;
