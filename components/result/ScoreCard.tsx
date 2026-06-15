interface Props {
  score: number;
}

export default function ScoreCard({ score }: Props) {
  const color =
    score >= 70 ? "text-emerald-600" : score >= 40 ? "text-yellow-600" : "text-red-600";
  const bgColor =
    score >= 70 ? "bg-emerald-50 border-emerald-200" : score >= 40 ? "bg-yellow-50 border-yellow-200" : "bg-red-50 border-red-200";
  const label =
    score >= 70 ? "Yüksek Uyum" : score >= 40 ? "Orta Uyum" : "Düşük Uyum";
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={`rounded-2xl border p-6 ${bgColor} text-center`}>
      <div className="flex justify-center mb-4">
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="45" fill="none" stroke="#E5E7EB" strokeWidth="10" />
          <circle
            cx="60" cy="60" r="45" fill="none"
            stroke={score >= 70 ? "#10B981" : score >= 40 ? "#F59E0B" : "#EF4444"}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
            style={{ transition: "stroke-dashoffset 1s ease" }}
          />
          <text x="60" y="65" textAnchor="middle" className={`text-2xl font-bold ${color}`} style={{ fontSize: "24px", fontWeight: 700, fill: score >= 70 ? "#10B981" : score >= 40 ? "#F59E0B" : "#EF4444" }}>
            {score}
          </text>
        </svg>
      </div>
      <div className={`text-lg font-bold ${color}`}>{label}</div>
      <div className="text-sm text-gray-500 mt-1">ATS Uyumluluk Skoru</div>
      <p className="mt-3 text-sm text-gray-600">
        {score >= 70
          ? "Harika! CV'niz bu ilan için çok iyi optimize edilmiş."
          : score >= 40
          ? "Birkaç eksik anahtar kelime ekleyerek skoru yükseltebilirsiniz."
          : "CV'niz bu ilan için önemli ölçüde optimize edilmeli."}
      </p>
    </div>
  );
}
