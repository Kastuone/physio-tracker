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
export const RTS_TARGET_WEEKS = 32; // Mart 2027 Sahaya Dönüş (Post-Op 8. Ay / 32. Hafta)
export const STAGE2_UPGRADE_WEEK = 7; // Program Week 7 = Post-Op Week 18 (30 Kas – 6 Ara 2026)
export const STAGE3A_START_WEEK = 9; // Program Week 9 = Post-Op Week 20 (14–20 Ara 2026, 17 Ara = Post-Op 20. hf)
export const STAGE3B_START_WEEK = 15; // Program Week 15 = Post-Op Week 26 (Ocak Sonu 2027 · 6. Ay İzokinetik Eşiği)

export const PR_TRACKED_EXERCISES = [
  { id: "db_rdl", label: "RDL", fallbacks: [] },
  {
    id: "barbell_box_squat",
    label: "Barbell Box Squat",
    fallbacks: ["goblet_box_squat"],
  },
  { id: "uni_leg_extension", label: "Tek Bacak Leg Ext.", fallbacks: [] },
  {
    id: "uni_leg_curl",
    label: "Unilateral Leg Curl",
    fallbacks: ["leg_curl_21"],
  },
];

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

// Stage 2+ & Faz 3A Treadmill Running Protocol (Levels 1–5 + Faz 3A Gear)
export const RUNNING_PROTOCOL = {
  tag: "HAFTADA 2 GÜN (SALI & CUMARTESİ SONU) · KOŞU BANDI (%1 EĞİM)",
  title: "Koşu Bandı Protokolü (Seviye 1–5 & Faz 3A Vitesi)",
  subtitle:
    "Eğim baştan sona %1 sabit. Kısa, seri ve sessiz adımlar (yüksek kadans). Seviye 5 (4 × 5 dk 8.5 km/s — 3.37 km) tamamlandığı için Faz 3A hedefleri (kesintisiz 15–18 dk veya 4 × 4 dk hız artışı) aktiftir.",
  rules: [
    "Eğim %1.0 sabit: Düz (0) banda kıyasla kaval kemiği öne kayma stresini azaltır, yükü arka zincire dengeli dağıtır.",
    "Soğuma zorunlu: Son tur bitince bandı direkt kapatma; 2–3 dk 4.0 km/s soğuma yürüyüşü yap.",
    "Opsiyonel salon kondisyonu: Koşu yapılmayan günlerde eklem dostu yüksek eğimli koşu bandı yürüyüşü / geri yürüyüş eklenebilir.",
    "24 Saat Kuralı: Ertesi sabah dizde şişlik, sıcaklık artışı veya tutukluk olursa bir önceki basamağa dönülür.",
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
      cue: "Seviye 5 tamamlandı — Faz 3A koşu bandı vitesine (kesintisiz 15–18 dk veya 4 × 4 dk hız artışı) geçiş onayı.",
    },
    {
      level: "3a_cont",
      phase: "3A",
      criterionId: "run_3a_cont",
      name: "Faz 3A · Kesintisiz 15–18 dk Jog",
      incline: "%1 sabit",
      jog: "15–18 dk · 8.5 km/s",
      walk: "Başta/sonda 2–3 dk · 4.5–5.5 km/s",
      rounds: "1 Kesintisiz Blok",
      total: "~2.1–2.6 km kesintisiz · %1 eğim",
      cue: "Faz 3A dayanıklılık vitesi: Hızı sabit 8.5 km/s tutarak kesintisiz, akıcı ve sessiz koşu mekaniğini koru.",
    },
    {
      level: "3a_speed",
      phase: "3A",
      criterionId: "run_3a_speed",
      name: "Faz 3A · Hız Artışı (4 × 4 dk)",
      incline: "%1 sabit",
      jog: "4 dk · 9.0–9.5 km/s",
      walk: "90 sn · 5.5 km/s",
      rounds: "4 Tur",
      total: "~22 dk · 16 dk hızlı koşu · %1 eğim",
      cue: "Faz 3A hız vitesi: 9.0–9.5 km/s bandında kısa seri adımlar; 90 sn yürüyüşte nabız ve form sıfırlanır.",
    },
  ],
};

