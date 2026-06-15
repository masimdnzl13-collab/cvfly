import Link from "next/link";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Pricing from "@/components/landing/Pricing";
import FreeATSTool from "@/components/landing/FreeATSTool";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-blue-600">
            CVFly
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
            <a href="#how-it-works" className="hover:text-gray-900 transition-colors">
              Nasıl Çalışır
            </a>
            <a href="#free-ats-tool" className="hover:text-gray-900 transition-colors">
              Ücretsiz Dene
            </a>
            <a href="#pricing" className="hover:text-gray-900 transition-colors">
              Fiyatlar
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Giriş
            </Link>
            <Link
              href="/auth/register"
              className="text-sm font-semibold px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Başla
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <FreeATSTool />
        <Pricing />
      </main>

      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-white font-bold text-xl mb-3">CVFly</div>
            <p className="text-sm leading-relaxed">
              ATS sistemlerini aşarak hayalinizdeki işe ulaşın. Türkiye iş piyasasına özel AI destekli CV optimizasyonu.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Ürün</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#how-it-works" className="hover:text-white transition-colors">Nasıl Çalışır</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Fiyatlandırma</a></li>
              <li><a href="#free-ats-tool" className="hover:text-white transition-colors">Ücretsiz ATS Aracı</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Hesap</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/auth/login" className="hover:text-white transition-colors">Giriş Yap</Link></li>
              <li><Link href="/auth/register" className="hover:text-white transition-colors">Kayıt Ol</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} CVFly. Tüm hakları saklıdır.
        </div>
      </footer>
    </div>
  );
}
