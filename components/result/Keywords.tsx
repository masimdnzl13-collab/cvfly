interface Props {
  missing: string[];
  strong: string[];
}

export default function Keywords({ missing, strong }: Props) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-5">
      <h2 className="text-base font-semibold text-gray-900">Anahtar Kelime Analizi</h2>

      {missing.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-red-700 mb-2">
            Eksik Kelimeler ({missing.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {missing.map((kw) => (
              <span
                key={kw}
                className="px-3 py-1.5 bg-red-50 border border-red-100 text-red-700 text-xs font-medium rounded-full"
              >
                {kw}
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Bu kelimeleri CV'nize ekleyerek ATS skorunuzu yükseltebilirsiniz.
          </p>
        </div>
      )}

      {strong.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-emerald-700 mb-2">
            Güçlü Yönler ({strong.length})
          </h3>
          <ul className="space-y-1.5">
            {strong.map((pt) => (
              <li key={pt} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                {pt}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
