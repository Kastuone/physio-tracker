// Integrated ACL Reconstruction (Hamstring Autograft) + Dr. Güray Aydın Hypertrophy System
// 3-Day Hybrid Periodization (Tuesday / Thursday / Saturday) with 4-Stage Return to Play (RTP).
// Surgery Reference (Post-Op): 2026-07-30 · Program Start Reference: 2026-10-19.
// Weeks 1–6 (Post-Op 12–17): Stage 1 Foundation Block (preserved for historical accuracy).
// Weeks 7–8 (Post-Op 18–19): Stage 2 Auto-upgraded Lower-Body Block (incl. Unilateral Leg Extension) & Treadmill Levels 1–5.
// Weeks 9–14 (Post-Op 20–25): Stage 3 — Faz 3A (Aktif): 6–8 / 8–10 rep strength shift, Faz 3A Treadmill, Outdoor Low-Mod Field Drills.
// Weeks 15–19 (Post-Op 26–30): Stage 3 — Faz 3B (Kilitli — 6. Ay İzokinetik ≥ %85 LSI sonrası açılır).
// Week 20+ (Post-Op 31–32+ / 8. Ay · Mart 2027): Stage 4 Return to Play.

export const SURGERY_DATE = "2026-07-30";
export const DEFAULT_PROGRAM_START = "2026-10-19";
export const ISO_6M_TARGET_DATE = "2027-01-30"; // 6. Ay İzokinetik Test hedefi (Ocak Sonu 2027)
export const RTS_TARGET_WEEKS = 32; // Mart 2027 RTT (Antrenmana Dönüş · Post-Op ~8. Ay / 32. Hafta)
export const RTC_MIN_MONTHS = 9; // Güvenli Rekabetçi Maça Dönüş biyolojik tabanı (>= 9 Ay · 2027-04-30)
export const RTC_TARGET_DATE = "2027-04-30";
export const STAGE2_UPGRADE_WEEK = 7; // Program Week 7 = Post-Op Week 18 (30 Kas – 6 Ara 2026)
export const STAGE3A_START_WEEK = 9; // Program Week 9 = Post-Op Week 20 (14–20 Ara 2026, 17 Ara = Post-Op 20. hf)
export const JAN15_RAMP_WEEK = 13; // Program Week 13 (11–17 Ocak 2027 · 15 Ocak Rampa %85 & Yeni Salon Bloğu)
export const STAGE3B_START_WEEK = 15; // Program Week 15 = Post-Op Week 26 (Ocak Sonu 2027 · 6. Ay İzokinetik Eşiği)
export const STAGE4A_START_WEEK = 20; // Program Week 20 = Post-Op ~31–32. Hf (Mart 2027 · Faz 4A RTT)
export const STAGE4B_START_WEEK = 27; // Program Week 27+ = Post-Op ~38–39+ Hf (Nisan Sonu – Mayıs 2027 · >= 9. Ay Faz 4B RTC)

export const CLINICAL_PROFILE = {
  surgeryDate: SURGERY_DATE,
  surgeryLabel: "30 Temmuz 2026 (2026-07-30)",
  graftType: "İzole Sağ Hamstring Otogrefti ACLR (Menisküs/Kıkırdak/LET yok)",
  athlete: "95 kg / 190 cm / Futbol 9 Numara",
  weightKg: 95,
  heightCm: 190,
  position: "Futbol 9 Numara",
  minRtcMonths: RTC_MIN_MONTHS,
  rtcFloorDate: RTC_TARGET_DATE,
};

export const PR_TRACKED_EXERCISES = [
  { id: "db_rdl", label: "RDL", fallbacks: [] },
  {
    id: "barbell_box_squat",
    label: "Barbell Box Squat",
    fallbacks: ["goblet_box_squat"],
  },
  {
    id: "uni_leg_extension",
    label: "Tek Bacak Leg Ext.",
    fallbacks: ["mod_uni_leg_extension"],
  },
  {
    id: "uni_leg_curl",
    label: "Unilateral Leg Curl",
    fallbacks: ["prone_deep_leg_curl", "leg_curl_21"],
  },
];

export const ACLRSI_SUBSCALES = [
  {
    id: "perf",
    label: "Performans Güveni",
    codeLabel: "M1, 4, 5, 8, 11",
    keys: ["m1", "m4", "m5", "m8", "m11"],
  },
  {
    id: "risk",
    label: "Risk Algısı",
    codeLabel: "M2, 10",
    keys: ["m2", "m10"],
  },
  {
    id: "emotion",
    label: "Duygular",
    codeLabel: "M3, 6, 7, 9, 12",
    keys: ["m3", "m6", "m7", "m9", "m12"],
  },
];

export const ACLRSI_ITEMS = [
  {
    id: "m1",
    code: "M1",
    subscale: "Performans Güveni",
    question: "Spora döndüğünde sakatlık öncesi performans düzeyine ulaşacağına güvenin",
  },
  {
    id: "m2",
    code: "M2",
    subscale: "Risk Algısı",
    question: "Oyun sırasında dizini yeniden sakatlama düşüncesinden uzak olma (10 = sıfır kaygı)",
  },
  {
    id: "m3",
    code: "M3",
    subscale: "Duygular",
    question: "Spor yapma düşüncesinde gerginlik veya tedirginlik yaşamama (10 = tam rahat)",
  },
  {
    id: "m4",
    code: "M4",
    subscale: "Performans Güveni",
    question: "Dizinin yüksek maç baskısı ve yüklenme altında sağlam kalacağına güvenin",
  },
  {
    id: "m5",
    code: "M5",
    subscale: "Performans Güveni",
    question: "Sakatlanma korkusu olmadan kendi oyununu tam eforla oynayabilme güvenin",
  },
  {
    id: "m6",
    code: "M6",
    subscale: "Duygular",
    question: "Dizinle ilgili hayal kırıklığı veya moral bozukluğu hissetmeme (10 = hiç yok)",
  },
  {
    id: "m7",
    code: "M7",
    subscale: "Duygular",
    question: "Antrenman ve maç sırasında dizin için endişelenmeme (10 = tam odak)",
  },
  {
    id: "m8",
    code: "M8",
    subscale: "Performans Güveni",
    question: "Dizinin keskin yön değiştirme, frenleme ve sıçramalara dayanacağına güvenin",
  },
  {
    id: "m9",
    code: "M9",
    subscale: "Duygular",
    question: "İkili mücadele veya ters temasta dizin boşa çıkacağı korkusunun olmaması (10 = korku yok)",
  },
  {
    id: "m10",
    code: "M10",
    subscale: "Risk Algısı",
    question: "Yeniden ameliyat ve rehabilitasyon sürecinden geçme kaygısının olmaması (10 = hiç yok)",
  },
  {
    id: "m11",
    code: "M11",
    subscale: "Performans Güveni",
    question: "Sahada kendini sakınmadan %100 kapasiteyle mücadele edebilme güvenin",
  },
  {
    id: "m12",
    code: "M12",
    subscale: "Duygular",
    question: "Rekabetçi futbola dönüş düşüncesinde zihinsel sakinlik ve rahatlık (10 = tam sakin)",
  },
];

export function calcAclRsiScores(items = {}) {
  const numOf = (k) => {
    const raw = items?.[k];
    if (raw === undefined || raw === null || raw === "") return null;
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 && n <= 10 ? n : null;
  };
  const allVals = ACLRSI_ITEMS.map((it) => ({
    ...it,
    val: numOf(it.id),
  })).filter((x) => x.val !== null);
  if (!allVals.length) {
    return {
      filledCount: 0,
      total: null,
      subscales: { perf: null, risk: null, emotion: null },
      lowItems: [],
    };
  }
  const total =
    (allVals.reduce((sum, x) => sum + x.val, 0) / allVals.length) * 10;
  const subscales = {};
  for (const sub of ACLRSI_SUBSCALES) {
    const subVals = sub.keys.map(numOf).filter((v) => v !== null);
    subscales[sub.id] = subVals.length
      ? (subVals.reduce((a, b) => a + b, 0) / subVals.length) * 10
      : null;
  }
  const lowItems = allVals.filter((x) => x.val <= 7);
  return {
    filledCount: allVals.length,
    total,
    subscales,
    lowItems,
  };
}

// Stage 1 Warm-Up (Weeks 1–6 · Post-Op 11–16)
export const WARMUP_PROTOCOL = {
  tag: "HER 3 GÜN ZORUNLU · 15 DK",
  title: "Antrenman Öncesi Standart Nöromüsküler Hazırlık",
  subtitle:
    "Her 3 gün zorunlu · 15 dakika · Kıkırdak yağlanması ve artrojenik kas inhibisyonunu kırma",
  items: [
    {
      id: "warmup_bike",
      name: "Kondisyon Bisikleti (Seviye 4 Direnç, Yüksek Kadans)",
      prescription: "10-12 dk",
      detail:
        "Eklem içi sinovyal sıvı difüzyonu ve dokuyu ısıtmak için yüksek kadansla akıcı çevir.",
    },
    {
      id: "warmup_slr",
      name: "Ayak Bileği Ağırlıklı Düz Bacak Kaldırma (SLR - 3 kg)",
      prescription: "2 × 12 tekrar",
      detail:
        "Minderde ayak bileğinde 3 kg ağırlıkla; tepe noktada 2 saniye tam kuadriseps kilitlemeli.",
    },
    {
      id: "warmup_bridge",
      name: "Çift / Tek Bacak Kalça Köprüsü (Glute Bridge)",
      prescription: "2 × 15 sn tutuş",
      detail:
        "Posterior zinciri ve kalça stabilizatörlerini ana alt vücut bloğu öncesi ateşle.",
    },
  ],
};

// Stage 2+ Warm-Up (Week 7+ · Post-Op 17+)
export const WARMUP_PROTOCOL_STAGE2 = {
  tag: "HER 3 GÜN ZORUNLU · 10 DK (17. HF+)",
  title: "Antrenman Öncesi Nöromüsküler Hazırlık (Bisiklet + Geri Yürüyüş)",
  subtitle:
    "Her 3 gün sabit · 10 dakika · Eklem yağlanması, VMO aktivasyonu ve tam ekstansiyon refleksi",
  items: [
    {
      id: "warmup_bike",
      name: "Kondisyon Bisikleti (Seviye 4–5 Direnç)",
      prescription: "5 dk",
      detail:
        "Eklemi yağlamak ve dokuyu ısıtmak için orta-yüksek kadansla 5 dakika akıcı çevir.",
    },
    {
      id: "warmup_reverse_walk",
      name: "Eğimli Geri Yürüyüş (Koşu Bandı)",
      prescription: "5 dk · %5–10 eğim",
      detail:
        "2.5–3.5 km/s hız, %5–10 eğim. Yan tutamaçtan hafif destekle dik dur; her adımda parmak ucundan topuğa basarak sağ dizini geriye tam kilitle (VMO aktivasyonu, sıfır darbe).",
    },
  ],
};

export function getWarmupForWeek(week) {
  return (Number(week) || 1) >= STAGE2_UPGRADE_WEEK
    ? WARMUP_PROTOCOL_STAGE2
    : WARMUP_PROTOCOL;
}