export function formatRunLevel(level) {
  if (!level) return "";
  if (level === "3a_cont") return "Faz 3A Kesintisiz (15–18 dk)";
  if (level === "3a_speed") return "Faz 3A Hız (4 × 4 dk)";
  return `Seviye ${level}`;
}

export function formatRunLevelShort(level) {
  if (!level) return "";
  if (level === "3a_cont") return "3A-Kesintisiz";
  if (level === "3a_speed") return "3A-Hız";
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
      "Kilit açma şartı: 6. ay ara izokinetik ölçümde ≥ %85 LSI ve ağrısız/şişliksiz Faz 3A tamamlama onayı.",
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

// Exam Week / Home Insurance Mode (2 weeks: pre-finals + finals week)
export const EXAM_MAINTENANCE_PROTOCOL = {
  tag: "SINAV HAFTASI · EVDE SİGORTA MODU (2 HAFTA)",
  title: "Sınav Haftası / Evde Bakım & Aşil Sigortası",
  subtitle:
    "Salona gidemediğin yoğun sınav dönemlerinde (final öncesi hafta + final haftası) kas kütleni, hamstring greftini ve Aşil tendonunu 5 dakikada korumak için uygulanır. Bu günler 'Atlandı' yerine 'Evde Bakım' olarak kaydedilir.",
  blocks: [
    {
      id: "home_quick",
      title: "Evde 5 Dk Hızlı Sigorta (Haftada 3 Gün)",
      items: [
        {
          id: "maint_wall_sit",
          name: "Wall Sit (Duvar Oturuşu)",
          prescription: "3 × 40 sn",
          detail:
            "Diz ~60°, ağırlığın en az yarısı bilinçli olarak ameliyatlı sağ bacakta.",
        },
        {
          id: "maint_chair_bridge",
          name: "Tek Bacak Sandalye / Yatak Köprüsü",
          prescription: "3 × 12–15 (her bacak)",
          detail:
            "Hamstring greft hattı koruması; kalçayı kontrollü kaldırıp indir.",
        },
      ],
    },
    {
      id: "school_achilles",
      title: "Okul / Mola & Aşil Bakımı",
      items: [
        {
          id: "maint_calf_iso",
          name: "Düz Zeminde İzometrik Parmak Ucu Tutuşu",
          prescription: "4 × 35–40 sn",
          detail:
            "Orta yükseklikte sabit duruş (ağrı < 3/10 tek bacak, üstündeyse çift bacak).",
        },
        {
          id: "maint_step_split",
          name: "Opsiyonel: Yavaş Tek Bacak Step-Down veya Vücut Ağırlığı Split Squat",
          prescription: "3 × 8–10 (3 sn yavaş iniş)",
          detail:
            "Diz kapağı 2. parmak hizasında, 3 saniyede yavaş eksantrik iniş (sıfır valgus).",
        },
      ],
    },
  ],
  get items() {
    return this.blocks.flatMap((b) => b.items);
  },
};

export const RETURN_RAMP_NOTE = {
  tag: "SINAV SONRASI İLK SALON HAFTASI",
  title: "Dönüş Rampa Haftası Notu",
  text: "2 haftalık sınav arası sonrası ilk hafta: mevcut ağırlıkların %80–85'i ile 2–3 temiz idman + 10–15 dk 8.5 km/s akıcı koşu. 2. haftada %100 kilolara ve Faz 3A hızlanmasına (9.0–9.5 km/s) geç.",
};

// Backward-compatible alias for tests & legacy imports
export const EARLY_STAGE3_PROTOCOL = OUTDOOR_DRILLS_PROTOCOL;

export const LSI_TEST_EXERCISES = [
  {
    id: "uni_leg_curl",
    name: "Tek Bacak Leg Curl",
    muscle: "Hamstring (Greft)",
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
    target: "İlk İzokinetik Test · Hedef ≥ %85 LSI + H/Q",
    desc: "6. ay ara izokinetik ölçümde ≥ %85 LSI ve ağrısız/şişliksiz Faz 3A tamamlandığında Faz 3B kilidi açılır.",
  },
  {
    id: "iso_8m_final",
    title: "8. Ay Final (Mart 2027)",
    target: "Final İzokinetik + 4'lü Sıçrama · ≥ %90–95 LSI & H/Q > %60–65",
    desc: "Final izokinetik kuvvet testi ve 4'lü tek bacak sıçrama bataryasıyla 4. Aşamaya (Sahaya Dönüş) tam geçiş onayı.",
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
      "Seated Unilateral Leg Curl",
      "Lying Unilateral Leg Curl",
      "2. Aşama: Nordic Hamstring Curl",
      "Bu hareketi çıkar",
    ],
    note: "Sağ ve sol bacak ayrı ayrı çalışılır; önce sağ bacakla girilir, sol bacak sağın çıkardığı kilo ve tekrarda kesilir. Açılış (eksantrik) fazı 3 saniyede yavaş ve kontrollü.",
  },
  ecc_step_down: {
    name: "Eksantrik Step-Down (Basamaktan İniş)",
    short: "Eksantrik Step-Down",
    trHint: "20-25 cm Basamaktan 3 Saniyede Kontrollü Frenleme İnişi",
    group: "Kuadriseps Frenleme Mekanizması",
    category: "acl",
    rir: "RIR 2",
    tempo: "3 sn İniş - 1 sn Çıkış",
    loadUnit: "cm",
    loadLabel: "KUTU",
    bodyweight: true,
    perLeg: true,
    fastFlow: true,
    alt: [
      "Forward Heel-Tap Step-Down (20-25 cm)",
      "3. Aşama: Single-Leg Hurdle Hop & Deceleration",
      "Bu hareketi çıkar",
    ],
    note: "Step tahtası üzerinde sağ ayakla durulur; sol topuk yere hafifçe değene kadar 3 saniyede inilir ve tekrar kalkılır. Sahadaki ani duruş (deceleration) mekaniğinin temelidir. Kutu (cm) alanına basamak yüksekliğini seç.",
  },
  single_calf_raise: {
    name: "Single-Leg Calf Raise (Ağırlıklı / Destekli)",
    short: "Single-Leg Calf Raise",
    trHint: "Tek Ayak Parmak Ucu Yükselme (Kalf & Aşil)",
    group: "Gastrocnemius & Soleus",
    category: "acl",
    rir: "Failure",
    tempo: "Tepe ve dipte 1 sn",
    perLeg: true,
    fastFlow: true,
    alt: [
      "Dumbbell Single-Leg Calf Raise",
      "Seated Calf Raise Machine (Unilateral)",
      "Bu hareketi çıkar",
    ],
    note: "Önce sağ bacakla gir, sol bacağı sağın çıkardığı tekrarda kes. 17. haftadan itibaren vücut ağırlığı kolaylaştıysa eline dambıl alarak koşu ve sprint yaylanmasını güçlendir.",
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
    trHint: "Tek Bacak Ön Bacak Açış · Doktor Vurgulu Kuadriseps Kapatma",
    group: "Kuadriseps İzolasyon (Açık Zincir OKC)",
    category: "acl",
    rir: "RIR 1-2",
    tempo: "1 sn Tepe Tutuş - 3 sn İniş",
    perLeg: true,
    fastFlow: true,
    alt: [
      "Tek Bacak Leg Extension (90°–45° Kısıtlı Açı)",
      "Tek Bacak Leg Extension (90°–0° Tam Açıklık)",
      "Bu hareketi çıkar",
    ],
    note: "Doktor muayenesinde vurgulanan kuadriseps eksiğini kapatmak için haftada 2 gün (Salı & Cumartesi) kesinlikle TEK BACAK yapılır. Önce sağ bacak, sol aynı kilo/tekrarda kesilir. İlk 1–2 idmanda 90°–45° arası diz kapağı tepkisini gör; ağrı/batma yoksa tam açıklığa (90°–0°) geç. Tepede 1 sn sık, 3 sn yavaş indir.",
  },
  nordic_curl: {
    name: "Eksantrik Nordic Hamstring Curl",
    short: "Eksantrik Nordic Curl",
    trHint: "Diz Üstü Kontrollü Öne Düşüş (veya Ağırlıklı Tek Bacak Köprü)",
    group: "Hamstring Eksantrik Zırh (H/Q Oranı)",
    category: "acl",
    rir: "RIR 2",
    tempo: "Alabildiğince Yavaş İniş",
    rest: "90",
    alt: [
      "Bant Destekli Nordic Hamstring Curl",
      "Ağırlıklı Tek Bacak Hamstring Sandalye Köprüsü (3 × 12)",
      "Swiss Ball Hamstring Curl",
      "Bu hareketi çıkar",
    ],
    note: "Dizlerin altında kalın matla, gövde kalçadan bükülmeden dümdüzken öne doğru olabildiğince yavaş eksantrik düş ve ellerinle yere tutunarak geri it. Aşırı zorlarsa alternatiften Ağırlıklı Tek Bacak Köprü seç.",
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
    // Stage 2+ (Week 7+ · Post-Op 17+)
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
  },
  {
    day: "Perşembe",
    code: "GÜN B",
    title: "Arka Zincir (Hamstring) & Üst Çekiş",
    focus:
      "ACL koruyucu arka bacak/kalça inşası (H/Q oranı) + Sırt, Arka Omuz ve Biceps hipertrofisi.",
    stage2Focus:
      "Salon Kuvvet: Ağır RDL, Unilateral Leg Curl, Eksantrik Nordic Curl, Ağırlıklı Kalf (+ opsiyonel yüksek eğimli koşu bandı yürüyüşü/geri yürüyüş) + Üst Çekiş hipertrofisi.",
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
    // Stage 2+ (Week 7+ · Post-Op 17+)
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
  },
  {
    day: "Cumartesi",
    code: "GÜN C",
    title: "Atletik Simetri & Tam Üst Gövde",
    focus:
      "Alt ekstremite kombine kuvvet-denge drilleri + tüm üst gövde kaslarına 2./3. frekans hipertrofi vuruşu.",
    stage2Focus:
      "Salon Kuvvet & Pliometrik: Barbell Box Squat (0°–90°), 2. frekans Tek Bacak Leg Extension, ağırlıksız Drop Land + Çift Bacak Pogo, Step-Down + Tam Üst Gövde + Koşu Bandı (Saha drilleri aşağıda ayrı kartta).",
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
    // Stage 2+ (Week 7+ · Post-Op 17+)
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
  },
];

