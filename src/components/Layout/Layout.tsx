"use client";

import { memo, useState, useEffect, Suspense, lazy } from "react";
import { useCoins, useTrending } from "@/hooks/useCryptoData";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCoins, setSearchQuery, setSortBy, setCurrentPage } from "@/store/slices/cryptoSlice";
import { filterCoins, sortCoins, paginateCoins } from "@/utils/helpers";
import { ITEMS_PER_PAGE } from "@/utils/constants";
import Header from "./Header";
import Sidebar from "./Sidebar";
import AnalyticsTab from "./AnalyticsTab";
import CryptoGrid from "@/components/Dashboard/CryptoGrid";
import SearchBar from "@/components/Dashboard/SearchBar";
import FilterControls from "@/components/Dashboard/FilterControls";
import Pagination from "@/components/Dashboard/Pagination";
import StatsOverview from "@/components/Dashboard/StatsOverview";
import TrendingCoins from "@/components/Dashboard/TrendingCoins";
import TopGainersLosers from "@/components/Dashboard/TopGainersLosers";
import Watchlist from "@/components/Watchlist/Watchlist";

const PortfolioTracker = lazy(() => import("@/components/Portfolio/PortfolioTracker"));

const Layout = memo(function Layout() {
  const dispatch = useAppDispatch();
  const darkMode = useAppSelector((state) => state.ui.darkMode);
  const { searchQuery, sortBy, currentPage } = useAppSelector((state) => state.crypto);
  const [activeTab, setActiveTab] = useState("dashboard");

  const { data: coinsData, isLoading, error, refetch } = useCoins(currentPage);
  const { data: trendingData, isLoading: trendingLoading } = useTrending();

  useEffect(() => {
    if (coinsData) {
      dispatch(setCoins(coinsData));
    }
  }, [coinsData, dispatch]);

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [darkMode]);

  const filteredCoins = filterCoins(coinsData || [], searchQuery);
  const sortedCoins = sortCoins(filteredCoins, sortBy);
  const paginatedCoins =
    sortBy === "market_cap_desc" && !searchQuery
      ? sortedCoins
      : paginateCoins(sortedCoins, currentPage, ITEMS_PER_PAGE);

  const totalMarketCap = (coinsData || []).reduce((sum, c) => sum + c.market_cap, 0);
  const totalVolume = (coinsData || []).reduce((sum, c) => sum + c.total_volume, 0);

  const handleSelectCoin = () => setActiveTab("analytics");

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex flex-1">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  Cryptocurrency Market
                </h2>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <SearchBar
                    value={searchQuery}
                    onChange={(v) => dispatch(setSearchQuery(v))}
                  />
                  <FilterControls
                    sortBy={sortBy}
                    onSortChange={(s) => dispatch(setSortBy(s))}
                  />
                </div>
              </div>
              <StatsOverview
                totalMarketCap={totalMarketCap}
                totalVolume={totalVolume}
                activeCoins={coinsData?.length || 0}
              />
              <CryptoGrid
                coins={paginatedCoins}
                loading={isLoading}
                error={error?.message || null}
                onRetry={refetch}
                onSelect={handleSelectCoin}
              />
              {(searchQuery || sortBy !== "market_cap_desc") && (
                <Pagination
                  currentPage={currentPage}
                  totalItems={filteredCoins.length}
                  itemsPerPage={ITEMS_PER_PAGE}
                  onPageChange={(p) => dispatch(setCurrentPage(p))}
                />
              )}
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                Market Analytics
              </h2>
              <TopGainersLosers coins={coinsData || []} loading={isLoading} />
              <AnalyticsTab coins={coinsData || []} />
            </div>
          )}

          {activeTab === "portfolio" && (
            <Suspense
              fallback={
                <div className="h-80 animate-pulse rounded-xl bg-gray-200 dark:bg-gray-700" />
              }
            >
              <PortfolioTracker coins={coinsData || []} />
            </Suspense>
          )}

          {activeTab === "watchlist" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                Your Watchlist
              </h2>
              <TrendingCoins coins={trendingData || []} loading={trendingLoading} />
              <Watchlist coins={coinsData || []} onSelect={handleSelectCoin} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
});

export default Layout;
