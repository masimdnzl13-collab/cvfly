"use client";

import { useState } from "react";
import { REST_SUGGESTIONS, SUCCESS_STORIES } from "@/lib/burnout";

interface Props {
  level: "green" | "yellow" | "red";
  weeksActive: number;
  totalApplications: number;
  motivationMessage?: string;
}

export default function MotivationTips({ level, weeksActive, totalApplications, motivationMessage }: Props) {
  const [storyIdx, setStoryIdx] = useState(0);

  if (level === "green") {
    return (
      <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6">
        <h2 className="text-base font-semibold text-emerald-900 mb-3">Harika Gidiyor!</h2>
        <p className="text-sm text-emerald-700">
          Enerji seviyeniz yüksek. Şu anda aktif ve motive durumdasınız.
          Bu momentum&apos;u koruyun ve iş arama sürecinize odaklanmaya devam edin.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {motivationMessage && (
        <div className={`rounded-2xl p-6 ${level === "red" ? "bg-red-50 border border-red-100" : "bg-yellow-50 border border-yellow-100"}`}>
          <h2 className={`text-base font-semibold mb-2 ${level === "red" ? "text-red-900" : "text-yellow-900"}`}>
            Sana Özel Mesaj
          </h2>
          <p className={`text-sm leading-relaxed ${level === "red" ? "text-red-700" : "text-yellow-700"}`}>
            {motivationMessage}
          </p>
          <div className={`mt-2 text-xs ${level === "red" ? "text-red-500" : "text-yellow-600"}`}>
            {weeksActive} hafta aktif • {totalApplications} başvuru yapıldı
          </div>
        </div>
      )}

      {level === "red" && (
        <>
          <div className="bg-violet-50 border border-violet-100 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-violet-900 mb-3">
              Bugün Yap (Başvuru Değil)
            </h3>
            <ul className="space-y-2">
              {REST_SUGGESTIONS.slice(0, 3).map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-violet-700">
                  <span className="w-5 h-5 rounded-full bg-violet-200 flex items-center justify-center text-xs">✓</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900">Başarı Hikayeleri</h3>
              <button
                onClick={() => setStoryIdx((i) => (i + 1) % SUCCESS_STORIES.length)}
                className="text-xs text-blue-600 hover:underline"
              >
                Sonraki →
              </button>
            </div>
            <p className="text-sm text-gray-700 italic">
              &ldquo;{SUCCESS_STORIES[storyIdx]}&rdquo;
            </p>
          </div>
        </>
      )}
    </div>
  );
}
