import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export interface AnalysisResult {
  ats_score: number;
  missing_keywords: string[];
  format_issues: string[];
  strong_points: string[];
  optimized_cv: string;
  cover_letter: string;
}

export async function analyzeCV(
  cvText: string,
  jobText: string
): Promise<AnalysisResult> {
  const message = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 4096,
    system:
      "Sen bir CV ve iş başvurusu uzmanısın. Türkiye iş piyasasını çok iyi biliyorsun. SADECE JSON döndür, başka hiçbir şey yazma. JSON dışında tek bir karakter bile ekleme.",
    messages: [
      {
        role: "user",
        content: `CV: ${cvText}

İlan: ${jobText}

SADECE bu JSON formatında döndür, hiçbir ek metin ekleme:
{
  "ats_score": <0-100 arası sayı>,
  "missing_keywords": ["eksik kelime 1", "eksik kelime 2"],
  "format_issues": ["format sorunu 1", "format sorunu 2"],
  "strong_points": ["güçlü nokta 1", "güçlü nokta 2"],
  "optimized_cv": "<ATS dostu yeniden yazılmış CV, kesinlikle uydurma bilgi ekleme, sadece mevcut bilgileri düzenle>",
  "cover_letter": "<bu ilana özel 200-250 kelime Türkçe ön yazı>"
}`,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") {
    throw new Error("Claude API beklenen formatta yanıt vermedi");
  }

  const jsonText = content.text.trim();
  const result = JSON.parse(jsonText) as AnalysisResult;
  return result;
}

export async function generateMotivationMessage(
  weeksSearching: number,
  totalApplications: number,
  rejections: number
): Promise<string> {
  const message = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 512,
    messages: [
      {
        role: "user",
        content: `Sen empatik bir kariyer koçusun. Türkçe, samimi ve motive edici bir mesaj yaz.

Kullanıcı ${weeksSearching} haftadır iş arıyor, ${totalApplications} başvuru yaptı, ${rejections} red aldı.

2-3 cümlelik kısa, samimi ve motive edici bir mesaj yaz. Gerçekçi ol, boş umut verme. SADECE mesajı yaz, başka hiçbir şey ekleme.`,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") return "";
  return content.text.trim();
}
