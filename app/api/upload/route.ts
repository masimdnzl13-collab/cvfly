import { NextRequest } from "next/server";
import { extractTextFromFile } from "@/lib/pdf-parser";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return Response.json({ error: "Dosya bulunamadı" }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) {
      return Response.json(
        { error: "Dosya boyutu 10MB'dan büyük olamaz" },
        { status: 400 }
      );
    }

    const text = await extractTextFromFile(file);

    if (!text || text.length < 50) {
      return Response.json(
        { error: "CV'den metin çıkarılamadı. Lütfen metin tabanlı bir PDF yükleyin." },
        { status: 400 }
      );
    }

    return Response.json({ text, length: text.length });
  } catch (error) {
    console.error("Upload error:", error);
    return Response.json(
      { error: "Dosya işlenirken hata oluştu" },
      { status: 500 }
    );
  }
}