// Stage 2+ & Faz 3A/3B Running & Field Protocol (Levels 1–5 + Faz 3A Gear + Faz 3B Saha/COD)
export const RUNNING_PROTOCOL = {
  tag: "HAFTADA 2 GÜN (SALI & CUMARTESİ SONU) · KOŞU BANDI (%1 EĞİM) & SAHA",
  title: "Koşu Bandı & Saha Hız Protokolü (Seviye 1–5 · Faz 3A · Faz 3B COD)",
  subtitle:
    "Eğim baştan sona %1 sabit. Seviye 5 (3.37 km), Faz 3A 18.5 dk kesintisiz koşu (8.5–9.0 km/s) ve 4×4 dk hız bloğu (9.5–10.0 km/s) baz eşikleri tamamlandı. 15 Ocak dönüşünde %85 rampa sonrası Faz 3A vitesi sürdürülür; Faz 3B Saha/COD 6. ay izokinetik >= %85 LSI ile açılır.",
  rules: [
    "Eğim %1.0 sabit: Düz (0) banda kıyasla kaval kemiği öne kayma stresini azaltır, yükü arka zincire dengeli dağıtır.",
    "Akut yük kuralı: 8–10RM maksimal kuvvet testi ile >= 9.0 km/s yüksek tempolu koşuyu aynı güne yığma; zorunluysa koşuyu ağırlıktan önce yap.",
    "Soğuma zorunlu: Son tur bitince bandı direkt kapatma; 2–3 dk 4.0 km/s soğuma yürüyüşü yap.",
    "24 Saat Kuralı: Ertesi sabah dizde şişlik, ağrılı ark (>= 3/10) veya Aşil sertliği olursa %85 rampa / bir önceki basamağa dönülür.",
  ],
  levels: [
    {
      level: "1",
      phase: "2",
      criterionId: "run_lvl_1",
      name: "Seviye 1 · 100m Jog / Yürüyüş",
      incline: "%1 sabit",
      jog: "45 sn · 8.5 km/s",
      walk: "75–90 sn · 5.5 km/s",
      rounds: "8 Tur",
      total: "~16–18 dk · ~800–850m net koşu",
      cue: "Amaç hız değil yaylanma ve yumuşak basış. Banda 'güm güm' vurmadan yüksek kadansla koş.",
    },
    {
      level: "2",
      phase: "2",
      criterionId: "run_lvl_2",
      name: "Seviye 2 · 200m Jog / 200m Yürüyüş",
      incline: "%1 sabit",
      jog: "90 sn · 8.5 km/s",
      walk: "90 sn – 2 dk · 5.5 km/s",
      rounds: "8 Tur",
      total: "~24–28 dk · 1.600m net koşu (3.200m toplam)",
      cue: "Hızı 8.5 km/s sabit tut; tek seferdeki kesintisiz koşu süresini 90 saniyeye oturt.",
    },
    {
      level: "3",
      phase: "2",
      criterionId: "run_lvl_3",
      name: "Seviye 3 · 400m Jog / 200m Yürüyüş",
      incline: "%1 sabit",
      jog: "2 dk 50 sn · 8.5 km/s",
      walk: "2 dk 10 sn · 5.5 km/s",
      rounds: "5 Tur (İlk geçişte 4 tur opsiyonel)",
      total: "~25 dk · 2.000m net koşu (3.000m toplam)",
      cue: "Son turlarda bacak ağırlaşınca adımı uzatıp topuğa yığılma; sıfır dinamik valgus.",
    },
    {
      level: "4",
      phase: "2",
      criterionId: "run_lvl_4",
      name: "Seviye 4 · 800m Jog / 200m Yürüyüş",
      incline: "%1 sabit",
      jog: "5 dk 35 sn · 8.5–9.0 km/s",
      walk: "2 dk 10 sn · 5.5 km/s",
      rounds: "3 Tur",
      total: "~23–24 dk · 2.400m net koşu (3.000m toplam)",
      cue: "Nefes ve kas dayanıklılığı uyumu; ritim veya simetri bozulursa yürüyüşe geç.",
    },
    {
      level: "5",
      phase: "2",
      criterionId: "run_lvl_5",
      name: "Seviye 5 · 4 × 5 dk 8.5 km/s (%1 Eğim)",
      incline: "%1 sabit",
      jog: "5 dk · 8.5 km/s",
      walk: "1–2 dk · 5.0–5.5 km/s",
      rounds: "4 Set",
      total: "3.37 km · 20 dk net koşu",
      cue: "Seviye 5 tamamlandı — Faz 3A koşu bandı vitesine geçiş baz kriteri.",
    },
    {
      level: "3a_cont",
      phase: "3A",
      criterionId: "run_3a_cont",
      name: "Faz 3A Kesintisiz (15–18+ dk @ 8.5–9.0)",
      incline: "%1 sabit",
      jog: "15–18.5 dk · 8.5–9.0 km/s",
      walk: "Başta/sonda 2–3 dk · 4.5–5.5 km/s",
      rounds: "1 Kesintisiz Blok",
      total: "Baz Eşik: 18.5 dk kesintisiz (8.5–9.0 km/s) tamamlandı",
      cue: "Faz 3A dayanıklılık vitesi: Sabit yüksek kadansla kesintisiz, akıcı ve sessiz koşu mekaniği.",
    },
    {
      level: "3a_speed",
      phase: "3A",
      criterionId: "run_3a_speed",
      highSpeed: true,
      name: "Faz 3A Hız Bloğu (4x4 dk @ 9.0–9.5)",
      incline: "%1 sabit",
      jog: "4 dk · 9.0–10.0 km/s",
      walk: "90 sn · 5.5 km/s",
      rounds: "4 Tur",
      total: "Baz Eşik: 4×4 dk hız bloğu (9.5–10.0 km/s) tamamlandı",
      cue: "Faz 3A hız vitesi: >= 9.0 km/s bandında kısa seri adımlar; aynı gün 8–10RM max bacak testiyle çakıştırma.",
    },
    {
      level: "3b_cod",
      phase: "3B",
      criterionId: "s3b_decel_cod",
      unlockCriterionId: "iso_6m_lsi85",
      highSpeed: true,
      name: "Faz 3B Saha / COD",
      incline: "Çim / Saha",
      jog: "Yavaşlama & 45°–120° COD",
      walk: "1:3 Tam Toparlanma",
      rounds: "3–4 Blok",
      total: "6. Ay İzokinetik >= %85 LSI & >= 2.5 Nm/kg sonrası açılır",
      cue: "Kademeli frenleme (deceleration), 45°–120° planlı ve reaktif yön değiştirme (COD) ile topla saha entegrasyonu.",
    },
  ],
};

export function formatRunLevel(level) {
  if (!level) return "";
  if (level === "3a_cont") return "Faz 3A Kesintisiz (15–18+ dk @ 8.5–9.0)";
  if (level === "3a_speed") return "Faz 3A Hız Bloğu (4x4 dk @ 9.0–9.5)";
  if (level === "3b_cod") return "Faz 3B Saha / COD";
  return `Seviye ${level}`;
}

export function formatRunLevelShort(level) {
  if (!level) return "";
  if (level === "3a_cont") return "3A-Kesintisiz";
  if (level === "3a_speed") return "3A-Hız";
  if (level === "3b_cod") return "3B-COD";
  return `S${level}`;
}

// Independent Outdoor / Field Drills (Separated from Gym Strength Days)
export const OUTDOOR_DRILLS_PROTOCOL = {
  tag: "SALONDAN BAĞIMSIZ · DIŞARIDA / SAHA DRİLLERİ",
  title: "Dışarıda / Saha Drilleri (Çok Yönlü Koşu & FIFA 15×12m Top)",
  subtitle:
    "Spor salonunda boş koşu/dril alanı olmadığı için tüm çok yönlü koşular ve FIFA 15×12m topla driller salon günlerinden bağımsız olarak burada işaretlenir.",
  note: "Aktif kısıtlamalar: Adductor makinesi, kontrolsüz kayma/rotasyon (buz pateni vb.), topun üstüne basıp ezme ve Faz 3B öncesi (6. ay izokinetik ≥ %85 LSI olmadan) 90°–120° keskin kesmeler / sert şut YASAKTIR.",
  phase3a: {
    badge: "FAZ 3A — AKTİF (Aralık Sonu – Ocak · Post-Op 20–25. Hf)",
    title: "Düşük-Orta Tempo Çok Yönlü Koşu & Kontrollü Top",
    items: [
      {
        id: "field_3a_fig8_shuffle",
        name: "Geniş Kavisli Figure-of-8 & Kontrollü Lateral Shuffle",
        prescription: "3–4 set · %50–65 tempo",
        detail:
          "Keskin dönmeden geniş kavisli 8 koşusu ve alçak ağırlık merkezinde kontrollü yan adımlar (lateral shuffle). Diz içe çökmesi (valgus) sıfır.",
      },
      {
        id: "field_3a_45deg_ladder",
        name: "Planlı Yumuşak 45° Dönüşler & Çabuk Ayak Merdiven",
        prescription: "3–4 set · 30–45 sn",
        detail:
          "Önceden planlı (pre-planned) yumuşak 45° yön değiştirmeler ve ritmik çabuk ayak merdiven ayak işi. Ani frenleme ve keskin 90°–120° dönüş yok.",
      },
      {
        id: "field_3a_pass_slalom",
        name: "FIFA 15×12m: Sabit / Hafif Hareketli Ayak İçi Pas & Geniş Slalom",
        prescription: "3–4 set × 30–60 sn (1:2 dinlenme)",
        detail:
          "Topun üstüne basıp ezmeden sabit veya hafif hareketli topa iki ayakla kontrollü ayak içi pas ve geniş kavisli slalom sürme.",
      },
    ],
  },
  phase3b: {
    badge: "FAZ 3B — KİLİTLİ (6. Ay İzokinetik ≥ %85 LSI Sonrası Açılır)",
    unlockCriterionId: "iso_6m_lsi85",
    unlockNote:
      "6. ay ara izokinetik ölçümde ≥ %85 LSI ve ağrısız/şişliksiz Faz 3A tamamlama onayı.",
    title: "Yüksek Tempo Keskin Kesmeler, Şut & Tek Bacak Pliometrik",
    items: [
      {
        id: "field_3b_cuts_decel",
        name: "Keskin 90° & 120° Yön Değiştirmeler ve Ani Frenlemeler",
        prescription: "3–4 set · %75–90 tempo",
        detail:
          "Alçak ağırlık merkezi ve kontrollü gövdeyle keskin 90°/120° kesmeler ve yüksek hızlı ani frenleme (deceleration) drilleri.",
      },
      {
        id: "field_3b_longpass_shot",
        name: "Ayak Üstü Uzun Pas, Vole & Şut Drilleri (FIFA 15×12m+)",
        prescription: "3–4 set · Sağ/Sol Dengeli",
        detail:
          "Ayak üstü uzun paslar, havadan vole dokunuşları ve kademeli şiddette şut progresyonu.",
      },
      {
        id: "field_3b_hurdle_hops",
        name: "Single-Leg Hurdle Hops & 4'lü Tek Bacak Sıçrama Hazırlığı",
        prescription: "3 × 6–8 sıçrama · Sıfır valgus",
        detail:
          "Tek bacak engelli sıçramalar ve 8. ay final 4'lü tek bacak sıçrama bataryasına (Single, Triple, Crossover, 6m Timed) teknik hazırlık.",
      },
    ],
  },
  // Flattened active+locked list for backward-compatible helpers
  get items() {
    return [...this.phase3a.items, ...this.phase3b.items];
  },
};

export const SINGLE_LEG_FAST_FLOW_NOTE =
  "Sağ bacak bitince dinlenmeden direkt sola geç (sağ referans), sadece iki bacak bitince dinlen. Zaman kazanmak için üst gövde hareketiyle süperset yapabilirsin.";

// Exam Break / Home Maintenance Mode (1–14 January · 3–4 days/week · 15–20 min)
export const EXAM_MAINTENANCE_PROTOCOL = {
  tag: "SINAV ARASI · EVDE BAKIM (1–14 OCAK · HAFTADA 3–4 GÜN · 15–20 DK)",
  title: "Sınav Arası — Evde Bakım (1–14 Ocak)",
  subtitle:
    "Salona gidemediğin 1–14 Ocak sınav arasında haftada 3–4 gün (15–20 dk) kuadriseps, hamstring greft hattı, kalça/adductor zırhı ve Aşil tendonunu korumak için uygulanır. Bu günler 'Atlandı' yerine 'Evde Bakım' olarak kaydedilir.",
  blocks: [
    {
      id: "home_quad_posterior",
      title: "1. Blok: Kuadriseps, Uzun Kaldıraç Hamstring & İç Bacak",
      items: [
        {
          id: "maint_wall_sit",
          name: "Duvar Oturuşu (Wall Sit 45°–60° Ağrısız Açı)",
          shortName: "Wall Sit (45°–60°)",
          prescription: "4 set × 40–45 sn",
          prescOptions: [
            "4 × 40 sn",
            "4 × 45 sn",
            "4 × 45 sn (%65–70 Sağ)",
            "3 × 40 sn",
          ],
          detail:
            "45°–60° ağrısız diz açısında sabit tutuş. Not: 2. hafta sağ bacağa %65–70 asimetrik yük aktar.",
        },
        {
          id: "maint_chair_bridge",
          name: "Uzun Kaldıraçlı Tek Bacak Köprü (Diz ~40°)",
          shortName: "Uzun Kaldıraç Tek Bacak Köprü",
          prescription: "3 set × 10–12 tekrar (veya 3×30 sn)",
          prescOptions: ["3 × 10 tekrar", "3 × 12 tekrar", "3 × 30 sn"],
          detail:
            "Topuk ileride/yüksekte (diz ~40° hafif bükülü) uzun kaldıraçla hamstring greft hattı ve arka zincir koruması.",
        },
        {
          id: "maint_copenhagen",
          name: "Kısa Kaldıraçlı Copenhagen Adductor",
          shortName: "Copenhagen Adductor (Kısa)",
          prescription: "3 set × 20–30 sn",
          prescOptions: ["3 × 20 sn", "3 × 25 sn", "3 × 30 sn"],
          detail:
            "Üst diz sandalye/sehpa üzerinde kısa kaldıraçla güvenli izometrik adductor (iç bacak) ve pelvik stabilite.",
        },
      ],
    },
    {
      id: "school_achilles",
      title: "2. Blok: Gluteus Medius, Aşil & Eksantrik Frenleme",
      items: [
        {
          id: "maint_hip_abduction",
          name: "Yan Yatarak Kalça Abdüksiyonu (Gluteus Medius)",
          shortName: "Yan Kalça Abdüksiyonu",
          prescription: "3 set × 15 tekrar",
          prescOptions: ["3 × 15 tekrar", "3 × 12 tekrar", "3 × 18 tekrar"],
          detail:
            "Pelvisi geriye devirmeden bacağı hafif geriye-yukarı açarak dinamik diz valgusuna karşı yan kalça aktivasyonu.",
        },
        {
          id: "maint_calf_iso",
          name: "İzometrik Parmak Ucu Tutuşu (2 set diz düz + 2 set diz 30° bükülü)",
          shortName: "İzometrik Parmak Ucu (Düz+30°)",
          prescription: "4 set × 30–35 sn",
          conditionBadge: "4 Ocak sonrası aktif",
          prescOptions: [
            "4 × 30 sn (2 düz + 2 bükülü)",
            "4 × 35 sn (2 düz + 2 bükülü)",
            "3 × 30 sn",
          ],
          detail:
            "2 set diz tam düz (Gastroknemius) + 2 set diz 30° bükülü (Soleus) orta yükseklikte Aşil tutuşu (ağrı < 3/10 tek bacak).",
        },
        {
          id: "maint_step_split",
          name: "Kontrollü Eksantrik Step-Down (3 sn iniş, 10–15 cm)",
          shortName: "Eksantrik Step-Down (10–15 cm)",
          prescription: "2–3 set × 8–10 tekrar",
          conditionBadge: "Sadece 8–14 Ocak ve ağrı <= 1/10 ise",
          prescOptions: [
            "2 × 8 tekrar (10 cm)",
            "3 × 8 tekrar (10 cm)",
            "3 × 10 tekrar (15 cm)",
          ],
          detail:
            "10–15 cm basamaktan diz kapağı 2. parmak hizasında, 3 saniyede sessiz eksantrik iniş (sadece 8–14 Ocak ve ağrı <= 1/10 ise).",
        },
      ],
    },
  ],
  get items() {
    return this.blocks.flatMap((b) => b.items);
  },
};

export const RETURN_RAMP_NOTE = {
  tag: "15 OCAK DÖNÜŞÜ · İLK SALON HAFTASI (%85 RAMPA)",
  title: "15 Ocak Dönüş Rampa Haftası Notu",
  text: "2 haftalık sınav arası (1–14 Ocak) sonrası 15 Ocak ilk salon haftası: mevcut ağırlıkların %80–85'i ile 2–3 temiz idman + 10–15 dk 8.5 km/s akıcı koşu. 2. haftada %100 kilolara ve Faz 3A hızlanmasına (9.0–9.5 km/s) geç.",
};

// Backward-compatible alias for tests & legacy imports
export const EARLY_STAGE3_PROTOCOL = OUTDOOR_DRILLS_PROTOCOL;

