"use client";

interface AgentConfig {
  id?: string;
  keywords: string[];
  location: string;
  is_active: boolean;
  last_run_at?: string | null;
}

interface Props {
  config: AgentConfig | null;
  onRun: () => void;
  running: boolean;
  onToggle: () => void;
  toggling?: boolean;
}

export default function AgentStatus({ config, onRun, running, onToggle, toggling }: Props) {
  if (!config?.id) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center">
        <div className="text-3xl mb-3">🤖</div>
        <p className="text-sm text-gray-500">
          Ajan henüz kurulmadı. Sol taraftan ayarları yapın.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${config.is_active ? "bg-emerald-500 animate-pulse" : "bg-gray-400"}`} />
          <span className="text-sm font-semibold text-gray-900">
            Ajan {config.is_active ? "Aktif" : "Pasif"}
          </span>
        </div>
        <button
          onClick={onToggle}
          disabled={toggling}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none disabled:opacity-50 ${
            config.is_active ? "bg-emerald-500" : "bg-gray-300"
          }`}
          title={config.is_active ? "Günlük taramayı durdur" : "Günlük taramayı başlat"}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
              config.is_active ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      <div className="space-y-3 mb-5">
        <div>
          <span className="text-xs text-gray-500 block mb-1">Aranan Kelimeler</span>
          <div className="flex flex-wrap gap-1">
            {config.keywords.map((kw) => (
              <span key={kw} className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full border border-blue-100">
                {kw}
              </span>
            ))}
          </div>
        </div>
        <div>
          <span className="text-xs text-gray-500">Konum:</span>
          <span className="text-xs text-gray-700 ml-2">{config.location}</span>
        </div>
        {config.last_run_at && (
          <div>
            <span className="text-xs text-gray-500">Son Çalışma:</span>
            <span className="text-xs text-gray-700 ml-2">
              {new Date(config.last_run_at).toLocaleString("tr-TR")}
            </span>
          </div>
        )}
      </div>

      <button
        onClick={onRun}
        disabled={running}
        className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white text-sm font-semibold rounded-xl transition-colors"
      >
        {running ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Taranıyor...
          </span>
        ) : (
          "Şimdi Tara"
        )}
      </button>
    </div>
  );
}
