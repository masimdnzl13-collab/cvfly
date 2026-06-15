export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pdfParseModule = await import("pdf-parse") as any;
  const pdfParse = pdfParseModule.default ?? pdfParseModule;
  const data = await pdfParse(buffer);
  return data.text.trim();
}

export async function extractTextFromFile(
  file: File
): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (file.type === "application/pdf") {
    return extractTextFromPDF(buffer);
  }

  if (
    file.type === "text/plain" ||
    file.name.endsWith(".txt")
  ) {
    return buffer.toString("utf-8");
  }

  throw new Error("Desteklenmeyen dosya formatı. Lütfen PDF veya TXT yükleyin.");
}
