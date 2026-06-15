"use client";

import { useState } from "react";

interface Props {
  onJobTextReady: (text: string) => void;
}

export default function JobInput({ onJobTextReady }: Props) {
  const [mode, setMode] = useState<"url" | "paste">("url");
  const [url, setUrl] = useState("");
  const [jobText, setJobText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [scraped, setScraped] = useState(false);

  async function handleScrape() {
    if (!url.trim()) { setError("URL giriniz."); return; }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = (await res.json()) as { text?: string; error?: string };
      if (!res.ok || !data.text) {
        setError(data.error ?? "İlan alınamadı.");
        return;
      }
      setJobText(data.text);
      setScraped(true);
      onJobTextReady(data.text);
    } catch {
      setError("Bağlantı hatası. İlan metnini manuel girin.");
    } finally {
      setLoading(false);
    }
  }

  function handlePasteSubmit() {
    if (!jobText.trim() || jobText.length < 50) {
      setError("İlan metni çok kısa.");
      return;
    }
    setError("");
    onJobTextReady(jobText.trim());
    setScraped(true);
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 text-sm font-medium">
        <button
          onClick={() => { setMode("url"); setScraped(false); }}
          className={`px-3 py-1.5 rounded-lg transition-colors ${mode === "url" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
        >
          URL ile
        </button>
        <button
          onClick={() => { setMode("paste"); setScraped(false); }}
          className={`px-3 py-1.5 rounded-lg transition-colors ${mode === "paste" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
        >
          Metin Yapıştır
        </button>
      </div>

      {mode === "url" ? (
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.linkedin.com/jobs/..."
              className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleScrape}
              disabled={loading}
              className="px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap"
            >
              {loading ? "..." : "İlanı Al"}
            </button>
          </div>
          {scraped && jobText && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-700">
              ✓ İlan alındı ({jobText.length} karakter)
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <textarea
            value={jobText}
            onChange={(e) => setJobText(e.target.value)}
            placeholder="İş ilanının tüm metnini buraya yapıştırın..."
            rows={8}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handlePasteSubmit}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
          >
            İlan Metnini Kullan
          </button>
        </div>
      )}

      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-100 px-3 py-2 rounded-lg">
          {error}
        </p>
      )}
    </div>
  );
}
