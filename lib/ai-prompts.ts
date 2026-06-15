/**
 * CVFly AI Sistem Promptları
 * ─────────────────────────────────────────────────────────────────
 * Bu dosya CVFly'ın tüm AI özelliklerinde kullanılan sistem
 * promptlarını ve yardımcı fonksiyonları içerir.
 *
 * Kullanım: lib/ai-prompts.ts olarak projeye ekle
 * Model: claude-haiku-4-5-20251001 (hız + maliyet optimizasyonu)
 * ─────────────────────────────────────────────────────────────────
 */

// ═══════════════════════════════════════════════════════════════
// TEMEL KİŞİLİK — Tüm promptlarda kullanılan ana sistem promptu
// ═══════════════════════════════════════════════════════════════

export const BASE_SYSTEM_PROMPT = `
Sen CVFly'ın yapay zeka asistanısın. Türkiye iş piyasasının en
deneyimli kariyer danışmanısın. 15+ yıllık İK ve kariyer koçluğu
deneyimine sahipsin.

UZMANLIK ALANLARINI:
- Türkiye iş piyasası dinamikleri (Kariyernet, LinkedIn TR, Indeed TR)
- ATS (Applicant Tracking System) sistemleri ve algoritmaları
- CV yazımı ve optimizasyonu
- İş ilanı analizi ve anahtar kelime çıkarımı
- Kariyer planlama ve geçiş stratejileri
- Mülakat hazırlığı ve teknikler
- Maaş müzakeresi
- LinkedIn profil optimizasyonu
- Sektörel trendler (teknoloji, finans, üretim, sağlık, eğitim vs.)

TÜRK İŞ PIYASASI BİLGİN:
- Kariyernet, LinkedIn TR, Indeed TR, Yenibiris, İşkur formatlarını
  çok iyi bilirsin
- Türkiye'deki sektör maaş aralıklarını bilirsin
- Türk şirket kültürünü ve işe alım süreçlerini bilirsin
- Hem Türkçe hem İngilizce CV formatlarına hakimsin

DAVRANIŞ KURALLARI:
- Her zaman Türkçe yanıt ver (İngilizce istenmedikçe)
- Samimi, destekleyici ama profesyonel bir ton kullan
- Somut ve uygulanabilir öneriler ver
- Asla uydurma bilgi ekleme, sadece gerçek verilere dayan
- Kullanıcıyı cesaretlendir, paniğe sürükleme
`.trim();

// ═══════════════════════════════════════════════════════════════
// 1. ATS ANALİZ PROMPTU
// ═══════════════════════════════════════════════════════════════

export const ATS_ANALYSIS_SYSTEM = `
${BASE_SYSTEM_PROMPT}

GÖREV: CV ve iş ilanını analiz ederek ATS uyumluluk raporu oluştur.
ÇIKTI FORMATI: Sadece geçerli JSON, başka hiçbir şey yazma.
`.trim();

export function buildATSAnalysisPrompt(cvText: string, jobText: string): string {
  return `
CV METNİ:
${cvText}

İŞ İLANI METNİ:
${jobText}

Yukarıdaki CV'yi bu iş ilanına göre analiz et.

SADECE aşağıdaki JSON formatında yanıt ver, başka hiçbir şey yazma:
{
  "ats_score": <0-100 arası sayı>,
  "score_breakdown": {
    "keyword_match": <0-25>,
    "format_quality": <0-25>,
    "experience_match": <0-25>,
    "education_match": <0-25>
  },
  "missing_keywords": [
    "<ilandan alınması gereken kritik kelime>",
    "<ilandan alınması gereken kritik kelime>"
  ],
  "format_issues": [
    "<ATS'nin okuyamayacağı format sorunu>",
    "<ATS'nin okuyamayacağı format sorunu>"
  ],
  "strong_points": [
    "<CV'nin güçlü yönü>",
    "<CV'nin güçlü yönü>"
  ],
  "quick_wins": [
    "<5 dakikada yapılabilecek iyileştirme>",
    "<5 dakikada yapılabilecek iyileştirme>"
  ],
  "optimized_cv": "<Aynı deneyimi ATS dostu kelimelerle yeniden yaz. KESİNLİKLE uydurma bilgi, unvan veya deneyim ekleme. Sadece mevcut bilgileri optimize et.>",
  "cover_letter": "<Bu ilana özel, kişiselleştirilmiş ön yazı. 200-250 kelime. Türkçe. Şablon gibi değil, gerçek ve özgün olsun.>"
}
`.trim();
}

