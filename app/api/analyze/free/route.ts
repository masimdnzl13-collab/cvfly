import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(request: NextRequest) {
  try {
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

    const message = await anthropic.messages.create({
      model: "claude-haiku-20240307",
      max_tokens: 1024,
      system:
        "Sen bir CV uzmanısın. SADECE JSON döndür, başka hiçbir şey yazma.",
      messages: [
        {
          role: "user",
          content: `CV: ${cvText.slice(0, 3000)}

İlan: ${jobText.slice(0, 2000)}

SADECE bu JSON formatında döndür:
{
  "ats_score": <0-100>,
  "missing_keywords": ["kelime1", "kelime2"],
  "format_issues": ["sorun1", "sorun2"],
  "strong_points": ["güçlü nokta1", "güçlü nokta2"]
}`,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      return Response.json({ error: "AI yanıt hatası" }, { status: 500 });
    }

    const result = JSON.parse(content.text.trim());
    return Response.json(result);
  } catch (error) {
    console.error("Free analyze error:", error);
    return Response.json({ error: "Analiz yapılamadı" }, { status: 500 });
  }
}
