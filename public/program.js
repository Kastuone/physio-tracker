// Integrated ACL Reconstruction (Hamstring Autograft) + Dr. Güray Aydın Hypertrophy System
// 3-Day Hybrid Periodization (Tuesday / Thursday / Saturday) with 4-Stage Return to Play (RTP).
// Weeks 1–6 (Post-Op 11–16): Stage 1 Foundation Block (preserved for historical accuracy).
// Week 7+ (Post-Op 17+): Auto-upgraded Stage 2+ Lower-Body Block (incl. Unilateral Leg Extension),
// 10-min Bike + Incline Reverse Walk warm-up, Treadmill Levels 1–5, and Doctor-Approved Early Stage 3 Drills.

export const STAGE2_UPGRADE_WEEK = 7; // Program Week 7 = Post-Op Week 17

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

// Stage 2+ Treadmill Linear Running Protocol (Levels 1–5)
export const RUNNING_PROTOCOL = {
  tag: "HAFTADA 2 GÜN (SALI & CUMARTESİ SONU) · KOŞU BANDI",
  title: "Doğrusal Koşu Bandı Protokolü (Seviye 1–5)",
  subtitle:
    "Eğim baştan sona %1 sabit. Kısa, seri ve sessiz adımlar (yüksek kadans); her seviyeyi en az 2 seans ağrısız oturttuktan sonra üst seviyeye geç.",
  rules: [
    "Eğim %1.0 sabit: Düz (0) banda kıyasla kaval kemiği öne kayma stresini azaltır, yükü arka zincire dengeli dağıtır.",
    "Soğuma zorunlu: Son tur bitince bandı direkt kapatma; 2–3 dk 4.0 km/s soğuma yürüyüşü yap.",
    "24 Saat Kuralı: Ertesi sabah dizde şişlik, sıcaklık artışı veya tutukluk olursa bir önceki seviyeye dönülür.",
  ],
  levels: [
    {
      level: "1",
      criterionId: "run_lvl_1",
      name: "Seviye 1 · 100m Jog / Yürüyüş (Bant Kısaltılmış)",
      incline: "%1 sabit",
      jog: "45 sn · 8.5 km/s",
      walk: "75–90 sn · 5.5 km/s",
      rounds: "8 Tur",
      total: "~16–18 dk · ~800–850m net koşu",
      cue: "Amaç hız değil yaylanma ve yumuşak basış. Banda 'güm güm' vurmadan yüksek kadansla koş.",
    },
    {
      level: "2",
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
      criterionId: "run_lvl_5",
      name: "Seviye 5 · 5 Dakika Kesintisiz Jog",
      incline: "%1 sabit",
      jog: "5 dk · 8.5–9.5 km/s",
      walk: "1–2 dk · 5.0–5.5 km/s",
      rounds: "4 Set",
      total: "~24–28 dk · 20 dk kesintisiz koşu",
      cue: "Ağrısız ve sıfır ödemle tamamlandığında tam 3. Aşama saha hızlanmalarına geçiş onayı.",
    },
  ],
};

