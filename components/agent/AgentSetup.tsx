"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase-client";

interface AgentConfig {
  id?: string;
  keywords: string[];
  location: string;
  is_active: boolean;
}

interface Props {
  config: AgentConfig | null;
  onSave: (config: AgentConfig) => void;
}

export default function AgentSetup({ config, onSave }: Props) {
  const [keywords, setKeywords] = useState<string[]>(config?.keywords ?? []);
  const [keywordInput, setKeywordInput] = useState("");
  const [location, setLocation] = useState(config?.location ?? "Türkiye");
  const [saving, setSaving] = useState(false);

  function addKeyword() {
    const kw = keywordInput.trim();
    if (kw && !keywords.includes(kw)) {
      setKeywords((prev) => [...prev, kw]);
    }
    setKeywordInput("");
  }

  function removeKeyword(kw: string) {
    setKeywords((prev) => prev.filter((k) => k !== kw));
  }

  async function handleSave() {
    if (keywords.length === 0) return;
    setSaving(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setSaving(false); return; }

    let savedConfig: AgentConfig;
    if (config?.id) {
      const { data } = await supabase
        .from("agent_configs")
        .update({ keywords, location, is_active: true })
        .eq("id", config.id)
        .select()
        .single();
      savedConfig = data as AgentConfig;
    } else {
      const { data } = await supabase
        .from("agent_configs")
        .insert({ user_id: user.id, keywords, location, is_active: true })
        .select()
        .single();
      savedConfig = data as AgentConfig;
    }

    onSave(savedConfig);
    setSaving(false);
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <h2 className="text-base font-semibold text-gray-900 mb-5">Ajan Ayarları</h2>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Arama Kelimeleri
          </label>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={keywordInput}
              onChange={(e) => setKeywordInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addKeyword())}
              placeholder="örn: gıda mühendisi"
              className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={addKeyword}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              Ekle
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {keywords.map((kw) => (
              <span
                key={kw}
                className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-100 text-blue-700 text-sm rounded-full"
              >
                {kw}
                <button
                  onClick={() => removeKeyword(kw)}
                  className="text-blue-400 hover:text-blue-700"
                >
                  ×
                </button>
              </span>
            ))}
            {keywords.length === 0 && (
              <span className="text-sm text-gray-400">Henüz kelime eklenmedi</span>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Konum
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="İstanbul, Ankara, Türkiye..."
            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-700">
          <strong>Her sabah 08:00&apos;de</strong> arama yapılır. Yeni ilanlar burada gösterilir.
        </div>

        <button
          onClick={handleSave}
          disabled={saving || keywords.length === 0}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-semibold rounded-xl transition-colors"
        >
          {saving ? "Kaydediliyor..." : config?.id ? "Güncelle" : "Ajanı Kur"}
        </button>
      </div>
    </div>
  );
}
