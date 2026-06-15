import { NextRequest } from "next/server";
import { searchJobs } from "@/lib/serpapi";
import { createServiceSupabaseClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return Response.json({ error: "Yetkisiz" }, { status: 401 });
  }

  try {
    const supabase = await createServiceSupabaseClient();

    const { data: activeConfigs } = await supabase
      .from("agent_configs")
      .select("*")
      .eq("is_active", true);

    if (!activeConfigs || activeConfigs.length === 0) {
      return Response.json({ message: "Aktif ajan yok", processed: 0 });
    }

    let totalNew = 0;

    for (const config of activeConfigs) {
      try {
        const jobs = await searchJobs(config.keywords, config.location);

        const { data: existingResults } = await supabase
          .from("agent_results")
          .select("url")
          .eq("user_id", config.user_id);

        const existingUrls = new Set(existingResults?.map((r) => r.url) ?? []);
        const newJobs = jobs.filter((job) => job.url && !existingUrls.has(job.url));

        if (newJobs.length > 0) {
          await supabase.from("agent_results").insert(
            newJobs.map((job) => ({
              user_id: config.user_id,
              config_id: config.id,
              title: job.title,
              company: job.company,
              location: job.location,
              url: job.url,
              snippet: job.snippet,
              is_read: false,
            }))
          );

          totalNew += newJobs.length;
        }

        await supabase
          .from("agent_configs")
          .update({ last_run_at: new Date().toISOString() })
          .eq("id", config.id);
      } catch (err) {
        console.error(`Config ${config.id} processing error:`, err);
      }
    }

    return Response.json({
      message: "Tarama tamamlandı",
      processed: activeConfigs.length,
      newJobsFound: totalNew,
    });
  } catch (error) {
    console.error("Schedule error:", error);
    return Response.json({ error: "Cron job hatası" }, { status: 500 });
  }
}
