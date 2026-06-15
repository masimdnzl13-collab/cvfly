import { NextRequest } from "next/server";
import { searchJobs } from "@/lib/serpapi";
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

    const { keywords, location, configId } = (await request.json()) as {
      keywords?: string[];
      location?: string;
      configId?: string;
    };

    if (!keywords || keywords.length === 0) {
      return Response.json({ error: "En az bir anahtar kelime gerekli" }, { status: 400 });
    }

    const jobs = await searchJobs(keywords, location ?? "Türkiye");

    const { data: existingResults } = await supabase
      .from("agent_results")
      .select("url")
      .eq("user_id", user.id);

    const existingUrls = new Set(existingResults?.map((r) => r.url) ?? []);
    const newJobs = jobs.filter((job) => job.url && !existingUrls.has(job.url));

    if (newJobs.length > 0 && configId) {
      await supabase.from("agent_results").insert(
        newJobs.map((job) => ({
          user_id: user.id,
          config_id: configId,
          title: job.title,
          company: job.company,
          location: job.location,
          url: job.url,
          snippet: job.snippet,
          is_read: false,
        }))
      );

      await supabase
        .from("agent_configs")
        .update({ last_run_at: new Date().toISOString() })
        .eq("id", configId);
    }

    return Response.json({
      total: jobs.length,
      new: newJobs.length,
      jobs: newJobs,
    });
  } catch (error) {
    console.error("Agent search error:", error);
    return Response.json({ error: "Arama sırasında hata oluştu" }, { status: 500 });
  }
}
