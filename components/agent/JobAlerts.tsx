"use client";

import { createClient } from "@/lib/supabase-client";

interface JobResult {
  id: string;
  title: string;
  company: string;
  location: string;
  url: string;
  snippet: string;
  found_at: string;
  is_read: boolean;
}

interface Props {
  results: JobResult[];
  onMarkRead: (id: string) => void;
}

export default function JobAlerts({ results, onMarkRead }: Props) {
  async function markRead(id: string) {
    const supabase = createClient();
    await supabase.from("agent_results").update({ is_read: true }).eq("id", id);
    onMarkRead(id);
  }

  if (results.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 text-center">
        <div className="text-3xl mb-3">📭</div>
        <p className="text-sm text-gray-500">Henüz ilan bulunamadı. Ajanı çalıştırın.</p>
      </div>
    );
  }

  const unread = results.filter((r) => !r.is_read).length;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-gray-900">Bulunan İlanlar</h2>
        {unread > 0 && (
          <span className="text-xs font-bold px-2.5 py-1 bg-blue-600 text-white rounded-full">
            {unread} yeni
          </span>
        )}
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
        {results.map((result) => (
          <div
            key={result.id}
            className={`rounded-xl border p-4 transition-colors ${
              !result.is_read ? "border-blue-200 bg-blue-50" : "border-gray-100 bg-gray-50"
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-gray-900 truncate">
                  {result.title || "İlan"}
                </h3>
                <p className="text-xs text-gray-500">
                  {result.company} • {result.location}
                </p>
              </div>
              {!result.is_read && (
                <button
                  onClick={() => markRead(result.id)}
                  className="text-xs text-blue-600 hover:underline flex-shrink-0"
                >
                  Okundu
                </button>
              )}
            </div>

            {result.snippet && (
              <p className="text-xs text-gray-600 line-clamp-2 mt-1 mb-2">
                {result.snippet}
              </p>
            )}

            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">
                {new Date(result.found_at).toLocaleDateString("tr-TR")}
              </span>
              {result.url && (
                <a
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-600 hover:underline font-medium"
                >
                  İlana Git →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
