"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import CVUpload from "@/components/dashboard/CVUpload";
import JobInput from "@/components/dashboard/JobInput";
import WeeklyLimitBadge from "@/components/dashboard/WeeklyLimitBadge";
import { createClient } from "@/lib/supabase-client";

interface UserPlan {
  plan: string;
  analyses_this_week: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const [cvText, setCvText] = useState("");
  const [jobText, setJobText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");
  const [userPlan, setUserPlan] = useState<UserPlan | null>(null);
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) { router.push("/auth/login"); return; }
      setUserEmail(user.email ?? "");
      supabase
        .from("user_plans")
        .select("*")
        .eq("user_id", user.id)
        .single()
        .then(({ data }) => {
          if (data) setUserPlan(data as UserPlan);
        });
    });
  }, [router]);

  async function handleAnalyze() {
    if (!cvText) { setError("Lütfen CV'nizi yükleyin."); return; }
    if (!jobText) { setError("Lütfen iş ilanını girin."); return; }

    setAnalyzing(true);
    setError("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cvText, jobText }),
      });
      const data = (await res.json()) as { id?: string; error?: string; limitReached?: boolean };

      if (res.status === 429 && data.limitReached) {
        setError("Haftalık ücretsiz limitiniz doldu. Plus plana geçerek sınırsız analiz yapın.");
        return;
      }

      if (!res.ok || !data.id) {
        setError(data.error ?? "Analiz yapılamadı.");
        return;
      }

      router.push(`/result/${data.id}`);
    } catch {
      setError("Bağlantı hatası. Lütfen tekrar deneyin.");
    } finally {
      setAnalyzing(false);
    }
  }

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
  }

  const weeklyLimit = 1;
  const analysesUsed = userPlan?.analyses_this_week ?? 0;
  const canAnalyze = userPlan?.plan !== "free" || analysesUsed < weeklyLimit;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-blue-600">CVFly</Link>
          <nav className="hidden md:flex items-center gap-1">
            {[
              { href: "/dashboard", label: "Dashboard" },
              { href: "/kanban", label: "Başvurular" },
              { href: "/burnout", label: "Psikolojik Destek" },
              { href: "/runway", label: "Runway" },
              { href: "/agent", label: "İlan Ajanı" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden sm:block text-xs text-gray-400">{userEmail}</span>
            <span className={`text-xs px-2 py-1 rounded-full font-semibold ${userPlan?.plan === "pro" ? "bg-emerald-100 text-emerald-700" : userPlan?.plan === "plus" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"}`}>
              {userPlan?.plan?.toUpperCase() ?? "FREE"}
            </span>
            <button onClick={handleSignOut} className="text-xs text-gray-500 hover:text-gray-700">
              Çıkış
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">CV Analizi</h1>
          <p className="text-gray-500">CV'nizi ve iş ilanını girerek ATS uyumluluğunuzu ölçün.</p>
        </div>

        {userPlan?.plan === "free" && (
          <div className="mb-6">
            <WeeklyLimitBadge
              used={analysesUsed}
              limit={weeklyLimit}
              plan={userPlan.plan}
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">
              1. CV Yükle
            </h2>
            <CVUpload onTextExtracted={setCvText} />
            {cvText && (
              <div className="mt-3 text-xs text-emerald-600 font-medium">
                ✓ CV hazır ({cvText.length.toLocaleString("tr-TR")} karakter)
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">
              2. İş İlanı Gir
            </h2>
            <JobInput onJobTextReady={setJobText} />
            {jobText && (
              <div className="mt-3 text-xs text-emerald-600 font-medium">
                ✓ İlan hazır ({jobText.length.toLocaleString("tr-TR")} karakter)
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl">
            {error}
          </div>
        )}

        <button
          onClick={handleAnalyze}
          disabled={analyzing || !canAnalyze}
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-colors text-lg shadow-lg shadow-blue-100"
        >
          {analyzing ? (
            <span className="flex items-center justify-center gap-3">
              <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Analiz ediliyor (30-60 sn)...
            </span>
          ) : !canAnalyze ? (
            "Haftalık limit doldu — Plus'a geç"
          ) : (
            "ATS Analizi Başlat"
          )}
        </button>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { href: "/kanban", icon: "📋", label: "Başvuru Takibi" },
            { href: "/burnout", icon: "💚", label: "Burnout Skoru" },
            { href: "/runway", icon: "💰", label: "Finansal Runway" },
            { href: "/agent", icon: "🤖", label: "İlan Ajanı" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl border border-gray-200 hover:border-blue-200 hover:shadow-sm transition-all text-center"
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs font-semibold text-gray-700">{item.label}</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
