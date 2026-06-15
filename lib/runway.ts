export interface RunwayInput {
  monthlyExpenses: number;
  savings: number;
  monthlyIncome: number;
}

export interface RunwayResult {
  runwayMonths: number;
  runwayWeeks: number;
  netMonthlyBurn: number;
  level: "green" | "yellow" | "red";
  advice: string;
  chartData: { month: string; savings: number }[];
}

export function calculateRunway(input: RunwayInput): RunwayResult {
  const { monthlyExpenses, savings, monthlyIncome } = input;

  const netMonthlyBurn = monthlyExpenses - monthlyIncome;

  if (netMonthlyBurn <= 0) {
    return {
      runwayMonths: 999,
      runwayWeeks: 9999,
      netMonthlyBurn,
      level: "green",
      advice: "Harika! Geliriniz giderlerinizi karşılıyor. Seçici olabilirsiniz.",
      chartData: generateChartData(savings, 0, 12),
    };
  }

  const runwayMonths = savings / netMonthlyBurn;
  const runwayWeeks = Math.floor((runwayMonths % 1) * 4.33);

  let level: "green" | "yellow" | "red";
  let advice: string;

  if (runwayMonths > 6) {
    level = "green";
    advice = "Aceleniz yok. Seçici olun, doğru fırsatı bekleyin.";
  } else if (runwayMonths >= 3) {
    level = "yellow";
    advice = "Orta tempo. Aktif arayın ama paniğe kapılmayın.";
  } else {
    level = "red";
    advice = "Acil mod — her fırsatı değerlendirin, serbest çalışmayı da düşünün.";
  }

  return {
    runwayMonths: Math.floor(runwayMonths),
    runwayWeeks,
    netMonthlyBurn,
    level,
    advice,
    chartData: generateChartData(savings, netMonthlyBurn, Math.min(Math.ceil(runwayMonths) + 2, 24)),
  };
}

function generateChartData(
  initialSavings: number,
  monthlyBurn: number,
  months: number
): { month: string; savings: number }[] {
  const data = [];
  for (let i = 0; i <= months; i++) {
    const remaining = Math.max(initialSavings - monthlyBurn * i, 0);
    data.push({
      month: i === 0 ? "Şimdi" : `${i}. ay`,
      savings: Math.round(remaining),
    });
  }
  return data;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(amount);
}
