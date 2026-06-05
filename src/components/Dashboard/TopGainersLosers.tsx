"use client";

import { memo, useMemo } from "react";
import Image from "next/image";
import type { CryptoCoin } from "@/types/crypto";
import Card from "@/components/UI/Card";
import Badge from "@/components/UI/Badge";
import { formatPrice, formatPercentage } from "@/utils/formatters";
import { getTopGainers, getTopLosers } from "@/utils/helpers";

interface TopGainersLosersProps {
  coins: CryptoCoin[];
  loading: boolean;
}

const TopGainersLosers = memo(function TopGainersLosers({ coins, loading }: TopGainersLosersProps) {
  const gainers = useMemo(() => getTopGainers(coins, 5), [coins]);
  const losers = useMemo(() => getTopLosers(coins, 5), [coins]);

  const renderList = (items: CryptoCoin[], positive: boolean) => (
    <div className="space-y-2">
      {items.map((coin) => (
        <div key={coin.id} className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              src={coin.image}
              alt={coin.name}
              width={20}
              height={20}
              className="rounded-full"
            />
            <span className="text-sm text-gray-900 dark:text-gray-100">{coin.symbol.toUpperCase()}</span>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {formatPrice(coin.current_price)}
            </p>
            <Badge variant={positive ? "success" : "danger"}>
              {formatPercentage(coin.price_change_percentage_24h)}
            </Badge>
          </div>
        </div>
      ))}
    </div>
  );

  if (loading && coins.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {[1, 2].map((i) => (
          <Card key={i}>
            <div className="mb-4 h-5 w-32 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, j) => (
                <div key={j} className="h-8 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
              ))}
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Card>
        <h3 className="mb-4 text-lg font-semibold text-green-600 dark:text-green-400">
          🚀 Top Gainers
        </h3>
        {renderList(gainers, true)}
      </Card>
      <Card>
        <h3 className="mb-4 text-lg font-semibold text-red-600 dark:text-red-400">
          📉 Top Losers
        </h3>
        {renderList(losers, false)}
      </Card>
    </div>
  );
});

export default TopGainersLosers;