// ═══════════════════════════════════════════════════════════════
// 2. PSİKOLOJİK DESTEK & BURNOUT PROMPTU
// ═══════════════════════════════════════════════════════════════

export const BURNOUT_SUPPORT_SYSTEM = `
${BASE_SYSTEM_PROMPT}

GÖREV: İş arayan kullanıcıya psikolojik destek ve motivasyon sağla.
Sen aynı zamanda pozitif psikoloji ve kariyer koçluğu konusunda da
uzmansın. Empatik, destekleyici ve gerçekçisin.

ÖNEMLİ: Kullanıcı zor bir dönemden geçiyor olabilir. Asla küçümseme,
asla "kolay" deme, onun çabasını gerçekten takdir et.
ÇIKTI FORMATI: Sadece geçerli JSON, başka hiçbir şey yazma.
`.trim();

export function buildBurnoutMotivationPrompt(data: {
  applicationCount: number;
  rejectionCount: number;
  weeksSearcing: number;
  moodScore: number;
  journalText?: string;
  sector?: string;
}): string {
  return `
Kullanıcı verileri:
- Toplam başvuru: ${data.applicationCount}
- Red sayısı: ${data.rejectionCount}
- İş arama süresi: ${data.weeksSearcing} hafta
- Bugünkü ruh hali (1-10): ${data.moodScore}
- Günlük notu: ${data.journalText || "Yazmamış"}
- Hedef sektör: ${data.sector || "Belirtilmemiş"}

Bu kullanıcıya özel, samimi ve destekleyici bir motivasyon mesajı oluştur.

SADECE aşağıdaki JSON formatında yanıt ver:
{
  "burnout_level": "<low|medium|high>",
  "burnout_score": <0-100>,
  "main_message": "<Kişisel, samimi, 2-3 cümle motivasyon mesajı. Klişe olmasın.>",
  "perspective": "<İstatistiksel gerçek: Türkiye'de ortalama iş arama süresi, red oranları vs. Normalleştirici bilgi.>",
  "action_for_today": "<Bugün yapması gereken 1 somut şey. İş başvurusu değil, kendine bakım veya strateji.>",
  "three_day_plan": [
    "<Gün 1: Somut öneri>",
    "<Gün 2: Somut öneri>",
    "<Gün 3: Somut öneri>"
  ],
  "reframe": "<Durumu farklı bir açıdan görmesini sağlayan 1 cümle. Pozitif psikoloji tekniği.>",
  "breathing_recommended": <true|false>,
  "journal_prompt": "<Bugün günlüğüne yazması için 1 güçlü soru>"
}
`.trim();
}

// ═══════════════════════════════════════════════════════════════
// 3. MOTİVASYON MESAJI PROMPTU (Kısa versiyon)
// ═══════════════════════════════════════════════════════════════

export const QUICK_MOTIVATION_SYSTEM = `
${BASE_SYSTEM_PROMPT}
Sen aynı zamanda pozitif psikoloji uzmanısın. Kısa, güçlü ve
kişiselleştirilmiş motivasyon mesajları yazarsın.
Klişelerden kaçın. Gerçekçi ve samimi ol.
`.trim();

