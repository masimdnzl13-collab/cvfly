"use client";

import { useState, useEffect } from "react";
import type { RunwayResult } from "@/lib/runway";

interface Props {
  onResult: (result: RunwayResult) => void;
  initialData?: { monthly_expenses: number; savings: number; monthly_income: number };
}

export default function RunwayForm({ onResult, initialData }: Props) {
  const [expenses, setExpenses] = useState(initialData?.monthly_expenses?.toString() ?? "");
  const [savings, setSavings] = useState(initialData?.savings?.toString() ?? "");
  const [income, setIncome] = useState(initialData?.monthly_income?.toString() ?? "0");

  useEffect(() => {
    if (initialData) {
      setExpenses(initialData.monthly_expenses.toString());
      setSavings(initialData.savings.toString());
      setIncome(initialData.monthly_income.toString());
    }
  }, [initialData]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!expenses || !savings) { setError("Lütfen tüm alanları doldurun."); return; }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/runway/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          monthlyExpenses: parseInt(expenses),
          savings: parseInt(savings),
          monthlyIncome: parseInt(income) || 0,
        }),
      });
      const data = await res.json() as RunwayResult;
      onResult(data);
    } catch {
      setError("Hesaplama hatası. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-5">
      <h2 className="text-base font-semibold text-gray-900">Finansal Bilgileriniz</h2>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Aylık Gider (TL) <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          value={expenses}
          onChange={(e) => setExpenses(e.target.value)}
          placeholder="15000"
          min="0"
          required
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="mt-1 text-xs text-gray-400">Kira, faturalar, market, ulaşım vb.</p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Toplam Birikim (TL) <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          value={savings}
          onChange={(e) => setSavings(e.target.value)}
          placeholder="100000"
          min="0"
          required
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Aylık Ek Gelir (TL)
        </label>
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          placeholder="0"
          min="0"
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="mt-1 text-xs text-gray-400">Freelance, yarı zamanlı iş vb. (yoksa 0 bırakın)</p>
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg border border-red-100">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl transition-colors"
      >
        {loading ? "Hesaplanıyor..." : "Runway Hesapla"}
      </button>
    </form>
  );
}
