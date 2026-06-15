"use client";

import { useState } from "react";

export default function JournalEntry() {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);

  const prompts = [
    "Bugün ne hissettim ve neden?",
    "Küçük de olsa bugün ne iyi gitti?",
    "Yarın neye odaklanmak istiyorum?",
    "Kendime ne söylemek isterdim?",
  ];

  function handleSave() {
    if (!text.trim()) return;
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <h2 className="text-base font-semibold text-gray-900 mb-4">Günlük</h2>

      <div className="flex gap-2 flex-wrap mb-4">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            onClick={() => setText((t) => t + (t ? "\n\n" : "") + prompt + "\n")}
            className="text-xs px-3 py-1.5 bg-violet-50 border border-violet-100 text-violet-700 rounded-full hover:bg-violet-100 transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Bugün nasıl geçti? Duygularını yaz..."
        rows={6}
        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-400"
      />

      <div className="flex items-center justify-between mt-3">
        <span className="text-xs text-gray-400">{text.length} karakter</span>
        <button
          onClick={handleSave}
          disabled={!text.trim()}
          className={`px-4 py-2 text-sm font-semibold rounded-xl transition-colors ${
            saved
              ? "bg-emerald-100 text-emerald-700"
              : "bg-violet-600 hover:bg-violet-700 disabled:bg-gray-200 disabled:text-gray-400 text-white"
          }`}
        >
          {saved ? "✓ Kaydedildi" : "Kaydet"}
        </button>
      </div>
    </div>
  );
}
