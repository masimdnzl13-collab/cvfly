"use client";

import { useState } from "react";
import Link from "next/link";

interface Props {
  content: string | null;
  isPremiumLocked: boolean;
}

export default function OptimizedCV({ content, isPremiumLocked }: Props) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    if (!content) return;
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-gray-900">Optimize Edilmiş CV</h2>
        {content && !isPremiumLocked && (
          <button
            onClick={handleCopy}
            className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
          >
            {copied ? "✓ Kopyalandı" : "Kopyala"}
          </button>
        )}
      </div>

      {isPremiumLocked ? (
        <div className="relative">
          <div className="blur-sm select-none text-sm text-gray-600 leading-relaxed h-32 overflow-hidden">
            Ad Soyad • E-posta • Telefon
            Deneyim: Şirket A - Yazılım Geliştirici (2020-2024)
            Beceriler: Python, JavaScript, SQL, Agile...
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm rounded-xl">
            <div className="text-2xl mb-2">🔒</div>
            <p className="text-sm font-semibold text-gray-800 mb-3">
              Plus veya Pro plan gerekli
            </p>
            <Link
              href="/#pricing"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Planları Gör
            </Link>
          </div>
        </div>
      ) : content ? (
        <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed font-sans bg-gray-50 rounded-xl p-4 max-h-80 overflow-y-auto">
          {content}
        </pre>
      ) : (
        <p className="text-sm text-gray-500">Optimize edilmiş CV oluşturulamadı.</p>
      )}
    </div>
  );
}