export const LSI_TEST_EXERCISES = [
  {
    id: "uni_leg_curl",
    name: "Tek Bacak Leg Curl",
    muscle: "Hamstring (Greft)",
    clinicalNote:
      "Oturarak orta açı eşitlendi — derin fleksiyon (>90°) ve eksantrik Nordic takibi devam.",
  },
  {
    id: "uni_leg_extension",
    name: "Tek Bacak Leg Extension",
    muscle: "Kuadriseps (OKC)",
  },
  {
    id: "uni_leg_press",
    name: "Tek Bacak Leg Press",
    muscle: "Kuadriseps & Kalça (CKC)",
  },
];

export const CLINICAL_MILESTONES = [
  {
    id: "iso_6m_lsi85",
    title: "6. Ay Ara Kontrol (Ocak Sonu – Şubat Başı 2027)",
    target: "Quad LSI >= %85 & >= 2.5 Nm/kg · 0 Şişlik · Ağrı <= 1/10 · IKDC >= 70",
    desc: "6. ay izokinetik kuadriseps LSI >= %85 (>= 2.5 Nm/kg), sıfır efüzyon, ağrı <= 1/10 ve IKDC >= 70 sağlandığında Faz 3B (Saha, Pliometri, Yavaşlama & COD) kilidi açılır.",
  },
  {
    id: "rtt_4a_lsi90",
    title: "Faz 4A — RTT Antrenmana Dönüş (Mart 2027 / ~8. Ay)",
    target: "Q & H LSI >= %90 · SL-CMJ & Hop >= %90 · ACL-RSI >= 75",
    desc: "Kademeli (temassız -> temaslı) en az 4–6 hafta tam takım antrenmanı sürecine giriş eşiği.",
  },
  {
    id: "iso_8m_final",
    title: "Faz 4B — RTC Rekabetçi Maça Dönüş (>= 9. Ay / Nisan Sonu – Mayıs 2027)",
    target: ">= 9 Ay + LSI >= %90–95 + Quad >= 3.0 Nm/kg + H/Q >= 0.60 + Cerrah Onayı",
    desc: "Biyolojik >= 9 ay tabanı, Q & H LSI >= %90–95, Quad >= 3.0 Nm/kg, H/Q >= 0.60, SL-CMJ & Drop Jump RSI >= %90, ACL-RSI >= 80, IKDC >= 85, 4–6 hf tam takım idmanı ve Ortopedi Cerrahı Onayı.",
  },
];

export const ACTIVE_RESTRICTIONS = [
  "Adductor (bacak içe kapatma) makinesi yasak — yerine izometrik top sıkıştırma yapılır.",
  "Kontrolsüz kayma / rotasyon yasak (buz pateni, kaygan zemin, ani pivot hareketleri vb.).",
  "Topun üstüne basıp ezme (tabanla top sürükleme/ezme) yasak.",
  "Faz 3B öncesi (6. ay izokinetik ≥ %85 LSI onayı alınmadan) keskin 90°–120° kesmeler ve sert şut yasak.",
];

