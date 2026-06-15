"use client";

import { useState, useRef } from "react";

interface Props {
  onTextExtracted: (text: string) => void;
}

export default function CVUpload({ onTextExtracted }: Props) {
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"upload" | "paste">("upload");
  const [pastedText, setPastedText] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    if (!file.name.match(/\.(pdf|txt)$/i)) {
      setError("Sadece PDF ve TXT formatı destekleniyor.");
      return;
    }
    setError("");
    setLoading(true);
    setFileName(file.name);

    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: form });
      const data = (await res.json()) as { text?: string; error?: string };
      if (!res.ok || !data.text) {
        setError(data.error ?? "Dosya işlenemedi.");
        return;
      }
      onTextExtracted(data.text);
    } catch {
      setError("Yükleme hatası. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handlePasteSubmit() {
    if (pastedText.trim().length < 100) {
      setError("CV metni çok kısa görünüyor.");
      return;
    }
    setError("");
    onTextExtracted(pastedText.trim());
    setFileName("Yapıştırılan metin");
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 text-sm font-medium">
        <button
          onClick={() => setMode("upload")}
          className={`px-3 py-1.5 rounded-lg transition-colors ${mode === "upload" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
        >
          Dosya Yükle
        </button>
        <button
          onClick={() => setMode("paste")}
          className={`px-3 py-1.5 rounded-lg transition-colors ${mode === "paste" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
        >
          Metin Yapıştır
        </button>
      </div>

      {mode === "upload" ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
            dragging
              ? "border-blue-400 bg-blue-50"
              : fileName
              ? "border-emerald-300 bg-emerald-50"
              : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
          {loading ? (
            <div className="flex flex-col items-center gap-2">
              <svg className="animate-spin w-8 h-8 text-blue-500" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span className="text-sm text-gray-500">İşleniyor...</span>
            </div>
          ) : fileName ? (
            <div className="flex flex-col items-center gap-2">
              <div className="text-2xl">✅</div>
              <p className="text-sm font-medium text-emerald-700">{fileName}</p>
              <p className="text-xs text-gray-400">Değiştirmek için tıklayın</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl">📄</div>
              <p className="text-sm font-semibold text-gray-700">
                PDF veya TXT dosyasını sürükleyin
              </p>
              <p className="text-xs text-gray-400">veya tıklayarak seçin • Maks. 10MB</p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <textarea
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            placeholder="CV'nizin tüm metnini buraya yapıştırın..."
            rows={8}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handlePasteSubmit}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
          >
            CV Metnini Kullan
          </button>
        </div>
      )}

      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-100 px-3 py-2 rounded-lg">
          {error}
        </p>
      )}
    </div>
  );
}
