import axios from "axios";
import * as cheerio from "cheerio";

export async function scrapeJobListing(url: string): Promise<string> {
  const response = await axios.get(url, {
    timeout: 10000,
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "tr-TR,tr;q=0.9,en-US;q=0.8,en;q=0.7",
    },
  });

  const $ = cheerio.load(response.data as string);

  $("script, style, nav, footer, header, aside, .ad, .advertisement").remove();

  const selectors = [
    '[class*="job-description"]',
    '[class*="job-detail"]',
    '[class*="position-description"]',
    '[id*="job-description"]',
    '[id*="jobDescription"]',
    "article",
    "main",
    ".content",
    "#content",
  ];

  let text = "";
  for (const selector of selectors) {
    const el = $(selector).first();
    if (el.length) {
      text = el.text();
      break;
    }
  }

  if (!text) {
    text = $("body").text();
  }

  return text
    .replace(/\s+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, 8000);
}