export const EXERCISES = {
  // =========================================================
  // STAGE 1 (WEEKS 1–6 · POST-OP 11–16) & SHARED EXERCISES
  // =========================================================

  // SALI (GÜN A)
  leg_press_ecc: {
    name: "Unilateral / Eksantrik Leg Press",
    short: "Eksantrik Leg Press",
    trHint: "Tek Bacak / 2 İt - 1 İndir Bacak Pres",
    group: "Kuadriseps & Kalça (ACL CKC)",
    category: "acl",
    rir: "RIR 2",
    tempo: "3 sn İniş - 1 sn İtiş",
    rest: "90",
    alt: [
      "Horizontal Single-Leg Press (0°-90°)",
      "2. Aşama: Barbell Back Squat (0°-90° Kontrollü)",
      "Bu hareketi çıkar",
    ],
    note: "0°-90° hareket açıklığı. İlk 2 set '2 ayakla it, sağ ayakla 3 saniyede indir'; son 2 set tamamen sağ bacak izole (titremeyi kontrol ederek, diz kapağı 2. ayak parmağı hizasında).",
  },
  step_up: {
    name: "Kontrollü Lateral / Forward Step-Up",
    short: "Lateral / Forward Step-Up",
    trHint: "Kutuya Kontrollü Çıkış ve 3 sn İniş (Her Bacak)",
    group: "Kuadriseps & Gluteus Medius (ACL)",
    category: "acl",
    rir: "RIR 2",
    tempo: "2 sn Çıkış - 3 sn İniş",
    rest: "90",
    perLeg: true,
    alt: [
      "Forward Step-Up (15-25 cm Kutu)",
      "2. Aşama: Rearfoot-Elevated Split Squat (Bulgar Squat)",
      "Faz 3A: Kontrollü Walking Lunge / Bulgarian Split Squat",
      "Bu hareketi çıkar",
    ],
    note: "Sağ ayak kutu üzerinde sabit. Çıkışta gövdeyi savurmadan kalça ve kuadriseps ile yüksel; inişte 3 saniyede dizin içe çökmesini (valgus) engelleyerek yavaşça yere temas et.",
  },
  leg_curl_21: {
    name: "Seated Leg Curl (2-1 Tekniği)",
    short: "Seated Leg Curl (2-1)",
    trHint: "Oturarak Arka Bacak Bükme (Çift Çek - Sağ Sal)",
    group: "Hamstring (ACL Dinamik Koruyucu)",
    category: "acl",
    rir: "RIR 1-2",
    tempo: "1 sn Çekiş - 3 sn Açılış",
    rest: "90",
    alt: [
      "Lying Leg Curl (2-1 Eksantrik)",
      "2. Aşama: Destekli Nordic Hamstring Curl",
      "Bu hareketi çıkar",
    ],
    note: "Hamstring otogrefti rejenerasyonu için kritik. Çift bacakla çekip, açılış (eksantrik) fazını 3 saniyede yavaşlatarak tendona binen gerilimi kontrollü artır.",
  },
  hip_abductor: {
    name: "Hip Abductor Machine",
    short: "Hip Abductor",
    trHint: "Oturarak Bacak Dışa Açış Makinesi (Yan Kalça)",
    group: "Gluteus Medius (Pelvik Stabilite)",
    category: "acl",
    rir: "RIR 1",
    tempo: "2 sn Açış - 2 sn Kapanış",
    rest: "60",
    alt: ["Bantlı Clamshell / Monster Walk", "Bu hareketi çıkar"],
    note: "Dizin içe kaçmasını önleyen yan kalça zırhı. Not: Hamstring/gracilis grefti nedeniyle Adductor (içe kapatma) makinesi kesinlikle yapılmayacaktır.",
  },
  incline_db_press: {
    name: "Incline Dumbbell Press",
    short: "Incline DB Press",
    trHint: "Eğimli Sehpada (30-45°) Dambıl Göğüs İtiş",
    group: "Üst Göğüs (Hipertrofi Ana İtiş)",
    category: "upper",
    rir: "RIR 1-2",
    tempo: "Kontrollü",
    rest: "120",
    legacyId: "chest",
    alt: ["Incline Plate-Loaded Machine Press", "Incline Smith Machine Press"],
    note: "Güray Aydın PPL standardı. Ayakları yere basıp dizden kuvvet alma (leg drive) yapmadan, sırtı sehpaya kilitleyerek ağır mekanik gerilim.",
  },
  cable_cross_fly: {
    name: "Seated Cable Cross / Pec Deck Fly",
    short: "Cable Cross / Pec Deck",
    trHint: "Oturarak Kablo Sıkıştırma / Kelebek Makinesi",
    group: "Göğüs İzolasyon",
    category: "upper",
    rir: "Failure",
    tempo: "Tepe noktada 1 sn sıkma",
    rest: "75",
    legacyId: "fly",
    alt: ["Pec Deck Fly Machine", "Seated Cable Chest Fly"],
    note: "Oturarak icra edilir; son tekrarda formu bozmadan tam tükenişe (Failure) gidilir.",
  },
  seated_ohp: {
    name: "Seated Dumbbell / Machine Overhead Press",
    short: "Seated Overhead Press",
    trHint: "90° Sırt Destekli Oturarak Dambıl / Makine Omuz İtiş",
    group: "Ön ve Yan Omuz",
    category: "upper",
    rir: "RIR 1-2",
    tempo: "Kontrollü",
    rest: "90",
    legacyId: "shoulder",
    alt: ["Seated Machine Shoulder Press", "Seated Dumbbell Shoulder Press"],
    note: "Omurgaya ve dize dikey yük bindirmemek için 90 derece sırt destekli sehpada oturarak uygulanır.",
  },
  seated_lat_raise: {
    name: "Seated Dumbbell Lateral Raise",
    short: "Seated Lateral Raise",
    trHint: "Oturarak Dambıl Yana Açış (Yan Omuz)",
    group: "Yan Omuz",
    category: "upper",
    rir: "Beyond Failure",
    tempo: "Akıcı",
    rest: "60",
    legacyId: "lateral",
    alt: ["Seated Machine Lateral Raise"],
    note: "Son sette tükenişe ulaştıktan sonra yarım tekrarlarla (partial reps) yanma hissi maksimuma çıkarılır.",
  },
  rope_pushdown: {
    name: "Seated Cable Rope Triceps Pushdown",
    short: "Rope Triceps Pushdown",
    trHint: "Oturarak Halatla Kablo Arka Kol İtiş",
    group: "Triceps (Arka Kol)",
    category: "upper",
    rir: "Failure",
    tempo: "Dirsekler sabit",
    rest: "75",
    legacyId: "triceps",
    alt: [
      "Seated V-Bar Triceps Pushdown",
      "Triceps Extension Machine",
      "Bu hareketi çıkar",
    ],
    note: "İstasyonun önüne düz sehpa çekilerek oturulur; gövde salınımı olmadan tam tükeniş hedeflenir.",
  },

  // PERŞEMBE (GÜN B)
  db_rdl: {
    name: "Dumbbell / Barbell Romanian Deadlift (RDL)",
    short: "Dumbbell / Barbell RDL",
    trHint: "Romen Deadlift (Kalça Geriye İtiş - Hip Hinge)",
    group: "Hamstring & Glute (Arka Zincir)",
    category: "acl",
    rir: "RIR 1-2",
    tempo: "3 sn İniş - 1 sn Kalkış",
    rest: "90",
    alt: [
      "Barbell Romanian Deadlift (RDL)",
      "Trap-Bar RDL",
      "Cable Pull-Through (Hip Hinge)",
      "Bu hareketi çıkar",
    ],
    note: "Dizler 15-20° hafif bükülü ve sabit; hareket tamamen kalçayı geriye iterek (hip hinge) yapılır. 17. haftadan itibaren hamstring greftini ağırlaştırıp arka zinciri zırhlama bloğudur.",
  },
  uni_leg_curl: {
    name: "Lying / Seated Unilateral Leg Curl",
    short: "Unilateral Leg Curl",
    trHint: "Tek Bacak Arka Bacak Bükme (Sağ Bacak Referanslı)",
    group: "Hamstring İzolasyon",
    category: "acl",
    rir: "RIR 1-2",
    tempo: "2 sn Çekiş - 3 sn İniş",
    perLeg: true,
    fastFlow: true,
    alt: [
      "Yüzüstü (Prone) Derin Fleksiyon Leg Curl (>90°)",
      "Seated Unilateral Leg Curl",
      "Lying Unilateral Leg Curl",
      "Eksantrik / Asiste Nordic Hamstring Curl",
      "Bu hareketi çıkar",
    ],
    note: "Sağ ve sol bacak ayrı ayrı çalışılır; önce sağ bacakla girilir, sol bacak sağın çıkardığı kilo ve tekrarda kesilir. Açılış (eksantrik) fazı 3 saniyede yavaş ve kontrollü.",
  },
  ecc_step_down: {
    name: "Kontrollü Eksantrik Step-Down (Basamaktan Frenleme İnişi)",
    short: "Kontrollü Eksantrik Step-Down",
    trHint: "10–25 cm Basamaktan 3 Saniyede Yokuş Frenleme Toleransı",
    group: "Kuadriseps Frenleme & Yokuş Toleransı",
    category: "acl",
    rir: "RIR 2",
    tempo: "3 sn İniş - 1 sn Çıkış",
    loadUnit: "cm",
    loadLabel: "KUTU",
    bodyweight: true,
    perLeg: true,
    fastFlow: true,
    alt: [
      "Kontrollü Eksantrik Step-Down (10–15 cm · Ağrısız Aralık)",
      "Forward Heel-Tap Step-Down (20–25 cm)",
      "Faz 3B: Single-Leg Hurdle Hop & Deceleration",
      "Bu hareketi çıkar",
    ],
    note: "Step tahtası üzerinde sağ ayakla durulur; sol topuk yere hafifçe değene kadar 3 saniyede sessizce inilir ve kalkılır. Yokuş aşağı yürüyüş ve sahadaki ani frenleme (deceleration) toleransının temelidir. Kutu (cm) alanından basamak yüksekliğini (10–25 cm) seç.",
  },
  single_calf_raise: {
    name: "Single-Leg Calf Raise (Ayakta Gastroknemius / Oturarak Soleus)",
    short: "Single-Leg Calf Raise",
    trHint: "Tek Ayak Parmak Ucu Yükselme (Kalf & Aşil)",
    group: "Gastrocnemius & Soleus",
    category: "acl",
    rir: "Failure",
    tempo: "Tepe ve dipte 1 sn",
    perLeg: true,
    fastFlow: true,
    alt: [
      "Ayakta Gastroknemius Calf Raise (Tek Bacak · Diz Düz)",
      "Oturarak Soleus Calf Raise (Tek Bacak · Diz 90°)",
      "Dumbbell Single-Leg Calf Raise",
      "Bu hareketi çıkar",
    ],
    note: "Önce sağ bacakla gir, sol bacağı sağın çıkardığı tekrarda kes. 15 Ocak sonrası Ayakta Gastroknemius (diz düz) ve Oturarak Soleus (diz 90° bükülü) olarak ayrı hedeflenir.",
  },
  wide_lat_pulldown: {
    name: "Wide-Grip Lat Pulldown",
    short: "Wide-Grip Lat Pulldown",
    trHint: "Geniş Tutuş Göğse Çekiş (Sırt Genişliği / Kanat)",
    group: "Sırt Genişliği (Latissimus Dorsi)",
    category: "upper",
    rir: "RIR 1-2 (Son set Failure)",
    tempo: "2 sn İniş - 1 sn Çekiş",
    rest: "90",
    legacyId: "lat",
    alt: ["Neutral-Grip Lat Pulldown", "Iso-Lateral High Row Machine"],
    note: "Güray Aydın çekiş standardı. Diz pedlerinin ameliyatlı bacağı rahatsız etmediği konforlu bir yükseklik ayarlanır.",
  },
  supported_row: {
    name: "Chest-Supported Row / Seated Cable Row",
    short: "Chest-Supported Row",
    trHint: "Göğüs Destekli Makine Çekiş / Oturarak Kablo Kürek",
    group: "Orta Sırt & Trapez",
    category: "upper",
    rir: "Failure",
    tempo: "Kürek kemikleri tam sıkma",
    rest: "90",
    legacyId: "row",
    alt: [
      "Incline Bench Chest-Supported Dumbbell Row",
      "Seated Cable Row (Geniş Tutuş)",
    ],
    note: "Göğüs destekli makine veya oturarak kablo çekişi tercih edilerek bel ve diz üzerindeki izometrik yük sıfırlanır.",
  },
  rope_pullover: {
    name: "Seated Rope Pullover / Straight-Arm Pulldown",
    short: "Seated Rope Pullover",
    trHint: "Oturarak Halatla Düz Kol Kanat İndirme (Lat İzolasyon)",
    group: "Lat İzolasyon",
    category: "upper",
    rir: "Failure",
    tempo: "Kontrollü esneme",
    rest: "60",
    alt: ["Straight-Arm Bar Pulldown (Oturarak)", "Machine Pullover"],
    note: "Sırt kaslarını biceps yardımı olmadan izole olarak tüketmek için diz üstü veya oturarak uygulanır.",
  },
  reverse_pec_deck: {
    name: "Reverse Pec Deck / Seated Face Pull",
    short: "Reverse Pec Deck",
    trHint: "Ters Kelebek Makinesi / Oturarak Yüze Halat Çekiş",
    group: "Arka Omuz & Üst Sırt",
    category: "upper",
    rir: "Beyond Failure",
    tempo: "Akıcı",
    rest: "60",
    legacyId: "reverse",
    alt: ["Seated Rope Face Pull", "Incline Chest-Supported Rear Delt Fly"],
    note: "Omuz sağlığı ve postür için tükeniş ötesi (kısmi tekrarlarla) uygulanır.",
  },
  preacher_curl: {
    name: "Machine Preacher Curl (Masada Biceps)",
    short: "Machine Preacher Curl",
    trHint: "Scott Sehpasında / Masada Makine Ön Kol Bükme",
    group: "Biceps Brachii",
    category: "upper",
    rir: "RIR 1 / Failure",
    tempo: "2 sn İniş",
    rest: "75",
    legacyId: "preacher",
    alt: ["EZ-Bar Preacher Curl", "Seated Dumbbell Curl"],
    note: "Tekrar eden hareketlerden kaçınmak ve dize sıfır yük bindirmek adına dirsekleri sehpaya kilitleyen Preacher Curl tercih edilir.",
  },

  // CUMARTESİ (GÜN C)
  goblet_box_squat: {
    name: "Goblet Box Squat (0°–90° Kutu/Sehpa Hedefli)",
    short: "Goblet Box Squat (0°-90°)",
    trHint: "Göğüste Dambıl ile 90° Kutuya Dokunup Kalkma",
    group: "Kuadriseps & Kalça Koordinasyonu",
    category: "acl",
    rir: "RIR 2",
    tempo: "3 sn İniş - 1 sn Kalkış",
    rest: "90",
    alt: [
      "2. Aşama: Barbell Box Squat (0°-90°)",
      "2. Aşama: Rearfoot-Elevated Split Squat (Bulgar Squat)",
      "Bu hareketi çıkar",
    ],
    note: "Arkaya dizin 90 derece büküldüğü yüksekliğe bir sehpa/kutu konur. Göğüste dambıl ile ağırlık iki bacağa eşit dağıtılarak (sağ ayağın yerden itişine odaklanarak) kutuya dokunup kalkılır.",
  },
  chair_bridge: {
    name: "Single-Leg Hamstring Chair Bridge",
    short: "Single-Leg Chair Bridge",
    trHint: "Topuk Sehpada Tek Bacak Arka Bacak Köprüsü",
    group: "Hamstring & Glute Dayanıklılığı",
    category: "acl",
    rir: "RIR 1-2",
    tempo: "2 sn Tutuşlu",
    rest: "75",
    perLeg: true,
    alt: [
      "Bilateral Straight-Leg Bridge (2-1 Geçişli)",
      "Swiss Ball Hamstring Curl",
    ],
    note: "Topuk yüksek bir sehpa/sandalye üzerinde, diz hafif bükülü; kalçayı yukarı kaldırıp indirme. Koşuya dönüşteki 20 tekrar testinin doğrudan hazırlığıdır.",
  },
  iso_leg_press: {
    name: "Leg Press (Sadece Sağ Bacak İzole)",
    short: "Sağ Bacak İzole Leg Press",
    trHint: "Yalnızca Ameliyatlı Sağ Bacakla Kesintisiz Piston İtiş",
    group: "Kuadriseps Asimetri Kapatma",
    category: "acl",
    rir: "RIR 2",
    tempo: "Akıcı ve kontrollü",
    rest: "90",
    alt: [
      "12. Hafta+: Unilateral Leg Extension (90°-45° Kısıtlı Açı)",
      "Bu hareketi çıkar",
    ],
    note: "Çift bacak yerine yalnızca sağ bacakla (15-20 kg bandında) kesintisiz, titremesiz piston gibi itiş pratiği.",
  },
  balance_side_plank: {
    name: "Single-Leg Balance + Core (Side Plank)",
    short: "Tek Ayak Denge + Side Plank",
    trHint: "Sağ Ayak 30 sn Sabit Denge + Sağ/Sol 30 sn Yan Plank",
    group: "Propriyosepsiyon & Gövde Stabilitesi",
    category: "acl",
    rir: "30 sn Tutuş",
    tempo: "30 sn Tutuş",
    rest: "45",
    unitLabel: "sn",
    noRir: true,
    bodyweight: true,
    alt: ["BOSU / Gözler Yarı Kapalı Tek Ayak Denge + Side Plank"],
    note: "Sağ ayak üzerinde 30 saniye sabit denge (gözler açık, kollar göğüste bağlı) + hemen ardından her iki taraf için 30 saniye Side Plank. Süre alanına tutuş süresini (ör. 30 sn) seç.",
  },
  flat_chest_press: {
    name: "Flat Machine Chest Press / Dumbbell Press",
    short: "Flat Chest Press",
    trHint: "Düz Makine Göğüs İtiş / Düz Sehpa Dambıl Pres",
    group: "Göğüs Genel Kütle",
    category: "upper",
    rir: "RIR 1-2",
    tempo: "Kontrollü",
    rest: "90",
    legacyId: "chest",
    alt: ["Seated Machine Chest Press", "Flat Dumbbell Bench Press"],
    note: "Plaka yüklemeli makine veya düz sehpada dambıl pres (ayaklar yerde pasif, dizden kuvvet alma yok).",
  },
  close_pulldown: {
    name: "Close-Grip / Neutral-Grip Pulldown",
    short: "Close-Grip Pulldown",
    trHint: "Dar / V-Bar Nötr Tutuş Göğse Çekiş",
    group: "Sırt Kalınlığı & Alt Lat",
    category: "upper",
    rir: "Failure",
    tempo: "Kontrollü",
    rest: "90",
    legacyId: "lat",
    alt: ["Underhand (Ters Tutuş) Lat Pulldown", "Chest-Supported Machine Row"],
    note: "Göğsü aşırı uyarmadan sırtın alt liflerini hedefleyen çekiş varyasyonu.",
  },
  cable_lat_raise: {
    name: "Cable Lateral Raise",
    short: "Cable Lateral Raise",
    trHint: "Kablo İstasyonunda Tek Kol Yana Açış (Sabit Gerilim)",
    group: "Yan Omuz",
    category: "upper",
    rir: "Beyond Failure",
    tempo: "Sabit gerilim",
    rest: "60",
    legacyId: "lateral",
    alt: ["Seated Dumbbell Lateral Raise"],
    note: "Kablonun sağladığı kesintisiz gerilimle yan omuzda maksimum metabolik stres.",
  },
  arm_superset: {
    name: "Incline Dumbbell Curl + Overhead Triceps Ext.",
    short: "Kol Süperseti (Curl + Ext.)",
    trHint: "Eğimli Sehpa Biceps Curl + Baş Üstü Triceps Uzatma Süperseti",
    group: "Kol Süperseti (Biceps & Triceps)",
    category: "upper",
    rir: "Failure",
    tempo: "Süperset",
    rest: "75",
    legacyId: "preacher",
    alt: ["Seated Hammer Curl + Cable Overhead Rope Extension"],
    note: "Oturarak geriye yaslanıp bicepsin uzun başını ve tricepsin uzun başını aynı anda hedefleyen zaman tasarruflu kol bloğu.",
  },

  // =========================================================
  // STAGE 2+ (WEEK 7+ · POST-OP 17+) UPGRADED LOWER-BODY ACL BLOCK
  // =========================================================

  uni_leg_press: {
    name: "Tek Bacak Leg Press (Unilateral 0°–90°)",
    short: "Tek Bacak Leg Press",
    trHint: "Önce Sağ Bacak İzole Pres · %80+ LSI Simetri Hedefi",
    group: "Kuadriseps & Kalça (2. Aşama Kuvvet)",
    category: "acl",
    rir: "RIR 1-2",
    tempo: "3 sn İniş - 1 sn İtiş",
    perLeg: true,
    fastFlow: true,
    legacyId: "leg_press_ecc",
    alt: [
      "Horizontal Single-Leg Press (0°-90°)",
      "45° Single-Leg Press (0°-90°)",
      "Bu hareketi çıkar",
    ],
    note: "0°–90° hareket açıklığı. Her zaman önce ameliyatlı sağ bacakla gir; sol bacağı sağın çıkardığı ağırlık ve tekrarda kes. Diz kapağı 2. parmak hizasında, sıfır valgus.",
  },
  bulgarian_split_squat: {
    name: "Bulgarian Split Squat (Arka Ayak Sehpada)",
    short: "Bulgarian Split Squat",
    trHint: "Arka Ayak Sehpada Tek Bacak Çömelme (3 sn İniş)",
    group: "Kuadriseps & Gluteus Medius (ACL)",
    category: "acl",
    rir: "RIR 2",
    tempo: "3 sn İniş - 1 sn Kalkış",
    perLeg: true,
    fastFlow: true,
    legacyId: "step_up",
    alt: [
      "Dumbbell Split Squat (Arka Ayak Yerde)",
      "Forward Step-Up (20-25 cm Kutu)",
      "Faz 3A: Kontrollü Walking Lunge (Dambıl)",
      "Bu hareketi çıkar",
    ],
    note: "Step-up'tan bir üst vitese geçiş. Ön diz kapağı 2. ayak parmağı hizasında, pelvik düşme ve dinamik valgus olmadan 3 saniyede kontrollü inip kalk. Önce sağ bacak.",
  },
  uni_leg_extension: {
    name: "Tek Bacak Leg Extension (Doktor Onaylı İzole Quad)",
    short: "Tek Bacak Leg Extension",
    trHint: "Tek Bacak Ön Bacak Açış · Patellofemoral Açı Kontrollü Kuadriseps",
    group: "Kuadriseps İzolasyon (Açık Zincir OKC)",
    category: "acl",
    rir: "RIR 1-2",
    tempo: "1 sn Tepe Tutuş - 3 sn İniş",
    perLeg: true,
    fastFlow: true,
    angleModes: [
      {
        label: "90°–0° Tam Açıklık",
        value: "Tek Bacak Leg Extension (Doktor Onaylı İzole Quad)",
      },
      {
        label: "90°–40° Ağrısız Aralık",
        value: "Modifiye Tek Bacak Leg Extension (90°–40° Ağrısız Aralık)",
      },
      {
        label: "60°–70° İzometrik",
        value: "Modifiye Tek Bacak Leg Extension (60°–70° İzometrik)",
      },
    ],
    alt: [
      "Modifiye Tek Bacak Leg Extension (90°–40° Ağrısız Aralık)",
      "Modifiye Tek Bacak Leg Extension (60°–70° İzometrik)",
      "Tek Bacak Leg Extension (90°–0° Tam Açıklık)",
      "Bu hareketi çıkar",
    ],
    note: "Doktor muayenesinde vurgulanan kuadriseps eksiğini (%80 -> %90+ LSI) kapatmak için haftada 2 gün kesinlikle TEK BACAK yapılır. Diz önünde sürtünme/ağrılı ark hissedilirse mod seçiciden 90°–40° Ağrısız Aralık veya 60°–70° İzometrik tutuşa geç.",
  },
  mod_uni_leg_extension: {
    name: "Modifiye Tek Bacak Leg Extension (90°–40° Ağrısız Aralık)",
    short: "Modifiye Tek Bacak Leg Ext.",
    trHint: "90°–40° Ağrısız Aralık veya 60°–70° İzometrik · Patellofemoral Koruma",
    group: "Kuadriseps İzolasyon (Ağrılı Ark Modifikasyonu)",
    category: "acl",
    rir: "RIR 1-2",
    tempo: "1 sn Tutuş - 3 sn İniş",
    perLeg: true,
    fastFlow: true,
    legacyId: "uni_leg_extension",
    angleModes: [
      {
        label: "90°–40° Ağrısız Aralık",
        value: "Modifiye Tek Bacak Leg Extension (90°–40° Ağrısız Aralık)",
      },
      {
        label: "60°–70° İzometrik",
        value: "Modifiye Tek Bacak Leg Extension (60°–70° İzometrik)",
      },
      {
        label: "90°–0° Tam Açıklık",
        value: "Tek Bacak Leg Extension (90°–0° Tam Açıklık)",
      },
    ],
    alt: [
      "Modifiye Tek Bacak Leg Extension (60°–70° İzometrik)",
      "Tek Bacak Leg Extension (90°–0° Tam Açıklık)",
      "Bu hareketi çıkar",
    ],
    note: "Patellofemoral ağrılı ark modifikasyonu: 90°–40° ağrısız aralıkta kontrollü tekrarlarla veya diz önü hassasiyeti olan günlerde 60°–70° sabit açıda 30–45 sn ağır izometrik tutuşla kuadrisepsi eklemi tahriş etmeden yükle.",
  },
  prone_deep_leg_curl: {
    name: "Yüzüstü (Prone) Derin Fleksiyon Leg Curl",
    short: "Prone Derin Leg Curl",
    trHint: "Yüzüstü >90° Derin Fleksiyon Hamstring Kapatma (Sağ Referanslı)",
    group: "Hamstring Derin Açı (>90° Greft Hattı)",
    category: "acl",
    rir: "RIR 1-2",
    tempo: "1 sn Tepe Sıkma - 3 sn İniş",
    perLeg: true,
    fastFlow: true,
    legacyId: "uni_leg_curl",
    alt: [
      "Lying Unilateral Leg Curl (>90° Tepe Tutuşlu)",
      "Ayakta Tek Bacak Derin Fleksiyon Leg Curl",
      "Seated Unilateral Leg Curl",
      "Bu hareketi çıkar",
    ],
    note: "Oturarak orta açı (%100 LSI) eşitlenmiş olsa da semitendinosus otogreftinin >90° derin diz fleksiyonundaki kuvvet açığını kapatmak için yüzüstü makinede kalçayı kaldırmadan topuğu kalçaya yaklaştırıp tepede 1 sn sık, 3 sn yavaş indir.",
  },
  nordic_curl: {
    name: "Eksantrik / Asiste Nordic Hamstring Curl",
    short: "Eksantrik / Asiste Nordic Curl",
    trHint: "Bant Asiste veya Saf Eksantrik Öne Düşüş · Hamstring Eksantrik Zırhı",
    group: "Hamstring Eksantrik Zırh (H/Q >= 0.60)",
    category: "acl",
    rir: "RIR 2",
    tempo: "3–5 sn Yavaş Eksantrik İniş",
    rest: "90",
    alt: [
      "Bant Asiste Nordic Hamstring Curl",
      "Saf Eksantrik Nordic Hamstring Curl (4–5 sn İniş)",
      "Uzun Kaldıraçlı Ağırlıklı Tek Bacak Köprü (3 × 10–12)",
      "Bu hareketi çıkar",
    ],
    note: "Dizlerin altında kalın matla, gövde kalçadan kırılmadan dümdüzken bant asiste veya saf eksantrik olarak 3–5 saniyede yavaşça öne düş; ellerle yerden hafif destek alarak başlangıca dön.",
  },
  seated_soleus_calf: {
    name: "Oturarak Soleus Calf Raise (Diz 90°)",
    short: "Oturarak Soleus Calf Raise",
    trHint: "Diz 90° Bükülü Tek Bacak Soleus & Aşil Yavaşlama Zırhı",
    group: "Soleus & Aşil Tendonu (Koşu Frenleme)",
    category: "acl",
    rir: "RIR 1-2",
    tempo: "2 sn Tepe - 3 sn İniş",
    perLeg: true,
    fastFlow: true,
    legacyId: "single_calf_raise",
    alt: [
      "Seated Calf Raise Machine (Tek Bacak)",
      "Diz Üstü Ağır Dambıl Oturarak Tek Bacak Calf Raise",
      "İzometrik 30° Diz Bükülü Soleus Tutuşu (4 × 35 sn)",
      "Bu hareketi çıkar",
    ],
    note: "Koşu ve ani yavaşlamada (deceleration) Aşil tendonuna ve kaval kemiği stabilitesine en büyük desteği diz bükülüyken çalışan Soleus kası verir. Tepede 2 sn tam sık, 3 sn kontrollü indir.",
  },
  standing_gastroc_calf: {
    name: "Ayakta Gastroknemius Calf Raise (Diz Düz)",
    short: "Ayakta Gastroknemius Calf",
    trHint: "Diz Düz Tek Bacak Parmak Ucu Yükselme · İtki & Sprint Yaylanması",
    group: "Gastroknemius & Aşil İtkisi",
    category: "acl",
    rir: "RIR 1-2",
    tempo: "1 sn Tepe - 3 sn İniş",
    perLeg: true,
    fastFlow: true,
    legacyId: "single_calf_raise",
    alt: [
      "Ayakta Dambıl Tek Bacak Calf Raise",
      "Leg Press Üzerinde Diz Düz Tek Bacak Calf Press",
      "Bu hareketi çıkar",
    ],
    note: "Diz tam ekstansiyonda (0° kilitli) yapılarak Gastroknemius başları hedeflenir. Aşil hassasiyeti varsa dip esnemeyi aşırı zorlamadan düz zemin hizasında kes.",
  },
  copenhagen_adductor: {
    name: "Copenhagen Adductor (İzometrik / Kontrollü İç Bacak)",
    short: "Copenhagen Adductor",
    trHint: "Kısa veya Uzun Kaldıraç Yan Köprü · Güvenli Adductor & Pelvik Kilit",
    group: "Adductor & Core (Makinesiz Güvenli İç Bacak)",
    category: "acl",
    rir: "İzometrik",
    tempo: "20–35 sn Sabit Tutuş",
    rest: "45",
    unitLabel: "sn",
    noRir: true,
    bodyweight: true,
    legacyId: "ball_squeeze_plank",
    alt: [
      "Kısa Kaldıraçlı Copenhagen Adductor (Diz Sehpada)",
      "Uzun Kaldıraçlı Copenhagen Adductor (Ayak Bileği Sehpada)",
      "İzometrik Top Sıkıştırma + Side Plank",
      "Bu hareketi çıkar",
    ],
    note: "Yasaklı adductor makinesine girmeden kasık/iç bacak ve futbol pas/kesme stabilitesini zırhlayan altın standart hareket. Üst diz (kısa kaldıraç) veya ayak bileği (uzun kaldıraç) sehpa üzerinde gövdeyi düz çizgide sabit tut.",
  },
  hip_abd_sl_rdl: {
    name: "Kalça Abdüksiyon / Tek Bacak RDL",
    short: "Kalça Abd. / Tek Bacak RDL",
    trHint: "Gluteus Medius Pelvik Kontrol & Tek Bacak Arka Zincir Dengesi",
    group: "Gluteus Medius & Dinamik Valgus Kontrolü",
    category: "acl",
    rir: "RIR 2",
    tempo: "3 sn Kontrollü",
    perLeg: true,
    fastFlow: true,
    legacyId: "hip_abductor",
    alt: [
      "Destekli Tek Bacak RDL (Contralateral Dambıl)",
      "Kablo / Bant Ayakta Kalça Abdüksiyonu",
      "Hip Abductor Machine",
      "Bu hareketi çıkar",
    ],
    note: "Tek ayak üzerinde pelvisi yere paralel kilitleyerek hem Gluteus Medius'u hem arka zincir propriyosepsiyonunu aynı anda çalıştırır. Diz kapağı 2. parmak hizasından asla içe kaçmaz.",
  },
  barbell_box_squat: {
    name: "Barbell Back Squat (0°–90° Kontrollü)",
    short: "Barbell Back Squat (0°-90°)",
    trHint: "Sırtta Bar ile 90° Kontrollü Çömelme (veya Ağır Goblet Box Squat)",
    group: "Alt Gövde Ana Kuvvet & Simetri",
    category: "acl",
    rir: "RIR 2",
    tempo: "3 sn İniş - 1 sn Kalkış",
    rest: "120",
    legacyId: "goblet_box_squat",
    alt: [
      "Barbell Box Squat (0°–90° Kutu Hedefli)",
      "Ağır Goblet Box Squat (0°–90°)",
      "Safety Bar Squat (0°–90°)",
      "Bu hareketi çıkar",
    ],
    note: "90 dereceye kadar 3 saniyede kontrollü iniş. Kalkışta ağırlığı sağlam sol bacağa kaçırmadan iki ayağa %50-%50 eşit basarak yüksel.",
  },
  drop_land: {
    name: "Çift Bacak Yumuşak İniş (Snap-Down / Drop Land)",
    short: "Yumuşak İniş (Drop Land)",
    trHint: "Ağırlıksız Pliometrik · Sessiz & Valgussuz İniş (+ Çift Bacak Pogo)",
    group: "Reaktif Kuvvet & İniş Mekaniği (Vücut Ağırlığı)",
    category: "acl",
    rir: "Teknik Odak",
    tempo: "Patlayıcı Fren - 2 sn Sabit",
    rest: "60",
    loadUnit: "cm",
    loadLabel: "KUTU",
    bodyweight: true,
    noRir: true,
    alt: [
      "Alçak Kutu (15–30 cm) Çift Bacak Drop Land",
      "Çift Bacak Snap-Down (0 cm · Yerden)",
      "Çift Bacak Pogo + Yumuşak İniş (Ağırlıksız)",
      "Faz 3B (Kilitli): Single-Leg Stick Landing",
      "Bu hareketi çıkar",
    ],
    note: "Ağırlıksız (vücut ağırlığıyla) yapılır, sessiz ve valgussuz iniş. Yerden (0 cm) veya 15–30 cm alçak kutudan atletik yarım squat pozisyonuna sessizce inip 2 saniye sabit don. Dizler içe çökmeden kalçayı geriye alarak darbeyi yumuşak em. Kutu (cm) alanına kutu yüksekliğini (yerden snap-down için 0) gir.",
  },
  ball_squeeze_plank: {
    name: "İzometrik Top Sıkıştırma + Side Plank",
    short: "Top Sıkıştırma + Side Plank",
    trHint: "Dizler Arasında 10×5 sn Top Sıkma + Her İki Taraf 30 sn Yan Plank",
    group: "İç Bacak (Güvenli Adductor) & Core",
    category: "acl",
    rir: "İzometrik",
    tempo: "10×5 sn + 30 sn",
    rest: "45",
    unitLabel: "sn",
    noRir: true,
    bodyweight: true,
    legacyId: "balance_side_plank",
    alt: [
      "Tek Ayak Denge (30 sn) + Side Plank (30 sn)",
      "Copenhagen Plank (Kısa Kol) + Top Sıkıştırma",
    ],
    note: "Adductor makinesi yerine sırtüstü 45° bükülü dizler arasında pilates topunu/katlı matı 5 sn %50-60 güçle sık-bırak (10 tekrar) + hemen ardından her iki taraf 30 sn Side Plank. Ayak içi pas kuvvetinin güvenli hazırlığıdır.",
  },

  // =========================================================
  // LEGACY ARCHIVE IDS (Historical sessions H1–H4)
  // =========================================================
  chest: {
    name: "Seated Machine Chest Press",
    short: "Chest Press (Arşiv)",
    trHint: "Oturarak Makine Göğüs İtiş",
    group: "Göğüs",
    category: "upper",
    rir: "RIR 1-2",
    tempo: "Kontrollü",
    rest: "90",
    alt: ["Dumbbell Bench Press"],
  },
  row: {
    name: "Chest-Supported Machine Row",
    short: "Supported Row (Arşiv)",
    trHint: "Göğüs Destekli Makine Sırt Çekiş",
    group: "Sırt",
    category: "upper",
    rir: "RIR 1-2",
    tempo: "Kontrollü",
    rest: "90",
    alt: ["Incline Bench Chest-Supported Dumbbell Row"],
  },
  lat: {
    name: "Lat Pulldown",
    short: "Lat Pulldown (Arşiv)",
    trHint: "Göğse Çekiş (Kanat)",
    group: "Sırt",
    category: "upper",
    rir: "RIR 1-2",
    tempo: "Kontrollü",
    rest: "90",
    alt: ["Chest-Supported Machine Row"],
  },
  lateral: {
    name: "Seated Dumbbell Lateral Raise",
    short: "Lateral Raise (Arşiv)",
    trHint: "Oturarak Dambıl Yana Açış",
    group: "Omuz",
    category: "upper",
    rir: "RIR 1",
    tempo: "Akıcı",
    rest: "60",
    alt: [],
  },
  preacher: {
    name: "Preacher Curl",
    short: "Preacher Curl (Arşiv)",
    trHint: "Masada Biceps Bükme",
    group: "Biceps",
    category: "upper",
    rir: "RIR 1",
    tempo: "Kontrollü",
    rest: "60",
    alt: ["Seated Dumbbell Curl"],
  },
  triceps: {
    name: "Seated Cable Triceps Pushdown",
    short: "Triceps Pushdown (Arşiv)",
    trHint: "Oturarak Kablo Arka Kol İtiş",
    group: "Triceps",
    category: "upper",
    rir: "RIR 1",
    tempo: "Kontrollü",
    rest: "60",
    alt: ["Triceps Extension Machine"],
  },
  shoulder: {
    name: "Seated Machine Shoulder Press",
    short: "Shoulder Press (Arşiv)",
    trHint: "Oturarak Makine Omuz İtiş",
    group: "Omuz",
    category: "upper",
    rir: "RIR 1-2",
    tempo: "Kontrollü",
    rest: "90",
    alt: ["Seated Dumbbell Shoulder Press"],
  },
  fly: {
    name: "Pec Deck Fly / Machine Chest Fly",
    short: "Pec Deck Fly (Arşiv)",
    trHint: "Kelebek Göğüs İzolasyon",
    group: "Göğüs",
    category: "upper",
    rir: "Failure",
    tempo: "Kontrollü",
    rest: "75",
    alt: ["Dumbbell Bench Press"],
  },
  reverse: {
    name: "Reverse Pec Deck / Machine Reverse Fly",
    short: "Reverse Fly (Arşiv)",
    trHint: "Ters Kelebek Arka Omuz",
    group: "Arka omuz",
    category: "upper",
    rir: "Beyond Failure",
    tempo: "Akıcı",
    rest: "60",
    alt: [],
  },
  hammer: {
    name: "Seated Dumbbell Hammer Curl",
    short: "Hammer Curl (Arşiv)",
    trHint: "Oturarak Çekiç Tutuş Biceps",
    group: "Biceps",
    category: "upper",
    rir: "RIR 1",
    tempo: "Kontrollü",
    rest: "60",
    alt: [],
  },
};

