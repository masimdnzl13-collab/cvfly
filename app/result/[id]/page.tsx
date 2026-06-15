import { notFound } from "next/navigation";
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import ScoreCard from "@/components/result/ScoreCard";
import Keywords from "@/components/result/Keywords";
import FormatIssues from "@/components/result/FormatIssues";
import OptimizedCV from "@/components/result/OptimizedCV";
import CoverLetter from "@/components/result/CoverLetter";

export default async function ResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) notFound();

  const { data: analysis } = await supabase
    .from("analyses")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!analysis) notFound();

  const { data: planData } = await supabase
    .from("user_plans")
    .select("plan")
    .eq("user_id", user.id)
    .single();

  const plan = planData?.plan ?? "free";
  const isPremiumLocked = plan === "free";

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-blue-600">CVFly</Link>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              ← Yeni Analiz
            </Link>
            <Link
              href="/kanban"
              className="text-sm px-3 py-1.5 bg-blue-50 text-blue-700 font-medium rounded-lg hover:bg-blue-100 transition-colors"
            >
              Başvuru Takibine Ekle
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Analiz Sonucu</h1>
          <p className="text-sm text-gray-500">
            {new Date(analysis.created_at).toLocaleDateString("tr-TR", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>

        <ScoreCard score={analysis.ats_score ?? 0} />

        <Keywords
          missing={analysis.missing_keywords ?? []}
          strong={analysis.strong_points ?? []}
        />

        <FormatIssues issues={analysis.format_issues ?? []} />

        <OptimizedCV
          content={analysis.optimized_cv}
          isPremiumLocked={isPremiumLocked}
        />

        <CoverLetter
          content={analysis.cover_letter}
          isPremiumLocked={isPremiumLocked}
        />

        {isPremiumLocked && (
          <div className="bg-blue-600 rounded-2xl p-6 text-center text-white">
            <h3 className="text-xl font-bold mb-2">Optimize CV ve Ön Yazıyı Açın</h3>
            <p className="text-blue-100 mb-4">
              Plus planı ile optimize edilmiş CV, ön yazı, Kanban takibi ve İlan Ajanı.
            </p>
            <Link
              href="/#pricing"
              className="inline-block px-6 py-3 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors"
            >
              ₺79/ay — Plus&apos;a Geç
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
