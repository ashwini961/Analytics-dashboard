"use client";

import { memo, useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import Card from "@/components/UI/Card";
import { ChartSkeleton } from "@/components/UI/Skeleton";
import { formatShortDate, formatPrice } from "@/utils/formatters";

interface TrendAreaChartProps {
  data: [number, number][] | null;
  loading: boolean;
  coinName?: string;
}

const TrendAreaChart = memo(function TrendAreaChart({
  data,
  loading,
  coinName,
}: TrendAreaChartProps) {
  const chartData = useMemo(() => {
    if (!data) return [];
    return data.map(([timestamp, price]) => ({
      date: formatShortDate(timestamp),
      price,
    }));
  }, [data]);

  if (loading) return <ChartSkeleton />;

  return (
    <Card>
      <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
        30-Day Market Trend {coinName ? `- ${coinName}` : ""}
      </h3>
      {chartData.length === 0 ? (
        <div className="flex h-48 items-center justify-center text-gray-400 dark:text-gray-500">
          No data available
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
            <XAxis
              dataKey="date"
              tick={{ fill: "#9ca3af", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              domain={["auto", "auto"]}
              tick={{ fill: "#9ca3af", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => formatPrice(v)}
            />
            <Tooltip
              contentStyle={{
                background: "#1f2937",
                border: "none",
                borderRadius: "8px",
                color: "#f3f4f6",
              }}
              formatter={(value: number) => [formatPrice(value), "Price"]}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="#8b5cf6"
              strokeWidth={2}
              fill="url(#colorPrice)"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
});

export default TrendAreaChart;
