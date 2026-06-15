"use client";

import { useState } from "react";

interface Props {
  onSubmit: (mood: number, apps: number, rejections: number) => void;
  loading: boolean;
}

const MOODS = [
  { value: 1, label: "😞", text: "Berbat" },
  { value: 2, label: "😟", text: "" },
  { value: 3, label: "😕", text: "" },
  { value: 4, label: "😐", text: "Orta" },
  { value: 5, label: "🙂", text: "" },
  { value: 6, label: "😊", text: "" },
  { value: 7, label: "😄", text: "İyi" },
  { value: 8, label: "😁", text: "" },
  { value: 9, label: "🤩", text: "" },
  { value: 10, label: "🚀", text: "Harika" },
];

export default function MoodCheckIn({ onSubmit, loading }: Props) {
  const [mood, setMood] = useState<number>(5);
  const [apps, setApps] = useState("0");
  const [rejections, setRejections] = useState("0");

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-5">
      <h2 className="text-base font-semibold text-gray-900">Günlük Durum Girişi</h2>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Bugün nasılsın? <span className="text-blue-600">{mood}/10</span>
        </label>
        <div className="flex gap-1 flex-wrap">
          {MOODS.map((m) => (
            <button
              key={m.value}
              onClick={() => setMood(m.value)}
              className={`flex flex-col items-center px-2 py-1.5 rounded-xl transition-all ${
                mood === m.value
                  ? "bg-blue-100 ring-2 ring-blue-400 scale-110"
                  : "hover:bg-gray-100"
              }`}
              title={m.text || m.value.toString()}
            >
              <span className="text-xl">{m.label}</span>
              {m.text && <span className="text-xs text-gray-500 mt-0.5">{m.text}</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Bugün kaç başvuru?
          </label>
          <input
            type="number"
            value={apps}
            onChange={(e) => setApps(e.target.value)}
            min="0"
            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Bugün kaç red?
          </label>
          <input
            type="number"
            value={rejections}
            onChange={(e) => setRejections(e.target.value)}
            min="0"
            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <button
        onClick={() => onSubmit(mood, parseInt(apps) || 0, parseInt(rejections) || 0)}
        disabled={loading}
        className="w-full py-3 bg-violet-600 hover:bg-violet-700 disabled:bg-violet-400 text-white font-semibold rounded-xl transition-colors"
      >
        {loading ? "Kaydediliyor..." : "Bugünü Kaydet & Skoru Güncelle"}
      </button>
    </div>
  );
}
