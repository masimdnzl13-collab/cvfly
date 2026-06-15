const steps = [
  {
    number: "01",
    title: "CV'nizi Yükleyin",
    description: "PDF veya TXT formatındaki CV'nizi yükleyin. Sistem metni otomatik okur.",
    icon: "📄",
  },
  {
    number: "02",
    title: "İlanı Girin",
    description: "İş ilanı URL'sini yapıştırın veya ilanı kopyalayıp yapıştırın.",
    icon: "🔗",
  },
  {
    number: "03",
    title: "Analizi Alın",
    description: "Claude AI saniyeler içinde ATS skoru, eksik kelimeler ve güçlü noktaları belirler.",
    icon: "⚡",
  },
  {
    number: "04",
    title: "Optimize Edin",
    description: "Optimize edilmiş CV ve ön yazıyı indirin, hemen başvurun.",
    icon: "🚀",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Nasıl Çalışır?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            4 adımda CV'nizi ATS sistemleri için optimize edin ve başvurularınızı artırın.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-4">{step.icon}</div>
              <div className="text-xs font-bold text-blue-500 mb-2 tracking-widest">
                ADIM {step.number}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-blue-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-3">
            Artı özellikler: Burnout takibi, Finansal Runway, Başvuru Kanban
          </h3>
          <p className="text-blue-100 text-lg">
            Sadece CV analizi değil — iş arama sürecinin tamamını yönetin.
          </p>
        </div>
      </div>
    </section>
  );
}
