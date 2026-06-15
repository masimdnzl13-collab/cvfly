"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-emerald-50 opacity-60" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          ATS optimizasyonu artık herkes için
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
          ATS'yi Geç,{" "}
          <span className="text-blue-600">İşe Uç</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          CV'nizi yükleyin, iş ilanını girin — saniyeler içinde ATS skoru,
          eksik anahtar kelimeler ve optimize edilmiş CV alın.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/auth/register"
            className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors text-center shadow-lg shadow-blue-200"
          >
            Ücretsiz Dene
          </Link>
          <a
            href="#free-ats-tool"
            className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-xl border border-gray-200 transition-colors text-center"
          >
            Kayıtsız ATS Analizi
          </a>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <span className="text-emerald-500">✓</span> Kredi kartı gerekmez
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-500">✓</span> 30 saniyede analiz
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-500">✓</span> Türkiye iş piyasasına özel
          </div>
        </div>
      </div>
    </section>
  );
}