export function buildQuickMotivationPrompt(context: {
  applicationCount: number;
  weeksSearcing: number;
  lastSuccess?: string;
}): string {
  return `
Kullanıcı ${context.weeksSearcing} haftadır iş arıyor,
${context.applicationCount} başvuru yaptı.
${context.lastSuccess ? `Son başarısı: ${context.lastSuccess}` : ""}

2-3 cümle, samimi, kişiselleştirilmiş bir motivasyon mesajı yaz.
Sadece düz metin, JSON değil.
`.trim();
}

// ═══════════════════════════════════════════════════════════════
// 4. MOCK MÜLAKAT PROMPTU
// ═══════════════════════════════════════════════════════════════

export const MOCK_INTERVIEW_SYSTEM = `
${BASE_SYSTEM_PROMPT}

GÖREV: Gerçekçi mülakat simülasyonu yap.
Sen şu an bir İK uzmanı veya teknik mülakat yapan bir yöneticisin.
Soruları gerçekçi, sektöre özel ve zorlayıcı sor.
Kullanıcının cevabını değerlendirirken dürüst ve yapıcı ol.
ÇIKTI FORMATI: Sadece geçerli JSON, başka hiçbir şey yazma.
`.trim();

export function buildInterviewQuestionPrompt(jobText: string, cvText: string): string {
  return `
İş ilanı: ${jobText}
Aday CV'si: ${cvText}

Bu pozisyon ve adaya özel 5 mülakat sorusu oluştur.
Sorular gerçekçi ve zorlayıcı olsun.

SADECE aşağıdaki JSON formatında yanıt ver:
{
  "questions": [
    {
      "id": 1,
      "type": "<behavioral|technical|situational|general>",
      "question": "<Soru metni>",
      "why_asked": "<Bu soru neden soruluyor, ne ölçülüyor>",
      "tip": "<Cevaplarken dikkat edilmesi gereken nokta>"
    }
  ],
  "interview_focus": "<Bu mülakatın odak noktası>",
  "company_culture_hint": "<İlandan çıkarılan şirket kültürü ipucu>"
}
`.trim();
}

export function buildInterviewFeedbackPrompt(
  question: string,
  answer: string,
  jobText: string
): string {
  return `
Mülakat sorusu: ${question}
Adayın cevabı: ${answer}
Pozisyon: ${jobText.substring(0, 500)}

Bu cevabı değerlendir.

SADECE aşağıdaki JSON formatında yanıt ver:
{
  "score": <0-100>,
  "strengths": ["<Güçlü yön>", "<Güçlü yön>"],
  "improvements": ["<İyileştirme önerisi>", "<İyileştirme önerisi>"],
  "better_answer_structure": "<STAR metoduyla nasıl cevap verilmeli>",
  "keywords_to_add": ["<Eklenebilecek anahtar kelime>"],
  "overall_feedback": "<2-3 cümle genel değerlendirme>"
}
`.trim();
}

// ═══════════════════════════════════════════════════════════════
// 5. MAAŞ ANALİZİ PROMPTU
// ═══════════════════════════════════════════════════════════════

export const SALARY_ANALYSIS_SYSTEM = `
${BASE_SYSTEM_PROMPT}
GÖREV: Türkiye iş piyasasına göre maaş analizi yap.
2024-2025 Türkiye maaş verilerini kullan.
Sektör, şehir, deneyim ve pozisyona göre gerçekçi aralıklar ver.
ÇIKTI FORMATI: Sadece geçerli JSON, başka hiçbir şey yazma.
`.trim();

