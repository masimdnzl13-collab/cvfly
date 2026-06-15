"use client";

import Link from "next/link";

const plans = [
  {
    name: "Ücretsiz",
    price: "₺0",
    period: "/ay",
    description: "İlk adımı atmak için",
    color: "border-gray-200",
    badge: null,
    features: [
      { text: "Haftada 1 CV analizi", included: true },
      { text: "ATS skoru + eksik kelimeler", included: true },
      { text: "Finansal runway hesaplayıcı", included: true },
      { text: "Burnout skoru", included: true },
      { text: "Optimize edilmiş CV", included: false },
      { text: "Ön yazı oluşturma", included: false },
      { text: "Kanban başvuru takibi", included: false },
      { text: "İlan tarama ajanı", included: false },
    ],
    cta: "Ücretsiz Başla",
    href: "/auth/register",
    variant: "outline" as const,
  },
  {
    name: "Plus",
    price: "₺79",
    period: "/ay",
    description: "Aktif iş arayanlar için",
    color: "border-blue-500",
    badge: "En Popüler",
    features: [
      { text: "Sınırsız CV analizi", included: true },
      { text: "ATS skoru + eksik kelimeler", included: true },
      { text: "Optimize edilmiş CV", included: true },
      { text: "Özelleştirilmiş ön yazı", included: true },
      { text: "Kanban başvuru takibi", included: true },
      { text: "Günlük ilan tarama ajanı", included: true },
      { text: "Psikolojik destek tam paket", included: true },
      { text: "Email bildirimleri", included: true },
    ],
    cta: "Plus'a Geç",
    href: "/auth/register?plan=plus",
    variant: "primary" as const,
  },
  {
    name: "Pro",
    price: "₺149",
    period: "/ay",
    description: "Kariyerini hızlandır",
    color: "border-emerald-500",
    badge: null,
    features: [
      { text: "Plus'taki her şey", included: true },
      { text: "Mock mülakat koçluğu", included: true },
      { text: "Maaş analizi (şehir/pozisyon)", included: true },
      { text: "Öncelikli destek", included: true },
      { text: "CV şablon kütüphanesi", included: true },
      { text: "LinkedIn optimizasyon rehberi", included: true },
      { text: "Haftalık kariyer raporu", included: true },
      { text: "API erişimi", included: false },
    ],
    cta: "Pro'ya Geç",
    href: "/auth/register?plan=pro",
    variant: "outline" as const,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Basit, Şeffaf Fiyatlandırma
          </h2>
          <p className="text-gray-600 text-lg">
            Dilediğiniz zaman iptal edin. Gizli ücret yok.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl border-2 ${plan.color} p-8 flex flex-col ${plan.badge ? "shadow-xl" : "shadow-sm"}`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4">{plan.description}</p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-gray-500 mb-1">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li
                    key={feature.text}
                    className={`flex items-center gap-3 text-sm ${
                      feature.included ? "text-gray-700" : "text-gray-400"
                    }`}
                  >
                    <span
                      className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                        feature.included
                          ? "bg-emerald-100 text-emerald-600"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {feature.included ? "✓" : "✕"}
                    </span>
                    {feature.text}
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`w-full py-3 rounded-xl font-semibold text-center transition-colors ${
                  plan.variant === "primary"
                    ? "bg-blue-600 hover:bg-blue-700 text-white"
                    : "bg-white hover:bg-gray-50 text-gray-700 border border-gray-200"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
