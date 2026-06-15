"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AgentSetup from "@/components/agent/AgentSetup";
import AgentStatus from "@/components/agent/AgentStatus";
import JobAlerts from "@/components/agent/JobAlerts";
import { createClient } from "@/lib/supabase-client";

interface AgentConfig {
  id?: string;
  keywords: string[];
  location: string;
  is_active: boolean;
  last_run_at?: string | null;
}

interface JobResult {
  id: string;
  title: string;
  company: string;
  location: string;
  url: string;
  snippet: string;
  found_at: string;
  is_read: boolean;
  config_id: string;
}

export default function AgentPage() {
  const [config, setConfig] = useState<AgentConfig | null>(null);
  const [results, setResults] = useState<JobResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [toggling, setToggling] = useState(false);
  const [runResult, setRunResult] = useState<{ new: number } | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setLoading(false); return; }

    const { data: configs } = await supabase
      .from("agent_configs")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(1);

    if (configs?.[0]) {
      setConfig(configs[0] as AgentConfig);
      const { data: resultData } = await supabase
        .from("agent_results")
        .select("*")
        .eq("config_id", configs[0].id)
        .order("found_at", { ascending: false })
        .limit(50);
      setResults((resultData as JobResult[]) ?? []);
    }
    setLoading(false);
  }

  async function handleRun() {
    if (!config?.id) return;
    setRunning(true);
    setRunResult(null);
    try {
      const res = await fetch("/api/agent/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          keywords: config.keywords,
          location: config.location,
          configId: config.id,
        }),
      });
      const data = await res.json() as { new?: number; jobs?: JobResult[] };
      setRunResult({ new: data.new ?? 0 });
      if (data.jobs && data.jobs.length > 0) {
        setResults((prev) => [...(data.jobs ?? []), ...prev]);
      }
    } catch {
      setRunResult({ new: 0 });
    } finally {
      setRunning(false);
    }
  }

  async function handleToggle() {
    if (!config?.id) return;
    setToggling(true);
    try {
      const supabase = createClient();
      const newActive = !config.is_active;
      await supabase.from("agent_configs").update({ is_active: newActive }).eq("id", config.id);
      setConfig((prev) => prev ? { ...prev, is_active: newActive } : prev);
    } finally {
      setToggling(false);
    }
  }

  function handleMarkRead(id: string) {
    setResults((prev) => prev.map((r) => r.id === id ? { ...r, is_read: true } : r));
  }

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

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">İlan Tarama Ajanı</h1>
          <p className="text-gray-500">Her sabah 08:00&apos;de otomatik ilan tarar, yeni olanları size bildirir.</p>
        </div>

        {runResult && (
          <div className={`mb-4 p-4 rounded-xl text-sm font-medium ${runResult.new > 0 ? "bg-emerald-50 border border-emerald-200 text-emerald-700" : "bg-gray-50 border border-gray-200 text-gray-600"}`}>
            {runResult.new > 0
              ? `🎉 ${runResult.new} yeni ilan bulundu!`
              : "Yeni ilan bulunamadı. Yarın tekrar denenecek."}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center h-48 text-gray-400">Yükleniyor...</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="space-y-4">
              <AgentSetup config={config} onSave={(c) => { setConfig(c); }} />
              <AgentStatus config={config} onRun={handleRun} running={running} onToggle={handleToggle} toggling={toggling} />
            </div>
            <div className="lg:col-span-2">
              <JobAlerts results={results} onMarkRead={handleMarkRead} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