export const DAYS = [
  {
    day: "Salı",
    code: "GÜN A",
    title: "Ön Zincir (Kuadriseps) & Üst İtiş",
    focus:
      "Sağ kuadriseps eksantrik kontrolü (titreme sıfırlama) + Göğüs, Omuz ve Triceps hipertrofisi.",
    stage2Focus:
      "Salon Kuvvet: Ağır Tek Bacak Leg Press, Bulgarian Split Squat / Walking Lunge, Tek Bacak Leg Extension + Üst İtiş hipertrofisi + Seans sonu Koşu Bandı.",
    duration: "75-85 dk",
    // Stage 1 (Weeks 1–6 · Post-Op 11–16)
    rows: [
      ["leg_press_ecc", 4, 10, 12],
      ["step_up", 3, 10, 10],
      ["leg_curl_21", 4, 12, 15],
      ["hip_abductor", 3, 15, 15],
      ["incline_db_press", 4, 6, 8],
      ["cable_cross_fly", 3, 12, 15],
      ["seated_ohp", 4, 8, 10],
      ["seated_lat_raise", 4, 12, 15],
      ["rope_pushdown", 4, 8, 10],
    ],
    // Stage 2+ (Weeks 7–12 · Post-Op 18–23)
    stage2Rows: [
      ["uni_leg_press", 4, 8, 10],
      ["bulgarian_split_squat", 3, 8, 10],
      ["uni_leg_extension", 3, 10, 12],
      ["hip_abductor", 3, 15, 15],
      ["incline_db_press", 4, 6, 8],
      ["cable_cross_fly", 3, 12, 15],
      ["seated_ohp", 4, 8, 10],
      ["seated_lat_raise", 4, 12, 15],
      ["rope_pushdown", 4, 8, 10],
    ],
    // 15 Ocak Rampa %85 & Sonrası (Week 13+ · Post-Op 24+)
    stage3Focus:
      "15 Ocak+ Salon Kuvvet: Ağır Tek Bacak Leg Press, Bulgarian Split Squat, Modifiye Tek Bacak Leg Extension (90°–40° / 60°–70° İzometrik), Kalça Abdüksiyon / Tek Bacak RDL, Ayakta Gastroknemius Calf + Üst İtiş + Koşu.",
    stage3Rows: [
      ["uni_leg_press", 4, 6, 8],
      ["bulgarian_split_squat", 3, 6, 8],
      ["mod_uni_leg_extension", 3, 8, 10],
      ["hip_abd_sl_rdl", 3, 10, 12],
      ["standing_gastroc_calf", 3, 10, 12],
      ["incline_db_press", 4, 6, 8],
      ["cable_cross_fly", 3, 12, 15],
      ["seated_ohp", 4, 8, 10],
      ["seated_lat_raise", 4, 12, 15],
      ["rope_pushdown", 4, 8, 10],
    ],
  },
  {
    day: "Perşembe",
    code: "GÜN B",
    title: "Arka Zincir (Hamstring) & Üst Çekiş",
    focus:
      "ACL koruyucu arka bacak/kalça inşası (H/Q oranı) + Sırt, Arka Omuz ve Biceps hipertrofisi.",
    stage2Focus:
      "Salon Kuvvet: Ağır RDL, Unilateral Leg Curl, Eksantrik Nordic Curl, Ağırlıklı Kalf (+ opsiyonel yüksek eğimli koşu bandı yürüyüşü/geri yürüyüş) + Üst Çekiş hipertrofisi.",
    stage3Focus:
      "15 Ocak+ Arka Zincir & Aşil Zırhı: Ağır RDL, Yüzüstü (Prone) Derin Fleksiyon Leg Curl (>90°), Eksantrik / Asiste Nordic Curl, Oturarak Soleus Calf Raise (Diz 90°) + Üst Çekiş hipertrofisi.",
    duration: "75-85 dk",
    // Stage 1 (Weeks 1–6 · Post-Op 11–16)
    rows: [
      ["db_rdl", 3, 10, 12],
      ["uni_leg_curl", 4, 12, 15],
      ["ecc_step_down", 3, 8, 10],
      ["single_calf_raise", 4, 15, 20],
      ["wide_lat_pulldown", 4, 8, 10],
      ["supported_row", 4, 10, 12],
      ["rope_pullover", 3, 12, 15],
      ["reverse_pec_deck", 3, 12, 15],
      ["preacher_curl", 4, 8, 10],
    ],
    // Stage 2+ (Weeks 7–12 · Post-Op 18–23)
    stage2Rows: [
      ["db_rdl", 4, 8, 10],
      ["uni_leg_curl", 4, 10, 12],
      ["nordic_curl", 3, 6, 8],
      ["single_calf_raise", 4, 12, 15],
      ["wide_lat_pulldown", 4, 8, 10],
      ["supported_row", 4, 10, 12],
      ["rope_pullover", 3, 12, 15],
      ["reverse_pec_deck", 3, 12, 15],
      ["preacher_curl", 4, 8, 10],
    ],
    // 15 Ocak Rampa %85 & Sonrası (Week 13+ · Post-Op 24+)
    stage3Rows: [
      ["db_rdl", 4, 6, 8],
      ["prone_deep_leg_curl", 4, 8, 10],
      ["nordic_curl", 3, 6, 8],
      ["seated_soleus_calf", 4, 12, 15],
      ["wide_lat_pulldown", 4, 8, 10],
      ["supported_row", 4, 10, 12],
      ["rope_pullover", 3, 12, 15],
      ["reverse_pec_deck", 3, 12, 15],
      ["preacher_curl", 4, 8, 10],
    ],
  },
  {
    day: "Cumartesi",
    code: "GÜN C",
    title: "Atletik Simetri & Tam Üst Gövde",
    focus:
      "Alt ekstremite kombine kuvvet-denge drilleri + tüm üst gövde kaslarına 2./3. frekans hipertrofi vuruşu.",
    stage2Focus:
      "Salon Kuvvet & Pliometrik: Barbell Box Squat (0°–90°), 2. frekans Tek Bacak Leg Extension, ağırlıksız Drop Land + Çift Bacak Pogo, Step-Down + Tam Üst Gövde + Koşu Bandı (Saha drilleri aşağıda ayrı kartta).",
    stage3Focus:
      "15 Ocak+ Simetri & Frenleme: Barbell Box Squat, 2. frekans Modifiye Tek Bacak Leg Extension, Kontrollü Eksantrik Step-Down, Drop Land, Copenhagen Adductor + Tam Üst Gövde + Koşu.",
    duration: "75-85 dk",
    // Stage 1 (Weeks 1–6 · Post-Op 11–16)
    rows: [
      ["goblet_box_squat", 4, 10, 12],
      ["chair_bridge", 3, 12, 15],
      ["iso_leg_press", 3, 12, 15],
      ["balance_side_plank", 3, 30, 30],
      ["flat_chest_press", 3, 8, 10],
      ["close_pulldown", 3, 8, 10],
      ["cable_lat_raise", 3, 12, 15],
      ["arm_superset", 3, 10, 12],
    ],
    // Stage 2+ (Weeks 7–12 · Post-Op 18–23)
    stage2Rows: [
      ["barbell_box_squat", 4, 8, 10],
      ["uni_leg_extension", 3, 10, 12],
      ["drop_land", 3, 6, 8],
      ["ecc_step_down", 3, 8, 10],
      ["ball_squeeze_plank", 3, 30, 30],
      ["flat_chest_press", 3, 8, 10],
      ["close_pulldown", 3, 8, 10],
      ["cable_lat_raise", 3, 12, 15],
      ["arm_superset", 3, 10, 12],
    ],
    // 15 Ocak Rampa %85 & Sonrası (Week 13+ · Post-Op 24+)
    stage3Rows: [
      ["barbell_box_squat", 4, 6, 8],
      ["mod_uni_leg_extension", 3, 8, 10],
      ["drop_land", 3, 6, 8],
      ["ecc_step_down", 3, 8, 10],
      ["copenhagen_adductor", 3, 25, 30],
      ["flat_chest_press", 3, 8, 10],
      ["close_pulldown", 3, 8, 10],
      ["cable_lat_raise", 3, 12, 15],
      ["arm_superset", 3, 10, 12],
    ],
  },
];

