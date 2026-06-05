"use client";

import { memo } from "react";
import { Star } from "lucide-react";
import Image from "next/image";
import type { CryptoCoin } from "@/types/crypto";
import { formatPrice, formatMarketCap, formatPercentage } from "@/utils/formatters";
import Badge from "@/components/UI/Badge";
import { useWatchlist } from "@/hooks/useWatchlist";

interface CryptoCardProps {
  coin: CryptoCoin;
  onSelect?: (id: string) => void;
}

const CryptoCard = memo(function CryptoCard({ coin, onSelect }: CryptoCardProps) {
  const { isInWatchlist, toggle } = useWatchlist();
  const isPositive = coin.price_change_percentage_24h >= 0;
  const watched = isInWatchlist(coin.id);

  return (
    <div
      onClick={() => onSelect?.(coin.id)}
      className="group cursor-pointer rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-blue-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-600"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <Image
            src={coin.image}
            alt={coin.name}
            width={36}
            height={36}
            className="rounded-full"
          />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">{coin.name}</h3>
            <span className="text-xs uppercase text-gray-500 dark:text-gray-400">{coin.symbol}</span>
          </div>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); toggle(coin.id); }}
          className={`rounded-full p-1.5 transition-colors ${
            watched
              ? "text-yellow-500 hover:text-yellow-600"
              : "text-gray-300 hover:text-gray-400 dark:text-gray-600 dark:hover:text-gray-500"
          }`}
        >
          <Star className={`h-4 w-4 ${watched ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <p className="text-xs text-gray-500 dark:text-gray-400">Market Cap</p>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {formatMarketCap(coin.market_cap)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
            {formatPrice(coin.current_price)}
          </p>
          <Badge variant={isPositive ? "success" : "danger"}>
            {formatPercentage(coin.price_change_percentage_24h)}
          </Badge>
        </div>
      </div>
    </div>
  );
});

export default CryptoCard;
