export const COINGECKO_BASE_URL = "https://api.coingecko.com/api/v3";

export const ITEMS_PER_PAGE = 20;

export const REFETCH_INTERVAL = 60000;

export const CURRENCY = "usd";

export const CHART_COLORS = {
  primary: "#3b82f6",
  secondary: "#8b5cf6",
  success: "#22c55e",
  danger: "#ef4444",
  warning: "#f59e0b",
  info: "#06b6d4",
} as const;

export const PIE_CHART_COLORS = [
  "#3b82f6",
  "#8b5cf6",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
  "#06b6d4",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#6366f1",
];

export const SORT_OPTIONS = [
  { label: "Market Cap (High-Low)", value: "market_cap_desc" },
  { label: "Market Cap (Low-High)", value: "market_cap_asc" },
  { label: "Price (High-Low)", value: "price_desc" },
  { label: "Price (Low-High)", value: "price_asc" },
  { label: "24h Change (High-Low)", value: "change_desc" },
  { label: "24h Change (Low-High)", value: "change_asc" },
] as const;
