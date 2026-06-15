"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import BurnoutScore from "@/components/burnout/BurnoutScore";
import MoodCheckIn from "@/components/burnout/MoodCheckIn";
import BreathingExercise from "@/components/burnout/BreathingExercise";
import JournalEntry from "@/components/burnout/JournalEntry";
import MotivationTips from "@/components/burnout/MotivationTips";

interface BurnoutData {
  score: number;
  level: "green" | "yellow" | "red";
  message: string;
  emoji: string;
  stats: {
    applicationsLast7Days: number;
    totalApplications: number;
    totalRejections: number;
    weeksActive: number;
    latestMood: number;
  };
}

export default function BurnoutPage() {
  const [data, setData] = useState<BurnoutData | null>(null);
  const [loading, setLoading] = useState(true);
  const [checkInLoading, setCheckInLoading] = useState(false);
  const [motivationMsg, setMotivationMsg] = useState("");

  useEffect(() => {
    loadBurnoutData();
  }, []);

  async function loadBurnoutData() {
    setLoading(true);
    try {
      const res = await fetch("/api/burnout/score");
      if (res.ok) {
        const d = await res.json() as BurnoutData;
        setData(d);
        if (d.level === "red" || d.level === "yellow") {
          fetch("/api/burnout/motivation", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              weeksSearching: d.stats.weeksActive,
              totalApplications: d.stats.totalApplications,
              rejections: d.stats.totalRejections,
            }),
          })
            .then((r) => r.json())
            .then((m: { message?: string }) => setMotivationMsg(m.message ?? ""))
            .catch(() => {});
        }
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleCheckIn(mood: number, apps: number, rejections: number) {
    setCheckInLoading(true);
    try {
      const res = await fetch("/api/burnout/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          moodScore: mood,
          journalText: "",
          applicationsToday: apps,
          rejectionsToday: rejections,
        }),
      });
      if (res.ok) {
        const d = await res.json() as BurnoutData;
        setData(d);
        if (d.level === "red" || d.level === "yellow") {
          fetch("/api/burnout/motivation", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              weeksSearching: d.stats.weeksActive,
              totalApplications: d.stats.totalApplications,
              rejections: d.stats.totalRejections,
            }),
          })
            .then((r) => r.json())
            .then((m: { message?: string }) => setMotivationMsg(m.message ?? ""))
            .catch(() => {});
        }
      }
    } finally {
      setCheckInLoading(false);
    }
  }

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 50%, #F0FFFE 100%)" }}>
      <header className="bg-white/80 backdrop-blur-md border-b border-purple-100">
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
              <Link key={item.href} href={item.href} className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-white/60 rounded-lg transition-colors">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-violet-900 mb-1">Psikolojik Destek</h1>
          <p className="text-violet-600">İş arama sürecinde kendinize iyi bakın.</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="text-violet-400">Yükleniyor...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              {data && (
                <BurnoutScore
                  score={data.score}
                  level={data.level}
                  message={data.message}
                  emoji={data.emoji}
                  stats={data.stats}
                />
              )}
              <MoodCheckIn onSubmit={handleCheckIn} loading={checkInLoading} />
            </div>

            <div className="space-y-6">
              {data && (data.level === "yellow" || data.level === "red") && (
                <BreathingExercise />
              )}
              <JournalEntry />
              {data && (
                <MotivationTips
                  level={data.level}
                  weeksActive={data.stats.weeksActive}
                  totalApplications={data.stats.totalApplications}
                  motivationMessage={motivationMsg}
                />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
