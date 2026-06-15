"use client";

import Link from "next/link";

interface Props {
  used: number;
  limit: number;
  plan: string;
}

export default function WeeklyLimitBadge({ used, limit, plan }: Props) {
  if (plan !== "free") return null;

  const remaining = Math.max(0, limit - used);
  const pct = Math.min((used / limit) * 100, 100);

  return (
    <div className={`rounded-xl border p-4 ${remaining === 0 ? "bg-red-50 border-red-200" : "bg-blue-50 border-blue-100"}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-gray-700">
          Haftalık Analiz Hakkı
        </span>
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${remaining === 0 ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"}`}>
          {remaining === 0 ? "Doldu" : `${remaining} kaldı`}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-1.5 mb-3">
        <div
          className={`h-1.5 rounded-full transition-all ${pct >= 100 ? "bg-red-500" : "bg-blue-500"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-gray-500">
        {used}/{limit} kullanıldı • Her Pazartesi sıfırlanır
      </p>
      {remaining === 0 && (
        <Link
          href="#pricing"
          className="mt-3 block text-center text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 py-1.5 px-3 rounded-lg transition-colors"
        >
          Plus'a Geç — Sınırsız Analiz
        </Link>
      )}
    </div>
  );
}
