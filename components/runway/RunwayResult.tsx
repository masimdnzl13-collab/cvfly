import type { RunwayResult } from "@/lib/runway";
import { formatCurrency } from "@/lib/runway";

interface Props {
  result: RunwayResult;
}

const levelConfig = {
  green: {
    bg: "bg-emerald-50 border-emerald-200",
    text: "text-emerald-700",
    badge: "bg-emerald-100 text-emerald-800",
    label: "Güvende",
  },
  yellow: {
    bg: "bg-yellow-50 border-yellow-200",
    text: "text-yellow-700",
    badge: "bg-yellow-100 text-yellow-800",
    label: "Dikkatli Ol",
  },
  red: {
    bg: "bg-red-50 border-red-200",
    text: "text-red-700",
    badge: "bg-red-100 text-red-800",
    label: "Kritik",
  },
};

export default function RunwayResult({ result }: Props) {
  const cfg = levelConfig[result.level];

  return (
    <div className={`rounded-2xl border p-6 ${cfg.bg}`}>
      <div className="flex items-center gap-3 mb-4">
        <span className={`px-3 py-1 rounded-full text-sm font-bold ${cfg.badge}`}>
          {cfg.label}
        </span>
      </div>

      <div className="text-center mb-6">
        {result.runwayMonths >= 999 ? (
          <div className={`text-5xl font-bold ${cfg.text} mb-1`}>∞</div>
        ) : (
          <div className={`text-5xl font-bold ${cfg.text} mb-1`}>
            {result.runwayMonths}
            <span className="text-2xl ml-1">ay</span>
            {result.runwayWeeks > 0 && (
              <span className="text-2xl ml-1">{result.runwayWeeks} hafta</span>
            )}
          </div>
        )}
        <p className="text-sm text-gray-500">kalan süreniz</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="bg-white rounded-xl p-3 text-center">
          <div className="text-sm font-bold text-gray-900">
            {result.netMonthlyBurn <= 0 ? "0" : formatCurrency(result.netMonthlyBurn)}
          </div>
          <div className="text-xs text-gray-500">Aylık Net Gider</div>
        </div>
        <div className="bg-white rounded-xl p-3 text-center">
          <div className="text-xs text-gray-500 mb-1">Tavsiye</div>
          <div className="text-xs font-medium text-gray-700 leading-tight">{result.advice}</div>
        </div>
      </div>
    </div>
  );
}
