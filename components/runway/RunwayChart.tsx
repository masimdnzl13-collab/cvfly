"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { RunwayResult } from "@/lib/runway";

interface Props {
  result: RunwayResult;
}

function formatYAxis(value: number): string {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
  return value.toString();
}

export default function RunwayChart({ result }: Props) {
  const strokeColor =
    result.level === "green" ? "#10B981" : result.level === "yellow" ? "#F59E0B" : "#EF4444";
  const fillColor =
    result.level === "green" ? "#D1FAE5" : result.level === "yellow" ? "#FEF3C7" : "#FEE2E2";

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <h2 className="text-base font-semibold text-gray-900 mb-4">
        Birikim Erime Grafiği
      </h2>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={result.chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "#9CA3AF" }}
            interval="preserveStartEnd"
          />
          <YAxis
            tickFormatter={formatYAxis}
            tick={{ fontSize: 11, fill: "#9CA3AF" }}
            width={50}
          />
          <Tooltip
            formatter={(value) =>
              typeof value === "number"
                ? new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(value)
                : String(value)
            }
            labelStyle={{ fontWeight: 600, color: "#374151" }}
            contentStyle={{ borderRadius: "12px", border: "1px solid #E5E7EB" }}
          />
          <Area
            type="monotone"
            dataKey="savings"
            stroke={strokeColor}
            fill={fillColor}
            strokeWidth={2}
            name="Birikim"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
