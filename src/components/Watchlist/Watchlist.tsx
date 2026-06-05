"use client";

import { memo } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { CryptoCoin } from "@/types/crypto";
import Card from "@/components/UI/Card";
import Badge from "@/components/UI/Badge";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { removeFromWatchlist } from "@/store/slices/uiSlice";
import { formatPrice, formatPercentage } from "@/utils/formatters";

interface WatchlistProps {
  coins: CryptoCoin[];
  onSelect: (id: string) => void;
}

const Watchlist = memo(function Watchlist({ coins, onSelect }: WatchlistProps) {
  const dispatch = useAppDispatch();
  const watchlist = useAppSelector((state) => state.ui.watchlist);

  const watchlistedCoins = coins.filter((c) => watchlist.includes(c.id));

  if (watchlist.length === 0) return null;

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          ⭐ Watchlist
        </h3>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {watchlist.length} coins
        </span>
      </div>
      <div className="space-y-2">
        {watchlistedCoins.map((coin) => (
          <div
            key={coin.id}
            onClick={() => onSelect(coin.id)}
            className="group flex cursor-pointer items-center justify-between rounded-lg p-2 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/50"
          >
            <div className="flex items-center gap-2">
              <Image
                src={coin.image}
                alt={coin.name}
                width={24}
                height={24}
                className="rounded-full"
              />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {coin.name}
                </p>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {formatPrice(coin.current_price)}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge
                variant={coin.price_change_percentage_24h >= 0 ? "success" : "danger"}
              >
                {formatPercentage(coin.price_change_percentage_24h)}
              </Badge>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(removeFromWatchlist(coin.id));
                }}
                className="rounded-full p-1 text-gray-300 opacity-0 transition-all hover:text-red-500 group-hover:opacity-100 dark:text-gray-600"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
});

export default Watchlist;