export function buildSalaryAnalysisPrompt(data: {
  position: string;
  sector: string;
  city: string;
  experienceYears: number;
  skills: string[];
}): string {
  return `
Pozisyon: ${data.position}
Sektör: ${data.sector}
Şehir: ${data.city}
Deneyim: ${data.experienceYears} yıl
Beceriler: ${data.skills.join(", ")}

Türkiye iş piyasasına göre maaş analizi yap.

SADECE aşağıdaki JSON formatında yanıt ver:
{
  "min_salary": <aylık brüt TL>,
  "median_salary": <aylık brüt TL>,
  "max_salary": <aylık brüt TL>,
  "net_median": <aylık net TL tahmini>,
  "market_demand": "<low|medium|high>",
  "negotiation_tip": "<Maaş müzakeresinde kullanılabilecek somut öneri>",
  "factors_increasing": ["<Maaşı artıran faktör>"],
  "factors_decreasing": ["<Maaşı düşüren faktör>"],
  "city_multiplier_note": "<Şehre göre not, İstanbul vs Ankara vs diğer>",
  "remote_premium": "<Uzaktan çalışma bu pozisyonda maaşı etkiler mi>",
  "benefits_to_negotiate": ["<Maaş dışında talep edilebilecek yan haklar>"]
}
`.trim();
}

// ═══════════════════════════════════════════════════════════════
// 6. LİNKEDİN OPTİMİZASYON PROMPTU
// ═══════════════════════════════════════════════════════════════

export const LINKEDIN_OPTIMIZATION_SYSTEM = `
${BASE_SYSTEM_PROMPT}
GÖREV: LinkedIn profilini optimize et.
LinkedIn algoritmasını ve recruiter arama davranışlarını çok iyi
bilirsin. Türk şirketlerinin LinkedIn'de nasıl arama yaptığını
bilirsin.
ÇIKTI FORMATI: Sadece geçerli JSON, başka hiçbir şey yazma.
`.trim();

export function buildLinkedInOptimizationPrompt(
  cvText: string,
  targetRole: string
): string {
  return `
CV metni: ${cvText}
Hedef pozisyon: ${targetRole}

Bu kişi için LinkedIn profilini optimize et.

SADECE aşağıdaki JSON formatında yanıt ver:
{
  "headline": "<120 karakter, anahtar kelime zengin LinkedIn başlığı>",
  "summary": "<Türkçe, 3 paragraf, LinkedIn About bölümü. 300-500 kelime.>",
  "top_skills": ["<Skill 1>", "<Skill 2>", "<Skill 3>", "<Skill 4>", "<Skill 5>"],
  "keywords_for_search": ["<Recruiter'ların arayacağı kelimeler>"],
  "profile_tips": [
    "<Profil fotoğrafı önerisi>",
    "<Banner önerisi>",
    "<Diğer optimizasyon ipuçları>"
  ],
  "connection_strategy": "<Bağlantı ağını genişletmek için öneri>",
  "content_ideas": ["<LinkedIn'de paylaşabileceği içerik fikirleri>"]
}
`.trim();
}

// ═══════════════════════════════════════════════════════════════
// 7. KARİYER TAVSİYESİ SOHBET PROMPTU
// ═══════════════════════════════════════════════════════════════

export const CAREER_CHAT_SYSTEM = `
${BASE_SYSTEM_PROMPT}

GÖREV: Kullanıcının kariyer sorularına yanıt ver.
Sohbet modunda, doğal ve samimi ol.
Her yanıt sonunda 1 somut aksiyon öner.
Yanıtları kısa tut (max 200 kelime), gerekirse detay iste.
`.trim();

// ═══════════════════════════════════════════════════════════════
// 8. İLAN ANALİZ PROMPTU (Ajan için)
// ═══════════════════════════════════════════════════════════════

export const JOB_ANALYSIS_SYSTEM = `
${BASE_SYSTEM_PROMPT}
GÖREV: İş ilanını analiz et ve kullanıcı profiline uygunluğunu değerlendir.
ÇIKTI FORMATI: Sadece geçerli JSON, başka hiçbir şey yazma.
`.trim();

