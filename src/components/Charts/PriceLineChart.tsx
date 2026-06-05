"use client";

import { memo, useMemo } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import Card from "@/components/UI/Card";
import { ChartSkeleton } from "@/components/UI/Skeleton";
import { formatShortDate, formatPrice } from "@/utils/formatters";

interface PriceLineChartProps {
  data: [number, number][] | null;
  loading: boolean;
  coinName?: string;
}

const PriceLineChart = memo(function PriceLineChart({
  data,
  loading,
  coinName,
}: PriceLineChartProps) {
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
        7-Day Price History {coinName ? `- ${coinName}` : ""}
      </h3>
      {chartData.length === 0 ? (
        <div className="flex h-48 items-center justify-center text-gray-400 dark:text-gray-500">
          No data available
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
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
            <Line
              type="monotone"
              dataKey="price"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: "#3b82f6" }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
});

export default PriceLineChart;
