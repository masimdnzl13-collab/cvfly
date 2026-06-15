"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import RunwayForm from "@/components/runway/RunwayForm";
import RunwayResult from "@/components/runway/RunwayResult";
import RunwayChart from "@/components/runway/RunwayChart";
import type { RunwayResult as RunwayResultType } from "@/lib/runway";

interface SavedData {
  monthly_expenses: number;
  savings: number;
  monthly_income: number;
}

export default function RunwayPage() {
  const [result, setResult] = useState<RunwayResultType | null>(null);
  const [initialData, setInitialData] = useState<SavedData | undefined>();

  useEffect(() => {
    fetch("/api/runway/calculate")
      .then((r) => r.json())
      .then((d: { data?: SavedData }) => {
        if (d.data) setInitialData(d.data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-blue-600">CVFly</Link>
          <nav className="flex items-center gap-1">
            {[
              { href: "/dashboard", label: "Dashboard" },
              { href: "/kanban", label: "Başvurular" },
              { href: "/burnout", label: "Psikolojik Destek" },
              { href: "/runway", label: "Runway" },
              { href: "/agent", label: "İlan Ajanı" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Finansal Runway</h1>
          <p className="text-gray-500">Birikiminizin ne kadar süre yeteceğini hesaplayın.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <RunwayForm onResult={setResult} initialData={initialData} />

          {result && <RunwayResult result={result} />}
        </div>

        {result && <RunwayChart result={result} />}

        {!result && (
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">
              Neden Finansal Runway Önemli?
            </h3>
            <p className="text-sm text-blue-700 leading-relaxed">
              İş arama sürecinde finansal baskı kaliteli kararlar vermenizi engeller.
              Runway hesaplayıcısı ile kaç aylık süreniz olduğunu bilerek daha bilinçli
              seçimler yapabilirsiniz.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