export function getDayRows(week, day) {
  const w = Number(week) || 1;
  const d = DAYS[day] || DAYS[0];
  return w >= STAGE2_UPGRADE_WEEK && d.stage2Rows ? d.stage2Rows : d.rows;
}

export function getDayFocus(week, day) {
  const w = Number(week) || 1;
  const d = DAYS[day] || DAYS[0];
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
    postOpRange: "Post-Op 20–30. Hafta · Aralık Sonu – Şubat Sonu 2027 (5–7. Ay)",
    title:
      "3. Aşama: Faz 3A (Aktif) & Faz 3B (Kilitli · 6. Ay İzokinetik Sonrası)",
    goal: "Klinik güvenlik sırasına göre iki alt faz: Faz 3A'da (Post-Op 20–25. hf) salonda 6–8 / 8–10 tekrar kuvvet geçişi, Faz 3A koşu bandı vitesi ve düşük-orta tempo dışarıda driller; 6. ay izokinetik ≥ %85 LSI sonrası açılan Faz 3B'de tek bacak engelli sıçramalar, 90°/120° kesmeler ve şut.",
    nextMilestone:
      "Faz 3B (90°/120° kesmeler, şut ve tek bacak sıçramalar) ile final izokinetik/sıçrama testleri (>= %90 LSI, H/Q > %60-65) tamamlandığında Program 20. Haftada / Post-Op 8. Ayda (Mart 2027) 4. Aşamaya (Sahaya Dönüş) geçilir.",
    alertOnWeeks: [9, 10, 14, 15, 19],
    weekAlerts: {
      9: "FAZ 3A AKTİF (Program 9. Hf · Post-Op 20. Hf): Seviye 5 tamam! Salonda alt vücut ana hareketleri 6–8 / 8–10 tekrar bandına çekiliyor; Koşu Bandı Faz 3A vitesi ve Dışarıda / Saha Drilleri (düşük-orta tempo) açık. Faz 3B (90°/120° kesme & şut) 6. ay izokinetik ≥ %85 LSI onayıyla açılacak.",
      10: "FAZ 3A DEVAM (Program 10. Hf · Post-Op 21. Hf): Salonda 6–8 tekrar RIR 1–2 kuvvet progresyonu + Koşu Bandı 15–18 dk kesintisiz veya 4 × 4 dk 9.0–9.5 km/s hedefi.",
      14: "6. AY İZOKİNETİK ÖNCESİ KONTROL (Program 14. Hf · Post-Op 25. Hf): Salon 8–10RM LSI ön testini güncelle; ağrısız/şişliksiz Faz 3A sonrası 6. ay izokinetik ölçümüne hazırlan.",
      15: "FAZ 3B KİLİT EŞİĞİ (Program 15. Hf · Post-Op 26. Hf / 6. Ay): 6. ay izokinetik testte ≥ %85 LSI + H/Q onayı alındıysa Faz 3B (Single-Leg Hurdle Hops, 90°/120° kesmeler, şut) kilidini aç!",
      19: "FİNAL RTS HAZIRLIK HAFTASI (Program 19. Hf · Post-Op 30. Hf): Gelecek hafta Program 20. Hafta (Mart 2027 · Post-Op ~8. Ay) — final izokinetik ve 4'lü sıçrama bataryasıyla 4. Aşamaya geçiş!",
    },
    criteriaTitle:
      "3. Aşama Alt Fazlar & Kilometre Taşları (Faz 3A Aktif → Faz 3B Kilitli)",
    criteriaNote:
      "Salon kuvvet günleri (makine/serbest ağırlık + koşu bandı) ile Dışarıda / Saha Drilleri (FIFA 15×12m) ayrı takip edilir.",
    subPhases: [
      {
        code: "3A",
        status: "active",
        badge: "FAZ 3A — AKTİF",
        window: "Aralık Sonu – Ocak · Program 9–14. Hafta · Post-Op 20–25. Hafta",
        summary:
          "Salonda 6–8 / 8–10 tekrar kuvvet geçişi (salon uyumlu makine ve serbest ağırlık), Faz 3A koşu bandı vitesi (%1 eğim) ve dışarıda düşük-orta tempolu çok yönlü/topla driller.",
        tracks: [
          {
            label: "Salon Kuvvet (6–8 Tekrar Geçişi)",
            detail:
              "RDL, Barbell Box Squat, Ağır Tek Bacak Leg Press, Unilateral Leg Curl, Tek Bacak Leg Extension (RIR 1–2 ile 6–8 / 8–10 tekrar), kontrollü Walking Lunge / Bulgarian Split Squat, Nordic Curl, çift bacak pogo, ağırlıksız drop-land ve opsiyonel yüksek eğimli koşu bandı yürüyüşü/geri yürüyüş.",
          },
          {
            label: "Koşu Bandı (Faz 3A Vitesi · %1 Eğim)",
            detail:
              "Seviye 5 tamamlandığı için yeni hedefler: Kesintisiz 15–18 dk (8.5 km/s) VEYA hız artışı (4 × 4 dk 9.0–9.5 km/s / 90 sn 5.5 km/s yürüyüş).",
          },
          {
            label: "Dışarıda / Saha (Düşük-Orta Tempo)",
            detail:
              "Geniş kavisli Figure-of-8, kontrollü Lateral Shuffle, planlı yumuşak 45° dönüşler, çabuk ayak merdiven, sabit/hafif hareketli topa ayak içi pas ve geniş slalom.",
          },
        ],
        criteria: [
          {
            id: "s3a_gym_strength",
            name: "Faz 3A Salon Kuvvet: 6–8 / 8–10 Tekrar Geçişi (Salon Uyumlu)",
            target: "RIR 1–2 · Valgussuz",
            desc: "RDL, Box Squat, Tek Bacak Leg Press, Unilateral Leg Curl, Tek Bacak Leg Extension, Bulgarian Split Squat / Walking Lunge, Nordic Curl, çift bacak pogo ve ağırlıksız drop-land.",
          },
          {
            id: "run_3a_cont",
            name: "Faz 3A Koşu Bandı: Kesintisiz 15–18 dk Jog (8.5 km/s, %1 eğim)",
            target: "15–18 dk kesintisiz",
            desc: "Seviye 5 sonrası kesintisiz 8.5 km/s dayanıklılık hedefi (ertesi sabah sıfır şişlik/tutukluk).",
          },
          {
            id: "run_3a_speed",
            name: "Faz 3A Koşu Bandı: Hız Artışı — 4 × 4 dk (9.0–9.5 km/s) / 90 sn yürüyüş",
            target: "4 × 4 dk · %1 eğim",
            desc: "9.0–9.5 km/s yüksek kadans interval ve 90 sn 5.5 km/s yürüyüş toparlanması.",
          },
          {
            id: "s3a_outdoor_drills",
            name: "Faz 3A Dışarıda / Saha (Düşük-Orta Tempo): Figure-of-8, Lateral Shuffle, 45° & Pas",
            target: "Salondan bağımsız · 3–4 set",
            desc: "Geniş kavisli Figure-of-8, kontrollü Lateral Shuffle, planlı yumuşak 45° dönüşler, çabuk ayak merdiven, sabit/hafif hareketli ayak içi pas ve geniş slalom.",
          },
        ],
      },
      {
        code: "3B",
        status: "locked",
        unlockCriterionId: "iso_6m_lsi85",
        badge: "FAZ 3B — KİLİTLİ",
        window: "Ocak Sonu – Şubat · Program 15–19. Hafta · Post-Op 26–30. Hafta",
        unlockNote:
          "Kilit açma şartı: 6. ay izokinetik ölçümde ≥ %85 LSI ve ağrısız/şişliksiz Faz 3A tamamlama şartı.",
        summary:
          "6. Ay İzokinetik Test ≥ %85 LSI sonrası açılır: tek bacak engelli sıçramalar, keskin 90°/120° yön değiştirmeler, ani frenlemeler ve şut/vole.",
        tracks: [
          {
            label: "Salon & Pliometrik",
            detail:
              "Single-Leg Hurdle Hops (tek bacak engelli sıçramalar) ve 4'lü tek bacak sıçrama bataryası (Single, Triple, Crossover, 6m Timed) hazırlığı.",
          },
          {
            label: "Dışarıda / Saha (Yüksek Tempo)",
            detail:
              "Keskin 90° ve 120° yön değiştirmeler, ani frenlemeler, ayak üstü uzun pas, vole ve şut drilleri.",
          },
        ],
        criteria: [
          {
            id: "iso_6m_lsi85",
            name: "KİLİT AÇMA: 6. Ay Ara İzokinetik Test (Ocak Sonu – Şubat Başı 2027)",
            target: "≥ %85 LSI + H/Q kontrolü",
            desc: "6. ay izokinetik ölçümde ≥ %85 LSI ve ağrısız/şişliksiz Faz 3A tamamlama onayı alındığında Faz 3B açılır.",
          },
          {
            id: "s3b_plyo_hops",
            name: "Faz 3B Pliometrik: Single-Leg Hurdle Hops & 4'lü Tek Bacak Sıçrama Hazırlığı",
            target: "Sıfır valgus · Kontrollü iniş",
            desc: "Tek bacak engelli sıçramalar ve 8. ay 4'lü sıçrama bataryası hazırlığı.",
          },
          {
            id: "s3b_cuts_shooting",
            name: "Faz 3B Saha (Yüksek Tempo): 90°/120° Kesmeler, Ani Frenleme, Uzun Pas, Vole & Şut",
            target: "3–4 set · Sağ/Sol Dengeli",
            desc: "Keskin 90° ve 120° yön değiştirmeler, ani frenlemeler, ayak üstü uzun pas, vole ve şut drilleri.",
          },
        ],
      },
    ],
    // Flattened criteria for progress counter compatibility
    get criteria() {
      return this.subPhases.flatMap((sp) => sp.criteria);
    },
  },
  {
    stage: 4,
    minWeek: 20,
    maxWeek: 52,
    programRange: "Program 20+ Hafta",
    postOpRange: "Post-Op ~31–32+ Hafta / 8. Ay · Mart 2027 (Sahaya Dönüş)",
    title:
      "4. Aşama: Mart 2027 Sahaya Dönüş, Reaktif Santrfor Drilleri ve RTS Bataryası",
    goal: "Reaktif (Open Skill) 10-25m patlayıcı sprintler, sırtı dönük top alıp keskin dönüşle şut, 1v1 hücum ve 5'li Taburculuk Test Bataryasını (LSI ≥ %90–95, H/Q > %60–65) geçmek.",
    nextMilestone:
      "Program 20. Hafta / Post-Op 8. Ay (Mart 2027): Final izokinetik + 4'lü sıçrama bataryası (≥ %90–95 LSI, H/Q > %60–65) ve biyolojik olgunlaşma (8–9. ay) onayıyla kontrollü saha ve takım idmanlarına tam geçiş.",
    alertOnWeeks: [20, 21],
    weekAlerts: {
      20: "YENİ AŞAMA BAŞLANGICI (Program 20. Hf · Mart 2027 · Post-Op ~8. Ay): Reaktif (Open Skill) santrfor drilleri, 10–25m sprintler, Star Run, T-Testi ve 5-0-5 çeviklik fazı aktif!",
      21: "POST-OP 32. HAFTA (8. Ay Final Hedefi): Takım idmanlarına tam geçiş için aşağıdaki Final İzokinetik + 4'lü Sıçrama Bataryasını (≥ %90–95 LSI, H/Q > %60–65) doğrula!",
    },
    criteriaTitle:
      "4. Aşama: Spora ve Performansa Dönüş (RTS / RTP) Final Test Bataryası",
    criteriaNote:
      "Test kriterlerini (≥ %90–95 LSI, H/Q > %60–65) ve biyolojik süreyi (8–9 ay) birlikte karşılayan sporcularda yeniden yaralanma oranı %38,2'den %5,6'ya düşmektedir.",
    criteria: [
      {
        id: "iso_8m_final",
        name: "8. Ay Final İzokinetik + 4'lü Sıçrama Bataryası (Mart 2027)",
        target: "≥ %90–95 LSI · H/Q > %60–65",
        desc: "Final izokinetik ölçüm (60°, 180°, 300°/sn) ve 4'lü tek bacak sıçrama bataryasının birlikte doğrulanması.",
      },
      {
        id: "rts_isokinetic",
        name: "Maksimal Kas Kuvveti (İzokinetik 60°, 180°, 300°/sn)",
        target: "Quad & Hamstring LSI ≥ %90–95",
        desc: "Kuadriseps > %260 Vücut Ağırlığı (~3.0-3.5 Nm/kg); Hamstring > %170 VA (~1.2-1.5 Nm/kg).",
      },
      {
        id: "rts_hq_ratio",
        name: "Hamstring / Kuadriseps Fonksiyonel Tork Oranı (H/Q Ratio)",
        target: "H/Q Oranı > %60–65",
        desc: "Arka bacağın, kuadrisepsin öne çekme kuvvetini (anterior tibial translasyon) dengelemesi.",
      },
      {
        id: "rts_rfd",
        name: "Kuvvet Gelişim Hızı (RFD) & Frenleme Simetrisi",
        target: "RFD LSI ≥ %90 (Asimetri < %10)",
        desc: "200 milisaniyenin altında eklem koruyucu eksantrik frenleme kuvveti üretimi.",
      },
      {
        id: "rts_hop_battery",
        name: "Fonksiyonel Güç: 4'lü Sıçrama Bataryası (Single, Triple, Crossover, 6m Timed)",
        target: "Tüm 4 testte LSI ≥ %90 · RSI ≥ %85-90",
        desc: "Yalnızca mesafe değil, iniş esnasında sıfır dinamik valgus ve kusursuz gövde kontrolü.",
      },
      {
        id: "rts_psych",
        name: "Psikolojik Hazırlık & Semptom (ACL-RSI & IKDC Skoru)",
        target: "ACL-RSI > 65 · IKDC > 64 · Sıfır Ödem",
        desc: "Kinezyofobi (yeniden yaralanma korkusu) olmadan sahada tam özgüven ve sıfır efüzyon.",
      },
    ],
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
  if (w >= STAGE3B_START_WEEK && w <= 19) {
    const unlocked = !!criteria?.iso_6m_lsi85;
    return {
      code: "3B",
      label: unlocked ? "FAZ 3B — AÇIK" : "FAZ 3B — KİLİTLİ",
      shortLabel: unlocked ? "Faz 3B (Açık)" : "Faz 3B (Kilitli)",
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
    // In Stage 3+ (Faz 3A / Program Week 9+ · Post-Op 20. Hf+), lower-body main ACL strength
    // exercises shift to 6–8 rep strength band (and Unilateral Leg Extension to 8–10 reps) at RIR 1–2.
    let targetLo = lo;
    let targetHi = hi;
    if (stage.stage >= 3 && ex.category === "acl") {
      if (id === "uni_leg_extension") {
        targetLo = 8;
        targetHi = 10;
      } else if (
        ![
          "single_calf_raise",
          "balance_side_plank",
          "ball_squeeze_plank",
          "hip_abductor",
        ].includes(id)
      ) {
        targetLo = 6;
        targetHi = 8;
      }
    }
    // Autoregulation reductions:
    // - s.reduce (Sistemik yorgunluk / otoregülasyon): -1 set on all exercises (min 1)
    // - s.physio (Klinik fizyoterapi / eklem koruma günü): -1 set on ACL lower-body exercises
    const reduction =
      (s.reduce ? 1 : 0) + (s.physio && ex.category === "acl" ? 1 : 0);
    const target = Math.max(1, sets - reduction);
    const baseRir =
      stage.stage >= 3 &&
      ["db_rdl", "barbell_box_squat", "uni_leg_press", "uni_leg_curl", "uni_leg_extension", "bulgarian_split_squat"].includes(id)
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
      tempo: ex.tempo,
      category: ex.category,
    };
  });
}
