import { NextRequest } from "next/server";
import { scrapeJobListing } from "@/lib/scraper";

export async function POST(request: NextRequest) {
  try {
    const { url } = (await request.json()) as { url?: string };

    if (!url) {
      return Response.json({ error: "URL gerekli" }, { status: 400 });
    }

    try {
      new URL(url);
    } catch {
      return Response.json({ error: "Geçersiz URL formatı" }, { status: 400 });
    }

    const text = await scrapeJobListing(url);

    if (!text || text.length < 50) {
      return Response.json(
        { error: "Bu URL'den ilan metni alınamadı. Lütfen ilan metnini manuel girin." },
        { status: 422 }
      );
    }

    return Response.json({ text });
  } catch (error) {
    console.error("Scrape error:", error);
    return Response.json(
      { error: "İlan alınamadı. Lütfen ilan metnini manuel girin." },
      { status: 500 }
    );
  }
}
