"use client";

import { memo, useMemo, useCallback } from "react";
import type { CryptoCoin } from "@/types/crypto";
import CryptoCard from "./CryptoCard";
import { CardSkeleton } from "@/components/UI/Skeleton";
import ErrorState from "@/components/UI/ErrorState";

interface CryptoGridProps {
  coins: CryptoCoin[];
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
  onSelect?: (id: string) => void;
}

const CryptoGrid = memo(function CryptoGrid({
  coins,
  loading,
  error,
  onRetry,
  onSelect,
}: CryptoGridProps) {
  const handleSelect = useCallback((id: string) => onSelect?.(id), [onSelect]);

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  if (loading && coins.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (coins.length === 0) {
    return (
      <div className="py-12 text-center text-gray-500 dark:text-gray-400">
        No cryptocurrencies found matching your search.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {coins.map((coin) => (
        <CryptoCard key={coin.id} coin={coin} onSelect={handleSelect} />
      ))}
    </div>
  );
});

export default CryptoGrid;
