interface Props {
  issues: string[];
}

export default function FormatIssues({ issues }: Props) {
  if (issues.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <h2 className="text-base font-semibold text-gray-900 mb-3">Format Kontrolü</h2>
        <div className="flex items-center gap-2 text-emerald-600">
          <span className="text-xl">✅</span>
          <span className="text-sm font-medium">Format sorunları tespit edilmedi.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <h2 className="text-base font-semibold text-gray-900 mb-4">
        Format Sorunları ({issues.length})
      </h2>
      <ul className="space-y-2">
        {issues.map((issue) => (
          <li key={issue} className="flex items-start gap-2 text-sm text-gray-700">
            <span className="text-yellow-500 mt-0.5 flex-shrink-0">⚠</span>
            {issue}
          </li>
        ))}
      </ul>
    </div>
  );
}
