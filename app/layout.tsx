import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CVFly — ATS'yi Geç, İşe Uç",
  description:
    "CV'nizi ATS sistemleri için optimize edin, başvurularınızı takip edin ve iş arama sürecinizi yönetin.",
  keywords: ["CV optimizasyon", "ATS", "iş başvuru", "kariyer"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={inter.variable}>
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