export function getDayRows(week, day) {
  const w = Number(week) || 1;
  const d = DAYS[day] || DAYS[0];
  if (w >= JAN15_RAMP_WEEK && d.stage3Rows) return d.stage3Rows;
  return w >= STAGE2_UPGRADE_WEEK && d.stage2Rows ? d.stage2Rows : d.rows;
}

export function getDayFocus(week, day) {
  const w = Number(week) || 1;
  const d = DAYS[day] || DAYS[0];
  if (w >= JAN15_RAMP_WEEK && d.stage3Focus) return d.stage3Focus;
  return w >= STAGE2_UPGRADE_WEEK && d.stage2Focus ? d.stage2Focus : d.focus;
}

// 4-Stage Return-to-Performance (Sahaya Dönüş) Periodization Model
// Surgery Reference: 2026-07-30 (Post-Op) · Program Start Reference: 2026-10-19 (startDate)
// Program Week 9 (17 Ara 2026) = Post-Op Week 20 · Program Week 20 (Mart 2027) = Post-Op ~31–32. Hafta / 8. Ay
export const STAGES = [
  {
    stage: 1,
    minWeek: 1,
    maxWeek: 6,
    programRange: "Program 1–6. Hafta",
    postOpRange: "Post-Op 12–17. Hafta · Ekim Ortası – Kasım Sonu 2026",
    title: "1. Aşama: İleri Kuvvet, Eksantrik Hipertrofi ve Koşuya Hazırlık",
    goal: "Sağ bacaktaki nöromüsküler titremeyi sıfırlamak, LSI ≥ %70'e ulaşmak ve 6 Klinik Koşuya Dönüş (RTR) testini sıfır ağrıyla geçmek.",
    nextMilestone:
      "Program 6. Hafta (Post-Op 17. Hafta) sonunda aşağıdaki 6 Klinik Koşuya Dönüş (RTR) testini tamamlayarak 2. Aşama (Doğrusal Koşu Bandı) onayını al.",
    alertOnWeeks: [2, 6],
    weekAlerts: {
      2: "Post-Op 13. Hafta Eşiği: Dizde ödem yoksa RDL geçişi aktif; 6 RTR testi ağrısız geçildiyse koşu bandı Seviye 1'e erken başlanabilir.",
      6: "AŞAMA GEÇİŞ HAFTASI (Program 6. Hf · Post-Op 17. Hf): Gelecek hafta (Program 7. Hf) yeni 2. Aşama salon bacak bloğu, Tek Bacak Leg Extension ve Koşu Bandı Seviye 1–5 otomatik açılıyor!",
    },
    criteriaTitle:
      "1. Aşama Geçiş Kriterleri: 6 Klinik Koşuya Dönüş (RTR) Fonksiyonel Testi",
    criteriaNote:
      "Ön koşul: Sıfır ödem/efüzyon, tam ekstansiyon (0°), >130° fleksiyon ve IKDC skoru > 64.",
    criteria: [
      {
        id: "rtr_sit_stand",
        name: "Tek Bacak Otur-Kalk (Single-Leg Sit-to-Stand)",
        target: "10 nizami tekrar",
        desc: "Standart sandalyeden/sehpadan yalnızca ameliyatlı sağ bacakla gövde savrulmadan ve diz içe çökmeden kalkıp oturma.",
      },
      {
        id: "rtr_step_squat",
        name: "Basamaktan Tek Bacak Squat (Single-Leg Squat from Step)",
        target: "5 nizami tekrar",
        desc: "Küçük basamak üzerinde sağ bacakla pelvik düşme ve dinamik valgus olmadan eksantrik çömelme/kalkma.",
      },
      {
        id: "rtr_chair_bridge",
        name: "Tek Bacak Hamstring Sandalye Köprüsü",
        target: "20 kesintisiz tekrar",
        desc: "Sağ topuk sandalye üzerinde, diz hafif bükülü pozisyonda arka bacakta kramp/çekme olmadan kalçayı kaldırma.",
      },
      {
        id: "rtr_calf_raise",
        name: "Tek Bacak Kalf Yükselmesi (Single-Leg Calf Raise)",
        target: "20 nizami tekrar",
        desc: "Sağ ayak üzerinde tam hareket açıklığında parmak ucuna yükselme (Aşil ve baldır simetrisi).",
      },
      {
        id: "rtr_balance",
        name: "Tek Bacak Denge (Single-Leg Balance)",
        target: "30 saniye sarsıntısız",
        desc: "Sağ ayak üzerinde, diz hafif bükülü ve gövde dik pozisyonda sabit duruş.",
      },
      {
        id: "rtr_side_plank",
        name: "Yan Plank (Side Plank Hold)",
        target: "Her iki taraf 30 sn",
        desc: "Gövde ve kalça abdüktörlerini aynı hizada tutarak izometrik yan köprü.",
      },
    ],
  },
  {
    stage: 2,
    minWeek: 7,
    maxWeek: 8,
    programRange: "Program 7–8. Hafta",
    postOpRange: "Post-Op 18–19. Hafta · Aralık Başı – Aralık Ortası 2026",
    title:
      "2. Aşama: Tek Bacak Leg Extension, Salon Kuvvet Yükseltme & Doğrusal Koşu (Seviye 1–5)",
    goal: "Salon uyumlu unilateral kuvvet bloğu (Tek Bacak Leg Press, Bulgarian Split Squat, Tek Bacak Leg Extension, RDL, Unilateral Leg Curl, Nordic Curl, Barbell Box Squat) ve Koşu Bandı Seviye 1→5 (%1 eğim) tamamlama.",
    nextMilestone:
      "Seviye 5 (4 × 5 dk 8.5 km/s, %1 eğim — 3.37 km) tamamlandığında Program 9. Haftada / Post-Op 20. Haftada 3. Aşama — Faz 3A (Aktif) başlar.",
    alertOnWeeks: [7, 8],
    weekAlerts: {
      7: "2. AŞAMA AKTİF (Program 7. Hf · Post-Op 18. Hf): 10 dk Bisiklet+Geri Yürüyüş ısınması, Salı/Cumartesi Tek Bacak Leg Extension ve Koşu Bandı Seviye 1–5 açıldı!",
      8: "AŞAMA GEÇİŞ HAFTASI (Program 8. Hf · Post-Op 19. Hf): Seviye 5 (4 × 5 dk 8.5 km/s — 3.37 km) tamamlandığında Program 9. Haftada (Post-Op 20. Hf) Faz 3A'ya geçiyoruz!",
    },
    criteriaTitle:
      "2. Aşama İlerleme: Doğrusal Koşu Bandı Algoritması (Seviye 1–5 · %1 Eğim)",
    criteriaNote:
      "Haftalık hacim/şiddet artışı %10'u geçmemeli; her seviyeyi ağrısız ve sıfır ödemle oturt. Seviye 5 tamamlandı olarak varsayılan desteklidir.",
    criteria: [
      {
        id: "run_lvl_1",
        name: "Seviye 1: 45 sn Jog (8.5 km/s) / 75–90 sn Yürüyüş (5.5 km/s) × 8 Tur",
        target: "~800–850m net koşu · %1 eğim",
        desc: "Ağrısız, sekmeden, sıfır ödem ve yüksek kadansla tamamlama.",
      },
      {
        id: "run_lvl_2",
        name: "Seviye 2: 90 sn Jog (8.5 km/s) / 90–120 sn Yürüyüş (5.5 km/s) × 8 Tur",
        target: "1.600m net koşu (3.200m toplam)",
        desc: "Ağrısız, ertesi gün sabah tutukluğu yok.",
      },
      {
        id: "run_lvl_3",
        name: "Seviye 3: 2 dk 50 sn Jog (8.5 km/s) / 2 dk 10 sn Yürüyüş × 5 Tur",
        target: "2.000m net koşu (3.000m toplam)",
        desc: "Kusursuz koşu mekaniği, sıfır dinamik valgus (ilk geçişte 4 tur opsiyonel).",
      },
      {
        id: "run_lvl_4",
        name: "Seviye 4: 5 dk 35 sn Jog (8.5–9.0 km/s) / 2 dk 10 sn Yürüyüş × 3 Tur",
        target: "2.400m net koşu (3.000m toplam)",
        desc: "Nefes ve kas dayanıklılığı uyumu.",
      },
      {
        id: "run_lvl_5",
        name: "Seviye 5: 4 × 5 dk 8.5 km/s, %1 eğim — 3.37 km",
        target: "3.37 km · Tamamlandı",
        desc: "Ağrısız ve sıfır ödemle tamamlandığında Faz 3A koşu bandı vitesine ve düşük-orta tempolu dışarıda saha drillerine geçiş onayı.",
      },
    ],
  },
  {
    stage: 3,
    minWeek: 9,
    maxWeek: 19,
    programRange: "Program 9–19. Hafta",
    postOpRange: "Post-Op 20–30. Hafta · 5–7,5. Ay (Kriter Kilidi Esaslı)",
    title:
      "3. Aşama: Faz 3A (Aktif Kuvvet & Koşu) & Faz 3B (Saha, Pliometri, Yavaşlama & COD)",
    goal: "Takvim değil objektif kriter kilidi esaslı ilerleme: Faz 3A koşu eşikleri (18.5 dk kesintisiz & 4×4 dk hız) tamamlandı; kuadriseps simetrisi (%80 -> >= %85 LSI & >= 2.5 Nm/kg), derin hamstring (>90°) ve Soleus/Aşil kapasitesini tamamlayıp Faz 3B saha/pliometri fazını açmak.",
    nextMilestone:
      "6. ay İzokinetik Kuadriseps LSI >= %85 (ve >= 2.5 Nm/kg), 0 şişlik, ağrı <= 1/10 ve IKDC >= 70 sağlandığında Faz 3B açılır; Q & H LSI >= %90, SL-CMJ & Hop >= %90 ve ACL-RSI >= 75 ile Faz 4A — RTT (Mart 2027 / ~8. Ay Antrenmana Dönüş) başlar.",
    alertOnWeeks: [9, 12, 13, 14, 15, 19],
    weekAlerts: {
      9: "FAZ 3A AKTİF (Program 9. Hf · Post-Op 20. Hf): Salonda alt vücut ana hareketleri 6–8 / 8–10 tekrar bandında; Faz 3A koşu ve düşük-orta tempo saha drilleri açık.",
      12: "SINAV ARASI — EVDE BAKIM (1–14 Ocak): Haftada 3–4 gün 15–20 dk Evde Bakım protokolüyle kuadriseps, uzun kaldıraç hamstring, Copenhagen adductor ve Aşil tendonunu koru.",
      13: "15 OCAK SALON DÖNÜŞÜ (%85 RAMPA): İlk salon haftasında ağırlıkların %80–85'i ile Modifiye Leg Extension, Prone Derin Leg Curl, Soleus/Gastroc Calf ve Copenhagen bloğunu temiz uygula.",
      14: "6. AY İZOKİNETİK HAZIRLIK (Post-Op 25. Hf): Max 8–10RM LSI ön testini yüksek tempolu koşudan ayrı günde doğrula; 6. ay izokinetik ölçümüne (>= %85 LSI & >= 2.5 Nm/kg) hazırlan.",
      15: "FAZ 3B KİLİT EŞİĞİ (6. Ay): İzokinetik Quad LSI >= %85 (>= 2.5 Nm/kg), 0 şişlik, ağrı <= 1/10 ve IKDC >= 70 doğrulandıysa Faz 3B (4 basamaklı pliometri, yavaşlama & 45°–120° COD) kilidini aç.",
      19: "FAZ 4A (RTT) ÖNCESİ KONTROL (Post-Op 30. Hf): Antrenmana dönüş (Mart 2027 / ~8. Ay) için Q & H LSI >= %90, SL-CMJ & Hop >= %90 ve ACL-RSI >= 75 kriterlerini doğrula.",
    },
    criteriaTitle:
      "3. Aşama Kriter Kilitli Alt Fazlar (Faz 3A Aktif -> Faz 3B 6–7,5. Ay)",
    criteriaNote:
      "Faz geçişleri yalnızca takvimle değil objektif kuvvet (Nm/kg & LSI), efüzyon ve IKDC kriterleriyle açılır.",
    subPhases: [
      {
        code: "3A",
        status: "active",
        badge: "FAZ 3A — AKTİF",
        window: "5–6. Ay · Program 9–14. Hafta · Post-Op 20–25. Hafta",
        summary:
          "Tamamlanan Faz 3A koşu eşikleri, 1–14 Ocak sınav arası doku koruma, 15 Ocak %85 rampa dönüşü ve patellofemoral / derin hamstring (>90°) / Soleus-Gastroc salon optimizasyonu.",
        tracks: [
          {
            label: "Salon Kuvvet & Açı Optimizasyonu",
            detail:
              "Modifiye Tek Bacak Leg Extension (90°–40° ağrısız aralık / 60°–70° izometrik), Yüzüstü (Prone) Derin Fleksiyon Leg Curl (>90°), Eksantrik/Asiste Nordic, Kontrollü Eksantrik Step-Down, Oturarak Soleus + Ayakta Gastroknemius Calf, Copenhagen Adductor ve Kalça Abdüksiyon / Tek Bacak RDL.",
          },
          {
            label: "Tamamlanan Faz 3A Koşu Eşikleri (%1 Eğim)",
            detail:
              "18.5 dk kesintisiz koşu (8.5–9.0 km/s) ve 4×4 dk hız bloğu (9.5–10.0 km/s) baz eşikleri tamamlandı.",
          },
          {
            label: "Dışarıda / Saha (Düşük-Orta Tempo)",
            detail:
              "Geniş kavisli Figure-of-8, kontrollü Lateral Shuffle, planlı yumuşak 45° dönüşler, çabuk ayak merdiven ve sabit/hafif hareketli topa ayak içi pas.",
          },
        ],
        criteria: [
          {
            id: "run_3a_cont",
            name: "Faz 3A Koşu Eşiği 1: 18.5 dk Kesintisiz Koşu (8.5–9.0 km/s, %1 eğim)",
            target: "Tamamlandı (Baz Veri)",
            desc: "Sıfır şişlik ve akıcı kadansla tamamlanan 18.5 dk kesintisiz doğrusal koşu eşiği.",
          },
          {
            id: "run_3a_speed",
            name: "Faz 3A Koşu Eşiği 2: 4×4 dk Hız Bloğu (9.5–10.0 km/s, %1 eğim)",
            target: "Tamamlandı (Baz Veri)",
            desc: "9.5–10.0 km/s hız bandında 4×4 dk interval koşu kapasitesi baz eşiği.",
          },
          {
            id: "s3a_gym_strength",
            name: "Faz 3A Salon Kuvvet: Kuadriseps (%80 -> %85+), Derin Hamstring (>90°) & Soleus",
            target: "6–10 Tekrar · RIR 1–2",
            desc: "Modifiye Leg Extension, Prone Derin Leg Curl, Nordic Curl, Box Squat, RDL, Step-Down ve Copenhagen Adductor progresyonu.",
          },
          {
            id: "s3a_outdoor_drills",
            name: "Faz 3A Saha (Düşük-Orta Tempo): Figure-of-8, Lateral Shuffle, Planlı 45° & Pas",
            target: "Salondan bağımsız · 3–4 set",
            desc: "Keskin 90°–120° kesme olmadan düşük-orta tempolu çok yönlü ayak işi ve topla pas/slalom.",
          },
        ],
      },
      {
        code: "3B",
        status: "locked",
        unlockCriterionId: "iso_6m_lsi85",
        badge: "FAZ 3B — KİLİTLİ",
        window: "6–7,5. Ay · Program 15–19. Hafta · Post-Op 26–31. Hafta",
        unlockNote:
          "Kilit açma kriteri: 6. ay İzokinetik Kuadriseps LSI >= %85 (ve >= 2.5 Nm/kg), 0 şişlik, ağrı <= 1/10, IKDC >= 70.",
        summary:
          "Saha, Pliometri, Yavaşlama & COD fazı: 4 basamaklı pliometri progresyonu, yüksek hızlı frenleme (deceleration), 45°–120° planlı/reaktif COD ve topla bireysel teknik.",
        tracks: [
          {
            label: "4 Basamaklı Pliometri Progresyonu",
            detail:
              "1) Yumuşak İniş (Landing) -> 2) Çift Bacak Sıçrama -> 3) Tek Bacak Dikey / SL-CMJ -> 4) Reaktif Drop Jump RSI.",
          },
          {
            label: "Yavaşlama (Frenleme) & 45°–120° COD",
            detail:
              "Kontrollü yüksek hızlı frenleme mekaniği, 45°–120° planlı yön değiştirmelerden reaktif (görsel uyaranlı) COD drillerine geçiş.",
          },
          {
            label: "Topla Bireysel Teknik (9 Numara)",
            detail:
              "Ayak üstü uzun pas, hareketli kontrol, vole dokunuşları ve kademeli şiddette şut progresyonu.",
          },
        ],
        criteria: [
          {
            id: "iso_6m_lsi85",
            name: "KİLİT AÇMA: 6. Ay İzokinetik Quad LSI >= %85 (& >= 2.5 Nm/kg) · 0 Şişlik · Ağrı <= 1/10 · IKDC >= 70",
            target: "LSI >= %85 · >= 2.5 Nm/kg · IKDC >= 70",
            desc: "6. ay klinik izokinetik ölçüm ve eklem sakinliği doğrulandığında Faz 3B kilidi açılır.",
          },
          {
            id: "s3b_plyo_hops",
            name: "4 Basamaklı Pliometri: İniş -> Çift Bacak -> Tek Bacak Dikey (SL-CMJ) -> Reaktif Drop Jump RSI",
            target: "Sıfır valgus · Reaktif RSI",
            desc: "Dört kademeli dikey ve reaktif güç progresyonunun ağrısız/şişliksiz tamamlanması.",
          },
          {
            id: "s3b_decel_cod",
            name: "Yavaşlama / Frenleme & 45°–120° Planlı ve Reaktif COD",
            target: "Simetrik frenleme · %75–90 tempo",
            desc: "Çok adımlı ve ani yavaşlama ile 45°–120° planlı ve reaktif yön değiştirme drilleri.",
          },
          {
            id: "s3b_cuts_shooting",
            name: "Topla Bireysel Teknik: Uzun Pas, Vole & Kademeli Şut Progresyonu",
            target: "Sağ/Sol Dengeli · Sıfır Efüzyon",
            desc: "Bireysel santrfor top tekniği, dönüşlü bitiriş hazırlığı ve ertesi sabah sıfır eklem tepkisi.",
          },
        ],
      },
    ],
    get criteria() {
      return this.subPhases.flatMap((sp) => sp.criteria);
    },
  },
  {
    stage: 4,
    minWeek: 20,
    maxWeek: 52,
    programRange: "Program 20+ Hafta",
    postOpRange: "Post-Op ~8. Ay (RTT · Mart 2027) -> >= 9. Ay (RTC · Nisan Sonu – Mayıs 2027)",
    title:
      "4. Aşama: Faz 4A — RTT (Antrenmana Dönüş) & Faz 4B — RTC (Rekabetçi Maça Dönüş)",
    goal: "Spora dönüşü iki ayrı güvenlik kapısına bölmek: ~8. ayda (Mart 2027) objektif %90 LSI kriterleriyle kademeli takım antrenmanına (Faz 4A — RTT) başlamak; biyolojik >= 9 ay tabanı, >= 3.0 Nm/kg kuadriseps, 4–6 hafta tam takım idmanı ve cerrah onayıyla rekabetçi maça (Faz 4B — RTC) çıkmak.",
    nextMilestone:
      "Faz 4A (RTT · Mart 2027 / ~8. Ay) için Q & H LSI >= %90, SL-CMJ & Hop >= %90 ve ACL-RSI >= 75; Faz 4B (RTC · >= 9. Ay / Nisan Sonu – Mayıs 2027) için >= 9 ay biyolojik taban + Quad >= 3.0 Nm/kg + H/Q >= 0.60 + 4–6 hafta tam takım idmanı + Ortopedi Cerrahı Onayı zorunludur.",
    alertOnWeeks: [20, 21, 27],
    weekAlerts: {
      20: "FAZ 4A — RTT PENCERESİ (Mart 2027 · ~8. Ay): Q & H LSI >= %90, SL-CMJ & Hop >= %90 ve ACL-RSI >= 75 sağlandıysa temassız takım idmanlarına kademeli geçiş!",
      21: "TAKIM ADAPTASYON BLOĞU (Post-Op 32. Hf): Rekabetçi maç (Faz 4B — RTC) öncesi en az 4–6 hafta kademeli (temassız -> kontrollü temas -> tam temas) takım antrenmanı biriktir.",
      27: "FAZ 4B — RTC BİYOLOJİK EŞİĞİ (>= 9. Ay · Nisan Sonu – Mayıs 2027): >= 9 ay tabanı, LSI >= %90–95, Quad >= 3.0 Nm/kg, H/Q >= 0.60, ACL-RSI >= 80, IKDC >= 85 ve Ortopedi Cerrahı Onayı ile maça dönüş!",
    },
    criteriaTitle:
      "4. Aşama Kriter Kilitli Sahaya Dönüş Kapıları (Faz 4A RTT -> Faz 4B RTC)",
    criteriaNote:
      "9. aydan önce rekabetçi maça dönmeme kuralı greft ligamentizasyonu ve yeniden kopma riskini minimize etmek için biyolojik tabandır.",
    subPhases: [
      {
        code: "4A",
        status: "locked",
        unlockCriterionId: "rtt_4a_lsi90",
        unlockedBadge: "FAZ 4A — RTT AÇIK ✓",
        badge: "FAZ 4A — RTT (ANTRENMANA DÖNÜŞ)",
        window: "Hedef Pencere: Mart 2027 / ~8. Ay (Program 20–26. Hafta)",
        unlockNote:
          "Kriter: Q & H LSI >= %90, SL-CMJ & Hop LSI >= %90, ACL-RSI >= 75. En az 4–6 hafta kademeli (temassız -> temaslı) tam takım antrenmanı şartı.",
        summary:
          "Bireysel rehabilitasyondan takım ortamına kontrollü geçiş: önce temassız taktik/pas drilleri, ardından dar alan kontrollü temas ve tam takım antrenmanı.",
        tracks: [
          {
            label: "Kuvvet & Reaktif Sıçrama Kapısı",
            detail:
              "Kuadriseps ve Hamstring İzokinetik LSI >= %90, Tek Bacak Dikey Sıçrama (SL-CMJ) ve Yatay Hop Bataryası LSI >= %90.",
          },
          {
            label: "Psikolojik Eşik & Kademeli Takım Süreci",
            detail:
              "ACL-RSI >= 75 ile en az 4–6 hafta boyunca temassız -> yarı temaslı -> tam temaslı takım antrenmanı yük birikimi.",
          },
        ],
        criteria: [
          {
            id: "rtt_4a_lsi90",
            name: "KİLİT AÇMA (RTT): Kuadriseps & Hamstring İzokinetik LSI >= %90",
            target: "Q & H LSI >= %90",
            desc: "Her iki kas grubunda da sağlam bacağın en az %90 tork kapasitesine ulaşılması.",
          },
          {
            id: "rts_hop_battery",
            name: "Dikey & Yatay Güç: SL-CMJ & Yatay Hop Bataryası LSI >= %90",
            target: "SL-CMJ & Hop >= %90",
            desc: "SL-CMJ ile Single, Triple ve Crossover Hop testlerinde >= %90 simetri ve sıfır dinamik valgus.",
          },
          {
            id: "rts_psych",
            name: "Psikolojik Hazırlık (RTT): ACL-RSI >= 75 & Sıfır Efüzyon",
            target: "ACL-RSI >= 75",
            desc: "Zihinsel hazırlığın objektif %90 kuvvet simetrisiyle eş zamanlı doğrulanması.",
          },
          {
            id: "rtt_4a_team_prog",
            name: "Kademeli Takım İdmanı: En Az 4–6 Hafta (Temassız -> Temaslı) Tam Takım Antrenmanı",
            target: "4–6 Hafta Tam Takım",
            desc: "Resmi maça çıkmadan önce akut-kronik saha yükünü güvenli seviyeye taşıyan zorunlu takım adaptasyonu.",
          },
        ],
      },
      {
        code: "4B",
        status: "locked",
        unlockCriterionId: "iso_8m_final",
        unlockedBadge: "FAZ 4B — RTC ONAYLI ✓",
        badge: "FAZ 4B — RTC (REKABETÇİ MAÇ)",
        window: "Güvenli Hedef: >= 9. Ay / Nisan Sonu – Mayıs 2027 (Program 27+ Hafta)",
        unlockNote:
          "Kriter: Biyolojik >= 9 ay tabanı + Q & H LSI >= %90–95 + Quad >= 3.0 Nm/kg + H/Q >= 0.60 + SL-CMJ & Drop Jump RSI >= %90 + ACL-RSI >= 80 + IKDC >= 85 + 4–6 hf tam takım idmanı + Ortopedi Cerrahı Onayı.",
        summary:
          "9 numara santrfor pozisyonunda resmi rekabetçi maça tam güvenli dönüş kapısı (tüm biyolojik, biyomekanik, psikolojik ve klinik onayların birleşimi).",
        tracks: [
          {
            label: "Biyolojik Taban & Elit Tork Kriteri",
            detail:
              "Ameliyat sonrası >= 9 ay (2027-04-30+), Q & H LSI >= %90–95, Kuadriseps >= 3.0 Nm/kg (95 kg için >= 285 Nm) ve H/Q oranı >= 0.60.",
          },
          {
            label: "Reaktif Güç, PROMs & Cerrah Onayı",
            detail:
              "SL-CMJ & Drop Jump RSI LSI >= %90, ACL-RSI >= 80, IKDC >= 85, 4–6 hafta tam takım antrenmanı tamamlama ve Ortopedi Cerrahı resmi onayı.",
          },
        ],
        criteria: [
          {
            id: "rtc_4b_bio9m",
            name: "Biyolojik Taban: Ameliyat Sonrası >= 9 Ay (Nisan Sonu – Mayıs 2027)",
            target: ">= 9 Ay (Post-Op 39+ Hf)",
            desc: "Hamstring otogrefti biyolojik olgunlaşması için 9. aydan önce resmi maça çıkılmaz.",
          },
          {
            id: "rts_isokinetic",
            name: "Elit Kuvvet: Q & H LSI >= %90–95 + Kuadriseps >= 3.0 Nm/kg",
            target: "LSI >= %90–95 · >= 3.0 Nm/kg",
            desc: "95 kg vücut ağırlığında ameliyatlı sağ kuadriseps için >= 285 Nm tepe torku ve tam simetri.",
          },
          {
            id: "rts_hq_ratio",
            name: "Hamstring / Kuadriseps Oranı (H/Q >= 0.60) & Reaktif Güç (SL-CMJ & Drop Jump RSI >= %90)",
            target: "H/Q >= 0.60 · RSI >= %90",
            desc: "Dinamik tibial kayma koruması (H/Q >= 0.60) ve yüksek hızda reaktif sıçrama simetrisi.",
          },
          {
            id: "rtc_4b_proms",
            name: "PROMs Final Eşiği: ACL-RSI >= 80 & IKDC >= 85",
            target: "ACL-RSI >= 80 · IKDC >= 85",
            desc: "Hem psikolojik hazırbulunuşluk hem subjektif diz fonksiyonunda tam skor.",
          },
          {
            id: "iso_8m_final",
            name: "KİLİT AÇMA (RTC): 4–6 Hafta Tam Takım İdmanı + Ortopedi Cerrahı Resmi Maç Onayı",
            target: "Takım + Cerrah Onayı",
            desc: "4–6 haftalık sorunsuz tam temaslı takım antrenmanı sonrası Ortopedi Cerrahının rekabetçi maç onayı.",
          },
        ],
      },
    ],
    get criteria() {
      return this.subPhases.flatMap((sp) => sp.criteria);
    },
  },
];

