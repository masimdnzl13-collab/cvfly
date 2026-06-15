import { NextRequest } from "next/server";
import { calculateBurnoutScore } from "@/lib/burnout";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return Response.json({ error: "Giriş yapmanız gerekiyor" }, { status: 401 });
    }

    const { moodScore, journalText, applicationsToday, rejectionsToday } =
      (await request.json()) as {
        moodScore?: number;
        journalText?: string;
        applicationsToday?: number;
        rejectionsToday?: number;
      };

    if (moodScore !== undefined && journalText !== undefined) {
      await supabase.from("burnout_logs").insert({
        user_id: user.id,
        mood_score: moodScore,
        journal_text: journalText,
        applications_today: applicationsToday ?? 0,
        rejections_today: rejectionsToday ?? 0,
      });
    }

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const { data: recentLogs } = await supabase
      .from("burnout_logs")
      .select("*")
      .eq("user_id", user.id)
      .gte("created_at", sevenDaysAgo.toISOString())
      .order("created_at", { ascending: false });

    const { data: allLogs } = await supabase
      .from("burnout_logs")
      .select("applications_today, rejections_today, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true });

    const applicationsLast7Days =
      recentLogs?.reduce((sum, log) => sum + (log.applications_today ?? 0), 0) ?? 0;

    const totalApplications =
      allLogs?.reduce((sum, log) => sum + (log.applications_today ?? 0), 0) ?? 0;

    const totalRejections =
      allLogs?.reduce((sum, log) => sum + (log.rejections_today ?? 0), 0) ?? 0;

    const latestMood = recentLogs?.[0]?.mood_score ?? moodScore ?? 5;

    let weeksActive = 0;
    if (allLogs && allLogs.length > 0) {
      const firstLog = new Date(allLogs[0].created_at);
      weeksActive = Math.ceil(
        (Date.now() - firstLog.getTime()) / (1000 * 60 * 60 * 24 * 7)
      );
    }

    const result = calculateBurnoutScore({
      applicationsLast7Days,
      totalApplications,
      rejections: totalRejections,
      moodScore: latestMood,
      weeksActive,
    });

    return Response.json({
      ...result,
      stats: {
        applicationsLast7Days,
        totalApplications,
        totalRejections,
        weeksActive,
        latestMood,
      },
    });
  } catch (error) {
    console.error("Burnout score error:", error);
    return Response.json(
      { error: "Burnout skoru hesaplanamadı" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return Response.json({ error: "Giriş yapmanız gerekiyor" }, { status: 401 });
    }

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const { data: recentLogs } = await supabase
      .from("burnout_logs")
      .select("*")
      .eq("user_id", user.id)
      .gte("created_at", sevenDaysAgo.toISOString())
      .order("created_at", { ascending: false });

    const { data: allLogs } = await supabase
      .from("burnout_logs")
      .select("applications_today, rejections_today, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true });

    const applicationsLast7Days =
      recentLogs?.reduce((sum, log) => sum + (log.applications_today ?? 0), 0) ?? 0;

    const totalApplications =
      allLogs?.reduce((sum, log) => sum + (log.applications_today ?? 0), 0) ?? 0;

    const totalRejections =
      allLogs?.reduce((sum, log) => sum + (log.rejections_today ?? 0), 0) ?? 0;

    const latestMood = recentLogs?.[0]?.mood_score ?? 5;

    let weeksActive = 0;
    if (allLogs && allLogs.length > 0) {
      const firstLog = new Date(allLogs[0].created_at);
      weeksActive = Math.ceil(
        (Date.now() - firstLog.getTime()) / (1000 * 60 * 60 * 24 * 7)
      );
    }

    const result = calculateBurnoutScore({
      applicationsLast7Days,
      totalApplications,
      rejections: totalRejections,
      moodScore: latestMood,
      weeksActive,
    });

    return Response.json({
      ...result,
      stats: { applicationsLast7Days, totalApplications, totalRejections, weeksActive, latestMood },
      recentLogs: recentLogs?.slice(0, 7) ?? [],
    });
  } catch (error) {
    console.error("Burnout GET error:", error);
    return Response.json({ error: "Veri alınamadı" }, { status: 500 });
  }
}
