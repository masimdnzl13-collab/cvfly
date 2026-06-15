export interface BurnoutInput {
  applicationsLast7Days: number;
  totalApplications: number;
  rejections: number;
  moodScore: number;
  weeksActive: number;
}

export interface BurnoutResult {
  score: number;
  level: "green" | "yellow" | "red";
  message: string;
  emoji: string;
}

export function calculateBurnoutScore(input: BurnoutInput): BurnoutResult {
  const { applicationsLast7Days, totalApplications, rejections, moodScore, weeksActive } = input;

  const rejectionRate = totalApplications > 0 ? rejections / totalApplications : 0;
  const intensityScore = Math.min(applicationsLast7Days / 14, 1) * 25;
  const rejectionScore = rejectionRate * 30;
  const moodScore100 = ((10 - moodScore) / 9) * 30;
  const durationScore = Math.min(weeksActive / 24, 1) * 15;

  const rawScore = intensityScore + rejectionScore + moodScore100 + durationScore;
  const score = Math.round(Math.min(rawScore, 100));

  if (score <= 30) {
    return {
      score,
      level: "green",
      message: "Harika gidiyor, devam et! Enerjin yüksek.",
      emoji: "💚",
    };
  } else if (score <= 60) {
    return {
      score,
      level: "yellow",
      message: "Biraz yoruldun. Küçük bir mola seni şarj edebilir.",
      emoji: "💛",
    };
  } else {
    return {
      score,
      level: "red",
      message: "Tükenmek üzeresin. Bugün kendine iyi bak.",
      emoji: "❤️",
    };
  }
}

export const REST_SUGGESTIONS = [
  "Yarım saatlik yürüyüşe çık",
  "Bir arkadaşını ara, iş dışında konuş",
  "Sevdiğin bir hobi ile zaman geç",
  "Bugün hiç başvuru yapma, sadece dinlen",
  "Bol su iç ve düzenli beslen",
  "Bir film veya dizi izle",
];

export const SUCCESS_STORIES = [
  "Mehmet 6 ay sonra hayalindeki işi buldu.",
  "Ayşe 89 başvurudan sonra işe girdi.",
  "Can 4 aylık aramadan sonra %40 zam ile transfer oldu.",
  "Zeynep ümidini kesmek üzereyken işe alındı.",
];