export function getStageForWeek(week) {
  const w = Number(week) || 1;
  return (
    STAGES.find((s) => w >= s.minWeek && w <= s.maxWeek) ||
    STAGES[STAGES.length - 1]
  );
}

export function getSubPhaseForWeek(week, criteria = {}) {
  const w = Number(week) || 1;
  if (w >= STAGE3A_START_WEEK && w < STAGE3B_START_WEEK) {
    return {
      code: "3A",
      label: "FAZ 3A — AKTİF",
      shortLabel: "Faz 3A (Aktif)",
      locked: false,
      unlocked: true,
    };
  }
  if (w >= STAGE3B_START_WEEK && w < STAGE4A_START_WEEK) {
    const unlocked = !!criteria?.iso_6m_lsi85;
    return {
      code: "3B",
      label: unlocked ? "FAZ 3B — AÇIK" : "FAZ 3B — KİLİTLİ",
      shortLabel: unlocked ? "Faz 3B (Açık)" : "Faz 3B (Kilitli)",
      locked: !unlocked,
      unlocked,
    };
  }
  if (w >= STAGE4A_START_WEEK && w < STAGE4B_START_WEEK) {
    const unlocked = !!criteria?.rtt_4a_lsi90;
    return {
      code: "4A",
      label: unlocked ? "FAZ 4A — RTT AÇIK" : "FAZ 4A — RTT (MART / ~8. AY)",
      shortLabel: unlocked ? "Faz 4A RTT (Açık)" : "Faz 4A RTT (~8. Ay)",
      locked: !unlocked,
      unlocked,
    };
  }
  if (w >= STAGE4B_START_WEEK) {
    const unlocked = !!criteria?.iso_8m_final;
    return {
      code: "4B",
      label: unlocked ? "FAZ 4B — RTC ONAYLI" : "FAZ 4B — RTC (>= 9. AY)",
      shortLabel: unlocked ? "Faz 4B RTC (Onaylı)" : "Faz 4B RTC (>= 9. Ay)",
      locked: !unlocked,
      unlocked,
    };
  }
  return null;
}

