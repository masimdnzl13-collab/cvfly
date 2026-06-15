interface Stats {
  applicationsLast7Days: number;
  totalApplications: number;
  totalRejections: number;
  weeksActive: number;
}

interface Props {
  score: number;
  level: "green" | "yellow" | "red";
  message: string;
  emoji: string;
  stats: Stats;
}

const levelConfig = {
  green: {
    bg: "bg-emerald-50 border-emerald-200",
    text: "text-emerald-700",
    bar: "bg-emerald-500",
    label: "Enerjik",
  },
  yellow: {
    bg: "bg-yellow-50 border-yellow-200",
    text: "text-yellow-700",
    bar: "bg-yellow-500",
    label: "Yorgun",
  },
  red: {
    bg: "bg-red-50 border-red-200",
    text: "text-red-700",
    bar: "bg-red-500",
    label: "Tükenmişlik",
  },
};

export default function BurnoutScore({ score, level, message, emoji, stats }: Props) {
  const cfg = levelConfig[level];

  return (
    <div className={`rounded-2xl border p-6 ${cfg.bg}`}>
      <div className="text-center mb-5">
        <div className="text-4xl mb-2">{emoji}</div>
        <div className={`text-4xl font-bold ${cfg.text} mb-1`}>{score}</div>
        <div className={`text-sm font-semibold ${cfg.text}`}>{cfg.label}</div>
        <p className="text-sm text-gray-600 mt-2">{message}</p>
      </div>

      <div className="mb-5">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>İyi</span>
          <span>Kritik</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-700 ${cfg.bar}`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Son 7 gün başvuru", value: stats.applicationsLast7Days },
          { label: "Toplam başvuru", value: stats.totalApplications },
          { label: "Toplam red", value: stats.totalRejections },
          { label: "Hafta aktif", value: stats.weeksActive },
        ].map((item) => (
          <div key={item.label} className="bg-white rounded-xl p-3 text-center">
            <div className={`text-2xl font-bold ${cfg.text}`}>{item.value}</div>
            <div className="text-xs text-gray-500">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