// Doctor-Approved Early Stage 3 Touches (Active in Stage 2: Weeks 7–13 / Post-Op 17–23)
export const EARLY_STAGE3_PROTOCOL = {
  tag: "DOKTOR ONAYLI ERKEN 3. AŞAMA · HAFTADA 1–2 GÜN · 10 DK",
  title: "Kontrollü Atletizm & Hafif Topla Temas Bloğu",
  subtitle:
    "Özellikle Cumartesi ısınma sonrası veya düz koşu öncesi uygulanır. Tam temaslı maç ve sert 90°–120° kesmeler için Mart (8. ay) + %90 LSI koruma kilidi devam eder.",
  note: "Kuadriseps gücü tam dolana kadar ani reaktif kesmeler, sert şutlar ve topun üstüne basıp ezme hareketleri kapalıdır; yalnızca düşük tempolu ve planlı driller uygulanır.",
  items: [
    {
      id: "early_s3_footwork",
      name: "Düşük Tempolu Çok Yönlü Ayak İşi",
      prescription: "3–4 dk · %50–60 tempo",
      detail:
        "Kısa mesafede kontrollü yan adımlar (lateral shuffle), hafif çapraz adımlar (carioca) ve keskin dönmeden geniş kavisli 8 çizerek koşu.",
    },
    {
      id: "early_s3_pogo",
      name: "Hafif Çift Bacak Pogo Sıçramaları",
      prescription: "3 × 15–20 temas",
      detail:
        "Yerden çok yükselmeden, ip atlar gibi ritmik ve sessiz çift bacak yaylanma. Dizler hafif bükülü, içe kaçmadan (sıfır valgus).",
    },
    {
      id: "early_s3_wall_pass",
      name: "Duvara Sabit Ayak İçi Pas Dokunuşları",
      prescription: "2 × 20 dokunuş",
      detail:
        "Topun üstüne basıp ezmeden ve sert vurmadan; duvara karşı hafif, sabit ve kontrollü ayak içi paslarla bacağa top hissini yeniden tanıtma.",
    },
  ],
};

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
      "3. Aşama: Resisted Walking Lunge / Sled Push",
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
    rest: "90",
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
    rest: "90",
    perLeg: true,
    alt: [
      "Forward Heel-Tap Step-Down (20-25 cm)",
      "3. Aşama: Single-Leg Hurdle Hop & Deceleration",
      "Bu hareketi çıkar",
    ],
    note: "Step tahtası üzerinde sağ ayakla durulur; sol topuk yere hafifçe değene kadar 3 saniyede inilir ve tekrar kalkılır. Sahadaki ani duruş (deceleration) mekaniğinin temelidir.",
  },
  single_calf_raise: {
    name: "Single-Leg Calf Raise (Ağırlıklı / Destekli)",
    short: "Single-Leg Calf Raise",
    trHint: "Tek Ayak Parmak Ucu Yükselme (Kalf & Aşil)",
    group: "Gastrocnemius & Soleus",
    category: "acl",
    rir: "Failure",
    tempo: "Tepe ve dipte 1 sn",
    rest: "60",
    perLeg: true,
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
    alt: ["BOSU / Gözler Yarı Kapalı Tek Ayak Denge + Side Plank"],
    note: "Sağ ayak üzerinde 30 saniye sabit denge (gözler açık, kollar göğüste bağlı) + hemen ardından her iki taraf için 30 saniye Side Plank. Tekrar alanına tutuş süresini (ör. 30 sn) gir.",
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
    rest: "90",
    perLeg: true,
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
    rest: "90",
    perLeg: true,
    legacyId: "step_up",
    alt: [
      "Dumbbell Split Squat (Arka Ayak Yerde)",
      "Forward Step-Up (20-25 cm Kutu)",
      "3. Aşama: Resisted Walking Lunge / Sled Push",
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
    rest: "75",
    perLeg: true,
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
    trHint: "Pliometriğe İlk Adım · Sessiz Frenleme & Valgus Kontrolü",
    group: "Reaktif Kuvvet & İniş Mekaniği",
    category: "acl",
    rir: "Teknik Odak",
    tempo: "Patlayıcı Fren - 2 sn Sabit",
    rest: "60",
    alt: [
      "Alçak Kutu (15–20 cm) Çift Bacak Drop Land",
      "Çift Bacak Snap-Down (Yerden)",
      "3. Aşama: Single-Leg Stick Landing",
      "Bu hareketi çıkar",
    ],
    note: "Parmak ucuna uzanıp kolları yukarı kaldır, ardından aniden atletik yarım squat pozisyonuna sessizce inip 2 saniye don. Dizler içe çökmeden (sıfır valgus) kalçayı geriye alarak darbeyi yumuşak em. Ağırlık alanına 0 gir.",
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
      "Tek bacak kuvvet (%80+ LSI), doktor onaylı Tek Bacak Leg Extension, Bulgar Squat + Üst İtiş hipertrofisi + Seans sonu Koşu Bandı.",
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
      "Ağırlaşan RDL, Tek Bacak Leg Curl, Eksantrik Nordic Curl ve Ağırlıklı Kalf ile arka zincir zırhlama + Üst Çekiş hipertrofisi.",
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
      "Barbell Squat (0°-90°), 2. frekans Tek Bacak Leg Extension, yumuşak iniş (Drop Land), Step-Down + Tam Üst Gövde + Koşu Bandı & Erken 3. Aşama.",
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
// Program Week 1 = Post-Op Week 11 (Mid-October 2026) -> Program Week 22 = Post-Op Week 32 (March 2027)
export const STAGES = [
  {
    stage: 1,
    minWeek: 1,
    maxWeek: 6,
    postOpRange: "Post-Op 11–16. Hafta · Ekim Ortası - Kasım Sonu",
    title: "1. Aşama: İleri Kuvvet, Eksantrik Hipertrofi ve Koşuya Hazırlık",
    goal: "Sağ bacaktaki nöromüsküler titremeyi sıfırlamak, LSI ≥ %70'e ulaşmak ve 6 Klinik Koşuya Dönüş (RTR) testini sıfır ağrıyla geçmek.",
    nextMilestone:
      "6. Hafta (Post-Op 16. Hafta) sonunda aşağıdaki 6 Klinik Koşuya Dönüş (RTR) testini tamamlayarak 2. Aşama (Doğrusal Koşu) onayını al.",
    alertOnWeeks: [2, 6],
    weekAlerts: {
      2: "Post-Op 12. Hafta Eşiği: Dizde ödem yoksa RDL geçişi aktif; 6 RTR testi ağrısız geçildiyse koşu bandı Seviye 1'e erken başlanabilir.",
      6: "AŞAMA GEÇİŞ HAFTASI (Post-Op 16. Hafta): Haftaya 7. Haftada (Post-Op 17. hf) yeni 2. Aşama bacak bloğu, Tek Bacak Leg Extension ve Koşu Bandı Seviye 1–5 kartı otomatik açılıyor!",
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
    maxWeek: 13,
    postOpRange: "Post-Op 17–23. Hafta · Kasım Sonu - Ocak Ortası (4 - 5,5. Ay)",
    title:
      "2. Aşama: Ağırlaşan Kuvvet, Tek Bacak Leg Extension, Koşu Bandı & Erken 3. Aşama",
    goal: "%80+ LSI hedefi; doktor onaylı Tek Bacak Leg Extension (Salı & Cumartesi), Bulgar Squat, Nordic Curl, Drop Land, haftada 2 gün Koşu Bandı (Seviye 1→5) ve kontrollü erken 3. aşama ayak işi.",
    nextMilestone:
      "Seviye 5 (20 dk kesintisiz koşu) ve %80+ LSI tamamlandığında 14. Haftada tam 3. Aşamaya (Yüksek Tempolu COD & Topla Saha Drilleri) geçilir.",
    alertOnWeeks: [7, 8, 13],
    weekAlerts: {
      7: "POST-OP 17. HAFTA GÜNCELLEMESİ AKTİF: 10 dk Bisiklet+Geri Yürüyüş ısınması, Salı/Cumartesi Tek Bacak Leg Extension, Koşu Bandı Seviye 1–5 ve doktor onaylı erken 3. aşama bloğu açıldı!",
      8: "Post-Op 18. Hafta (%80 LSI Kontrolü): Tek Bacak Leg Press, Leg Extension ve Leg Curl'de sağ bacağın sol bacağın en az %80'ine ulaştığını doğrula; ağrı yoksa Leg Extension'ı tam açıklığa aç.",
      13: "AŞAMA GEÇİŞ HAFTASI (Post-Op 23. Hafta): Doğrusal Koşu Seviye 5 (4 × 5 dk Jog) ağrısız tamamlandıysa haftaya tam 3. Aşamaya (Çeviklik & FIFA 15×12m Topla Driller) geçiyoruz!",
    },
    criteriaTitle:
      "2. Aşama İlerleme: Doğrusal Koşu Bandı Algoritması (Seviye 1–5 · %1 Eğim)",
    criteriaNote:
      "Haftalık hacim/şiddet artışı %10'u geçmemeli; her seviyeyi en az 2 seans ağrısız oturt, ertesi sabah şişlik/ağrı olursa bir önceki seviyeye dön.",
    criteria: [
      {
        id: "run_lvl_1",
        name: "Koşu Seviye 1: 45 sn Jog (8.5 km/s) / 75–90 sn Yürüyüş (5.5 km/s) × 8 Tur",
        target: "~800–850m net koşu · %1 eğim",
        desc: "Ağrısız, sekmeden, sıfır ödem ve yüksek kadansla tamamlama.",
      },
      {
        id: "run_lvl_2",
        name: "Koşu Seviye 2: 90 sn Jog (8.5 km/s) / 90–120 sn Yürüyüş (5.5 km/s) × 8 Tur",
        target: "1.600m net koşu (3.200m toplam)",
        desc: "Ağrısız, ertesi gün sabah tutukluğu yok.",
      },
      {
        id: "run_lvl_3",
        name: "Koşu Seviye 3: 2 dk 50 sn Jog (8.5 km/s) / 2 dk 10 sn Yürüyüş × 5 Tur",
        target: "2.000m net koşu (3.000m toplam)",
        desc: "Kusursuz koşu mekaniği, sıfır dinamik valgus (ilk geçişte 4 tur opsiyonel).",
      },
      {
        id: "run_lvl_4",
        name: "Koşu Seviye 4: 5 dk 35 sn Jog (8.5–9.0 km/s) / 2 dk 10 sn Yürüyüş × 3 Tur",
        target: "2.400m net koşu (3.000m toplam)",
        desc: "Nefes ve kas dayanıklılığı uyumu.",
      },
      {
        id: "run_lvl_5",
        name: "Koşu Seviye 5: 5 Dakika Kesintisiz Jog (8.5–9.5 km/s) × 4 Set",
        target: "20 Dakika Koşu",
        desc: "Tam 3. Aşama saha drillerine ve hızlanmaya geçiş onayı.",
      },
    ],
  },
  {
    stage: 3,
    minWeek: 14,
    maxWeek: 19,
    postOpRange: "Post-Op 24–29. Hafta · Ocak Ortası - Şubat Sonu (5,5 - 7. Ay)",
    title:
      "3. Aşama: Çok Yönlü Çeviklik (COD), Pliometrik Güç ve Topla Saha Drilleri",
    goal: "Alt vücut tekrarlarını 6-8 (RIR 1-2) kuvvet/patlayıcılık bandına çekmek; kızak itme/çekme, engelli sıçrama ve FIFA 15×12m topla saha drillerini tamamlamak.",
    nextMilestone:
      "Planlı (Pre-planned) 45°/90°/120° yön değiştirmeler ve topla şut drilleri tamamlandığında 20. Haftada 4. Aşamaya (Mart Sahaya Dönüş) geçilir.",
    alertOnWeeks: [14, 19],
    weekAlerts: {
      14: "YENİ AŞAMA BAŞLANGICI (3. Aşama): Salonda alt gövde setleri 6-8 tekrar (RIR 1-2) kuvvet bandına çekiliyor. Sahada 45°/90°/120° yön değiştirmeler ve FIFA topla driller başlıyor!",
      19: "AŞAMA GEÇİŞ HAFTASI (Post-Op 29. Hafta): Haftaya Mart Ayı 4. Aşamaya (Reaktif Santrfor Drilleri & RTS Test Bataryası) geçiyoruz!",
    },
    criteriaTitle:
      "3. Aşama Saha & Kuvvet Kilometre Taşları (COD & Topla Progresyon)",
    criteriaNote:
      "FIFA standardı: 15×12m alanda sağ/sol ayak dengeli, 1:2 çalışma-dinlenme oranıyla 30-60 sn × 3-4 set.",
    criteria: [
      {
        id: "cod_gym_power",
        name: "Salon Kuvvet/Patlayıcılık: 6–8 Tekrar Bandı & Sled/Hurdle Hop",
        target: "RIR 1-2 · Tam Kontrol",
        desc: "Resisted Sled Acceleration, Resisted Walking Lunge ve Single-Leg Hurdle Hops entegrasyonu.",
      },
      {
        id: "cod_angles",
        name: "Çok Yönlü Koşu: Figure-of-8, Lateral Shuffle & 45°/90°/120° Kesmeler",
        target: "Alçak ağırlık merkezi",
        desc: "Kalça düşmesi (hip drop) ve diz içe çökmesi olmadan planlı yön değiştirme ve frenleme.",
      },
      {
        id: "cod_ball_drills",
        name: "FIFA 15×12m Topla Progresyon: Pas, Vole ve Slalom Dönüş",
        target: "3-4 Set × 30-60 sn",
        desc: "Sabit/hareketli topa pas, ayak üstü uzun pas, çabuk ayak merdiven + vole vuruşları.",
      },
    ],
  },
  {
    stage: 4,
    minWeek: 20,
    maxWeek: 52,
    postOpRange: "Post-Op 30+ Hafta · Mart 2027 (7,5 – 8+ Ay · Sahaya Dönüş)",
    title:
      "4. Aşama: Mart Ayı Sahaya Dönüş, Reaktif Santrfor Drilleri ve RTS Bataryası",
    goal: "Reaktif (Open Skill) 10-25m patlayıcı sprintler, sırtı dönük top alıp keskin dönüşle şut, 1v1 hücum ve 5'li Taburculuk Test Bataryasını (LSI ≥ %90-95) geçmek.",
    nextMilestone:
      "Mart ayı hedefi: Kontrollü saha antrenmanlarına ve temassız takım idmanlarına tam atletik dönüş; RTS test bataryası (%90+ LSI) + biyolojik olgunlaşma (8–9. ay) onayıyla tam temaslı maçlara geçiş.",
    alertOnWeeks: [20, 22],
    weekAlerts: {
      20: "YENİ AŞAMA BAŞLANGICI (4. Aşama - Mart Sahaya Dönüş): Reaktif (Open Skill) santrfor drilleri, 10-25m sprintler, Star Run, T-Testi ve 5-0-5 çeviklik fazı aktif!",
      22: "POST-OP 32. HAFTA (8. Ay Hedefi): Takım idmanlarına ve müsabakalara tam geçiş için aşağıdaki 5'li RTS / RTP Taburculuk Test Bataryasını (%90+ LSI) doğrula!",
    },
    criteriaTitle:
      "4. Aşama: Spora ve Performansa Dönüş (RTS / RTP) Taburculuk Test Bataryası",
    criteriaNote:
      "Test kriterlerini (%90+ LSI) ve biyolojik süreyi (8–9 ay) birlikte karşılayan sporcularda yeniden yaralanma oranı %38,2'den %5,6'ya düşmektedir.",
    criteria: [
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

export function postOpWeek(week) {
  return (Number(week) || 1) + 10;
}

export function prescription(data, week, day) {
  const w = Number(week) || 1;
  const s = data.sessions?.[`${w}-${day}`] || {};
  const stage = getStageForWeek(w);
  return getDayRows(w, day).map(([id, sets, lo, hi], index) => {
    const ex = EXERCISES[id];
    // In Stage 3+ (Weeks 14+), lower-body ACL strength exercises shift to 6-8 rep strength/power band
    // (excluding calf raise, isometric holds, and isolation leg extension)
    let targetLo = lo;
    let targetHi = hi;
    if (
      stage.stage >= 3 &&
      ex.category === "acl" &&
      ![
        "single_calf_raise",
        "balance_side_plank",
        "ball_squeeze_plank",
        "uni_leg_extension",
      ].includes(id)
    ) {
      targetLo = 6;
      targetHi = 8;
    }
    // Autoregulation reductions:
    // - s.reduce (Sistemik yorgunluk / otoregülasyon): -1 set on all exercises (min 1)
    // - s.physio (Klinik fizyoterapi / eklem koruma günü): -1 set on ACL lower-body exercises
    const reduction =
      (s.reduce ? 1 : 0) + (s.physio && ex.category === "acl" ? 1 : 0);
    const target = Math.max(1, sets - reduction);
    return {
      id,
      lo: targetLo,
      hi: targetHi,
      index,
      target,
      count: s.setCounts?.[id] ?? target,
      rest: ex.rest || (index < 4 ? "90" : "75"),
      rir:
        s.reduce && ex.rir.includes("Failure")
          ? "RIR 1-2 (Otoregülasyon)"
          : ex.rir,
      tempo: ex.tempo,
      category: ex.category,
    };
  });
}