function parseNoonDate(dateOrStr) {
  if (dateOrStr instanceof Date) {
    return new Date(
      dateOrStr.getFullYear(),
      dateOrStr.getMonth(),
      dateOrStr.getDate(),
      12,
      0,
      0,
    );
  }
  return new Date(String(dateOrStr) + "T12:00:00");
}

// Exact Post-Op months (1 decimal) and >= 9-month biological floor check relative to 2026-07-30
export function postOpMonthsForDate(dateOrStr = new Date()) {
  const target = parseNoonDate(dateOrStr);
  const surgery = parseNoonDate(SURGERY_DATE);
  const diffDays = Math.max(0, (target - surgery) / 86400000);
  return Number((diffDays / 30.4375).toFixed(1));
}

export function isNineMonthsPostOp(dateOrStr = new Date()) {
  return parseNoonDate(dateOrStr) >= parseNoonDate(RTC_TARGET_DATE);
}

// Exact Post-Op week for a given calendar date relative to Surgery Date (2026-07-30).
// E.g. 2026-12-17 -> 140 days / 7 = Post-Op 20. Hafta; Mart 2027 -> ~32. Hafta (8. Ay).
export function postOpWeekForDate(dateOrStr = new Date()) {
  const target = parseNoonDate(dateOrStr);
  const surgery = parseNoonDate(SURGERY_DATE);
  const diffDays = Math.floor((target - surgery) / 86400000);
  return Math.max(1, Math.floor(diffDays / 7));
}

// Exact Program week for a given calendar date relative to Program Start (default 2026-10-19).
export function programWeekForDate(
  dateOrStr = new Date(),
  startDate = DEFAULT_PROGRAM_START,
) {
  const target = parseNoonDate(dateOrStr);
  const start = parseNoonDate(startDate || DEFAULT_PROGRAM_START);
  // Align start to Monday of week 1
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const diffDays = Math.floor((target - start) / 86400000);
  return Math.max(1, Math.floor(diffDays / 7) + 1);
}

// Post-Op week corresponding to a given Program week (evaluated on Thursday of that week,
// matching Thursday 2026-07-30 surgery day so Program Week 9 / 17 Ara 2026 = exact Post-Op 20. Hafta).
export function postOpWeek(week, startDate = DEFAULT_PROGRAM_START) {
  const w = Math.max(1, Number(week) || 1);
  const start = parseNoonDate(startDate || DEFAULT_PROGRAM_START);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7) + (w - 1) * 7 + 3);
  const surgery = parseNoonDate(SURGERY_DATE);
  const diffDays = Math.round((start - surgery) / 86400000);
  return Math.max(1, Math.round(diffDays / 7));
}

export function prescription(data, week, day) {
  const w = Number(week) || 1;
  const s = data.sessions?.[`${w}-${day}`] || {};
  const stage = getStageForWeek(w);
  return getDayRows(w, day).map(([id, sets, lo, hi], index) => {
    const ex = EXERCISES[id];
    const altName = s.alts?.[id] || "";
    const isIsoOverride = /60°–70°\s*İzometrik/i.test(altName);
    let targetLo = lo;
    let targetHi = hi;
    if (isIsoOverride) {
      targetLo = 30;
      targetHi = 45;
    } else if (stage.stage >= 3 && ex.category === "acl") {
      if (
        id === "uni_leg_extension" ||
        id === "mod_uni_leg_extension" ||
        id === "prone_deep_leg_curl" ||
        id === "ecc_step_down"
      ) {
        targetLo = 8;
        targetHi = 10;
      } else if (
        ![
          "single_calf_raise",
          "seated_soleus_calf",
          "standing_gastroc_calf",
          "balance_side_plank",
          "ball_squeeze_plank",
          "copenhagen_adductor",
          "hip_abductor",
          "hip_abd_sl_rdl",
        ].includes(id)
      ) {
        targetLo = 6;
        targetHi = 8;
      }
    }
    const reduction =
      (s.reduce ? 1 : 0) + (s.physio && ex.category === "acl" ? 1 : 0);
    const target = Math.max(1, sets - reduction);
    const baseRir = isIsoOverride
      ? "İzometrik"
      : stage.stage >= 3 &&
          [
            "db_rdl",
            "barbell_box_squat",
            "uni_leg_press",
            "uni_leg_curl",
            "prone_deep_leg_curl",
            "uni_leg_extension",
            "mod_uni_leg_extension",
            "bulgarian_split_squat",
          ].includes(id)
        ? "RIR 1-2"
        : ex.rir;
    return {
      id,
      lo: targetLo,
      hi: targetHi,
      index,
      target,
      count: s.setCounts?.[id] ?? target,
      rir:
        s.reduce && baseRir.includes("Failure")
          ? "RIR 1-2 (Otoregülasyon)"
          : baseRir,
      tempo: isIsoOverride ? "30–45 sn Sabit Tutuş" : ex.tempo,
      category: ex.category,
      isometricMode: isIsoOverride,
    };
  });
}
