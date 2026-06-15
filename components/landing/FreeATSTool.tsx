"use client";

import { useState } from "react";

interface QuickResult {
  ats_score: number;
  missing_keywords: string[];
  format_issues: string[];
  strong_points: string[];
}

export default function FreeATSTool() {
  const [cvText, setCvText] = useState("");
  const [jobText, setJobText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<QuickResult | null>(null);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    if (!cvText.trim() || !jobText.trim()) {
      setError("Hem CV metnini hem de iş ilanı metnini girmeniz gerekiyor.");
      return;
    }
    if (cvText.length < 100) {
      setError("CV metni çok kısa görünüyor. Lütfen tüm CV içeriğini girin.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/analyze/free", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cvText, jobText }),
      });
      const data = (await res.json()) as QuickResult & { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Analiz yapılamadı.");
        return;
      }
      setResult(data);
    } catch {
      setError("Bağlantı hatası. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  const scoreColor =
    result
      ? result.ats_score >= 70
        ? "text-emerald-600"
        : result.ats_score >= 40
        ? "text-yellow-600"
        : "text-red-600"
      : "";

  return (
    <section id="free-ats-tool" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Kayıt gerekmez
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Ücretsiz ATS Analizi
          </h2>
          <p className="text-gray-600 text-lg">
            CV metninizi ve iş ilanını yapıştırın, anında ATS skoru alın.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                CV Metni
              </label>
              <textarea
                value={cvText}
                onChange={(e) => setCvText(e.target.value)}
                placeholder="CV'nizin tüm metnini buraya yapıştırın..."
                rows={12}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="mt-1 text-xs text-gray-400 text-right">
                {cvText.length} karakter
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                İş İlanı Metni
              </label>
              <textarea
                value={jobText}
                onChange={(e) => setJobText(e.target.value)}
                placeholder="İş ilanının tüm metnini buraya yapıştırın..."
                rows={12}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="mt-1 text-xs text-gray-400 text-right">
                {jobText.length} karakter
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-700 text-sm rounded-xl">
              {error}
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl transition-colors"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analiz ediliyor...
              </span>
            ) : (
              "ATS Analizi Yap"
            )}
          </button>
        </div>

        {result && (
          <div className="mt-6 bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-6">
            <div className="text-center">
              <div className={`text-6xl font-bold ${scoreColor} mb-2`}>
                {result.ats_score}
              </div>
              <div className="text-gray-500 text-sm">ATS Uyumluluk Skoru (100 üzerinden)</div>
            </div>

            {result.missing_keywords.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Eksik Anahtar Kelimeler</h3>
                <div className="flex flex-wrap gap-2">
                  {result.missing_keywords.map((kw) => (
                    <span key={kw} className="px-3 py-1 bg-red-50 border border-red-100 text-red-700 text-xs rounded-full">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result.strong_points.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Güçlü Noktalar</h3>
                <ul className="space-y-1">
                  {result.strong_points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-emerald-500 mt-0.5">✓</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-4 border-t border-gray-100 bg-blue-50 rounded-xl p-4">
              <p className="text-sm text-blue-800 font-medium mb-2">
                Optimize edilmiş CV ve ön yazı için kayıt olun
              </p>
              <p className="text-xs text-blue-600">
                Plus plan ile sınırsız analiz, optimize CV, Kanban takip ve İlan Ajanı.
              </p>
              <a
                href="/auth/register"
                className="mt-3 inline-block px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
              >
                Ücretsiz Kayıt Ol
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
