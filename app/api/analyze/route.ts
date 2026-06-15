import { NextRequest } from "next/server";
import { analyzeCV } from "@/lib/claude";
import { createServerSupabaseClient } from "@/lib/supabase-server";

const WEEKLY_LIMIT_FREE = 1;

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return Response.json({ error: "Giriş yapmanız gerekiyor" }, { status: 401 });
    }

    const { cvText, jobText } = (await request.json()) as {
      cvText?: string;
      jobText?: string;
    };

    if (!cvText || !jobText) {
      return Response.json(
        { error: "CV metni ve iş ilanı metni gerekli" },
        { status: 400 }
      );
    }

    const { data: planData } = await supabase
      .from("user_plans")
      .select("*")
      .eq("user_id", user.id)
      .single();

    if (!planData) {
      await supabase
        .from("user_plans")
        .insert({ user_id: user.id, plan: "free", analyses_this_week: 0 });
    }

    const plan = planData?.plan ?? "free";
    let analysesThisWeek = planData?.analyses_this_week ?? 0;
    const weekResetAt = planData?.week_reset_at
      ? new Date(planData.week_reset_at)
      : new Date();

    const now = new Date();
    const daysSinceReset =
      (now.getTime() - weekResetAt.getTime()) / (1000 * 60 * 60 * 24);

    if (daysSinceReset >= 7) {
      analysesThisWeek = 0;
      await supabase
        .from("user_plans")
        .update({ analyses_this_week: 0, week_reset_at: now.toISOString() })
        .eq("user_id", user.id);
    }

    if (plan === "free" && analysesThisWeek >= WEEKLY_LIMIT_FREE) {
      return Response.json(
        {
          error: "Haftalık ücretsiz limit doldu",
          limitReached: true,
          plan,
        },
        { status: 429 }
      );
    }

    const result = await analyzeCV(cvText, jobText);

    const { data: analysis } = await supabase
      .from("analyses")
      .insert({
        user_id: user.id,
        cv_text: cvText,
        job_text: jobText,
        ats_score: result.ats_score,
        missing_keywords: result.missing_keywords,
        format_issues: result.format_issues,
        strong_points: result.strong_points,
        optimized_cv: plan !== "free" ? result.optimized_cv : null,
        cover_letter: plan !== "free" ? result.cover_letter : null,
      })
      .select()
      .single();

    await supabase
      .from("user_plans")
      .update({ analyses_this_week: analysesThisWeek + 1 })
      .eq("user_id", user.id);

    const responseData = {
      id: analysis?.id,
      ats_score: result.ats_score,
      missing_keywords: result.missing_keywords,
      format_issues: result.format_issues,
      strong_points: result.strong_points,
      optimized_cv: plan !== "free" ? result.optimized_cv : null,
      cover_letter: plan !== "free" ? result.cover_letter : null,
      isPremiumLocked: plan === "free",
    };

    return Response.json(responseData);
  } catch (error) {
    console.error("Analyze error:", error);
    return Response.json(
      { error: "Analiz sırasında hata oluştu" },
      { status: 500 }
    );
  }
}