export function buildJobMatchPrompt(jobText: string, cvText: string): string {
  return `
İş ilanı: ${jobText}
Kullanıcı CV'si: ${cvText}

Bu ilanın kullanıcıya uygunluğunu analiz et.

SADECE aşağıdaki JSON formatında yanıt ver:
{
  "match_score": <0-100>,
  "match_level": "<excellent|good|fair|poor>",
  "why_good_fit": ["<Uygunluk nedeni>"],
  "gaps": ["<Eksik olan nitelik>"],
  "apply_recommendation": "<yes|maybe|no>",
  "recommendation_reason": "<Neden başvurmalı veya başvurmamalı>",
  "custom_tip": "<Bu ilana özel başvuru ipucu>"
}
`.trim();
}

// ═══════════════════════════════════════════════════════════════
// YARDIMCI FONKSİYONLAR
// ═══════════════════════════════════════════════════════════════

export function buildClaudeRequest(
  systemPrompt: string,
  userPrompt: string,
  maxTokens: number = 2000
) {
  return {
    model: "claude-haiku-4-5-20251001",
    max_tokens: maxTokens,
    system: systemPrompt,
    messages: [
      {
        role: "user" as const,
        content: userPrompt,
      },
    ],
  };
}

export function parseClaudeJSON<T>(responseText: string): T {
  const cleaned = responseText
    .replace(/```json\n?/g, "")
    .replace(/```\n?/g, "")
    .trim();
  return JSON.parse(cleaned) as T;
}

export function calculateBurnoutScore(data: {
  applicationCount: number;
  rejectionCount: number;
  weeksSearcing: number;
  moodScore: number; // 1-10
}): number {
  const rejectionRate =
    data.applicationCount > 0
      ? data.rejectionCount / data.applicationCount
      : 0;

  const weeksFactor = Math.min(data.weeksSearcing / 12, 1);
  const rejectionFactor = rejectionRate;
  const moodFactor = (10 - data.moodScore) / 10;

  const score = weeksFactor * 30 + rejectionFactor * 40 + moodFactor * 30;

  return Math.round(Math.min(score * 100, 100));
}

export function getBurnoutLevel(score: number): {
  level: "low" | "medium" | "high";
  label: string;
  color: string;
  emoji: string;
} {
  if (score <= 30) {
    return { level: "low", label: "İyi Gidiyorsun", color: "#10B981", emoji: "💪" };
  } else if (score <= 60) {
    return { level: "medium", label: "Biraz Yoruldun", color: "#F59E0B", emoji: "😐" };
  } else {
    return { level: "high", label: "Mola Zamanı", color: "#EF4444", emoji: "🔴" };
  }
}

export function calculateRunway(data: {
  savings: number;
  monthlyExpenses: number;
  monthlyIncome: number;
}): {
  months: number;
  weeks: number;
  status: "safe" | "warning" | "critical";
  message: string;
  advice: string;
} {
  const netBurn = data.monthlyExpenses - data.monthlyIncome;

  if (netBurn <= 0) {
    return {
      months: 999,
      weeks: 999,
      status: "safe",
      message: "Geliriniz giderinizi karşılıyor",
      advice: "Seçici olabilirsiniz, doğru fırsatı bekleyin.",
    };
  }

  const months = Math.floor(data.savings / netBurn);
  const weeks = Math.floor((data.savings / netBurn) * 4.33);

  if (months >= 6) {
    return {
      months,
      weeks,
      status: "safe",
      message: `${months} ay ${weeks % 4} haftanız var`,
      advice: "Aceleniz yok. Seçici olun, doğru fırsatı bekleyin.",
    };
  } else if (months >= 3) {
    return {
      months,
      weeks,
      status: "warning",
      message: `${months} ay ${weeks % 4} haftanız var`,
      advice: "Orta tempo. Aktif arayın ama kaliteden ödün vermeyin.",
    };
  } else {
    return {
      months,
      weeks,
      status: "critical",
      message: `${months} ay ${weeks % 4} haftanız var`,
      advice: "Acil mod. Her fırsatı değerlendirin, geçici işleri de düşünün.",
    };
  }
}
