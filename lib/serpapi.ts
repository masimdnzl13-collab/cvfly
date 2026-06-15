import axios from "axios";

export interface JobResult {
  title: string;
  company: string;
  location: string;
  url: string;
  snippet: string;
}

export async function searchJobs(
  keywords: string[],
  location: string = "Türkiye"
): Promise<JobResult[]> {
  const query = keywords.join(" ") + " iş ilanı";

  const response = await axios.get("https://serpapi.com/search.json", {
    params: {
      engine: "google_jobs",
      q: query,
      location,
      hl: "tr",
      gl: "tr",
      api_key: process.env.SERPAPI_KEY,
    },
    timeout: 15000,
  });

  const data = response.data as {
    jobs_results?: Array<{
      title?: string;
      company_name?: string;
      location?: string;
      apply_options?: Array<{ link?: string }>;
      description?: string;
    }>;
  };

  if (!data.jobs_results) return [];

  return data.jobs_results.map((job) => ({
    title: job.title ?? "",
    company: job.company_name ?? "",
    location: job.location ?? "",
    url: job.apply_options?.[0]?.link ?? "",
    snippet: (job.description ?? "").slice(0, 300),
  }));
}
