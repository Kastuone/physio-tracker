import {
  empty,
  normalize,
  merge,
  MAX_SETS,
  MAX_WEEKS,
  DEFAULT_MAX_WEEK,
} from "./sync-core.js?v=14";
import {
  DAYS,
  EXERCISES,
  STAGES,
  WARMUP_PROTOCOL,
  SURGERY_DATE,
  ISO_6M_TARGET_DATE,
  RTS_TARGET_WEEKS,
  RTC_MIN_MONTHS,
  RTC_TARGET_DATE,
  CLINICAL_PROFILE,
  PR_TRACKED_EXERCISES,
  ACLRSI_SUBSCALES,
  ACLRSI_ITEMS,
  calcAclRsiScores,
  STAGE2_UPGRADE_WEEK,
  STAGE3A_START_WEEK,
  JAN15_RAMP_WEEK,
  STAGE3B_START_WEEK,
  STAGE4A_START_WEEK,
  STAGE4B_START_WEEK,
  RUNNING_PROTOCOL,
  EARLY_STAGE3_PROTOCOL,
  OUTDOOR_DRILLS_PROTOCOL,
  SINGLE_LEG_FAST_FLOW_NOTE,
  EXAM_MAINTENANCE_PROTOCOL,
  RETURN_RAMP_NOTE,
  LSI_TEST_EXERCISES,
  CLINICAL_MILESTONES,
  ACTIVE_RESTRICTIONS,
  formatRunLevel,
  formatRunLevelShort,
  getWarmupForWeek,
  getDayRows,
  getDayFocus,
  getStageForWeek,
  getSubPhaseForWeek,
  postOpWeek,
  postOpWeekForDate,
  postOpMonthsForDate,
  isNineMonthsPostOp,
  programWeekForDate,
  prescription,
} from "./program.js?v=14";
import { icon } from "./icons.js?v=14";
import { getExerciseVisual } from "./exercise-visuals.js?v=14";

const $ = (id) => document.getElementById(id),
  esc = (v) =>
    String(v ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

const demo = new URLSearchParams(location.search).get("demo") === "1",
  KEY = demo ? "fitness-demo-v4" : "upper-body-4weeks-v1",
  UIKEY = demo ? "fitness-demo-ui-v4" : "fitness-ui-v2";

const storage = {
  getItem: (key) => {
    try {
      return (demo ? sessionStorage : localStorage).getItem(key);
    } catch {
      return null;
    }
  },
  setItem: (key, value) =>
    (demo ? sessionStorage : localStorage).setItem(key, value),
};

const ARCHIVE_DAY_TITLES = [
  { day: "Salı", title: "Göğüs & Sırt (Önceki Blok)" },
  { day: "Perşembe", title: "Omuz & Sırt (Önceki Blok)" },
  { day: "Cumartesi", title: "Dengeli Üst Gövde (Önceki Blok)" },
];

let data = empty(),
  rawOriginal = null,
  blocked = false,
  saved = true,
  ui = {
    week: 1,
    day: 0,
    view: "training",
    open: ["leg_press_ecc"],
    theme: "dark",
    workoutMode: "normal",
    perfTab: "volume",
  },
  toastTimeout;

const CUSTOM_SENTINEL = "__custom__";
const BOX_CM_PRESETS = ["0", "15", "20", "25", "30", "35", "40"];
const STEP_DOWN_CM_PRESETS = ["10", "15", "20", "25", "30", "35"];
const BODYWEIGHT_LOAD_PRESETS = ["0", "5", "10"];
const HEAVY_BARBELL_IDS = new Set([
  "barbell_box_squat",
  "db_rdl",
  "uni_leg_press",
]);
const STAGE1_LOWER_IDS = new Set([
  "leg_press_ecc",
  "iso_leg_press",
  "goblet_box_squat",
]);
const SMALL_DB_ISO_IDS = new Set([
  "bulgarian_split_squat",
  "step_up",
  "single_calf_raise",
  "hip_abd_sl_rdl",
  "nordic_curl",
  "seated_lat_raise",
  "cable_lat_raise",
  "arm_superset",
  "lateral",
  "hammer",
]);
const CALF_SPECIAL_IDS = new Set([
  "seated_soleus_calf",
  "standing_gastroc_calf",
]);
const BODYWEIGHT_LOAD_IDS = new Set([
  "balance_side_plank",
  "ball_squeeze_plank",
  "copenhagen_adductor",
  "chair_bridge",
]);
const HEAVY_LOWER_CONFLICT_IDS = new Set([
  "uni_leg_press",
  "barbell_box_squat",
  "db_rdl",
  "bulgarian_split_squat",
  "uni_leg_extension",
  "mod_uni_leg_extension",
  "uni_leg_curl",
  "prone_deep_leg_curl",
  "nordic_curl",
  "leg_press_ecc",
  "goblet_box_squat",
  "iso_leg_press",
]);
const customCells = new Set();
const customClinicalFields = new Set();

const CLINICAL_PRESETS = {
  iso60Quad: [
    "140",
    "160",
    "180",
    "190",
    "200",
    "210",
    "220",
    "230",
    "238",
    "245",
    "255",
    "265",
    "275",
    "285",
    "300",
    "315",
    "330",
  ],
  iso180Quad: [
    "110",
    "125",
    "140",
    "150",
    "160",
    "170",
    "180",
    "190",
    "200",
    "215",
    "230",
    "245",
  ],
  iso60Ham: [
    "90",
    "105",
    "115",
    "125",
    "135",
    "145",
    "155",
    "165",
    "175",
    "185",
    "195",
    "210",
  ],
  iso180Ham: [
    "75",
    "85",
    "95",
    "105",
    "115",
    "125",
    "135",
    "145",
    "155",
    "165",
  ],
  slCmj: [
    "10",
    "12",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "24",
    "26",
  ],
  djRsi: [
    "0.70",
    "0.85",
    "1.00",
    "1.10",
    "1.20",
    "1.30",
    "1.40",
    "1.50",
    "1.65",
    "1.80",
    "2.00",
  ],
  hopLsi: ["70", "75", "80", "82", "85", "88", "90", "92", "95", "98", "100"],
  ikdc: [
    "55",
    "60",
    "64",
    "68",
    "70",
    "72",
    "75",
    "78",
    "80",
    "82",
    "85",
    "88",
    "90",
    "93",
    "96",
    "100",
  ],
};

function demoData() {
  const d = empty();
  d.weeks[1] = true;
  d.criteria["rtr_balance"] = true;
  d.criteria["rtr_side_plank"] = true;
  d.sessions["1-0"] = {
    date: "2026-10-20",
    bike: "12",
    warmup: true,
    warmup_bike: true,
    warmup_slr: true,
    warmup_bridge: true,
    note: "Sağ bacak eksantrik inişlerde (3 sn) titreme belirgin şekilde azaldı. Incline DB Press leg drive olmadan çok temiz çıktı.",
    entries: {
      "leg_press_ecc-0": { kg: "25", reps: "12", rir: "2", done: true },
      "leg_press_ecc-1": { kg: "25", reps: "12", rir: "2", done: true },
      "leg_press_ecc-2": { kg: "15", reps: "10", rir: "2", done: true },
      "leg_press_ecc-3": { kg: "15", reps: "10", rir: "2", done: true },
      "step_up-0": { kg: "12", reps: "10", rir: "2", done: true },
      "step_up-1": { kg: "12", reps: "10", rir: "2", done: true },
      "step_up-2": { kg: "12", reps: "10", rir: "1", done: true },
      "incline_db_press-0": { kg: "22.5", reps: "8", rir: "2", done: true },
      "incline_db_press-1": { kg: "22.5", reps: "8", rir: "1", done: true },
    },
  };
  return d;
}

try {
  rawOriginal = storage.getItem(KEY);
  if (rawOriginal) {
    data = normalize(JSON.parse(rawOriginal));
  } else if (demo) {
    data = demoData();
    storage.setItem(KEY, JSON.stringify(data));
  }
} catch {
  blocked = true;
  $("storage-error").hidden = false;
  $("storage-error").textContent =
    "Mevcut kayıt okunamadı. Üzerine yazmayı ve eşitlemeyi durdurduk. Ayarlardan mevcut dosyanı indirip yedeğini yükleyebilirsin.";
}

try {
  const u = JSON.parse(storage.getItem(UIKEY) || "null");
  if (
    u &&
    Number.isInteger(u.week) &&
    u.week >= 1 &&
    u.week <= MAX_WEEKS &&
    [0, 1, 2].includes(u.day)
  ) {
    ui = {
      ...ui,
      week: u.week,
      day: u.day,
      view: ["training", "program", "history"].includes(u.view)
        ? u.view
        : "training",
      open: Array.isArray(u.open)
        ? u.open.filter((id) => Object.hasOwn(EXERCISES, id))
        : ui.open,
      theme: ["dark", "light"].includes(u.theme) ? u.theme : "dark",
      workoutMode: ["normal", "ramp"].includes(u.workoutMode)
        ? u.workoutMode
        : "normal",
      perfTab: ["volume", "pr", "lsi"].includes(u.perfTab)
        ? u.perfTab
        : "volume",
    };
    if (!ui.open.length) ui.open = [getDayRows(ui.week, ui.day)[0][0]];
  }
} catch {}

const session = () => data.sessions[`${ui.week}-${ui.day}`] || {};
function mutable() {
  return (data.sessions[`${ui.week}-${ui.day}`] ??= {});
}
function saveUI() {
  try {
    storage.setItem(UIKEY, JSON.stringify(ui));
  } catch {}
}
function applyTheme() {
  const theme = ui.theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  const meta = $("meta-theme-color");
  if (meta)
    meta.setAttribute("content", theme === "dark" ? "#09090b" : "#f6f5f5");
  const iconEl = $("theme-icon");
  const labelEl = $("theme-label");
  if (iconEl) iconEl.innerHTML = icon(theme === "dark" ? "sun" : "moon");
  if (labelEl)
    labelEl.textContent = theme === "dark" ? "Açık tema" : "Koyu tema";
}
function toast(text) {
  clearTimeout(toastTimeout);
  $("toast").textContent = text;
  $("toast").hidden = false;
  toastTimeout = setTimeout(() => ($("toast").hidden = true), 3500);
}
function status(text, state = "local") {
  $("save-label").textContent = demo ? "Örnek günlük" : text;
  $("save-badge").dataset.state = state;
}
function persist() {
  if (blocked) return false;
  try {
    data = normalize(data);
    if (!demo && rawOriginal && !storage.getItem(KEY + "-backup-before-v2")) {
      storage.setItem(KEY + "-backup-before-v2", rawOriginal);
      rawOriginal = null;
    }
    storage.setItem(KEY, JSON.stringify(data));
    rawOriginal = null;
    saved = true;
    $("storage-error").hidden = true;
    status("Cihazda kayıtlı");
    window.dispatchEvent(new Event("fitness-change"));
    return true;
  } catch {
    saved = false;
    status("Kaydedilemedi", "error");
    $("storage-error").hidden = false;
    $("storage-error").textContent =
      "Cihaza kaydedilemedi. Açık sayfadaki girişlerin duruyor; sayfayı kapatmadan Ayarlar → Yedeği indir ile sakla.";
    return false;
  }
}
function mutate(fn) {
  if (blocked) {
    toast("Kayıt kurtarılana kadar düzenleme kapalı.");
    return false;
  }
  fn(mutable());
  return persist();
}
function hydrate() {
  document
    .querySelectorAll("[data-icon]")
    .forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
  applyTheme();
}
function activeRows() {
  return prescription(data, ui.week, ui.day).filter(
    (r) => session().alts?.[r.id] !== "Bu hareketi çıkar",
  );
}
function exerciseName(s, id) {
  return s?.alts?.[id] || EXERCISES[id]?.name || id;
}
function recorded(s) {
  return Object.entries(s?.entries || {}).filter(
    ([, e]) => e && Object.keys(e).length,
  );
}
function sessionOrderKey(k) {
  if (k.startsWith("H")) {
    const [w, d] = k.slice(1).split("-").map(Number);
    return w * 3 + d - 100;
  }
  const [w, d] = k.split("-").map(Number);
  return w * 3 + d;
}

// ---- Takvim: program haftalarını gerçek tarihlere bağlar (Salı / Perşembe / Cumartesi)
const DAY_OFFSETS = [1, 3, 5];
const dateOf = (str) => new Date(str + "T12:00:00");
const isoOf = (d) => d.toLocaleDateString("en-CA");
function weekMonday(w) {
  const d = dateOf(data.startDate || empty().startDate);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + (w - 1) * 7);
  return d;
}
function plannedDate(w, day) {
  const d = weekMonday(w);
  d.setDate(d.getDate() + DAY_OFFSETS[day]);
  return d;
}
const fmtShort = (d) =>
  d.toLocaleDateString("tr-TR", { day: "numeric", month: "short" });
const fmtLong = (d) =>
  d.toLocaleDateString("tr-TR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
function weekRange(w) {
  const a = weekMonday(w),
    b = new Date(a);
  b.setDate(b.getDate() + 6);
  return a.getMonth() === b.getMonth()
    ? `${a.getDate()}–${b.getDate()} ${a.toLocaleDateString("tr-TR", { month: "long" })}`
    : `${fmtShort(a)} – ${fmtShort(b)}`;
}
// Kayıtlı gerçek tarih varsa onu, yoksa takvimdeki planlı günü gösterir.
function sessionDate(key, s) {
  if (s?.date) return { date: dateOf(s.date), planned: false };
  if (key.startsWith("H")) return { date: null, planned: false };
  const [w, d] = key.split("-").map(Number);
  return { date: plannedDate(w, d), planned: true };
}

function setNumber(ek) {
  return Number(ek.split("-").at(-1));
}
function postOp(w) {
  return postOpWeek(w, data.startDate);
}
function loadMeta(id) {
  const ex = EXERCISES[id];
  const unit = ex?.loadUnit || "kg";
  const label = ex?.loadLabel || "AĞIRLIK";
  return {
    unit,
    label,
    isBodyweight: !!ex?.bodyweight || unit === "cm",
  };
}
function entryLoad(e) {
  return e?.cm ?? e?.kg ?? "";
}
function countsTowardVolume(id) {
  const ex = EXERCISES[id];
  return ex?.unitLabel !== "sn" && !ex?.bodyweight && ex?.loadUnit !== "cm";
}
function epley1RM(kg, reps) {
  const w = Number(kg);
  const r = Number(reps);
  if (!Number.isFinite(w) || !Number.isFinite(r) || w <= 0 || r <= 0)
    return null;
  return w * (1 + r / 30);
}
function calcLsiMetrics(rec) {
  const r1 = epley1RM(rec?.rKg, rec?.rReps);
  const l1 = epley1RM(rec?.lKg, rec?.lReps);
  const lsi = r1 && l1 ? (r1 / l1) * 100 : null;
  return { r1, l1, lsi };
}
function lsiBadge(lsi) {
  if (lsi === null) return { text: "Veri bekleniyor", cls: "lsi-empty" };
  const pct = `%${lsi.toFixed(1)}`;
  if (lsi >= 90) return { text: `${pct} · >= %90 RTS Bandı ✓`, cls: "lsi-high" };
  if (lsi >= 85) return { text: `${pct} · 6. Ay >= %85 Eşiği ✓`, cls: "lsi-mid" };
  if (lsi >= 80) return { text: `${pct} · Gelişiyor (%80–85)`, cls: "lsi-warn" };
  return { text: `${pct} · Asimetri (< %80)`, cls: "lsi-low" };
}

function pairLsiPct(rVal, lVal) {
  const r = Number(rVal);
  const l = Number(lVal);
  if (!Number.isFinite(r) || !Number.isFinite(l) || r <= 0 || l <= 0)
    return null;
  return (r / l) * 100;
}

function fmtPctCompact(val) {
  if (val === null || val === undefined || !Number.isFinite(val)) return "—";
  return Math.abs(val - Math.round(val)) < 0.05
    ? `%${Math.round(val)}`
    : `%${val.toFixed(1)}`;
}

function getUnifiedClinicalMetrics() {
  const ct = data.clinicalTests || {};
  const iso60QuadLsi = pairLsiPct(ct.iso60QuadR, ct.iso60QuadL);
  const iso180QuadLsi = pairLsiPct(ct.iso180QuadR, ct.iso180QuadL);
  const iso60HamLsi = pairLsiPct(ct.iso60HamR, ct.iso60HamL);
  const iso180HamLsi = pairLsiPct(ct.iso180HamR, ct.iso180HamL);
  const iso60QuadRel =
    Number(ct.iso60QuadR) > 0
      ? Number(ct.iso60QuadR) / CLINICAL_PROFILE.weightKg
      : null;
  const iso180QuadRel =
    Number(ct.iso180QuadR) > 0
      ? Number(ct.iso180QuadR) / CLINICAL_PROFILE.weightKg
      : null;
  const hq60 =
    Number(ct.iso60HamR) > 0 && Number(ct.iso60QuadR) > 0
      ? Number(ct.iso60HamR) / Number(ct.iso60QuadR)
      : null;
  const hq180 =
    Number(ct.iso180HamR) > 0 && Number(ct.iso180QuadR) > 0
      ? Number(ct.iso180HamR) / Number(ct.iso180QuadR)
      : null;
  const slCmjLsi = pairLsiPct(ct.slCmjR, ct.slCmjL);
  const djRsiLsi = pairLsiPct(ct.djRsiR, ct.djRsiL);

  const gymQuadExt = calcLsiMetrics(data.lsiTests?.uni_leg_extension);
  const gymQuadPress = calcLsiMetrics(data.lsiTests?.uni_leg_press);
  const gymHamCurl = calcLsiMetrics(data.lsiTests?.uni_leg_curl);

  const quadLsi = iso60QuadLsi ?? gymQuadExt.lsi ?? gymQuadPress.lsi;
  const hamLsi = iso60HamLsi ?? gymHamCurl.lsi;
  const aclRsi = calcAclRsiScores(data.proms?.items);
  const ikdcRaw = data.proms?.ikdc;
  const ikdc =
    ikdcRaw !== undefined && ikdcRaw !== "" && Number.isFinite(Number(ikdcRaw))
      ? Number(ikdcRaw)
      : null;

  return {
    ct,
    iso60QuadLsi,
    iso180QuadLsi,
    iso60HamLsi,
    iso180HamLsi,
    iso60QuadRel,
    iso180QuadRel,
    hq60,
    hq180,
    slCmjLsi,
    djRsiLsi,
    gymQuadExt,
    gymQuadPress,
    gymHamCurl,
    quadLsi,
    hamLsi,
    aclRsi,
    ikdc,
  };
}

function isSessionTissueSensitive(s) {
  if (!s) return false;
  if (s.antKneePain === "3") return true;
  if (s.jointSwelling === "high") return true;
  if (
    s.achillesScore !== undefined &&
    s.achillesScore !== "" &&
    Number(s.achillesScore) >= 3
  )
    return true;
  return false;
}

function hasSessionTissueEntry(s) {
  if (!s) return false;
  return Boolean(
    s.antKneePain !== undefined ||
      s.jointSwelling !== undefined ||
      (s.achillesScore !== undefined && s.achillesScore !== ""),
  );
}

function hasActiveTissueSensitivity() {
  const cur = session();
  if (isSessionTissueSensitive(cur)) return true;
  if (hasSessionTissueEntry(cur)) return false;
  const curOrder = ui.week * 3 + ui.day;
  const prevEntries = Object.entries(data.sessions || {})
    .filter(([k]) => !k.startsWith("H") && sessionOrderKey(k) === curOrder - 1)
    .map(([, s]) => s);
  return prevEntries.some((ps) => isSessionTissueSensitive(ps));
}

function hasSameDayLoadConflict(s = session()) {
  if (!s) return false;
  const highSpeedRun = s.runLevel === "3a_speed" || s.runLevel === "3b_cod";
  if (!highSpeedRun) return false;
  if (s.maxLsiTest) return true;
  return recorded(s).some(([ek, e]) => {
    const exId = ek.replace(/-\d+$/, "");
    if (!HEAVY_LOWER_CONFLICT_IDS.has(exId)) return false;
    return Boolean(
      e.done ||
        (e.kg !== undefined &&
          e.kg !== "" &&
          Number(e.kg) > 0 &&
          (e.reps || e.rir !== undefined)),
    );
  });
}
// "25 / 30 / 35 kg × 12 / 10 / 10 tekrar" (veya drop_land için "20 / 30 cm × 8 / 8 tekrar")
function performanceSets(entries, id) {
  const unit = EXERCISES[id]?.unitLabel || "tekrar",
    lm = loadMeta(id),
    list = [...entries].sort(([a], [b]) => setNumber(a) - setNumber(b));
  return {
    kg: list
      .map(([, e]) => {
        const val = entryLoad(e);
        return val === "" ? "—" : val;
      })
      .join(" / "),
    loadUnit: lm.unit,
    reps: list.map(([, e]) => e.reps ?? e.seconds ?? "—").join(" / "),
    unit,
  };
}

function prior(id) {
  const current = ui.week * 3 + ui.day,
    variant = exerciseName(session(), id),
    legacyId = EXERCISES[id]?.legacyId;

  // 1) Look for exact exercise match in earlier sessions of current program
  const exactMatches = Object.entries(data.sessions)
    .filter(([k, s]) => {
      if (k.startsWith("H")) return false;
      return (
        sessionOrderKey(k) < current &&
        exerciseName(s, id) === variant &&
        recorded(s).some(([ek, e]) => ek.startsWith(id + "-") && e.done)
      );
    })
    .sort(([a], [b]) => sessionOrderKey(b) - sessionOrderKey(a))
    .map(([k, s]) => ({
      key: k,
      s,
      isLegacy: false,
      entries: recorded(s).filter(
        ([ek, e]) => ek.startsWith(id + "-") && e.done,
      ),
    }));
  if (exactMatches.length) return exactMatches[0];

  // 2) Fallback to legacy/previous-stage exercise IDs and archived logs (H1-0 .. H4-0)
  const lookupIds = [id, ...(legacyId ? [legacyId] : [])];
  const archiveMatches = Object.entries(data.sessions)
    .filter(([k, s]) => {
      if (sessionOrderKey(k) >= current) return false;
      return recorded(s).some(
        ([ek, e]) =>
          e.done && lookupIds.some((lid) => ek.startsWith(lid + "-")),
      );
    })
    .sort(([a, sa], [b, sb]) => {
      const da = sa.date || "";
      const db = sb.date || "";
      if (da !== db) return db.localeCompare(da);
      return sessionOrderKey(b) - sessionOrderKey(a);
    })
    .map(([k, s]) => ({
      key: k,
      s,
      isLegacy: k.startsWith("H"),
      entries: recorded(s).filter(
        ([ek, e]) =>
          e.done && lookupIds.some((lid) => ek.startsWith(lid + "-")),
      ),
    }));
  return archiveMatches[0];
}

const performance = (e, id) => {
  const unit = EXERCISES[id]?.unitLabel || "tekrar",
    lm = loadMeta(id),
    loadVal = entryLoad(e);
  return `${loadVal === "" ? "—" : loadVal} ${lm.unit} × ${e.reps ?? e.seconds ?? "—"} ${unit}`;
};

function maintenanceDoneCount(s) {
  return EXAM_MAINTENANCE_PROTOCOL.items.filter((it) => s?.[it.id]).length;
}
function isMaintenanceSession(s) {
  return !!(s?.maintenance || maintenanceDoneCount(s) > 0);
}

const shortWeekday = (d) => d.toLocaleDateString("tr-TR", { weekday: "short" });
// Her kayıtlı gün ayrı bir satır: tamamlanan antrenmanlar + "evde bakım" + "spora gitmedim" günleri.
function daySummaries() {
  return Object.entries(data.sessions)
    .map(([key, s]) => {
      const archive = key.startsWith("H"),
        [week, dayIndex] = (archive ? key.slice(1) : key)
          .split("-")
          .map(Number),
        dayInfo = archive
          ? ARCHIVE_DAY_TITLES[dayIndex] || DAYS[dayIndex]
          : DAYS[dayIndex];
      if (!dayInfo) return null;
      const doneEntries = recorded(s).filter(([, entry]) => entry?.done);
      const maintCount = maintenanceDoneCount(s);
      const maintenance = isMaintenanceSession(s);
      if (!doneEntries.length && !s.skipped && !s.runLevel && !maintenance)
        return null;
      const volume = doneEntries.reduce((sum, [entryKey, entry]) => {
        const id = entryKey.replace(/-\d+$/, "");
        return !countsTowardVolume(id)
          ? sum
          : sum + Number(entry.kg || 0) * Number(entry.reps || 0);
      }, 0);
      const sd = sessionDate(key, s);
      return {
        key,
        archive,
        week,
        dayIndex,
        title: dayInfo.title,
        dayName: dayInfo.day,
        code: archive ? "" : dayInfo.code,
        date: sd.date,
        iso: sd.date ? isoOf(sd.date) : "",
        skipped: !!s.skipped,
        maintenance,
        maintCount,
        runLevel: s.runLevel || "",
        volume,
        doneSets: doneEntries.length,
        order: sessionOrderKey(key),
      };
    })
    .filter(Boolean)
    .sort((a, b) =>
      a.iso !== b.iso ? b.iso.localeCompare(a.iso) : b.order - a.order,
    );
}
const sourceLabel = (item) =>
  item.archive
    ? `Önceki blok · ${item.week}. hf`
    : `${item.week}. hafta · ${item.code}`;

function formatNumClean(n) {
  return String(Number(Number(n).toFixed(2)));
}
function calcRampWeight(kg) {
  const num = Number(kg);
  if (!Number.isFinite(num) || num <= 0) return null;
  const raw = num * 0.85;
  const rounded =
    raw >= 20 ? Math.round(raw / 2.5) * 2.5 : Math.max(1, Math.round(raw));
  return formatNumClean(rounded);
}
function latestWorkingSetFor(id) {
  const match = prior(id);
  if (!match?.entries?.length) return null;
  let best = null;
  for (const [ek, e] of match.entries) {
    const loadStr = entryLoad(e);
    const loadNum = Number(loadStr);
    const sn = setNumber(ek);
    if (
      !best ||
      (Number.isFinite(loadNum) && loadNum > best.loadNum) ||
      (loadNum === best.loadNum && sn > best.sn)
    ) {
      best = {
        load: loadStr,
        loadNum: Number.isFinite(loadNum) ? loadNum : -1,
        reps: e.reps ?? e.seconds ?? "",
        sn,
        key: match.key,
      };
    }
  }
  return best;
}
function computeLowerBodyPRs() {
  return PR_TRACKED_EXERCISES.map((item) => {
    const lookupIds = [item.id, ...(item.fallbacks || [])];
    let best = null;
    for (const [k, s] of Object.entries(data.sessions || {})) {
      for (const [ek, e] of recorded(s)) {
        if (!e?.done) continue;
        const exId = ek.replace(/-\d+$/, "");
        if (!lookupIds.includes(exId)) continue;
        const kg = Number(e.kg);
        const reps = Number(e.reps || 0);
        if (!Number.isFinite(kg) || kg <= 0) continue;
        if (
          !best ||
          kg > best.kg ||
          (kg === best.kg && reps > best.reps)
        ) {
          const sd = sessionDate(k, s);
          best = {
            kg,
            kgStr: formatNumClean(kg),
            reps: e.reps || "—",
            dateStr: sd.date ? fmtShort(sd.date) : k.startsWith("H") ? "Arşiv" : `${k.split("-")[0]}. hf`,
          };
        }
      }
    }
    return { ...item, best };
  });
}
function daysUntilIsoDate(isoStr) {
  const now = new Date();
  const todayNoon = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    12,
    0,
    0,
  );
  const target = dateOf(isoStr);
  return Math.ceil((target - todayNoon) / 86400000);
}

function renderHeroDashboard() {
  if (!$("hero-showcase")) return;
  const day = DAYS[ui.day],
    s = session(),
    rows = activeRows(),
    inMaint = isMaintenanceSession(s),
    inRamp = !inMaint && ui.workoutMode === "ramp",
    activeMode = inMaint ? "maintenance" : inRamp ? "ramp" : "normal";

  // --- Card 2: BUGÜNKÜ PROGRAM + Son Kayıt + Mod Anahtarı ---
  $("hero-program-title").textContent = inMaint
    ? `EVDE BAKIM MODU (${day.day.toLocaleUpperCase("tr")})`
    : `BUGÜNKÜ PROGRAM (${day.code}: ${day.day.toLocaleUpperCase("tr")})`;

  const modeBtns = document.querySelectorAll("#hero-mode-switch [data-hero-mode]");
  modeBtns.forEach((btn) =>
    btn.setAttribute("aria-pressed", String(btn.dataset.heroMode === activeMode)),
  );

  if ($("hero-tissue-alert")) {
    const tissueWarn = hasActiveTissueSensitivity();
    $("hero-tissue-alert").hidden = !tissueWarn;
    $("hero-tissue-alert").innerHTML = tissueWarn
      ? `<button type="button" class="hero-tissue-badge" data-hero-mode="ramp" title="Rampa (%85) modunu etkinleştir">${icon("alert")}<span>Doku Hassasiyeti: %85 Rampa veya İzometrik De-load Önerilir</span></button>`
      : "";
  }

  if (inMaint) {
    $("hero-program-list").innerHTML = EXAM_MAINTENANCE_PROTOCOL.items
      .map((it, idx) => {
        const isDone = !!s[it.id];
        const chosenPresc = s.maintPresc?.[it.id] || it.prescription;
        return `
          <div class="hero-prog-item is-maint-row is-maint-compact ${isDone ? "is-done" : ""}" data-hero-jump-maint="${it.id}" role="button" tabindex="0" aria-label="${esc(it.name)} evde bakım adımına git">
            <span class="hero-prog-check" aria-hidden="true">${isDone ? icon("check") : ""}</span>
            <div class="hero-prog-info">
              <strong>${idx + 1}. ${esc(it.shortName || it.name)}</strong>
              <small>${esc(chosenPresc)}</small>
            </div>
            <div class="hero-prog-rpe">Evde</div>
            <div class="hero-prog-last">
              <span class="hero-last-pill ${isDone ? "is-done" : ""}">${isDone ? "Tamam ✓" : "Bekliyor"}</span>
            </div>
          </div>`;
      })
      .join("");
  } else {
    const rowStates = rows.map((r) => {
      const doneCount = Array.from(
        { length: r.count },
        (_, n) => s.entries?.[`${r.id}-${n}`],
      ).filter((entry) => entry?.done).length;
      return r.count > 0 && doneCount >= r.count;
    });

    $("hero-program-list").innerHTML = rows
      .slice(0, 4)
      .map((r, idx) => {
        const ex = EXERCISES[r.id],
          lm = loadMeta(r.id),
          isDone = rowStates[idx],
          unit = ex.unitLabel === "sn" ? "Sn" : "Tekrar",
          repDesc =
            r.lo === r.hi
              ? `${r.count} Set × ${r.hi} ${unit}`
              : `${r.count} Set × ${r.lo}-${r.hi} ${unit}`,
          last = latestWorkingSetFor(r.id);

        let lastHtml = `<span class="hero-last-empty">İlk kayıt</span>`;
        if (last) {
          if (lm.unit === "cm") {
            const lbl =
              last.load === "0" || !last.load
                ? "Vücut Ağ."
                : `${last.load} cm`;
            lastHtml = `<span class="hero-last-val">Son: ${esc(lbl)} × ${esc(last.reps)}</span>`;
          } else if (ex.unitLabel === "sn") {
            const lbl =
              last.load && last.load !== "0" ? `${last.load} kg` : "BW";
            lastHtml = `<span class="hero-last-val">Son: ${esc(lbl)} × ${esc(last.reps)} sn</span>`;
          } else if (inRamp && last.loadNum > 0) {
            const rampKg = calcRampWeight(last.loadNum);
            lastHtml = `<span class="hero-last-ramp">${esc(last.load)} kg → <b>${esc(rampKg)} kg</b></span>`;
          } else {
            lastHtml = `<span class="hero-last-val">Son: ${esc(last.load)} kg × ${esc(last.reps)}</span>`;
          }
        }

        return `
          <div class="hero-prog-item ${isDone ? "is-done" : ""}" data-hero-jump="${r.id}" role="button" tabindex="0" aria-label="${esc(ex.short)} hareketine git">
            <span class="hero-prog-check" aria-hidden="true">${isDone ? icon("check") : ""}</span>
            <div class="hero-prog-info">
              <strong>${idx + 1}. ${esc(ex.short)} (${r.count}×${r.hi})</strong>
              <small>${esc(repDesc)}</small>
            </div>
            <div class="hero-prog-rpe">${esc(ex.noRir ? "Teknik" : r.rir || "—")}</div>
            <div class="hero-prog-last">${lastHtml}</div>
          </div>`;
      })
      .join("");
  }

  // --- Card 1: HAFTALIK ÖZET — 3 Concentric Rings + Day Chips + Roadmap Countdown ---
  let weekDoneSets = 0,
    weekTotalSets = 0,
    weekVolume = 0,
    anyMaintInWeek = false;
  const dayChipModels = [];
  const DAY_SHORT = ["Sal", "Per", "Cmt"];
  for (const dayIndex of [0, 1, 2]) {
    const dayRows = prescription(data, ui.week, dayIndex),
      daySession = data.sessions[`${ui.week}-${dayIndex}`] || {};
    let dayDone = 0;
    const dayTotal = dayRows.reduce((sum, row) => sum + row.count, 0);
    weekTotalSets += dayTotal;
    for (const row of dayRows) {
      for (let n = 0; n < row.count; n++) {
        const entry = daySession.entries?.[`${row.id}-${n}`];
        if (!entry?.done) continue;
        weekDoneSets++;
        dayDone++;
        if (countsTowardVolume(row.id))
          weekVolume += Number(entry.kg || 0) * Number(entry.reps || 0);
      }
    }
    const maint = isMaintenanceSession(daySession);
    if (maint) anyMaintInWeek = true;
    const statusCls = maint
      ? "is-maint"
      : dayDone > 0 || daySession.runLevel
        ? "is-done"
        : daySession.skipped
          ? "is-skipped"
          : "is-pending";
    dayChipModels.push({
      label: DAY_SHORT[dayIndex],
      dayIndex,
      cls: statusCls,
      active: dayIndex === ui.day,
    });
  }

  if ($("hero-day-chips")) {
    $("hero-day-chips").innerHTML =
      dayChipModels
        .map(
          (c) =>
            `<button type="button" class="hero-day-chip ${c.cls} ${c.active ? "is-current" : ""}" data-hero-day="${c.dayIndex}" title="${DAYS[c.dayIndex].day}">${c.label}</button>`,
        )
        .join("") +
      (anyMaintInWeek
        ? `<span class="hero-day-chip is-maint is-static" title="Bu haftada Evde Bakım kaydı var">Evde</span>`
        : "");
  }

  // Ring 1 (Outer, r=66): Weekly Sets %
  const displayPct = weekTotalSets
    ? Math.round((weekDoneSets / weekTotalSets) * 100)
    : 0;
  // Ring 2 (Middle, r=51): Active Phase / Faz 3A Milestones %
  const stage = getStageForWeek(ui.week);
  const subPhase = getSubPhaseForWeek(ui.week, data.criteria);
  let phaseCriteria = stage.criteria;
  let phaseLabel = `${stage.stage}. Aşama`;
  if (stage.subPhases && subPhase) {
    const spObj = stage.subPhases.find((sp) => sp.code === subPhase.code);
    if (spObj) {
      phaseCriteria = spObj.criteria;
      phaseLabel = `Faz ${spObj.code}`;
    }
  }
  const phaseDone = phaseCriteria.filter((c) => data.criteria?.[c.id]).length;
  const phaseTotal = phaseCriteria.length || 1;
  const phasePct = Math.round((phaseDone / phaseTotal) * 100);
  // Ring 3 (Inner, r=36): March 2027 Return to Play (Post-Op / 32 weeks)
  const todayPostOp = postOpWeekForDate(new Date());
  const rtsPct = Math.min(100, Math.round((todayPostOp / RTS_TARGET_WEEKS) * 100));

  const setRing = (elId, radius, pct) => {
    const el = $(elId);
    if (!el) return;
    const c = 2 * Math.PI * radius;
    el.style.strokeDasharray = String(c);
    el.style.strokeDashoffset = String(c * (1 - pct / 100));
  };
  setRing("hero-ring-value", 66, displayPct);
  setRing("hero-ring-phase", 51, phasePct);
  setRing("hero-ring-rts", 36, rtsPct);

  $("hero-weekly-pct").textContent = `${displayPct}%`;
  $("hero-weekly-done").textContent = `${weekDoneSets}/${weekTotalSets} set`;
  $("hero-weekly-volume").textContent =
    `${weekVolume.toLocaleString("tr-TR")} kg`;

  if ($("hero-ring-legend")) {
    $("hero-ring-legend").innerHTML = `
      <div class="hero-legend-item">
        <i class="dot-set"></i>
        <span>Haftalık Set</span>
        <b>${weekDoneSets}/${weekTotalSets}</b>
      </div>
      <div class="hero-legend-item">
        <i class="dot-phase"></i>
        <span>${esc(phaseLabel)}</span>
        <b>${phaseDone}/${phaseTotal} (%${phasePct})</b>
      </div>
      <div class="hero-legend-item">
        <i class="dot-rts"></i>
        <span>Sahaya Dönüş</span>
        <b>${todayPostOp}/${RTS_TARGET_WEEKS} hf</b>
      </div>
    `;
  }

  if ($("hero-roadmap-countdown")) {
    const isoDays = daysUntilIsoDate(ISO_6M_TARGET_DATE);
    const isoDone = !!data.criteria?.iso_6m_lsi85;
    let isoStatus = "Tamamlandı ✓";
    if (!isoDone) {
      if (isoDays > 0) {
        const wks = Math.floor(isoDays / 7);
        const rem = isoDays % 7;
        isoStatus =
          wks > 0
            ? `${wks} hf ${rem ? `${rem} gün` : ""} kaldı`.trim()
            : `${isoDays} gün kaldı`;
      } else {
        isoStatus = "Ölçüm zamanı";
      }
    }
    $("hero-roadmap-countdown").innerHTML = `
      <div class="hero-road-row">
        <span>6. Ay İzokinetik (Ocak Sonu 2027)</span>
        <strong class="${isoDone ? "is-ok" : ""}">${esc(isoStatus)}</strong>
      </div>
      <div class="hero-road-row is-bar-row">
        <div class="hero-road-bar-head">
          <span>Mart 2027 Sahaya Dönüş (8. Ay)</span>
          <strong>Post-Op ${todayPostOp}/${RTS_TARGET_WEEKS} hf</strong>
        </div>
        <div class="hero-week-progress" aria-hidden="true"><span style="width:${rtsPct}%"></span></div>
      </div>
    `;
  }

  // --- Card 3: PERFORMANS VE GELİŞİM — Klinik Özet Satırı + Sekmeli Grafik + 3 Satır Son Antrenman ---
  const cm = getUnifiedClinicalMetrics();
  if ($("hero-clinical-strip")) {
    const qText = `Q-LSI ${fmtPctCompact(cm.quadLsi)}`;
    const hText = `H-LSI ${fmtPctCompact(cm.hamLsi)}`;
    const rText = `ACL-RSI ${cm.aclRsi.total !== null ? cm.aclRsi.total.toFixed(1) : "—"}`;
    $("hero-clinical-strip").innerHTML = `
      <button type="button" class="hero-clinical-pill" data-jump-lsi="1" title="Klinik LSI ve PROMs panelini aç">
        <span class="hc-metric ${cm.quadLsi !== null && cm.quadLsi < 85 ? "is-warn" : "is-ok"}">${esc(qText)}</span>
        <span class="hc-dot" aria-hidden="true">·</span>
        <span class="hc-metric is-ok">${esc(hText)}</span>
        <span class="hc-dot" aria-hidden="true">·</span>
        <span class="hc-metric is-rsi">${esc(rText)}</span>
      </button>
    `;
  }

  const perfTabs = document.querySelectorAll(".hero-perf-tabs [data-perf-tab]");
  perfTabs.forEach((btn) =>
    btn.setAttribute("aria-selected", String(btn.dataset.perfTab === ui.perfTab)),
  );

  const daySessions = daySummaries();
  if (ui.perfTab === "pr") {
    const prs = computeLowerBodyPRs();
    $("hero-perf-chart").innerHTML = `
      <div class="hero-pr-grid" role="list" aria-label="Alt vücut PR değerleri">
        ${prs
          .map(
            (p) => `
            <div class="hero-pr-box" role="listitem">
              <span>${esc(p.label)}</span>
              ${
                p.best
                  ? `<strong>${esc(p.best.kgStr)} kg × ${esc(p.best.reps)}</strong><small>${esc(p.best.dateStr)}</small>`
                  : `<strong class="is-empty">—</strong><small>Kayıt yok</small>`
              }
            </div>
          `,
          )
          .join("")}
      </div>
    `;
  } else if (ui.perfTab === "lsi") {
    const quadLsi = cm.quadLsi;
    const hamLsi = cm.hamLsi;
    const hasAny = quadLsi !== null || hamLsi !== null;
    if (hasAny) {
      const qb = lsiBadge(quadLsi);
      const hb = lsiBadge(hamLsi);
      $("hero-perf-chart").innerHTML = `
        <div class="hero-lsi-summary">
          <div class="hero-lsi-cards">
            <div class="hero-lsi-item">
              <span>Kuadriseps LSI</span>
              <strong class="lsi-pill ${qb.cls}">${quadLsi !== null ? `%${quadLsi.toFixed(1)}` : "—"}</strong>
            </div>
            <div class="hero-lsi-item">
              <span>Hamstring LSI</span>
              <strong class="lsi-pill ${hb.cls}">${hamLsi !== null ? `%${hamLsi.toFixed(1)}` : "—"}</strong>
            </div>
          </div>
          <div class="hero-lsi-targets">
            <span>Faz 3B: <b>≥ %85</b></span>
            <span>RTT/RTC: <b>≥ %90</b></span>
            <button type="button" class="hero-see-all" data-jump-lsi="1">Detay ↗</button>
          </div>
        </div>
      `;
    } else {
      $("hero-perf-chart").innerHTML = `
        <div class="hero-lsi-empty">
          <p>Henüz Sağ/Sol LSI ön test kaydı yok.</p>
          <p class="hero-lsi-meta">Hedefler: <b>Faz 3B ≥ %85</b> · <b>Final ≥ %90</b></p>
          <button type="button" class="secondary hero-lsi-cta" data-jump-lsi="1">LSI Hesaplayıcıyı Aç ↗</button>
        </div>
      `;
    }
  } else {
    const chartSessions = daySessions
      .filter((item) => item.volume > 0)
      .slice(0, 6)
      .reverse();
    if (chartSessions.length) {
      const maxVolume = Math.max(...chartSessions.map((item) => item.volume));
      $("hero-perf-chart").innerHTML = `
        <div class="hero-volume-chart" role="list" aria-label="Kayıtlı antrenman hacimleri">
          ${chartSessions
            .map((item) => {
              const height = Math.max(
                4,
                Math.round((item.volume / maxVolume) * 100),
              );
              const label = item.date
                ? `<b>${esc(shortWeekday(item.date))}</b><br />${esc(fmtShort(item.date))}`
                : `<b>${item.week}. hf</b>`;
              return `<div class="hero-volume-column" role="listitem" title="${esc(item.dateLabel || (item.date ? fmtLong(item.date) : ""))} · ${esc(item.title)} · ${item.volume.toLocaleString("tr-TR")} kg × tekrar">
                <strong>${item.volume.toLocaleString("tr-TR")}</strong>
                <span class="hero-volume-bar"><i style="height:${height}%"></i></span>
                <small>${label}</small>
              </div>`;
            })
            .join("")}
        </div>
        <p class="hero-chart-caption">Son 6 gün · toplam hacim (kg × tekrar)</p>
      `;
    } else {
      $("hero-perf-chart").innerHTML =
        `<p class="hero-empty-note">Hacim grafiği için tamamlanmış tekrar seti kaydı yok.</p>`;
    }
  }

  $("hero-recent-timeline").innerHTML = daySessions.length
    ? daySessions
        .slice(0, 3)
        .map((item) => {
          const dayText = item.date
            ? `<strong>${esc(shortWeekday(item.date))}</strong><span>${esc(fmtShort(item.date))}</span>`
            : `<strong>${esc(item.dayName)}</strong><span>${item.week}. hf</span>`;
          const stat =
            item.maintenance && !item.doneSets
              ? `<span class="hero-day-maint">Evde Bakım (${item.maintCount}/${EXAM_MAINTENANCE_PROTOCOL.items.length})</span>`
              : item.skipped && !item.doneSets
                ? `<span class="hero-day-skip">Spora gitmedim</span>`
                : `<span><b>${item.doneSets}</b> set${item.runLevel ? ` · Koşu ${esc(formatRunLevelShort(item.runLevel))}` : ""}${item.maintenance ? " · Evde Bakım" : ""}</span><small>${item.volume.toLocaleString("tr-TR")} kg</small>`;
          const rowCls =
            item.maintenance && !item.doneSets
              ? "is-maintenance"
              : item.skipped && !item.doneSets
                ? "is-skipped"
                : "";
          return `<div class="hero-day-row ${rowCls}" data-view="history" role="button" tabindex="0">
              <div class="hero-day-date">${dayText}</div>
              <div class="hero-day-info"><b>${esc(item.title)}</b><small>${esc(sourceLabel(item))}</small></div>
              <div class="hero-day-stat">${stat}</div>
            </div>`;
        })
        .join("")
    : `<p class="hero-empty-note">Henüz tamamlanmış antrenman yok.</p>`;
}

function renderWeekSelectors() {
  const maxW = Math.max(data.maxWeek || DEFAULT_MAX_WEEK, ui.week, 4);
  const weekEl = $("week");
  if (weekEl) {
    weekEl.innerHTML = Array.from({ length: maxW }, (_, idx) => {
      const w = idx + 1;
      const st = getStageForWeek(w);
      const sp = getSubPhaseForWeek(w, data.criteria);
      const phaseTag = sp ? `Faz ${sp.code}` : `${st.stage}. Aşama`;
      return `<option value="${w}" ${w === ui.week ? "selected" : ""}>Program ${w}. hafta · ${weekRange(w)} (Post-Op ${postOp(w)}. hf · ${phaseTag})</option>`;
    }).join("");
    weekEl.value = String(ui.week);
  }
  const histWeekEl = $("history-week");
  if (histWeekEl) {
    const prevVal = histWeekEl.value;
    histWeekEl.innerHTML =
      `<option value="">Tüm dönemler</option><option value="H">Önceki Blok (Arşiv Logları)</option>` +
      Array.from({ length: maxW }, (_, idx) => {
        const w = idx + 1;
        return `<option value="${w}">Program ${w}. hafta · ${weekRange(w)} (Post-Op ${postOp(w)}. hf)</option>`;
      }).join("");
    if (
      prevVal === "" ||
      prevVal === "H" ||
      (Number(prevVal) >= 1 && Number(prevVal) <= maxW)
    ) {
      histWeekEl.value = prevVal;
    }
  }
}

function renderStageBanner() {
  const stage = getStageForWeek(ui.week);
  const subPhase = getSubPhaseForWeek(ui.week, data.criteria);
  const totalCrit = stage.criteria.length;
  const doneCrit = stage.criteria.filter((c) => data.criteria?.[c.id]).length;
  const weekAlert = stage.weekAlerts?.[ui.week];
  const selPostOp = postOp(ui.week);
  const todayPostOp = postOpWeekForDate(new Date());
  const todayProg = programWeekForDate(new Date(), data.startDate);

  const prevStage = STAGES.find((st) => st.stage === stage.stage - 1);
  const prevIncomplete =
    prevStage && prevStage.criteria.some((c) => !data.criteria?.[c.id]);

  $("sidebar-stage-num").innerHTML =
    `0${stage.stage}<span>PROGRAM ${ui.week}. HF · POST-OP ${selPostOp}. HF</span>`;
  $("sidebar-stage-caption").innerHTML =
    stage.stage === 1
      ? "Eksantrik kontrol.<br />Maksimum hipertrofi."
      : stage.stage === 2
        ? "Doğrusal koşu.<br />Seviye 1–5 (%1 eğim)."
        : stage.stage === 3
          ? subPhase?.code === "3B"
            ? subPhase.locked
              ? "Faz 3B Kilitli.<br />6. Ay ≥ %85 LSI."
              : "Faz 3B Açık.<br />90°/120° &amp; Şut."
            : "Faz 3A Aktif.<br />6–8 Tekrar &amp; Saha."
          : "Reaktif sprint.<br />Mart 2027 Sahaya Dönüş.";

  $("stage-banner").innerHTML = `
    <div class="stage-banner-main">
      <div class="stage-banner-left">
        <div class="stage-pills">
          <span class="stage-pill-active">${stage.stage}. AŞAMA${subPhase ? ` · ${esc(subPhase.label)}` : ""}</span>
          <span class="stage-pill-counter">Program ${ui.week}. Hafta <small>(Başlangıç: ${esc(data.startDate)})</small></span>
          <span class="stage-pill-counter is-postop">Post-Op ${selPostOp}. Hafta <small>(Ameliyat: ${SURGERY_DATE})</small></span>
          <span class="stage-pill-progress">${doneCrit}/${totalCrit} aşama kriteri tamam</span>
        </div>
        <h2>${esc(stage.title)}</h2>
        <p>${esc(stage.goal)}</p>
        <p class="stage-dual-meta">Bugünkü Takvim: <strong>Post-Op ${todayPostOp}. Hafta</strong> (Mart 2027 = Post-Op ~32. Hf / 8. Ay) · <strong>Program ${todayProg}. Hafta</strong> (Mart 2027 = Program 20. Hf)</p>
      </div>
      <div class="stage-banner-actions">
        <button type="button" class="secondary stage-jump-btn" data-jump-roadmap="1">
          Aşama &amp; LSI Takibi ↗
        </button>
      </div>
    </div>
    ${
      subPhase?.locked
        ? `<div class="stage-alert stage-alert-warn"><strong>FAZ 3B KİLİTLİ:</strong> 6. ay izokinetik ölçümde ≥ %85 LSI ve ağrısız/şişliksiz Faz 3A tamamlama şartı karşılandığında Program &amp; Aşamalar sekmesinden kilit açılır.</div>`
        : ""
    }
    ${
      weekAlert
        ? `<div class="stage-alert" role="status"><strong>AŞAMA GEÇİŞ &amp; KİLOMETRE TAŞI BİLDİRİMİ:</strong> ${esc(weekAlert)}</div>`
        : ""
    }
    ${
      prevIncomplete
        ? `<div class="stage-alert stage-alert-warn"><strong>KLİNİK GEÇİŞ KONTROLÜ:</strong> ${prevStage.stage}. Aşama geçiş kriterlerinden bazıları henüz işaretlenmedi. Yeni aşama yüklenmelerine geçmeden önce Program &amp; Aşamalar sekmesinden tüm testleri doğruladığından emin ol.</div>`
        : ""
    }
  `;
}

function renderLoadConflictBanner() {
  const banner = $("load-conflict-banner");
  if (!banner) return;
  const conflict = hasSameDayLoadConflict(session());
  banner.hidden = !conflict;
  banner.innerHTML = conflict
    ? `<span class="conflict-banner-icon">${icon("alert")}</span><p><strong>Akut yük sıçraması uyarısı:</strong> Max kuvvet testi ile yüksek tempolu koşuyu ayrı güne al; aynı gün zorunluysa koşuyu ağırlıktan önce yap.</p>`
    : "";
}

function renderTissueResponseCard() {
  const host = $("tissue-response-card");
  if (!host) return;
  const s = session();
  const painVal = s.antKneePain ?? "";
  const achVal = s.achillesScore ?? "";
  const swellVal = s.jointSwelling ?? "";
  const sensitive = isSessionTissueSensitive(s);

  const painChips = [
    { val: "0", label: "Yok" },
    { val: "1", label: "Hafif (1–2)" },
    { val: "3", label: "Belirgin (3+)" },
  ];
  const swellChips = [
    { val: "none", label: "Yok" },
    { val: "mild", label: "Hafif" },
    { val: "high", label: "Belirgin" },
  ];
  const achOptions = [
    { val: "", label: "Seçilmedi" },
    { val: "0", label: "0 · Sorunsuz" },
    { val: "1", label: "1 · Çok Hafif" },
    { val: "2", label: "2 · Hafif" },
    { val: "3", label: "3 · Hassas (De-load)" },
    { val: "4", label: "4 · Orta" },
    { val: "5", label: "5 · Belirgin" },
    { val: "6", label: "6 · Yüksek" },
    { val: "7", label: "7" },
    { val: "8", label: "8" },
    { val: "9", label: "9" },
    { val: "10", label: "10 · Maksimum" },
  ];

  host.innerHTML = `
    <div class="tissue-card-head">
      <div class="tissue-title-wrap">
        <span class="warmup-tag">SEANS SONU / ERTESİ SABAH · 24 SAAT KURALI</span>
        <h2>Kompakt 24 Saat Doku Yanıtı &amp; Yük Koruması</h2>
      </div>
      <div class="tissue-head-actions">
        <button
          type="button"
          class="tissue-chip is-test-flag ${s.maxLsiTest ? "is-active-warn" : ""}"
          data-max-lsi-toggle="1"
          aria-pressed="${!!s.maxLsiTest}"
        >
          8–10RM LSI Max Test
        </button>
        ${
          sensitive
            ? `<span class="tissue-status-pill is-alert">${icon("alert")}<span>%85 Rampa / İzometrik De-load Önerilir</span></span>`
            : `<span class="tissue-status-pill">Doku Takibi</span>`
        }
      </div>
    </div>
    <div class="tissue-grid">
      <div class="tissue-field">
        <span class="tissue-label">Diz Önü Sürtünme (Ağrılı Ark)</span>
        <div class="tissue-chips" role="group" aria-label="Diz Önü Sürtünme (Ağrılı Ark)">
          ${painChips
            .map(
              (c) =>
                `<button type="button" class="tissue-chip ${painVal === c.val ? (c.val === "3" ? "is-active-alert" : "is-active") : ""}" data-tissue-chip="antKneePain" data-val="${c.val}" aria-pressed="${painVal === c.val}">${esc(c.label)}</button>`,
            )
            .join("")}
        </div>
      </div>
      <div class="tissue-field">
        <label class="tissue-label" for="tissue-achilles-select">Sabah Aşil &amp; Kalf Skoru (0–10)</label>
        <select id="tissue-achilles-select" class="set-select tissue-select" data-tissue-select="achillesScore" aria-label="Sabah Aşil ve Kalf Skoru">
          ${achOptions
            .map(
              (o) =>
                `<option value="${o.val}" ${achVal === o.val ? "selected" : ""}>${esc(o.label)}</option>`,
            )
            .join("")}
        </select>
      </div>
      <div class="tissue-field">
        <span class="tissue-label">Eklem Şişliği (Efüzyon)</span>
        <div class="tissue-chips" role="group" aria-label="Eklem Şişliği">
          ${swellChips
            .map(
              (c) =>
                `<button type="button" class="tissue-chip ${swellVal === c.val ? (c.val === "high" ? "is-active-alert" : "is-active") : ""}" data-tissue-chip="jointSwelling" data-val="${c.val}" aria-pressed="${swellVal === c.val}">${esc(c.label)}</button>`,
            )
            .join("")}
        </div>
      </div>
    </div>
  `;
}

function renderMaintenanceCard() {
  const card = $("exam-maintenance-card");
  if (!card) return;
  const s = session();
  const active = isMaintenanceSession(s);
  card.hidden = !active;
  if (!active) return;
  card.open = true;

  const items = EXAM_MAINTENANCE_PROTOCOL.items;
  const doneCount = maintenanceDoneCount(s);

  $("maint-tag").textContent = EXAM_MAINTENANCE_PROTOCOL.tag;
  $("maint-title").textContent = EXAM_MAINTENANCE_PROTOCOL.title;
  $("maint-status-badge").textContent =
    doneCount === items.length
      ? `${doneCount}/${items.length} Tamamlandı ✓`
      : `${doneCount}/${items.length} adım`;
  $("maint-status-badge").className =
    "warmup-status" + (doneCount > 0 ? " is-complete is-maint-status" : "");

  $("exam-maintenance-body").innerHTML = `
    <p class="warmup-intro">${esc(EXAM_MAINTENANCE_PROTOCOL.subtitle)}</p>
    <div class="maint-blocks-grid">
      ${EXAM_MAINTENANCE_PROTOCOL.blocks
        .map(
          (block) => `
          <div class="maint-block">
            <h3>${esc(block.title)}</h3>
            <div class="criteria-list">
              ${block.items
                .map((it) => {
                  const checked = !!s[it.id];
                  const selectedPresc =
                    s.maintPresc?.[it.id] || it.prescOptions?.[0] || it.prescription;
                  return `
                    <div class="criterion-row maint-row maint-smart-row ${checked ? "is-checked" : ""}">
                      <label class="maint-check-main">
                        <input type="checkbox" autocomplete="off" data-maint-item="${it.id}" ${checked ? "checked" : ""} />
                        <div>
                          <div class="criterion-title-line">
                            <strong>${esc(it.name)}</strong>
                            ${
                              it.conditionBadge
                                ? `<span class="maint-cond-badge">${esc(it.conditionBadge)}</span>`
                                : ""
                            }
                          </div>
                          <small>${esc(it.detail)}</small>
                        </div>
                      </label>
                      ${
                        it.prescOptions?.length
                          ? `<select class="set-select maint-presc-select" data-maint-presc="${it.id}" aria-label="${esc(it.name)} set ve süre seçimi">
                              ${it.prescOptions
                                .map(
                                  (opt) =>
                                    `<option value="${esc(opt)}" ${selectedPresc === opt ? "selected" : ""}>${esc(opt)}</option>`,
                                )
                                .join("")}
                            </select>`
                          : `<span class="target-tag">${esc(it.prescription)}</span>`
                      }
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        `,
        )
        .join("")}
    </div>
    <p class="maint-ramp-hint"><strong>${esc(RETURN_RAMP_NOTE.title)}:</strong> ${esc(RETURN_RAMP_NOTE.text)}</p>
  `;
}

function smartRepOptions(exId, lo, hi, unit) {
  if (unit === "sn") {
    if (exId === "ball_squeeze_plank") {
      return ["5", "8", "10", "20", "30", "40", "45"];
    }
    if (exId === "copenhagen_adductor") {
      return ["15", "20", "25", "30", "35", "40", "45"];
    }
    return ["20", "25", "30", "35", "40", "45", "60"];
  }
  const low = Number(lo) || 8;
  const high = Number(hi) || low;
  if (low === 6 && high === 8) return ["5", "6", "7", "8", "9", "10"];
  if (low === 8 && high === 10) return ["6", "7", "8", "9", "10", "11", "12"];
  if (low === 10 && high === 12) return ["8", "9", "10", "11", "12", "13", "14"];
  if (low === 12 && high === 15) return ["10", "12", "13", "14", "15", "16", "18"];
  const start = Math.max(1, low - 2);
  const end = high + 2;
  const out = [];
  for (let v = start; v <= end; v++) out.push(String(v));
  return out;
}

function smartRirOptions(r, ex) {
  if (ex?.noRir || ex?.unitLabel === "sn" || r?.isometricMode) return null;
  const target = String(r?.rir || ex?.rir || "");
  if (/\bRIR\s*2\b/i.test(target) && !/1-2/.test(target)) {
    return [
      { value: "1", label: "1" },
      { value: "2", label: "2" },
      { value: "3", label: "3" },
      { value: "4", label: "4" },
    ];
  }
  return [
    { value: "0", label: "0 (Tükeniş)" },
    { value: "1", label: "1" },
    { value: "2", label: "2" },
    { value: "3", label: "3" },
  ];
}

function smartWeightOptions(exId, lm, lastKg, rampKg) {
  if (lm.unit === "cm") {
    return exId === "ecc_step_down"
      ? [...STEP_DOWN_CM_PRESETS]
      : [...BOX_CM_PRESETS];
  }
  if (BODYWEIGHT_LOAD_IDS.has(exId)) return [...BODYWEIGHT_LOAD_PRESETS];

  const vals = new Set();
  const hasLast = Number.isFinite(lastKg) && lastKg > 0;
  if (hasLast) {
    if (SMALL_DB_ISO_IDS.has(exId)) {
      const step = lastKg <= 10 ? 1 : 2.5;
      const offsets =
        step === 1
          ? [-4, -3, -2, -1, 0, 1, 2, 3, 5]
          : [-5, -2.5, 0, 2.5, 5, 7.5];
      for (const d of offsets) {
        const v = lastKg + d;
        if (v >= 0) vals.add(formatNumClean(v));
      }
      if (lastKg <= 5) vals.add("0");
    } else if (HEAVY_BARBELL_IDS.has(exId) || STAGE1_LOWER_IDS.has(exId)) {
      const offsets =
        lastKg <= 25
          ? [-5, -2.5, 0, 2.5, 5, 7.5, 10]
          : [-10, -7.5, -5, -2.5, 0, 2.5, 5, 10];
      for (const d of offsets) {
        const v = lastKg + d;
        if (v >= 0) vals.add(formatNumClean(v));
      }
    } else {
      // Machine legs & upper compounds
      const is25Multiple = Math.abs((lastKg * 2) % 5) < 0.01;
      const offsets = is25Multiple
        ? [-7.5, -5, -2.5, 0, 2.5, 5, 7.5, 10]
        : [-7, -4, -2, 0, 3, 5, 8];
      for (const d of offsets) {
        const v = lastKg + d;
        if (v >= 0) vals.add(formatNumClean(v));
      }
    }
  } else {
    const defaults = HEAVY_BARBELL_IDS.has(exId)
      ? ["30", "35", "40", "45", "50", "55", "60", "65", "70"]
      : STAGE1_LOWER_IDS.has(exId)
        ? ["0", "15", "20", "25", "30", "35", "40", "45", "50"]
        : CALF_SPECIAL_IDS.has(exId)
          ? ["0", "5", "10", "15", "20", "25", "30", "35", "40"]
          : SMALL_DB_ISO_IDS.has(exId)
            ? ["0", "2.5", "5", "6", "7.5", "8", "10", "12.5", "15"]
            : ["10", "15", "20", "25", "30", "35", "40", "45", "50"];
    for (const v of defaults) vals.add(v);
  }

  if (rampKg) vals.add(String(rampKg));
  return [...vals].sort((a, b) => Number(a) - Number(b));
}

function renderFieldControl(r, ek, n, field, val, exName, lm, unit, lastWorking) {
  const exId = r.id;
  const ex = EXERCISES[exId];
  const ariaLabel = `${exName}, ${n + 1}. set ${
    field === "kg"
      ? lm.unit === "cm"
        ? "kutu yüksekliği (cm)"
        : "ağırlık (kg)"
      : field === "reps"
        ? unit === "sn"
          ? "süre (sn)"
          : "tekrar"
        : "RIR"
  }`;
  const cellKey = `${ek}:${field}`;
  const strVal = val === undefined || val === null ? "" : String(val);

  if (field === "rir") {
    const rirOpts = smartRirOptions(r, ex);
    if (!rirOpts) {
      return `<span class="set-passive-tag" aria-label="${esc(ariaLabel)}">${ex?.unitLabel === "sn" || r?.isometricMode ? "İzometrik" : "Teknik"}</span>`;
    }
    let optionsHtml = `<option value="">—</option>`;
    const known = new Set(rirOpts.map((p) => p.value));
    if (strVal && !known.has(strVal)) {
      optionsHtml += `<option value="${esc(strVal)}" selected>${esc(strVal)}</option>`;
    }
    optionsHtml += rirOpts
      .map(
        (p) =>
          `<option value="${p.value}" ${strVal === p.value ? "selected" : ""}>${esc(p.label)}</option>`,
      )
      .join("");
    return `<select class="set-select" data-field="rir" aria-label="${esc(ariaLabel)}">${optionsHtml}</select>`;
  }

  if (customCells.has(cellKey)) {
    const ph = field === "kg" && lm.unit === "cm" ? "cm" : "—";
    return `<span class="custom-field-wrap" data-custom-wrap="${cellKey}"><input type="number" inputmode="${field === "reps" ? "numeric" : "decimal"}" min="0" step="${field === "reps" ? "1" : "any"}" data-field="${field}" data-custom-input="1" value="${esc(strVal)}" placeholder="${ph}" aria-label="${esc(ariaLabel)}"><button type="button" class="custom-back-btn" data-exit-custom="${cellKey}" title="Listeye dön" aria-label="Açılır listeye dön">▾</button></span>`;
  }

  let optionsHtml = `<option value="">—</option>`;
  if (field === "kg") {
    const isCm = lm.unit === "cm";
    const isBw = BODYWEIGHT_LOAD_IDS.has(exId);
    const inRamp = !isMaintenanceSession(session()) && ui.workoutMode === "ramp";
    const lastKg = lastWorking && lastWorking.loadNum > 0 ? lastWorking.loadNum : null;
    const rampKg =
      inRamp && !isCm && !isBw && lastKg ? calcRampWeight(lastKg) : null;
    const list = smartWeightOptions(exId, lm, lastKg, rampKg);
    const known = new Set(list);
    if (strVal && !known.has(strVal)) {
      optionsHtml += `<option value="${esc(strVal)}" selected>${esc(strVal)}${isCm ? " cm" : isBw && strVal === "0" ? " (BW)" : ""}</option>`;
    }
    optionsHtml += list
      .map((v) => {
        let label = v;
        if (isCm) label = v === "0" ? "0 cm (Yerden)" : `${v} cm`;
        else if (isBw) label = v === "0" ? "BW (0)" : `${v} kg`;
        else if (rampKg && v === rampKg) label = `${v} (Rampa %85)`;
        return `<option value="${v}" ${strVal === v ? "selected" : ""}>${esc(label)}</option>`;
      })
      .join("");
    optionsHtml += `<option value="${CUSTOM_SENTINEL}">Özel...</option>`;
  } else {
    const isSec = unit === "sn";
    const list = smartRepOptions(exId, r.lo, r.hi, unit);
    const known = new Set(list);
    if (strVal && !known.has(strVal)) {
      optionsHtml += `<option value="${esc(strVal)}" selected>${esc(strVal)}${isSec ? " sn" : ""}</option>`;
    }
    optionsHtml += list
      .map((v) => {
        const label = isSec ? `${v} sn` : v;
        return `<option value="${v}" ${strVal === v ? "selected" : ""}>${esc(label)}</option>`;
      })
      .join("");
    optionsHtml += `<option value="${CUSTOM_SENTINEL}">Özel...</option>`;
  }

  return `<select class="set-select" data-field="${field}" aria-label="${esc(ariaLabel)}">${optionsHtml}</select>`;
}

function renderWarmupCard() {
  const s = session();
  const warmupProto = getWarmupForWeek(ui.week);
  const items = warmupProto.items;
  const doneCount = items.filter((it) => s[it.id]).length;

  if ($("warmup-tag")) $("warmup-tag").textContent = warmupProto.tag;
  if ($("warmup-title")) $("warmup-title").textContent = warmupProto.title;
  if ($("warmup-check-label")) {
    $("warmup-check-label").textContent =
      ui.week >= STAGE2_UPGRADE_WEEK
        ? "10 dk bisiklet + eğimli geri yürüyüş tamam"
        : "15 dk nöromüsküler hazırlık tamam";
  }

  $("warmup-status-badge").textContent =
    doneCount === items.length
      ? `${items.length}/${items.length} Tamamlandı ✓`
      : `${doneCount}/${items.length} adım`;
  $("warmup-status-badge").className =
    "warmup-status" + (doneCount === items.length ? " is-complete" : "");

  $("warmup-protocol-list").innerHTML =
    `<p class="warmup-intro">${esc(warmupProto.subtitle)}</p><div class="warmup-grid">` +
    items
      .map((it) => {
        const checked = !!s[it.id];
        const vis = getExerciseVisual(it.id);
        return `
          <div class="warmup-item ${checked ? "is-done" : ""}">
            <div class="warmup-visual">${vis.svg}</div>
            <div class="warmup-item-content">
              <div class="warmup-item-head">
                <strong>${esc(it.name)}</strong>
                <span class="target-tag">${esc(it.prescription)}</span>
              </div>
              <p>${esc(it.detail)}</p>
              <label class="checkline warmup-check">
                <input type="checkbox" autocomplete="off" data-warmup-item="${it.id}" ${checked ? "checked" : ""} />
                <span>Tamamlandı</span>
              </label>
            </div>
          </div>
        `;
      })
      .join("") +
    `</div>`;
}

function renderRunningCard() {
  const card = $("running-protocol-card");
  if (!card) return;
  const show = ui.week >= STAGE2_UPGRADE_WEEK;
  card.hidden = !show;
  if (!show) return;

  const s = session();
  const selected = s.runLevel || "";
  const isRunDay = ui.day === 0 || ui.day === 2; // Salı & Cumartesi
  const phase3bUnlocked = !!data.criteria?.iso_6m_lsi85;

  $("running-tag").textContent = RUNNING_PROTOCOL.tag;
  $("running-title").textContent = RUNNING_PROTOCOL.title;
  $("running-status-badge").textContent = selected
    ? `${formatRunLevel(selected)} kaydedildi ✓`
    : isRunDay
      ? "Bugün koşu günü"
      : "Opsiyonel gün";
  $("running-status-badge").className =
    "warmup-status" + (selected ? " is-complete" : "");

  $("running-protocol-body").innerHTML = `
    <div class="run-meta-bar">
      <div class="run-quick-picker">
        <label for="run-level-select">Hızlı Koşu / Faz Seçimi</label>
        <select id="run-level-select" class="set-select run-quick-select" aria-label="Bu seansın koşu protokolü seçimi">
          <option value="">Koşu kaydedilmedi (Seç...)</option>
          ${RUNNING_PROTOCOL.levels
            .map((lvl) => {
              const locked =
                lvl.unlockCriterionId &&
                !data.criteria?.[lvl.unlockCriterionId] &&
                selected !== lvl.level;
              const optLabel = locked
                ? `${lvl.name} (Kilitli · 6. Ay >= %85 LSI)`
                : lvl.name;
              return `<option value="${lvl.level}" ${selected === lvl.level ? "selected" : ""} ${locked ? "disabled" : ""}>${esc(optLabel)}</option>`;
            })
            .join("")}
        </select>
      </div>
      <span class="run-day-pill">${
        isRunDay
          ? "Planlı Koşu Günü (Salı / Cumartesi)"
          : "Perşembe: Ağırlık Odaklı (Eğimli Yürüyüş Opsiyonel)"
      }</span>
    </div>
    <p class="warmup-intro">${esc(RUNNING_PROTOCOL.subtitle)}</p>
    <div class="run-level-grid">
      ${RUNNING_PROTOCOL.levels
        .map((lvl) => {
          const isSelected = selected === lvl.level;
          const passedCrit = !!data.criteria?.[lvl.criterionId];
          const isFaz3A = lvl.phase === "3A";
          const isFaz3B = lvl.phase === "3B";
          const locked =
            lvl.unlockCriterionId &&
            !phase3bUnlocked &&
            !isSelected;
          const btnLabel =
            lvl.level === "3a_cont"
              ? "Faz 3A Kesintisiz"
              : lvl.level === "3a_speed"
                ? "Faz 3A Hız (4×4 dk)"
                : lvl.level === "3b_cod"
                  ? "Faz 3B Saha / COD"
                  : `Seviye ${lvl.level}`;
          return `
            <article class="run-level-card ${isSelected ? "is-selected" : ""} ${isFaz3A ? "is-phase-3a" : ""} ${isFaz3B ? "is-phase-3b" : ""}">
              <div class="run-level-head">
                <strong>${esc(lvl.name)}</strong>
                ${
                  passedCrit
                    ? '<span class="target-tag">Tamamlandı ✓</span>'
                    : isFaz3A
                      ? '<span class="target-tag is-active-tag">Faz 3A</span>'
                      : isFaz3B
                        ? `<span class="target-tag">${phase3bUnlocked ? "Faz 3B Açık" : "Kilitli"}</span>`
                        : ""
                }
              </div>
              <div class="run-level-specs">
                <div class="run-spec"><span>Koşu / Dril</span><b>${esc(lvl.jog)}</b></div>
                <div class="run-spec"><span>Toparlanma</span><b>${esc(lvl.walk)}</b></div>
                <div class="run-spec"><span>Tur / Set</span><b>${esc(lvl.rounds)}</b></div>
                <div class="run-spec"><span>Zemin / Eğim</span><b>${esc(lvl.incline)}</b></div>
              </div>
              <p class="run-level-total">${esc(lvl.total)}</p>
              <p class="run-level-cue">${esc(lvl.cue)}</p>
              <button
                type="button"
                class="run-select-btn"
                data-run-level="${lvl.level}"
                aria-pressed="${isSelected}"
                ${locked ? "disabled" : ""}
              >
                ${
                  locked
                    ? "Faz 3B Kilitli (6. Ay >= %85 LSI)"
                    : isSelected
                      ? `${btnLabel} Tamamlandı ✓ (Geri Al)`
                      : `Bugün ${btnLabel} Koşuldu`
                }
              </button>
            </article>
          `;
        })
        .join("")}
    </div>
    <ul class="run-rules">
      ${RUNNING_PROTOCOL.rules.map((rule) => `<li>${esc(rule)}</li>`).join("")}
    </ul>
  `;
}

function renderEarlyStage3Card() {
  const card = $("early-stage3-card");
  if (!card) return;
  const show = ui.week >= STAGE2_UPGRADE_WEEK;
  card.hidden = !show;
  if (!show) return;

  const s = session();
  const phase3aItems = OUTDOOR_DRILLS_PROTOCOL.phase3a.items;
  const phase3bItems = OUTDOOR_DRILLS_PROTOCOL.phase3b.items;
  const phase3bUnlocked = !!data.criteria?.[OUTDOOR_DRILLS_PROTOCOL.phase3b.unlockCriterionId];
  const done3a = phase3aItems.filter((it) => s[it.id]).length;
  const done3b = phase3bItems.filter((it) => s[it.id]).length;
  const totalVisible = phase3bUnlocked
    ? phase3aItems.length + phase3bItems.length
    : phase3aItems.length;
  const totalDone = phase3bUnlocked ? done3a + done3b : done3a;

  $("early-s3-tag").textContent = OUTDOOR_DRILLS_PROTOCOL.tag;
  $("early-s3-title").textContent = OUTDOOR_DRILLS_PROTOCOL.title;
  $("early-s3-status-badge").textContent =
    totalDone === totalVisible && totalVisible > 0
      ? `${totalDone}/${totalVisible} Tamamlandı ✓`
      : `${totalDone}/${totalVisible} dril`;
  $("early-s3-status-badge").className =
    "warmup-status" + (totalDone === totalVisible && totalVisible > 0 ? " is-complete" : "");

  const renderDrillItem = (it, locked = false) => {
    const checked = !!s[it.id];
    const vis = getExerciseVisual(it.id);
    return `
      <div class="warmup-item ${checked ? "is-done" : ""} ${locked ? "is-locked-item" : ""}">
        <div class="warmup-visual">${vis.svg}</div>
        <div class="warmup-item-content">
          <div class="warmup-item-head">
            <strong>${esc(it.name)}</strong>
            <span class="target-tag">${esc(it.prescription)}</span>
          </div>
          <p>${esc(it.detail)}</p>
          <label class="checkline warmup-check">
            <input type="checkbox" autocomplete="off" data-early-s3-item="${it.id}" ${checked ? "checked" : ""} ${locked ? "disabled" : ""} />
            <span>${locked ? "Faz 3B Kilitli (6. Ay ≥ %85 LSI)" : "Dışarıda / Sahada Tamamlandı"}</span>
          </label>
        </div>
      </div>
    `;
  };

  $("early-s3-list").innerHTML = `
    <p class="warmup-intro">${esc(OUTDOOR_DRILLS_PROTOCOL.subtitle)}</p>
    <div class="outdoor-phase-block">
      <div class="outdoor-phase-head">
        <span class="phase-pill is-active">${esc(OUTDOOR_DRILLS_PROTOCOL.phase3a.badge)}</span>
        <strong>${esc(OUTDOOR_DRILLS_PROTOCOL.phase3a.title)}</strong>
      </div>
      <div class="warmup-grid">
        ${phase3aItems.map((it) => renderDrillItem(it, false)).join("")}
      </div>
    </div>
    <div class="outdoor-phase-block ${phase3bUnlocked ? "is-unlocked" : "is-locked"}">
      <div class="outdoor-phase-head">
        <span class="phase-pill ${phase3bUnlocked ? "is-active" : "is-locked"}">${
          phase3bUnlocked
            ? "FAZ 3B — KİLİT AÇILDI ✓ (6. Ay İzokinetik ≥ %85 LSI)"
            : esc(OUTDOOR_DRILLS_PROTOCOL.phase3b.badge)
        }</span>
        <strong>${esc(OUTDOOR_DRILLS_PROTOCOL.phase3b.title)}</strong>
      </div>
      ${
        !phase3bUnlocked
          ? `<p class="phase-lock-banner"><strong>Kilit Açma Şartı:</strong> ${esc(OUTDOOR_DRILLS_PROTOCOL.phase3b.unlockNote)}</p>`
          : ""
      }
      <div class="warmup-grid">
        ${phase3bItems.map((it) => renderDrillItem(it, !phase3bUnlocked)).join("")}
      </div>
    </div>
    <p class="early-s3-note"><strong>Aktif Kısıtlamalar:</strong> ${esc(OUTDOOR_DRILLS_PROTOCOL.note)}</p>
  `;
}

function renderExercise(r) {
  const s = session(),
    ex = EXERCISES[r.id],
    vis = getExerciseVisual(r.id);
  if (s.alts?.[r.id] === "Bu hareketi çıkar")
    return `<div class="removed-exercise"><span>${esc(ex.name)} · Bu seanstan çıkarıldı</span><button class="text-button" data-restore="${r.id}">Hareketi geri ekle</button></div>`;
  const last = prior(r.id),
    complete = Array.from(
      { length: r.count },
      (_, n) => s.entries?.[`${r.id}-${n}`],
    ).filter((e) => e?.done).length,
    archived = recorded(s).filter(
      ([ek]) =>
        ek.startsWith(r.id + "-") && Number(ek.split("-").at(-1)) >= r.count,
    ),
    hasEntries = recorded(s).some(([ek]) => ek.startsWith(r.id + "-")),
    unit = r.isometricMode ? "sn" : ex.unitLabel || "tekrar",
    lm = loadMeta(r.id),
    repRange = r.lo === r.hi ? `${r.lo} ${unit}` : `${r.lo}-${r.hi} ${unit}`,
    perLegText = ex.perLeg ? " (Her bacak)" : "",
    curExName = exerciseName(s, r.id),
    activeAngleMode = ex.angleModes?.find((m) => m.value === curExName) || ex.angleModes?.[0];

  const lastLabel = last
    ? last.isLegacy
      ? `ÖNCEKİ BLOK (${last.s.date ? fmtShort(dateOf(last.s.date)) : `${last.key.slice(1).split("-")[0]}. hf`})`
      : `SON SEANS (${last.s.date ? fmtShort(dateOf(last.s.date)) + " · " : ""}${last.key.split("-")[0]}. hafta)`
    : "";

  return `<details class="exercise" id="exercise-${r.id}" data-exercise="${r.id}" ${ui.open.includes(r.id) ? "open" : ""}>
    <summary class="exercise-summary">
      <span class="exercise-index">${String(r.index + 1).padStart(2, "0")}</span>
      <span class="summary-thumb" aria-hidden="true">${vis.svg}</span>
      <span class="exercise-name">
        <span class="exercise-badges">
          <span class="cat-badge ${ex.category === "acl" ? "cat-acl" : "cat-upper"}">${ex.category === "acl" ? "ACL · ALT GÖVDE" : "HİPERTROFİ · ÜST GÖVDE"}</span>
          <span class="rir-badge">${esc(r.rir)}</span>
          ${activeAngleMode ? `<span class="rir-badge is-angle-badge">${esc(activeAngleMode.label)}</span>` : ""}
          ${lm.isBodyweight ? `<span class="rir-badge">AĞIRLIKSIZ · ${esc(lm.label)} (${esc(lm.unit)})</span>` : ""}
        </span>
        <h3>${esc(curExName)}</h3>
        <small><strong class="tr-hint">${esc(ex.trHint || vis.turkishTitle)}</strong> <span>·</span> ${esc(ex.group)} <span>·</span> ${r.count} set × ${repRange}${perLegText}</small>
      </span>
      <span class="summary-count">${complete}/${r.count}</span>
      <span class="chevron">${icon("chevron")}</span>
    </summary>
    <div class="exercise-body">
      <div class="exercise-info">
        <span class="target-tag">${r.count} set × ${repRange}${perLegText}</span>
        <span>Yoğunluk: <strong>${esc(r.rir)}</strong></span>
        <span>Tempo: <strong>${esc(r.tempo)}</strong></span>
      </div>
      ${
        ex.angleModes?.length
          ? `<div class="angle-mode-bar" role="group" aria-label="Patellofemoral açı ve mod seçimi">
              <span class="angle-mode-label">Açı / Mod Seçimi:</span>
              <div class="angle-mode-chips">
                ${ex.angleModes
                  .map((m) => {
                    const isCurrent =
                      curExName === m.value ||
                      (!s.alts?.[r.id] && m === ex.angleModes[0]);
                    return `<button type="button" class="tissue-chip angle-chip ${isCurrent ? "is-active" : ""}" data-angle-ex="${r.id}" data-angle-val="${esc(m.value)}" aria-pressed="${isCurrent}" ${hasEntries && !isCurrent ? "disabled" : ""}>${esc(m.label)}</button>`;
                  })
                  .join("")}
              </div>
            </div>`
          : ""
      }
      <div class="exercise-tech-note">
        <p>${esc(ex.note || "Ağırlığı kontrollü indir, hareketi güvenli aralıkta tamamla.")}</p>
        ${
          ex.fastFlow
            ? `<p class="fast-flow-note"><span class="fast-flow-badge">HIZLI AKIŞ</span> ${esc(SINGLE_LEG_FAST_FLOW_NOTE)}</p>`
            : ""
        }
      </div>
      <p class="previous-line">${
        last
          ? (() => {
              const ps = performanceSets(last.entries, r.id);
              return `<span>${esc(lastLabel)}</span> <strong>${esc(ps.kg)} ${esc(ps.loadUnit)}</strong> <small>× ${esc(ps.reps)} ${esc(ps.unit)} · ${last.entries.length} set</small>`;
            })()
          : `<span>İLK REFERANSIN</span> Bu hareket için tamamlanmış önceki set yok.`
      }</p>
      <div class="set-table" role="group" aria-label="${esc(exerciseName(s, r.id))} setleri">
        <div class="set-header">
          <span>SET</span>
          <span>${esc(lm.label)} <small>${esc(lm.unit)}</small></span>
          <span>${unit === "sn" ? "SÜRE <small>sn</small>" : "TEKRAR"}</span>
          <span>RIR</span>
          <span>TAMAM</span>
        </div>
        ${Array.from({ length: r.count }, (_, n) => {
          const ek = `${r.id}-${n}`,
            e = s.entries?.[ek] || {},
            loadVal = entryLoad(e),
            exTitle = exerciseName(s, r.id),
            lastWorking = latestWorkingSetFor(r.id);
          return `<div class="set-row ${e.done ? "is-done" : ""}" data-entry="${ek}">
            <span class="set-number">${String(n + 1).padStart(2, "0")}</span>
            ${["kg", "reps", "rir"]
              .map((f) =>
                renderFieldControl(
                  r,
                  ek,
                  n,
                  f,
                  f === "kg" ? loadVal : e[f],
                  exTitle,
                  lm,
                  unit,
                  lastWorking,
                ),
              )
              .join("")}
            <button class="done-button" data-done="${ek}" aria-label="${esc(exTitle)}, ${n + 1}. set ${e.done ? "tamamlandı, geri al" : "tamamla"}" aria-pressed="${!!e.done}">${icon("check")}</button>
          </div>`;
        }).join("")}
      </div>
      <p class="field-error" id="error-${r.id}" role="status" hidden></p>
      <div class="set-controls">
        <button class="text-button" data-minus="${r.id}" ${r.count === 0 ? "disabled" : ""}>${icon("minus")} Set çıkar</button>
        <button class="text-button" data-plus="${r.id}" ${r.count >= MAX_SETS ? "disabled" : ""}>${icon("plus")} Set ekle</button>
        ${s.setCounts?.[r.id] !== undefined ? `<button class="reset-count" data-reset-count="${r.id}">Programdaki sayıya dön (${r.target})</button>` : ""}
      </div>
      ${
        archived.length
          ? `<details class="archived"><summary>Gizlenen ${archived.length} setin kaydı korunuyor</summary>${archived
              .map(
                ([ek, e]) =>
                  `<p>${Number(ek.split("-").at(-1)) + 1}. set · ${esc(performance(e, r.id))}${e.done ? " · Tamamlandı" : ""}</p>`,
              )
              .join(
                "",
              )}<p>Set ekleyerek tekrar düzenleyebilirsin.</p></details>`
          : ""
      }
      <details class="exercise-options">
        <summary>Biyomekanik rehber &amp; hareket varyasyonları</summary>
        <div class="exercise-visual-card">
          <div class="visual-diagram">${vis.svg}</div>
          <div class="visual-meta">
            <span class="visual-kicker">HAREKET &amp; BİYOMEKANİK REHBERİ</span>
            <h4>${esc(vis.turkishTitle)}</h4>
            <p class="visual-equip">${esc(vis.equipment)}</p>
            <ul class="visual-cues">
              ${vis.cues.map((c) => `<li>${esc(c)}</li>`).join("")}
            </ul>
          </div>
        </div>
        ${
          ex.alt?.length
            ? `<label>Hareket / Aşama Varyasyonu Seçimi<select data-alt="${r.id}" ${hasEntries ? "disabled" : ""}>${[
                ex.name,
                ...ex.alt,
                ...(s.alts?.[r.id] &&
                ![ex.name, ...ex.alt].includes(s.alts[r.id])
                  ? [s.alts[r.id]]
                  : []),
              ]
                .map(
                  (n) =>
                    `<option ${exerciseName(s, r.id) === n ? "selected" : ""}>${esc(n)}</option>`,
                )
                .join("")}</select></label>`
            : ""
        }
        <p>${hasEntries && ex.alt?.length ? "Kaydın hangi harekete ait olduğunu korumak için seçim kilitli. " : ""}<strong>RIR:</strong> Set sonunda formu bozmadan cepte kalan tekrar sayısı. Ana hareketlerden önce 2 kademeli ısınma seti uygula.</p>
      </details>
    </div>
  </details>`;
}

function updateProgress() {
  const rows = activeRows(),
    total = rows.reduce((a, r) => a + r.count, 0),
    done = rows.reduce(
      (a, r) =>
        a +
        Array.from(
          { length: r.count },
          (_, n) => session().entries?.[`${r.id}-${n}`],
        ).filter((e) => e?.done).length,
      0,
    );
  $("done-count").innerHTML = `${done}<span>/${total}</span>`;
  $("mobile-progress").textContent = `${done} / ${total} set tamam`;
  $("ring-value").style.strokeDashoffset =
    439.823 * (1 - (total ? done / total : 0));
  $("progress-text").textContent = isMaintenanceSession(session())
    ? `Evde Bakım Modu aktif (${maintenanceDoneCount(session())}/${EXAM_MAINTENANCE_PROTOCOL.items.length} adım). Devamlılık serisi korunuyor.`
    : session().skipped
      ? "Bu seans atlandı; kayıtların korunuyor."
      : done && done === total
        ? "Seans tamam. Emeğin kayıt altında."
        : done
          ? "İyi gidiyorsun. Eksantrik kontrolü koru."
          : "İlk setinle başlayalım.";
  const text =
    done && done === total
      ? "Seansı gözden geçir"
      : done
        ? "Antrenmana devam et"
        : "Antrenmana başla";
  $("start-session").innerHTML = text + " ↗";
  $("mobile-start").textContent =
    done && done === total
      ? "Gözden geçir ↗"
      : done
        ? "Devam et ↗"
        : "Başla ↗";
  $("exercise-count").textContent = rows.length;
  $("exercise-meta").textContent =
    `${rows.length} hareket · ${total} çalışma seti`;
  $("rir-target").textContent = session().reduce ? "RIR 1-2" : "RIR 1-2 / Fail";
  $("session-duration").textContent = DAYS[ui.day].duration;
  renderLoadConflictBanner();
  renderHeroDashboard();
}

function renderSkipBar() {
  const s = session(),
    planned = plannedDate(ui.week, ui.day),
    skipped = !!s.skipped,
    maint = isMaintenanceSession(s),
    maintCount = maintenanceDoneCount(s),
    actual = s.date && s.date !== isoOf(planned) ? dateOf(s.date) : null;
  $("skip-date").textContent =
    fmtLong(planned) + (actual ? ` · Kayıtlı tarih: ${fmtShort(actual)}` : "");
  $("skip-state").textContent = maint
    ? `Bu gün 'Evde Bakım (Sınav Sigortası)' olarak kayıtlı (${maintCount}/${EXAM_MAINTENANCE_PROTOCOL.items.length} adım). Devamlılık serisi korunur.`
    : skipped
      ? "Bu gün 'spora gitmedim' olarak kayıtlı. Girdiğin setler silinmez."
      : "";
  const mb = $("maintenance-toggle");
  if (mb) {
    mb.textContent = maint
      ? "Evde Bakım ✓ · kapat"
      : "Sınav / Evde Bakım";
    mb.setAttribute("aria-pressed", String(maint));
  }
  const b = $("skip-toggle");
  b.textContent = skipped ? "Spora gitmedim ✓ · geri al" : "Spora gitmedim";
  b.setAttribute("aria-pressed", String(skipped));
}

function renderTraining() {
  const s = session(),
    day = DAYS[ui.day],
    stage = getStageForWeek(ui.week),
    warmupProto = getWarmupForWeek(ui.week);
  document.body.dataset.day = String(ui.day);
  renderWeekSelectors();
  renderStageBanner();
  renderLoadConflictBanner();
  renderMaintenanceCard();
  renderWarmupCard();
  renderRunningCard();
  renderEarlyStage3Card();
  renderTissueResponseCard();

  const subPhase = getSubPhaseForWeek(ui.week, data.criteria);
  $("session-kicker").textContent =
    `PROGRAM ${ui.week}. HAFTA · ${weekRange(ui.week)} | POST-OP ${postOp(ui.week)}. HF · ${subPhase ? subPhase.shortLabel : `${stage.stage}. Aşama`} / ${day.day} ${fmtShort(plannedDate(ui.week, ui.day))} (${day.code})`.toLocaleUpperCase(
      "tr",
    );
  const parts = day.title.split(" & ");
  $("workout-title").innerHTML =
    parts.length > 1
      ? `${parts[0]} <span>&amp; ${parts[1]}.</span>`
      : `${esc(day.title)}`;
  $("workout-subtitle").textContent = getDayFocus(ui.week, ui.day);
  $("day-tabs").innerHTML = DAYS.map((d, i) => {
    const ds = data.sessions[`${ui.week}-${i}`];
    const skipped = !!ds?.skipped;
    const maint = isMaintenanceSession(ds);
    const cls = maint ? "is-maintenance" : skipped ? "is-skipped" : "";
    const tag = maint
      ? '<em class="day-maint-tag">Evde Bakım</em>'
      : skipped
        ? '<em class="day-skip-tag">Spora gitmedim</em>'
        : "";
    return `<button data-day="${i}" aria-pressed="${i === ui.day}" class="${cls}"><span class="day-number">0${i + 1} · ${d.code}</span><span><b>${d.day} · ${fmtShort(plannedDate(ui.week, i))}</b><small>${d.title}</small>${tag}</span></button>`;
  }).join("");
  renderSkipBar();
  $("exercise-list").innerHTML = prescription(data, ui.week, ui.day)
    .map(renderExercise)
    .join("");
  for (const field of ["date", "note", "next", "bike"])
    $(field).value = s[field] || "";
  for (const field of ["skipped", "maintenance", "cooldown"]) {
    if ($(field)) $(field).checked = !!s[field];
  }
  // Isınma kutusu yalnızca aktif haftanın tüm ısınma adımları işaretliyse dolu görünür.
  $("warmup").checked = warmupProto.items.every((it) => s[it.id]);
  updateProgress();
}

function updateLsiResultsOnly() {
  const host = $("lsi-clinical-card");
  if (!host) return;
  const validLsis = [];
  for (const ex of LSI_TEST_EXERCISES) {
    const rec = data.lsiTests?.[ex.id] || {};
    const { r1, l1, lsi } = calcLsiMetrics(rec);
    if (lsi !== null) validLsis.push(lsi);
    const rEl = host.querySelector(`[data-lsi-r1="${ex.id}"]`);
    const lEl = host.querySelector(`[data-lsi-l1="${ex.id}"]`);
    const badgeEl = host.querySelector(`[data-lsi-result="${ex.id}"]`);
    if (rEl) rEl.textContent = r1 ? `${r1.toFixed(1)} kg` : "—";
    if (lEl) lEl.textContent = l1 ? `${l1.toFixed(1)} kg` : "—";
    if (badgeEl) {
      const b = lsiBadge(lsi);
      badgeEl.textContent = b.text;
      badgeEl.className = `lsi-pill ${b.cls}`;
    }
  }
  const avgEl = $("lsi-avg-summary");
  if (avgEl) {
    if (validLsis.length) {
      const avg = validLsis.reduce((a, b) => a + b, 0) / validLsis.length;
      const b = lsiBadge(avg);
      avgEl.innerHTML = `Ortalama Salon LSI (${validLsis.length}/3 hareket): <strong class="lsi-pill ${b.cls}">${b.text}</strong>`;
    } else {
      avgEl.innerHTML =
        "Sağ ve sol bacak 8–10RM değerlerini girdiğinde Epley 1RM ve LSI (%) otomatik hesaplanır.";
    }
  }
  renderPromsGuardrailOnly();
  renderHeroDashboard();
}

function renderClinicalSelectControl(fieldKey, val, presets, unit, ariaLabel, dataAttr) {
  const strVal = val === undefined || val === null ? "" : String(val);
  if (customClinicalFields.has(fieldKey)) {
    return `<span class="custom-field-wrap clinical-custom-wrap" data-clin-custom-wrap="${fieldKey}"><input type="number" inputmode="decimal" min="0" step="any" ${dataAttr}="${fieldKey}" data-clin-custom="1" value="${esc(strVal)}" placeholder="${esc(unit)}" aria-label="${esc(ariaLabel)}"><button type="button" class="custom-back-btn" data-exit-clin-custom="${fieldKey}" title="Listeye dön" aria-label="Açılır listeye dön">▾</button></span>`;
  }
  const known = new Set(presets);
  let opts = `<option value="">—</option>`;
  if (strVal && !known.has(strVal)) {
    opts += `<option value="${esc(strVal)}" selected>${esc(strVal)}${unit ? " " + esc(unit) : ""}</option>`;
  }
  opts += presets
    .map(
      (p) =>
        `<option value="${p}" ${strVal === p ? "selected" : ""}>${esc(p)}${unit ? " " + esc(unit) : ""}</option>`,
    )
    .join("");
  opts += `<option value="${CUSTOM_SENTINEL}">Özel...</option>`;
  return `<select class="set-select clinical-select" ${dataAttr}="${fieldKey}" aria-label="${esc(ariaLabel)}">${opts}</select>`;
}

function nmKgBadge(nmKg) {
  if (nmKg === null) return { text: "Nm/kg: —", cls: "lsi-empty" };
  const txt = `${nmKg.toFixed(2)} Nm/kg`;
  if (nmKg >= 3.0) return { text: `${txt} · RTS >= 3.0 ✓`, cls: "lsi-high" };
  if (nmKg >= 2.5) return { text: `${txt} · 6. Ay >= 2.5 ✓`, cls: "lsi-mid" };
  return { text: `${txt} · < 2.5 Nm/kg`, cls: "lsi-low" };
}

function hqBadge(hq) {
  if (hq === null) return { text: "H/Q: —", cls: "lsi-empty" };
  const txt = `H/Q ${hq.toFixed(2)} (%${Math.round(hq * 100)})`;
  if (hq >= 0.6) return { text: `${txt} · RTS >= 0.60 ✓`, cls: "lsi-high" };
  if (hq >= 0.55) return { text: `${txt} · 6. Ay >= 0.55 ✓`, cls: "lsi-mid" };
  return { text: `${txt} · < 0.55`, cls: "lsi-low" };
}

function renderClinicalProfileBanner() {
  const host = $("clinical-profile-card");
  if (!host) return;
  const monthsNow = postOpMonthsForDate(new Date());
  const weeksNow = postOpWeekForDate(new Date());
  host.innerHTML = `
    <div class="clin-profile-grid">
      <div class="clin-profile-item">
        <span class="clin-profile-icon">${icon("calendar")}</span>
        <div>
          <small>AMELİYAT TARİHİ &amp; SÜRE</small>
          <strong>${esc(CLINICAL_PROFILE.surgeryDate)} · Post-Op ${weeksNow}. Hf (~${monthsNow} Ay)</strong>
        </div>
      </div>
      <div class="clin-profile-item">
        <span class="clin-profile-icon">${icon("shield")}</span>
        <div>
          <small>CERRAHİ &amp; GREFT TİPİ</small>
          <strong>${esc(CLINICAL_PROFILE.graftType)}</strong>
        </div>
      </div>
      <div class="clin-profile-item">
        <span class="clin-profile-icon">${icon("activity")}</span>
        <div>
          <small>SPORCU PROFİLİ &amp; RTC TABANI</small>
          <strong>${esc(CLINICAL_PROFILE.athlete)} · Maç Tabanı: &gt;= ${CLINICAL_PROFILE.minRtcMonths}. Ay</strong>
        </div>
      </div>
    </div>
  `;
}

function renderProClinicalCard() {
  const host = $("pro-clinical-card");
  if (!host) return;
  const cm = getUnifiedClinicalMetrics();
  const ct = cm.ct;

  const q60b = lsiBadge(cm.iso60QuadLsi);
  const q60rel = nmKgBadge(cm.iso60QuadRel);
  const q180b = lsiBadge(cm.iso180QuadLsi);
  const q180rel = nmKgBadge(cm.iso180QuadRel);
  const h60b = lsiBadge(cm.iso60HamLsi);
  const hq60b = hqBadge(cm.hq60);
  const h180b = lsiBadge(cm.iso180HamLsi);
  const hq180b = hqBadge(cm.hq180);
  const cmjb = lsiBadge(cm.slCmjLsi);
  const rsib = lsiBadge(cm.djRsiLsi);

  const hopBadge = (valStr) => {
    const n = valStr !== undefined && valStr !== "" ? Number(valStr) : null;
    return lsiBadge(Number.isFinite(n) && n > 0 ? n : null);
  };

  const romGroups = [
    {
      field: "hyperExt",
      label: "Hiper-ekstansiyon Simetrisi",
      opts: [
        { val: "equal", label: "Eşit", ok: true },
        { val: "deficit", label: "Açık Var", ok: false },
      ],
    },
    {
      field: "fullFlex",
      label: "Tam Fleksiyon",
      opts: [
        { val: "equal", label: "Eşit", ok: true },
        { val: "limited", label: "Kısıtlı", ok: false },
      ],
    },
    {
      field: "effusion",
      label: "Eklem Şişliği (Efüzyon)",
      opts: [
        { val: "none", label: "Yok", ok: true },
        { val: "present", label: "Var", ok: false },
      ],
    },
  ];

  const hasAnyPro = Object.keys(ct).length > 0;

  host.innerHTML = `
    <details class="pro-clinical-collapse" id="pro-clinical-details" ${hasAnyPro ? "open" : "open"}>
      <summary class="pro-clinical-summary">
        <div>
          <span class="warmup-tag">6. AY ARA KONTROL &amp; RTS FİNAL LABORATUVAR PANELİ · ${CLINICAL_PROFILE.weightKg} KG BAZLI</span>
          <h2>6. Ay &amp; RTS Pro Klinik Testleri (İzokinetik &amp; Force Plate)</h2>
        </div>
        <div class="pro-summary-pills">
          <span class="lsi-pill ${q60b.cls}">${cm.iso60QuadLsi !== null ? `Iso60 Q-LSI %${cm.iso60QuadLsi.toFixed(1)}` : "İzokinetik Bekleniyor"}</span>
          <span class="chevron">${icon("chevron")}</span>
        </div>
      </summary>
      <div class="pro-clinical-body">
        <p class="small">Smart Dropdown menülerinden klinik ölçüm değerlerini seç (veya Özel... ile tam ondalık gir). LSI %, ${CLINICAL_PROFILE.weightKg} kg üzerinden rölatif tork (Nm/kg) ve H/Q oranı otomatik hesaplanır.</p>

        <div class="pro-test-grid">
          <!-- 1. Isokinetic 60 & 180 Quad -->
          <div class="pro-test-box">
            <h3>İzokinetik Kuadriseps (60°/sn &amp; 180°/sn)</h3>
            <p class="pro-target-hint">Hedef: 6. Ay LSI &gt;= %85 &amp; &gt;= 2.5 Nm/kg · RTS LSI &gt;= %90–95 &amp; &gt;= 3.0 Nm/kg</p>
            <div class="pro-limb-pair-block">
              <span class="pro-sub-label">60°/sn Tepe Torku (Nm)</span>
              <div class="pro-limb-row">
                <span class="lsi-limb-tag is-op">Sağ (Ameliyatlı)</span>
                ${renderClinicalSelectControl("iso60QuadR", ct.iso60QuadR, CLINICAL_PRESETS.iso60Quad, "Nm", "İzokinetik 60 derece kuadriseps sağ tepe torku", "data-clin-field")}
              </div>
              <div class="pro-limb-row">
                <span class="lsi-limb-tag is-healthy">Sol (Sağlam)</span>
                ${renderClinicalSelectControl("iso60QuadL", ct.iso60QuadL, CLINICAL_PRESETS.iso60Quad, "Nm", "İzokinetik 60 derece kuadriseps sol tepe torku", "data-clin-field")}
              </div>
              <div class="pro-badges-row">
                <span class="lsi-pill ${q60b.cls}">${esc(q60b.text)}</span>
                <span class="lsi-pill ${q60rel.cls}">${esc(q60rel.text)}</span>
              </div>
            </div>
            <div class="pro-limb-pair-block">
              <span class="pro-sub-label">180°/sn Tepe Torku (Nm)</span>
              <div class="pro-limb-row">
                <span class="lsi-limb-tag is-op">Sağ (Ameliyatlı)</span>
                ${renderClinicalSelectControl("iso180QuadR", ct.iso180QuadR, CLINICAL_PRESETS.iso180Quad, "Nm", "İzokinetik 180 derece kuadriseps sağ tepe torku", "data-clin-field")}
              </div>
              <div class="pro-limb-row">
                <span class="lsi-limb-tag is-healthy">Sol (Sağlam)</span>
                ${renderClinicalSelectControl("iso180QuadL", ct.iso180QuadL, CLINICAL_PRESETS.iso180Quad, "Nm", "İzokinetik 180 derece kuadriseps sol tepe torku", "data-clin-field")}
              </div>
              <div class="pro-badges-row">
                <span class="lsi-pill ${q180b.cls}">${esc(q180b.text)}</span>
                <span class="lsi-pill ${q180rel.cls}">${esc(q180rel.text)}</span>
              </div>
            </div>
          </div>

          <!-- 2. Hamstring & H/Q Ratio -->
          <div class="pro-test-box">
            <h3>İzokinetik Hamstring &amp; H/Q Oranı</h3>
            <p class="pro-target-hint">Hedef: LSI &gt;= %90 · H/Q Oranı &gt;= 0.55 (6. Ay) · &gt;= 0.60 (RTS)</p>
            <div class="pro-limb-pair-block">
              <span class="pro-sub-label">60°/sn Hamstring Torku (Nm)</span>
              <div class="pro-limb-row">
                <span class="lsi-limb-tag is-op">Sağ (Ameliyatlı)</span>
                ${renderClinicalSelectControl("iso60HamR", ct.iso60HamR, CLINICAL_PRESETS.iso60Ham, "Nm", "İzokinetik 60 derece hamstring sağ tepe torku", "data-clin-field")}
              </div>
              <div class="pro-limb-row">
                <span class="lsi-limb-tag is-healthy">Sol (Sağlam)</span>
                ${renderClinicalSelectControl("iso60HamL", ct.iso60HamL, CLINICAL_PRESETS.iso60Ham, "Nm", "İzokinetik 60 derece hamstring sol tepe torku", "data-clin-field")}
              </div>
              <div class="pro-badges-row">
                <span class="lsi-pill ${h60b.cls}">${esc(h60b.text)}</span>
                <span class="lsi-pill ${hq60b.cls}">${esc(hq60b.text)}</span>
              </div>
            </div>
            <div class="pro-limb-pair-block">
              <span class="pro-sub-label">180°/sn Hamstring Torku (Nm)</span>
              <div class="pro-limb-row">
                <span class="lsi-limb-tag is-op">Sağ (Ameliyatlı)</span>
                ${renderClinicalSelectControl("iso180HamR", ct.iso180HamR, CLINICAL_PRESETS.iso180Ham, "Nm", "İzokinetik 180 derece hamstring sağ tepe torku", "data-clin-field")}
              </div>
              <div class="pro-limb-row">
                <span class="lsi-limb-tag is-healthy">Sol (Sağlam)</span>
                ${renderClinicalSelectControl("iso180HamL", ct.iso180HamL, CLINICAL_PRESETS.iso180Ham, "Nm", "İzokinetik 180 derece hamstring sol tepe torku", "data-clin-field")}
              </div>
              <div class="pro-badges-row">
                <span class="lsi-pill ${h180b.cls}">${esc(h180b.text)}</span>
                <span class="lsi-pill ${hq180b.cls}">${esc(hq180b.text)}</span>
              </div>
            </div>
          </div>

          <!-- 3. Vertical Power & Reactivity (Force Plate) -->
          <div class="pro-test-box">
            <h3>Dikey Güç &amp; Reaktiflik (Force Plate)</h3>
            <p class="pro-target-hint">Hedef: SL-CMJ &amp; Tek Bacak Drop Jump RSI LSI &gt;= %90</p>
            <div class="pro-limb-pair-block">
              <span class="pro-sub-label">Tek Bacak Dikey Sıçrama (SL-CMJ · cm)</span>
              <div class="pro-limb-row">
                <span class="lsi-limb-tag is-op">Sağ (Ameliyatlı)</span>
                ${renderClinicalSelectControl("slCmjR", ct.slCmjR, CLINICAL_PRESETS.slCmj, "cm", "Tek bacak dikey sıçrama SL-CMJ sağ cm", "data-clin-field")}
              </div>
              <div class="pro-limb-row">
                <span class="lsi-limb-tag is-healthy">Sol (Sağlam)</span>
                ${renderClinicalSelectControl("slCmjL", ct.slCmjL, CLINICAL_PRESETS.slCmj, "cm", "Tek bacak dikey sıçrama SL-CMJ sol cm", "data-clin-field")}
              </div>
              <div class="pro-badges-row">
                <span class="lsi-pill ${cmjb.cls}">${esc(cmjb.text)}</span>
              </div>
            </div>
            <div class="pro-limb-pair-block">
              <span class="pro-sub-label">Tek Bacak Drop Jump RSI</span>
              <div class="pro-limb-row">
                <span class="lsi-limb-tag is-op">Sağ (Ameliyatlı)</span>
                ${renderClinicalSelectControl("djRsiR", ct.djRsiR, CLINICAL_PRESETS.djRsi, "RSI", "Tek bacak drop jump RSI sağ", "data-clin-field")}
              </div>
              <div class="pro-limb-row">
                <span class="lsi-limb-tag is-healthy">Sol (Sağlam)</span>
                ${renderClinicalSelectControl("djRsiL", ct.djRsiL, CLINICAL_PRESETS.djRsi, "RSI", "Tek bacak drop jump RSI sol", "data-clin-field")}
              </div>
              <div class="pro-badges-row">
                <span class="lsi-pill ${rsib.cls}">${esc(rsib.text)}</span>
              </div>
            </div>
          </div>

          <!-- 4. Horizontal Hop Battery & Joint/ROM Confirmation -->
          <div class="pro-test-box">
            <h3>Yatay Hop Bataryası &amp; Eklem / ROM Teyidi</h3>
            <p class="pro-target-hint">Hedef: Tüm Hop LSI &gt;= %90 · Tam ROM Simetrisi · Sıfır Şişlik</p>
            <div class="pro-hop-list">
              ${[
                { key: "singleHopLsi", label: "Single Hop LSI (%)" },
                { key: "tripleHopLsi", label: "Triple Hop LSI (%)" },
                { key: "crossoverHopLsi", label: "Crossover Hop LSI (%)" },
              ]
                .map((h) => {
                  const hb = hopBadge(ct[h.key]);
                  return `
                    <div class="pro-hop-row">
                      <span>${esc(h.label)}</span>
                      ${renderClinicalSelectControl(h.key, ct[h.key], CLINICAL_PRESETS.hopLsi, "%", h.label, "data-clin-field")}
                      <span class="lsi-pill ${hb.cls}">${ct[h.key] ? `%${esc(ct[h.key])}` : "—"}</span>
                    </div>
                  `;
                })
                .join("")}
            </div>
            <div class="pro-rom-list">
              ${romGroups
                .map(
                  (g) => `
                  <div class="pro-rom-row">
                    <span>${esc(g.label)}</span>
                    <div class="tissue-chips" role="group" aria-label="${esc(g.label)}">
                      ${g.opts
                        .map((o) => {
                          const active = ct[g.field] === o.val;
                          const cls = active
                            ? o.ok
                              ? "is-active-ok"
                              : "is-active-alert"
                            : "";
                          return `<button type="button" class="tissue-chip ${cls}" data-clin-enum="${g.field}" data-val="${o.val}" aria-pressed="${active}">${esc(o.label)}</button>`;
                        })
                        .join("")}
                    </div>
                  </div>
                `,
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    </details>
  `;
}

function renderPromsGuardrailOnly() {
  const wrap = $("proms-guardrail-slot");
  if (!wrap) return;
  const cm = getUnifiedClinicalMetrics();
  const rsiScore = cm.aclRsi.total;
  const nineMonthsMet = isNineMonthsPostOp(new Date());
  const quadBelow90 = cm.quadLsi === null || cm.quadLsi < 90;
  const showGuardrail =
    rsiScore !== null && rsiScore >= 75 && (quadBelow90 || !nineMonthsMet);
  wrap.hidden = !showGuardrail;
  wrap.innerHTML = showGuardrail
    ? `<div class="proms-guardrail-banner" role="note">${icon("alert")}<span><strong>Aşırı Özgüven Korkuluğu:</strong> Zihinsel hazırlık biyolojik/fiziksel eşiklerin önünde — kararları hisle değil objektif testlerle ver.</span></div>`
    : "";
}

function renderPromsCard() {
  const host = $("proms-card");
  if (!host) return;
  const cm = getUnifiedClinicalMetrics();
  const proms = data.proms || {};
  const items = proms.items || {};
  const rsi = cm.aclRsi;
  const ikdcVal = cm.ikdc;

  const rsiBadgeCls =
    rsi.total === null
      ? "lsi-empty"
      : rsi.total >= 80
        ? "lsi-high"
        : rsi.total >= 75
          ? "lsi-mid"
          : "lsi-warn";
  const ikdcBadge =
    ikdcVal === null
      ? { text: "IKDC-SKF girilmedi", cls: "lsi-empty" }
      : ikdcVal >= 85
        ? { text: `${ikdcVal}/100 · RTS >= 85 ✓`, cls: "lsi-high" }
        : ikdcVal >= 70
          ? { text: `${ikdcVal}/100 · 6. Ay >= 70 ✓`, cls: "lsi-mid" }
          : ikdcVal >= 64
            ? { text: `${ikdcVal}/100 · Koşu >= 64 ✓`, cls: "lsi-warn" }
            : { text: `${ikdcVal}/100 · < 64`, cls: "lsi-low" };

  const lowText = rsi.lowItems.length
    ? rsi.lowItems.map((x) => `${x.code}=${x.val}`).join(", ")
    : "Tüm maddeler >= 8";

  host.innerHTML = `
    <div class="section-line">
      <h2>Psikolojik &amp; Subjektif Takip — PROMs (ACL-RSI &amp; IKDC-SKF)</h2>
      <span>Ölçüm: ${esc(proms.date || "2027-01-01")} · Sonraki Hedef: ${esc(proms.nextDate || "2027-02-01")} (Ayda 1)</span>
    </div>
    <div id="proms-guardrail-slot"></div>
    <div class="proms-kpi-grid">
      <div class="proms-kpi-box is-primary-kpi">
        <span class="proms-kpi-label">ACL-RSI TOPLAM SKOR</span>
        <strong class="proms-kpi-score">${rsi.total !== null ? `${rsi.total.toFixed(1)} <small>/ 100</small>` : "—"}</strong>
        <span class="lsi-pill ${rsiBadgeCls}">${rsi.total !== null ? (rsi.total >= 80 ? "RTC >= 80 Bandı ✓" : rsi.total >= 75 ? "RTT >= 75 Bandı ✓" : "Gelişiyor") : "12 Madde Seç"}</span>
      </div>
      ${ACLRSI_SUBSCALES.map((sub) => {
        const val = rsi.subscales[sub.id];
        return `
          <div class="proms-kpi-box">
            <span class="proms-kpi-label">${esc(sub.label)} <small>(${esc(sub.codeLabel)})</small></span>
            <strong class="proms-kpi-sub">${val !== null ? val.toFixed(1) : "—"}</strong>
            <small class="proms-sub-note">${sub.id === "emotion" ? `Odak: ${esc(lowText)}` : "Alt boyut (/100)"}</small>
          </div>
        `;
      }).join("")}
      <div class="proms-kpi-box">
        <span class="proms-kpi-label">IKDC-SKF (/100)</span>
        <div class="proms-ikdc-control">
          ${renderClinicalSelectControl("proms_ikdc", proms.ikdc, CLINICAL_PRESETS.ikdc, "/100", "IKDC-SKF subjektif diz fonksiyon skoru", "data-prom-ikdc")}
        </div>
        <span class="lsi-pill ${ikdcBadge.cls}">${esc(ikdcBadge.text)}</span>
      </div>
    </div>
    <p class="small proms-thresholds-line">
      <strong>Klinik Eşikler:</strong> IKDC Koşu Konforu <b>&gt;= 64</b> · 6. Ay Faz 3B <b>IKDC &gt;= 70</b> · Faz 4A RTT <b>ACL-RSI &gt;= 75</b> · Faz 4B RTC <b>ACL-RSI &gt;= 80 &amp; IKDC &gt;= 85</b> · Odak Maddeler: <b>${esc(lowText)}</b>
    </p>
    <details class="aclrsi-details">
      <summary class="aclrsi-summary">
        <span>ACL-RSI 12 Maddeyi Güncelle (0–10 Smart Dropdown · Ayda 1 Ölçüm)</span>
        <span class="chevron">${icon("chevron")}</span>
      </summary>
      <div class="aclrsi-body">
        <div class="aclrsi-dates-row">
          <label>Ölçüm Tarihi<input type="date" data-prom-date="date" value="${esc(proms.date || "2027-01-01")}" /></label>
          <label>Sonraki Ölçüm Hedefi<input type="date" data-prom-date="nextDate" value="${esc(proms.nextDate || "2027-02-01")}" /></label>
        </div>
        <div class="aclrsi-items-grid">
          ${ACLRSI_ITEMS.map((it) => {
            const cur = items[it.id] ?? "";
            const isLow = cur !== "" && Number(cur) <= 7;
            return `
              <div class="aclrsi-item-row ${isLow ? "is-low-item" : ""}">
                <div class="aclrsi-item-text">
                  <span class="aclrsi-code">${esc(it.code)} · ${esc(it.subscale)}</span>
                  <strong>${esc(it.question)}</strong>
                </div>
                <select class="set-select aclrsi-select" data-aclrsi-item="${it.id}" aria-label="${esc(it.code)} ${esc(it.question)}">
                  <option value="">—</option>
                  ${Array.from({ length: 11 }, (_, v) => {
                    const sv = String(v);
                    const lbl =
                      v === 10
                        ? "10 (Tam Güven)"
                        : v === 0
                          ? "0 (Yüksek Kaygı)"
                          : sv;
                    return `<option value="${sv}" ${cur === sv ? "selected" : ""}>${esc(lbl)}</option>`;
                  }).join("")}
                </select>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </details>
  `;
  renderPromsGuardrailOnly();
}

function renderProgram() {
  const stage = getStageForWeek(ui.week);
  const subPhase = getSubPhaseForWeek(ui.week, data.criteria);
  const selPostOp = postOp(ui.week);
  const todayPostOp = postOpWeekForDate(new Date());
  const todayProg = programWeekForDate(new Date(), data.startDate);
  const phase3bUnlocked = !!data.criteria?.iso_6m_lsi85;

  renderClinicalProfileBanner();

  $("program-days").innerHTML =
    '<div class="program-grid">' +
    DAYS.map(
      (d, i) =>
        `<section class="program-day"><div class="section-line"><span class="eyebrow">0${i + 1} / ${d.day.toLocaleUpperCase("tr")} (${d.code} · SALON)</span><span>${d.duration}</span></div><h2>${d.title}</h2><p>${esc(getDayFocus(ui.week, i))}</p><ol>${prescription(
          data,
          ui.week,
          i,
        )
          .map((r) => {
            const ex = EXERCISES[r.id];
            const unit = ex.unitLabel || "";
            const range =
              r.lo === r.hi
                ? `${r.lo}${unit ? " " + unit : ""}`
                : `${r.lo}-${r.hi}`;
            return `<li><span><strong>${esc(ex.short)}</strong><small class="prog-tr">${esc(ex.trHint)}</small></span><b>${r.target} × ${range} · ${esc(r.rir)}</b></li>`;
          })
          .join(
            "",
          )}</ol><button class="text-button" data-open-day="${i}">Bu salon antrenmanını aç ↗</button></section>`,
    ).join("") +
    "</div>";

  if ($("program-running-guide")) {
    $("program-running-guide").innerHTML = `
      <div class="section-line">
        <h2>${esc(RUNNING_PROTOCOL.title)}</h2>
        <span>Seviye 5 Tamam · Faz 3A Vitesi Aktif (%1 Eğim)</span>
      </div>
      <p>${esc(RUNNING_PROTOCOL.subtitle)}</p>
      <div class="run-level-grid">
        ${RUNNING_PROTOCOL.levels
          .map((lvl) => {
            const passed = !!data.criteria?.[lvl.criterionId];
            const isFaz3A = lvl.phase === "3A";
            return `
              <article class="run-level-card ${passed ? "is-selected" : ""} ${isFaz3A ? "is-phase-3a" : ""}">
                <div class="run-level-head">
                  <strong>${esc(lvl.name)}</strong>
                  ${
                    passed
                      ? '<span class="target-tag">Tamamlandı ✓</span>'
                      : isFaz3A
                        ? '<span class="target-tag is-active-tag">Faz 3A</span>'
                        : ""
                  }
                </div>
                <div class="run-level-specs">
                  <div class="run-spec"><span>Koşu</span><b>${esc(lvl.jog)}</b></div>
                  <div class="run-spec"><span>Yürüyüş</span><b>${esc(lvl.walk)}</b></div>
                  <div class="run-spec"><span>Tur / Set</span><b>${esc(lvl.rounds)}</b></div>
                  <div class="run-spec"><span>Eğim</span><b>${esc(lvl.incline)}</b></div>
                </div>
                <p class="run-level-total">${esc(lvl.total)}</p>
              </article>
            `;
          })
          .join("")}
      </div>
      <ul class="run-rules">
        ${RUNNING_PROTOCOL.rules.map((r) => `<li>${esc(r)}</li>`).join("")}
      </ul>
    `;
  }

  if ($("program-outdoor-drills")) {
    const s = session();
    $("program-outdoor-drills").innerHTML = `
      <div class="section-line">
        <h2>${esc(OUTDOOR_DRILLS_PROTOCOL.title)}</h2>
        <span>Salondan Bağımsız · Seçili Gün İçin İşaretlenebilir</span>
      </div>
      <p>${esc(OUTDOOR_DRILLS_PROTOCOL.subtitle)}</p>
      <div class="outdoor-split-grid">
        <article class="subphase-box is-active">
          <div class="subphase-head">
            <span class="phase-pill is-active">${esc(OUTDOOR_DRILLS_PROTOCOL.phase3a.badge)}</span>
            <h3>${esc(OUTDOOR_DRILLS_PROTOCOL.phase3a.title)}</h3>
          </div>
          <div class="criteria-list">
            ${OUTDOOR_DRILLS_PROTOCOL.phase3a.items
              .map((it) => {
                const checked = !!s[it.id];
                return `
                  <label class="criterion-row ${checked ? "is-checked" : ""}">
                    <input type="checkbox" data-early-s3-item="${it.id}" ${checked ? "checked" : ""} />
                    <div>
                      <div class="criterion-title-line">
                        <strong>${esc(it.name)}</strong>
                        <span class="target-tag">${esc(it.prescription)}</span>
                      </div>
                      <small>${esc(it.detail)}</small>
                    </div>
                  </label>
                `;
              })
              .join("")}
          </div>
        </article>
        <article class="subphase-box ${phase3bUnlocked ? "is-active" : "is-locked"}">
          <div class="subphase-head">
            <span class="phase-pill ${phase3bUnlocked ? "is-active" : "is-locked"}">${
              phase3bUnlocked
                ? "FAZ 3B — KİLİT AÇILDI ✓"
                : esc(OUTDOOR_DRILLS_PROTOCOL.phase3b.badge)
            }</span>
            <h3>${esc(OUTDOOR_DRILLS_PROTOCOL.phase3b.title)}</h3>
          </div>
          ${
            !phase3bUnlocked
              ? `<p class="phase-lock-banner"><strong>Kilit Açma Şartı:</strong> ${esc(OUTDOOR_DRILLS_PROTOCOL.phase3b.unlockNote)}</p>`
              : ""
          }
          <div class="criteria-list">
            ${OUTDOOR_DRILLS_PROTOCOL.phase3b.items
              .map((it) => {
                const checked = !!s[it.id];
                return `
                  <label class="criterion-row ${checked ? "is-checked" : ""} ${!phase3bUnlocked ? "is-locked-row" : ""}">
                    <input type="checkbox" data-early-s3-item="${it.id}" ${checked ? "checked" : ""} ${!phase3bUnlocked ? "disabled" : ""} />
                    <div>
                      <div class="criterion-title-line">
                        <strong>${esc(it.name)}</strong>
                        <span class="target-tag">${esc(it.prescription)}</span>
                      </div>
                      <small>${esc(it.detail)}</small>
                    </div>
                  </label>
                `;
              })
              .join("")}
          </div>
        </article>
      </div>
    `;
  }

  if ($("lsi-clinical-card")) {
    $("lsi-clinical-card").innerHTML = `
      <div class="section-line">
        <h2>Salon 8–10RM LSI Kuvvet Simetrisi &amp; Aktif Kısıtlamalar</h2>
        <span>Epley 1RM: kg × (1 + tekrar / 30) · LSI: (Sağ / Sol) × 100</span>
      </div>
      <p class="small">Salon 8–10RM Ön Test Hesaplayıcı: Üst satıra <strong>Sağ (Ameliyatlı)</strong>, alt satıra <strong>Sol (Sağlam)</strong> bacak değerlerini girerek güncel kuvvet simetrini takip et.</p>
      <div class="lsi-table lsi-stacked-table" role="group" aria-label="Salon 8-10RM LSI Ön Test Hesaplayıcı">
        ${LSI_TEST_EXERCISES.map((ex) => {
          const rec = data.lsiTests?.[ex.id] || {};
          const { r1, l1, lsi } = calcLsiMetrics(rec);
          const b = lsiBadge(lsi);
          return `
            <div class="lsi-row lsi-row-stacked">
              <div class="lsi-ex-name">
                <strong>${esc(ex.name)}</strong>
                <small>${esc(ex.muscle)}</small>
                ${
                  ex.clinicalNote
                    ? `<p class="lsi-clinical-subnote">${esc(ex.clinicalNote)}</p>`
                    : ""
                }
              </div>
              <div class="lsi-limbs-stack">
                <div class="lsi-limb-line">
                  <span class="lsi-limb-tag is-op">Sağ (Ameliyatlı)</span>
                  <div class="lsi-pair">
                    <input type="number" inputmode="decimal" min="0" step="any" data-lsi-ex="${ex.id}" data-lsi-field="rKg" value="${esc(rec.rKg || "")}" placeholder="kg" aria-label="${esc(ex.name)} sağ ameliyatlı bacak ağırlık (kg)" />
                    <span>×</span>
                    <input type="number" inputmode="numeric" min="0" step="1" data-lsi-ex="${ex.id}" data-lsi-field="rReps" value="${esc(rec.rReps || "")}" placeholder="tekrar" aria-label="${esc(ex.name)} sağ ameliyatlı bacak tekrar" />
                  </div>
                </div>
                <div class="lsi-limb-line">
                  <span class="lsi-limb-tag is-healthy">Sol (Sağlam)</span>
                  <div class="lsi-pair">
                    <input type="number" inputmode="decimal" min="0" step="any" data-lsi-ex="${ex.id}" data-lsi-field="lKg" value="${esc(rec.lKg || "")}" placeholder="kg" aria-label="${esc(ex.name)} sol sağlam bacak ağırlık (kg)" />
                    <span>×</span>
                    <input type="number" inputmode="numeric" min="0" step="1" data-lsi-ex="${ex.id}" data-lsi-field="lReps" value="${esc(rec.lReps || "")}" placeholder="tekrar" aria-label="${esc(ex.name)} sol sağlam bacak tekrar" />
                  </div>
                </div>
              </div>
              <div class="lsi-output">
                <small>Sağ 1RM: <b data-lsi-r1="${ex.id}">${r1 ? `${r1.toFixed(1)} kg` : "—"}</b> · Sol 1RM: <b data-lsi-l1="${ex.id}">${l1 ? `${l1.toFixed(1)} kg` : "—"}</b></small>
                <span class="lsi-pill ${b.cls}" data-lsi-result="${ex.id}">${esc(b.text)}</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>
      <p id="lsi-avg-summary" class="lsi-avg-line"></p>
      <div class="lsi-warning-note" role="note">
        <strong>Klinik Uyarı:</strong> Salonda makine ağırlıklarıyla H/Q oranı hesaplanmaz, sadece Sağ/Sol LSI kıyaslanır. H/Q tork oranı ve Nm/kg değerleri aşağıdaki 6. Ay &amp; RTS Pro Klinik Testleri panelinde izokinetik ölçümle takip edilir.
      </div>
      <div class="clinical-grid">
        <div class="clinical-milestones-box">
          <h3>Klinik Kilit Kapıları (6. Ay Faz 3B · 8. Ay RTT · &gt;= 9. Ay RTC)</h3>
          <div class="criteria-list">
            ${CLINICAL_MILESTONES.map((m) => {
              const checked = !!data.criteria?.[m.id];
              return `
                <label class="criterion-row ${checked ? "is-checked" : ""}">
                  <input type="checkbox" data-criterion="${m.id}" ${checked ? "checked" : ""} />
                  <div>
                    <div class="criterion-title-line">
                      <strong>${esc(m.title)}</strong>
                      <span class="target-tag">${esc(m.target)}</span>
                    </div>
                    <small>${esc(m.desc)}</small>
                  </div>
                </label>
              `;
            }).join("")}
          </div>
        </div>
        <div class="restrictions-box">
          <h3>Aktif Kısıtlamalar (Yasaklı Hareketler)</h3>
          <ul class="restrictions-list">
            ${ACTIVE_RESTRICTIONS.map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
    updateLsiResultsOnly();
  }

  renderProClinicalCard();
  renderPromsCard();

  if ($("return-ramp-card")) {
    $("return-ramp-card").innerHTML = `
      <div class="section-line">
        <h2>${esc(RETURN_RAMP_NOTE.title)} &amp; Sınav Haftası Sigorta Modu</h2>
        <span>${esc(RETURN_RAMP_NOTE.tag)}</span>
      </div>
      <div class="ramp-banner" role="note">
        <strong>Dönüş Rampa Haftası:</strong> ${esc(RETURN_RAMP_NOTE.text)}
      </div>
      <div class="maint-blocks-grid">
        ${EXAM_MAINTENANCE_PROTOCOL.blocks
          .map(
            (block) => `
            <div class="maint-block">
              <h3>${esc(block.title)}</h3>
              <ul class="subphase-tracks">
                ${block.items
                  .map(
                    (it) =>
                      `<li><strong>${esc(it.name)} (${esc(it.prescription)}):</strong> ${esc(it.detail)}</li>`,
                  )
                  .join("")}
              </ul>
            </div>
          `,
          )
          .join("")}
      </div>
      <p class="small">Yoğun sınav dönemlerinde Antrenman sekmesindeki <strong>"Sınav / Evde Bakım"</strong> düğmesini açarak ilgili günü "Atlandı" yerine <strong>Evde Bakım</strong> olarak kaydedebilirsin.</p>
    `;
  }

  $("adaptation-context").textContent =
    `Program ${ui.week}. hafta (Post-Op ${selPostOp}. hafta · ${subPhase ? subPhase.shortLabel : `${stage.stage}. Aşama`}) · ${DAYS[ui.day].day}. Seçili hafta ve günün otoregülasyon ayarları.`;
  if ($("surgery-date-note")) {
    $("surgery-date-note").textContent =
      `Bugün: Post-Op ${todayPostOp}. Hafta · Seçili hafta: Post-Op ${selPostOp}. Hafta · 17 Ara 2026 = Post-Op 20. Hf · Mart 2027 = Post-Op ~32. Hf / 8. Ay`;
  }
  $("start-date").value = data.startDate || "";
  $("start-date-note").textContent =
    `Bugün: Program ${todayProg}. Hafta · 1. hafta: ${weekRange(1)} · Seçili (${ui.week}. hf): ${weekRange(ui.week)} · Mart 2027 = Program 20. Hafta`;
  $("ready-wrap").hidden = false;
  $("ready").checked = !!data.weeks[ui.week];
  $("physio-wrap").hidden = false;
  $("physio").checked = !!session().physio;
  $("reduce").checked = !!session().reduce;

  const renderCriterionRow = (c, locked = false) => {
    const checked = !!data.criteria?.[c.id];
    return `
      <label class="criterion-row ${checked ? "is-checked" : ""} ${locked ? "is-locked-row" : ""}">
        <input type="checkbox" data-criterion="${c.id}" ${checked ? "checked" : ""} />
        <div>
          <div class="criterion-title-line">
            <strong>${esc(c.name)}</strong>
            <span class="target-tag">${esc(c.target)}</span>
          </div>
          <small>${esc(c.desc)}</small>
        </div>
      </label>
    `;
  };

  $("stage-roadmap").innerHTML = `
    <div class="section-line">
      <h2>4 Aşamalı Sahaya Dönüş (Return to Performance) Periyodizasyonu &amp; Geçiş Kriterleri</h2>
      <span>Aktif: ${stage.stage}. Aşama${subPhase ? ` (${subPhase.shortLabel})` : ""} · Program ${ui.week}. Hf / Post-Op ${selPostOp}. Hf</span>
    </div>
    <div class="stages-grid">
      ${STAGES.map((st) => {
        const isCurrent = st.stage === stage.stage;
        const doneCount = st.criteria.filter(
          (c) => data.criteria?.[c.id],
        ).length;
        const hasSubPhases = Array.isArray(st.subPhases);
        return `
          <article class="stage-card ${isCurrent ? "is-active-stage" : ""} ${hasSubPhases ? "is-wide-stage" : ""}">
            <header class="stage-card-head">
              <div>
                <span class="eyebrow">${st.stage}. AŞAMA · ${esc(st.programRange || `Program ${st.minWeek}–${st.maxWeek}. Hafta`)} · ${esc(st.postOpRange)}</span>
                <h3>${esc(st.title)}</h3>
              </div>
              <span class="stage-score">${doneCount}/${st.criteria.length} Kriter</span>
            </header>
            <p class="stage-goal">${esc(st.goal)}</p>
            <p class="stage-next"><strong>Geçiş Kuralı:</strong> ${esc(st.nextMilestone)}</p>
            ${
              hasSubPhases
                ? `<div class="subphases-grid">
                    ${st.subPhases
                      .map((sp) => {
                        const isLocked =
                          sp.status === "locked" &&
                          !data.criteria?.[sp.unlockCriterionId];
                        const spDone = sp.criteria.filter(
                          (c) => data.criteria?.[c.id],
                        ).length;
                        return `
                          <div class="subphase-box ${isLocked ? "is-locked" : "is-active"}">
                            <div class="subphase-head">
                              <div class="subphase-pills">
                                <span class="phase-pill ${isLocked ? "is-locked" : "is-active"}">${
                                  sp.status === "locked" && !isLocked
                                    ? esc(sp.unlockedBadge || `FAZ ${sp.code} — KİLİT AÇILDI ✓`)
                                    : esc(sp.badge)
                                }</span>
                                <span class="stage-score">${spDone}/${sp.criteria.length}</span>
                              </div>
                              <small class="subphase-window">${esc(sp.window)}</small>
                            </div>
                            <p class="subphase-summary">${esc(sp.summary)}</p>
                            ${
                              sp.unlockNote
                                ? `<p class="phase-lock-banner"><strong>Kilit Açma Notu:</strong> ${esc(sp.unlockNote)}</p>`
                                : ""
                            }
                            <ul class="subphase-tracks">
                              ${sp.tracks
                                .map(
                                  (tr) =>
                                    `<li><strong>${esc(tr.label)}:</strong> ${esc(tr.detail)}</li>`,
                                )
                                .join("")}
                            </ul>
                            <div class="criteria-list">
                              ${sp.criteria
                                .map((c) =>
                                  renderCriterionRow(
                                    c,
                                    isLocked && c.id !== sp.unlockCriterionId,
                                  ),
                                )
                                .join("")}
                            </div>
                          </div>
                        `;
                      })
                      .join("")}
                  </div>`
                : `<div class="stage-criteria-box">
                    <h4>${esc(st.criteriaTitle)}</h4>
                    <p class="small">${esc(st.criteriaNote)}</p>
                    <div class="criteria-list">
                      ${st.criteria.map((c) => renderCriterionRow(c)).join("")}
                    </div>
                  </div>`
            }
          </article>
        `;
      }).join("")}
    </div>
  `;

  $("program-rules").innerHTML = `
    <div class="program-rule">
      <span>01</span>
      <div>
        <h3>Güray Aydın Hipertrofi Max &amp; RIR / Failure Yoğunluk Yönetimi</h3>
        <p>Programdaki tüm setler çalışma setleridir; her ana hareketten önce kası yormadan eklemi hedef ağırlığa hazırlayan en az 2 kademeli ısınma seti zorunludur. Çok eklemli ağır bileşik hareketlerde form bozulmasını önlemek için setler <strong>RIR 1-2</strong> noktasında kesilir. Makineli/ikincil üst gövde hareketlerinde <strong>Failure</strong> (tam tükeniş), eklem riski taşımayan izole omuz/arka omuz hareketlerinde <strong>Beyond Failure</strong> (yarım tekrarlar) uygulanır. Alt gövde ACL hareketlerinde dinamik diz valgusunu önlemek için kesinlikle <strong>RIR 1-2</strong> (teknik tükeniş) korunur.</p>
      </div>
    </div>
    <div class="program-rule">
      <span>02</span>
      <div>
        <h3>Salon vs. Dışarıda Ayrımı, Hamstring Otogrefti &amp; Aktif Kısıtlamalar</h3>
        <p>Tek bacak hareketlerde (Leg Press, Leg Extension, Leg Curl, Kalf) her zaman <strong>önce ameliyatlı sağ bacakla</strong> girilir, sol bacak sağın çıkardığı kilo ve tekrarda kesilir. Salon kuvvet bloğu tamamen salon uyumlu makine ve serbest ağırlıklarla (+ opsiyonel yüksek eğimli koşu bandı yürüyüşü/geri yürüyüş) yapılır; çok yönlü koşular ve FIFA 15×12m topla driller <strong>Dışarıda / Saha Drilleri</strong> kartında bağımsız işaretlenir. <strong>Adductor makinesi, kontrolsüz kayma/rotasyon (buz pateni vb.), topun üstüne basıp ezme ve Faz 3B öncesi 90°–120° keskin kesmeler / sert şut kesinlikle yasaktır.</strong></p>
      </div>
    </div>
    <div class="program-rule">
      <span>03</span>
      <div>
        <h3>Beslenme, Takviye &amp; Eklem Homeostazı (Otoregülasyon)</h3>
        <p>Günlük sabit <strong>5 gram kreatin monohidrat</strong>, antrenman içi/sonrası <strong>elektrolit</strong>, akşam <strong>200 mg magnezyum</strong>, kıkırdak sinovyal sıvı difüzyonu için <strong>3,5–4 litre su</strong> ve kas protein sentezi için <strong>~170–210g protein</strong> (1.8–2.2 g/kg) hedeflenir. Alt vücut veya koşu bandı seansı sonrası dizde 24 saati aşan şişlik (efüzyon) veya sabah sertliği oluşursa sonraki seansta alt vücut ağırlıkları <strong>%10–15</strong> düşürülür ve koşuda bir önceki basamağa dönülür.</p>
      </div>
    </div>
  `;
}

function renderHistory() {
  renderWeekSelectors();
  const fieldIds = [
    ...OUTDOOR_DRILLS_PROTOCOL.items.map((it) => it.id),
    "early_s3_footwork",
    "early_s3_pogo",
    "early_s3_wall_pass",
  ];
  const hasContent = (s) =>
    recorded(s).length ||
    s.note ||
    s.next ||
    s.skipped ||
    isMaintenanceSession(s) ||
    s.date ||
    s.bike ||
    s.runLevel ||
    fieldIds.some((fid) => s[fid]);
  const all = Object.entries(data.sessions).filter(([, s]) => hasContent(s)),
    done = all.flatMap(([, s]) => recorded(s)).filter(([, e]) => e.done),
    volume = done.reduce((n, [ek, e]) => {
      const id = ek.replace(/-\d+$/, "");
      return !countsTowardVolume(id)
        ? n
        : n + Number(e.kg || 0) * Number(e.reps || 0);
    }, 0),
    maintenanceDays = all.filter(([, s]) => isMaintenanceSession(s)).length,
    skippedDays = all.filter(
      ([, s]) => s.skipped && !isMaintenanceSession(s),
    ).length;
  $("history-stats").innerHTML =
    `<div><strong>${all.length}</strong><span>kayıtlı seans</span></div><div><strong>${done.length}</strong><span>tamamlanan set</span></div><div><strong>${volume.toLocaleString("tr-TR")}</strong><span>kg · toplam hacim (kg × tekrar)</span></div>` +
    (maintenanceDays
      ? `<div><strong>${maintenanceDays}</strong><span>evde bakım günü</span></div>`
      : "") +
    (skippedDays
      ? `<div><strong>${skippedDays}</strong><span>spora gitmediğim gün</span></div>`
      : "");

  const filter = $("history-exercise").value,
    week = $("history-week").value;

  const matchesFilter = (ek) => {
    if (!filter) return true;
    const exId = ek.replace(/-\d+$/, "");
    if (exId === filter) return true;
    if (EXERCISES[filter]?.legacyId === exId) return true;
    return false;
  };

  const items = all
    .filter(([k, s]) => {
      const weekOk =
        !week || (week === "H" ? k.startsWith("H") : k.startsWith(week + "-"));
      const exOk = !filter || recorded(s).some(([ek]) => matchesFilter(ek));
      return weekOk && exOk;
    })
    .map(([k, s]) => ({ k, s, empty: false }));

  // Takvimde geçmiş olup hiç kaydı olmayan günler: "Kayıt yok" olarak görünür.
  if (!filter && week !== "H") {
    const today = isoOf(new Date()),
      maxW = Math.max(data.maxWeek || DEFAULT_MAX_WEEK, 4);
    for (let w = 1; w <= maxW; w++) {
      if (week && Number(week) !== w) continue;
      for (let d = 0; d < 3; d++) {
        const k = `${w}-${d}`;
        if (data.sessions[k] && hasContent(data.sessions[k])) continue;
        if (isoOf(plannedDate(w, d)) < today)
          items.push({ k, s: {}, empty: true });
      }
    }
  }

  const info = ({ k, s }) => {
    const archive = k.startsWith("H"),
      [w, d] = (archive ? k.slice(1) : k).split("-").map(Number),
      sd = sessionDate(k, s);
    return {
      archive,
      w,
      d,
      dayInfo: archive ? ARCHIVE_DAY_TITLES[d] || DAYS[d] : DAYS[d],
      date: sd.date,
      planned: sd.planned,
      iso: sd.date ? isoOf(sd.date) : "",
      order: sessionOrderKey(k),
    };
  };
  const rows = items
    .map((it) => ({ ...it, i: info(it) }))
    .sort((a, b) => {
      const ra = a.i.archive ? -1 : a.i.w,
        rb = b.i.archive ? -1 : b.i.w;
      if (ra !== rb) return rb - ra;
      if (a.i.iso !== b.i.iso) return b.i.iso.localeCompare(a.i.iso);
      return b.i.order - a.i.order;
    });

  const card = ({ k, s, empty, i }) => {
    const { archive, w, d, dayInfo, date, planned } = i;
    const setRows = recorded(s).filter(([ek]) => matchesFilter(ek)),
      doneCount = setRows.filter(([, e]) => e.done).length,
      draftCount = setRows.length - doneCount,
      outdoorCount = OUTDOOR_DRILLS_PROTOCOL.items.filter(
        (it) => s[it.id],
      ).length,
      maintActive = isMaintenanceSession(s),
      maintCount = maintenanceDoneCount(s),
      legacyEarlyCount = [
        "early_s3_footwork",
        "early_s3_pogo",
        "early_s3_wall_pass",
      ].filter((fid) => s[fid]).length;
    const dateHtml = date
      ? `<span class="history-weekday">${esc(date.toLocaleDateString("tr-TR", { weekday: "long" }))}</span><strong>${esc(date.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }))}</strong>${planned ? "<small>takvimdeki gün</small>" : ""}`
      : `<span class="history-weekday">${esc(dayInfo.day)}</span><strong>Tarih girilmedi</strong>`;
    const chips = [
      maintActive
        ? `<span class="history-chip is-maint">Evde Bakım${maintCount ? ` · ${maintCount}/${EXAM_MAINTENANCE_PROTOCOL.items.length} adım` : ""}</span>`
        : "",
      s.skipped && !maintActive
        ? '<span class="history-chip is-skip">Spora gitmedim</span>'
        : "",
      doneCount
        ? `<span class="history-chip is-done">✓ ${doneCount} set tamam</span>`
        : "",
      draftCount
        ? `<span class="history-chip">${draftCount} taslak set</span>`
        : "",
      s.runLevel
        ? `<span class="history-chip is-done">Koşu Bandı ${esc(formatRunLevel(s.runLevel))}</span>`
        : "",
      outdoorCount
        ? `<span class="history-chip">Dışarıda / Saha ${outdoorCount} dril</span>`
        : "",
      legacyEarlyCount
        ? `<span class="history-chip">Erken 3. Aşama ${legacyEarlyCount}/3</span>`
        : "",
      empty ? '<span class="history-chip is-empty">Kayıt yok</span>' : "",
      s.bike
        ? `<span class="history-chip">Bisiklet ${esc(s.bike)} dk</span>`
        : "",
    ].join("");
    const exercises = [
      ...new Set(setRows.map(([ek]) => ek.replace(/-\d+$/, ""))),
    ]
      .map((id) => {
        const mine = setRows.filter(([ek]) => ek.startsWith(id + "-")),
          ps = performanceSets(mine, id),
          rirs = [...mine]
            .sort(([a], [b]) => setNumber(a) - setNumber(b))
            .map(([, e]) => e.rir ?? "—")
            .join(" / "),
          doneHere = mine.filter(([, e]) => e.done).length;
        return `<div class="history-exercise"><h3>${esc(exerciseName(s, id))}</h3><div class="history-sets"><b>${esc(ps.kg)} ${esc(ps.loadUnit)}</b> <span>× ${esc(ps.reps)} ${esc(ps.unit)}</span><small>${mine.length} set${doneHere === mine.length ? " ✓" : ` · ${doneHere} tamam, ${mine.length - doneHere} taslak`}${rirs.replace(/[— /]/g, "") ? " · RIR " + esc(rirs) : ""}</small></div></div>`;
      })
      .join("");
    return `<article class="history-session history-day ${archive ? "is-archived-session" : ""} ${maintActive ? "is-maintenance" : ""} ${s.skipped && !maintActive ? "is-skipped" : ""} ${empty ? "is-empty" : ""}">
      <header>
        <div class="history-day-date">${dateHtml}</div>
        <div class="history-day-meta">
          <h2>${esc(dayInfo.title)}</h2>
          <p class="eyebrow">${archive ? `Önceki blok · ${w}. hafta` : `${w}. hafta · ${dayInfo.code}`}</p>
          <div class="history-chips">${chips}</div>
        </div>
        ${
          !archive
            ? `<button class="text-button" data-history-open="${k}">${empty ? "Günü aç ↗" : "Kaydı aç ↗"}</button>`
            : `<span class="archive-pill">Kayıtlı Log Arşivi</span>`
        }
      </header>
      ${exercises ? `<div class="history-rows">${exercises}</div>` : ""}
      ${s.note ? `<p class="history-note">${esc(s.note)}</p>` : ""}
      ${s.next ? `<p class="history-note">Ertesi sabah: ${esc(s.next)}</p>` : ""}
    </article>`;
  };

  let html = "",
    lastGroup = null;
  for (const row of rows) {
    const group = row.i.archive ? "H" : row.i.w;
    if (group !== lastGroup) {
      lastGroup = group;
      html +=
        group === "H"
          ? `<h2 class="history-week-head">Önceki blok (arşiv)</h2>`
          : `<h2 class="history-week-head">Program ${group}. hafta · ${esc(weekRange(group))} <span>Post-Op ${postOp(group)}. hf</span></h2>`;
    }
    html += card(row);
  }
  $("history-list").innerHTML = rows.length
    ? html
    : `<div class="empty-state"><span class="empty-mark">/</span><p class="eyebrow">${all.length ? "BU FİLTREDE KAYIT YOK" : "HENÜZ BİR KAYIT YOK"}</p><h2>İlk set, ilk iz.</h2><p>Girdiğin setler burada görünür. Tamamlanmamış girişlerin de taslak olarak saklanır.</p><button class="primary" data-view="training">Antrenmana dön ↗</button></div>`;
}

function showView(view, scroll = true) {
  ui.view = view;
  for (const v of ["training", "program", "history"])
    $(v + "-view").hidden = v !== view;
  if ($("hero-showcase")) $("hero-showcase").hidden = view !== "training";
  document
    .querySelectorAll(".main-nav [data-view]")
    .forEach((b) =>
      b.setAttribute(
        "aria-current",
        b.dataset.view === view ? "page" : "false",
      ),
    );
  $("breadcrumb").innerHTML =
    `Günlüğüm <span>/</span> ${{ training: "Antrenman", program: "Program & Aşamalar", history: "Geçmiş" }[view]}`;
  if (view === "program") renderProgram();
  if (view === "history") renderHistory();
  saveUI();
  if (scroll) window.scrollTo({ top: 0, behavior: "instant" });
}

function render() {
  renderTraining();
  showView(ui.view, false);
  hydrate();
  if (blocked)
    document
      .querySelectorAll(
        "main input,main select,main textarea,main [data-alt],main [data-plus],main [data-minus],main [data-done],main [data-run-level],main #maintenance-toggle,main #skip-toggle",
      )
      .forEach((el) => (el.disabled = true));
}

function selectSession(week, day) {
  customCells.clear();
  ui.week = Math.max(1, Math.min(MAX_WEEKS, Number(week) || 1));
  if (ui.week > (data.maxWeek || DEFAULT_MAX_WEEK)) {
    data.maxWeek = ui.week;
  }
  ui.day = Number(day);
  ui.open = [getDayRows(ui.week, ui.day)[0][0]];
  saveUI();
  render();
}

function addNewWeek() {
  if (blocked) return;
  const currentMax = Math.max(data.maxWeek || DEFAULT_MAX_WEEK, ui.week);
  if (currentMax >= MAX_WEEKS) {
    toast(`Maksimum ${MAX_WEEKS} hafta sınırına ulaşıldı.`);
    return;
  }
  data.maxWeek = currentMax + 1;
  ui.week = data.maxWeek;
  ui.open = [getDayRows(ui.week, ui.day)[0][0]];
  persist();
  saveUI();
  render();
  const st = getStageForWeek(ui.week);
  toast(
    `Program ${ui.week}. hafta (Post-Op ${postOp(ui.week)}. hf · ${st.stage}. Aşama) eklendi.`,
  );
}

function start() {
  const rows = activeRows(),
    next =
      rows.find((r) =>
        Array.from(
          { length: r.count },
          (_, n) => !session().entries?.[`${r.id}-${n}`]?.done,
        ).some(Boolean),
      ) || rows[0];
  if (!next) return;
  const el = $("exercise-" + next.id);
  el.open = true;
  el.scrollIntoView({
    block: "start",
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
  const input =
    [...el.querySelectorAll(".set-row")]
      .find((r) => !r.classList.contains("is-done"))
      ?.querySelector("[data-field]") || el.querySelector("[data-field]");
  input?.focus({ preventScroll: true });
}

function download(raw, name) {
  const url = URL.createObjectURL(
      new Blob([raw], { type: "application/json" }),
    ),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportData() {
  download(
    blocked && rawOriginal ? rawOriginal : JSON.stringify(data, null, 2),
    `${demo ? "ornek-" : ""}training-log-${new Date().toISOString().slice(0, 10)}.json`,
  );
  toast("Yedek dosyası indiriliyor.");
}

function askConfirm(message) {
  return new Promise((resolve) => {
    $("confirm-message").textContent = message;
    $("confirm-dialog").showModal();
    $("confirm-ok").onclick = () => {
      $("confirm-dialog").close();
      resolve(true);
    };
    $("confirm-cancel").onclick = () => {
      $("confirm-dialog").close();
      resolve(false);
    };
    $("confirm-dialog").oncancel = () => resolve(false);
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const target = e.target.closest(
    '[role="button"][data-hero-jump], [role="button"][data-hero-jump-maint], .hero-day-row[role="button"]',
  );
  if (!target) return;
  e.preventDefault();
  target.click();
});

document.addEventListener("click", async (e) => {
  const heroJumpEl = e.target.closest("[data-hero-jump]");
  if (heroJumpEl && !e.target.closest("button")) {
    const exId = heroJumpEl.dataset.heroJump;
    const el = $("exercise-" + exId);
    if (el) {
      el.open = true;
      el.scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
    return;
  }
  const heroMaintEl = e.target.closest("[data-hero-jump-maint]");
  if (heroMaintEl && !e.target.closest("button")) {
    const card = $("exam-maintenance-card");
    if (card) {
      card.hidden = false;
      card.open = true;
      card.scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
    return;
  }
  const tlRow = e.target.closest(".hero-day-row[data-view]");
  if (tlRow) {
    showView(tlRow.dataset.view);
    return;
  }

  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.heroMode) {
    const mode = b.dataset.heroMode;
    if (mode === "maintenance") {
      if (blocked) {
        toast("Kayıt kurtarılana kadar düzenleme kapalı.");
        return;
      }
      const planned = isoOf(plannedDate(ui.week, ui.day));
      mutate((s) => {
        s.maintenance = true;
        delete s.skipped;
        if (!s.date) s.date = planned;
      });
      render();
      toast("Evde Bakım modu aktif.");
      return;
    }
    ui.workoutMode = mode;
    saveUI();
    if (!blocked && session().maintenance && maintenanceDoneCount(session()) === 0) {
      const planned = isoOf(plannedDate(ui.week, ui.day));
      mutate((s) => {
        delete s.maintenance;
        if (s.date === planned && !recorded(s).length && !s.runLevel && !s.skipped)
          delete s.date;
      });
    }
    render();
    toast(
      mode === "ramp"
        ? "Rampa (%85) modu aktif — son kilolara göre %85 hedefler gösteriliyor."
        : "Normal (%100) antrenman modu aktif.",
    );
    return;
  }
  if (b.dataset.perfTab) {
    ui.perfTab = b.dataset.perfTab;
    saveUI();
    renderHeroDashboard();
    return;
  }
  if (b.dataset.jumpLsi) {
    showView("program");
    setTimeout(() => {
      $("lsi-clinical-card")?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "start",
      });
    }, 60);
    return;
  }
  if (b.id === "theme-toggle") {
    ui.theme = ui.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveUI();
    toast(ui.theme === "dark" ? "Koyu tema aktif." : "Açık tema aktif.");
    return;
  }
  if (b.id === "maintenance-toggle") {
    if (blocked) {
      toast("Kayıt kurtarılana kadar düzenleme kapalı.");
      return;
    }
    const was = isMaintenanceSession(session()),
      planned = isoOf(plannedDate(ui.week, ui.day));
    mutate((s) => {
      if (was) {
        delete s.maintenance;
        for (const it of EXAM_MAINTENANCE_PROTOCOL.items) delete s[it.id];
        if (s.date === planned && !recorded(s).length && !s.runLevel && !s.skipped)
          delete s.date;
      } else {
        s.maintenance = true;
        delete s.skipped;
        if (!s.date) s.date = planned;
      }
    });
    render();
    toast(
      was
        ? "Evde Bakım modu bu gün için kapatıldı."
        : "Sınav Haftası / Evde Bakım modu açıldı. Devamlılık serisi korunur.",
    );
    return;
  }
  if (b.id === "skip-toggle") {
    if (blocked) {
      toast("Kayıt kurtarılana kadar düzenleme kapalı.");
      return;
    }
    const was = !!session().skipped,
      planned = isoOf(plannedDate(ui.week, ui.day));
    mutate((s) => {
      if (was) {
        delete s.skipped;
        if (
          s.date === planned &&
          !recorded(s).length &&
          !s.runLevel &&
          !isMaintenanceSession(s)
        )
          delete s.date;
      } else {
        s.skipped = true;
        delete s.maintenance;
        if (!s.date) s.date = planned;
      }
    });
    render();
    toast(
      was
        ? "Spora gitmedim işareti kaldırıldı."
        : "Bu gün 'spora gitmedim' olarak kaydedildi.",
    );
    return;
  }
  if (b.dataset.exitClinCustom) {
    const fKey = b.dataset.exitClinCustom;
    customClinicalFields.delete(fKey);
    if (fKey === "proms_ikdc") renderPromsCard();
    else renderProClinicalCard();
    return;
  }
  if (b.dataset.clinEnum) {
    if (blocked) {
      toast("Kayıt kurtarılana kadar düzenleme kapalı.");
      return;
    }
    const field = b.dataset.clinEnum;
    const val = b.dataset.val;
    data.clinicalTests ??= {};
    if (data.clinicalTests[field] === val) delete data.clinicalTests[field];
    else data.clinicalTests[field] = val;
    persist();
    renderProClinicalCard();
    return;
  }
  if (b.dataset.tissueChip) {
    if (blocked) {
      toast("Kayıt kurtarılana kadar düzenleme kapalı.");
      return;
    }
    const field = b.dataset.tissueChip;
    const val = b.dataset.val;
    mutate((s) => {
      if (s[field] === val) delete s[field];
      else s[field] = val;
    });
    renderTissueResponseCard();
    renderHeroDashboard();
    return;
  }
  if (b.dataset.maxLsiToggle) {
    if (blocked) {
      toast("Kayıt kurtarılana kadar düzenleme kapalı.");
      return;
    }
    mutate((s) => {
      if (s.maxLsiTest) delete s.maxLsiTest;
      else s.maxLsiTest = true;
    });
    renderTissueResponseCard();
    renderLoadConflictBanner();
    return;
  }
  if (b.dataset.angleEx && b.dataset.angleVal) {
    if (blocked) {
      toast("Kayıt kurtarılana kadar düzenleme kapalı.");
      return;
    }
    const exId = b.dataset.angleEx;
    const hasEntries = recorded(session()).some(([ek]) =>
      ek.startsWith(exId + "-"),
    );
    if (hasEntries) {
      toast("Set kaydı girildikten sonra mod seçimi kilitlidir.");
      return;
    }
    const nextVal = b.dataset.angleVal;
    mutate((s) => {
      s.alts ??= {};
      if (nextVal === EXERCISES[exId].name) delete s.alts[exId];
      else s.alts[exId] = nextVal;
    });
    renderTraining();
    $("exercise-" + exId).open = true;
    return;
  }
  if (b.dataset.exitCustom) {
    const cellKey = b.dataset.exitCustom;
    customCells.delete(cellKey);
    const [ek, field] = cellKey.split(":");
    const id = ek.replace(/-\d+$/, "");
    renderTraining();
    $("exercise-" + id).open = true;
    const sel = $("exercise-" + id)?.querySelector(
      `[data-entry="${ek}"] [data-field="${field}"]`,
    );
    sel?.focus({ preventScroll: true });
    return;
  }
  if (b.dataset.runLevel) {
    if (blocked) {
      toast("Kayıt kurtarılana kadar düzenleme kapalı.");
      return;
    }
    const level = b.dataset.runLevel;
    const clearing = session().runLevel === level;
    mutate((s) => {
      if (clearing) {
        delete s.runLevel;
      } else {
        s.runLevel = level;
        if (!s.date) s.date = new Date().toLocaleDateString("en-CA");
      }
    });
    renderRunningCard();
    renderLoadConflictBanner();
    renderHeroDashboard();
    toast(
      clearing
        ? `${formatRunLevel(level)} koşu kaydı kaldırıldı.`
        : `Koşu Bandı ${formatRunLevel(level)} bu seansa kaydedildi.`,
    );
    return;
  }
  if (b.id === "add-week" || b.id === "program-add-week") {
    addNewWeek();
    return;
  }
  if (b.dataset.jumpRoadmap) {
    showView("program");
    setTimeout(() => {
      $("stage-roadmap")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 60);
    return;
  }
  if (b.dataset.view) showView(b.dataset.view);
  if (b.hasAttribute("data-settings")) $("settings-dialog").showModal();
  if (b.dataset.close) $(b.dataset.close).close();
  if (b.dataset.day !== undefined) selectSession(ui.week, b.dataset.day);
  if (b.dataset.heroDay !== undefined) selectSession(ui.week, b.dataset.heroDay);
  if (b.dataset.openDay !== undefined) {
    selectSession(ui.week, b.dataset.openDay);
    showView("training");
  }
  if (b.dataset.historyOpen) {
    const [w, d] = b.dataset.historyOpen.split("-");
    selectSession(w, d);
    showView("training");
  }
  const id = b.dataset.plus || b.dataset.minus || b.dataset.resetCount;
  if (id) {
    const r = prescription(data, ui.week, ui.day).find((r) => r.id === id);
    if (blocked) return;
    mutate((s) => {
      s.setCounts ??= {};
      if (b.dataset.resetCount) delete s.setCounts[id];
      else
        s.setCounts[id] = Math.max(
          0,
          Math.min(MAX_SETS, r.count + (b.dataset.plus ? 1 : -1)),
        );
    });
    renderTraining();
    $("exercise-" + id).open = true;
    toast(
      b.dataset.minus
        ? "Set sayısı azaltıldı. Önceki girişler korundu."
        : b.dataset.plus
          ? "Bir set eklendi."
          : "Programdaki set sayısına dönüldü.",
    );
  }
  if (b.dataset.restore) {
    mutate((s) => delete s.alts[b.dataset.restore]);
    renderTraining();
  }
  if (b.dataset.done) {
    if (blocked) {
      toast("Kayıt kurtarılana kadar düzenleme kapalı.");
      return;
    }
    const ek = b.dataset.done,
      row = b.closest(".set-row"),
      controls = [...row.querySelectorAll("[data-field]")],
      entry = session().entries?.[ek] || {},
      id = ek.replace(/-\d+$/, ""),
      lm = loadMeta(id);
    const missingLoad = lm.unit === "cm" ? false : !controls[0]?.value;
    if (
      !entry.done &&
      (missingLoad ||
        !controls[1]?.value ||
        Number(controls[1].value) < 1 ||
        controls.some(
          (i) =>
            i.value === CUSTOM_SENTINEL ||
            (i.validity && !i.validity.valid),
        ))
    ) {
      $("error-" + id).hidden = false;
      $("error-" + id).textContent =
        lm.unit === "cm"
          ? "Kutu yüksekliğini (yerden için 0 cm) ve en az 1 tekrarı seç."
          : "Ağırlığı (0 olabilir) ve en az 1 tekrarı/süreyi seç.";
      controls
        .find(
          (i) =>
            (!i.value && !(lm.unit === "cm" && i === controls[0])) ||
            i.value === CUSTOM_SENTINEL ||
            (i.validity && !i.validity.valid),
        )
        ?.focus();
      return;
    }
    customCells.delete(`${ek}:kg`);
    customCells.delete(`${ek}:reps`);
    const wasDone = !!entry.done;
    mutate((s) => {
      s.entries ??= {};
      s.entries[ek] ??= {};
      if (
        lm.unit === "cm" &&
        !controls[0]?.value &&
        !s.entries[ek].kg &&
        !s.entries[ek].cm
      ) {
        s.entries[ek].kg = "0";
      }
      s.entries[ek].done = !s.entries[ek].done;
      if (!s.date) s.date = new Date().toLocaleDateString("en-CA");
    });
    renderTraining();
    $("exercise-" + id).open = true;
    const completedButton = $("exercise-" + id).querySelector(
      `[data-done="${ek}"]`,
    );
    completedButton?.focus({ preventScroll: true });
    if (!wasDone) completedButton?.classList.add("just-completed");
    toast(wasDone ? "Set yeniden düzenlemeye açıldı." : "Set tamamlandı.");
  }
});

document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.id === "run-level-select") {
    if (blocked) return;
    const level = t.value;
    mutate((s) => {
      if (!level) {
        delete s.runLevel;
      } else {
        s.runLevel = level;
        if (!s.date) s.date = new Date().toLocaleDateString("en-CA");
      }
    });
    renderRunningCard();
    renderLoadConflictBanner();
    renderHeroDashboard();
    toast(
      level
        ? `${formatRunLevel(level)} bu seansa kaydedildi.`
        : "Koşu protokolü seçimi temizlendi.",
    );
    return;
  }
  if (t.dataset?.tissueSelect) {
    if (blocked) return;
    const field = t.dataset.tissueSelect;
    mutate((s) => {
      if (!t.value) delete s[field];
      else s[field] = t.value;
    });
    renderTissueResponseCard();
    renderHeroDashboard();
    return;
  }
  if (t.dataset?.maintPresc) {
    if (blocked) return;
    const itemId = t.dataset.maintPresc;
    const planned = isoOf(plannedDate(ui.week, ui.day));
    mutate((s) => {
      s.maintPresc ??= {};
      s.maintPresc[itemId] = t.value;
      s[itemId] = true;
      s.maintenance = true;
      delete s.skipped;
      if (!s.date) s.date = planned;
    });
    renderTraining();
    return;
  }
  if (t.dataset?.clinField && !t.dataset?.clinCustom) {
    if (blocked) return;
    const fKey = t.dataset.clinField;
    if (t.value === CUSTOM_SENTINEL) {
      customClinicalFields.add(fKey);
      renderProClinicalCard();
      document
        .querySelector(`[data-clin-field="${fKey}"][data-clin-custom="1"]`)
        ?.focus();
      return;
    }
    data.clinicalTests ??= {};
    if (!t.value) delete data.clinicalTests[fKey];
    else data.clinicalTests[fKey] = t.value;
    persist();
    renderProClinicalCard();
    renderPromsGuardrailOnly();
    renderHeroDashboard();
    return;
  }
  if (t.dataset?.promIkdc && !t.dataset?.clinCustom) {
    if (blocked) return;
    if (t.value === CUSTOM_SENTINEL) {
      customClinicalFields.add("proms_ikdc");
      renderPromsCard();
      document
        .querySelector(`[data-prom-ikdc="proms_ikdc"][data-clin-custom="1"]`)
        ?.focus();
      return;
    }
    data.proms ??= {};
    if (!t.value) delete data.proms.ikdc;
    else data.proms.ikdc = t.value;
    persist();
    renderPromsCard();
    return;
  }
  if (t.dataset?.aclrsiItem) {
    if (blocked) return;
    const itemKey = t.dataset.aclrsiItem;
    data.proms ??= {};
    data.proms.items ??= {};
    if (t.value === "") delete data.proms.items[itemKey];
    else data.proms.items[itemKey] = t.value;
    persist();
    const detailsOpen = !!document.querySelector(".aclrsi-details")?.open;
    renderPromsCard();
    if (detailsOpen) {
      const det = document.querySelector(".aclrsi-details");
      if (det) det.open = true;
    }
    renderHeroDashboard();
    return;
  }
  if (t.dataset?.promDate) {
    if (blocked) return;
    const df = t.dataset.promDate;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(t.value)) return;
    data.proms ??= {};
    data.proms[df] = t.value;
    persist();
    const detailsOpen = !!document.querySelector(".aclrsi-details")?.open;
    renderPromsCard();
    if (detailsOpen) {
      const det = document.querySelector(".aclrsi-details");
      if (det) det.open = true;
    }
    return;
  }
  if (t.dataset?.maintItem) {
    if (blocked) return;
    const itemId = t.dataset.maintItem;
    const planned = isoOf(plannedDate(ui.week, ui.day));
    mutate((s) => {
      if (t.checked) {
        s[itemId] = true;
        s.maintenance = true;
        delete s.skipped;
        if (!s.date) s.date = planned;
      } else {
        delete s[itemId];
      }
    });
    renderTraining();
    return;
  }
  if (t.dataset?.warmupItem) {
    if (blocked) return;
    const itemId = t.dataset.warmupItem;
    const activeItems = getWarmupForWeek(ui.week).items;
    mutate((s) => {
      if (t.checked) s[itemId] = true;
      else delete s[itemId];
      // Eski "warmup" bayrağı yalnızca aktif haftanın tüm ısınma adımları tamamsa açık kalır.
      if (activeItems.every((it) => s[it.id])) s.warmup = true;
      else delete s.warmup;
    });
    renderTraining();
    return;
  }
  if (t.dataset?.earlyS3Item) {
    if (blocked) return;
    const itemId = t.dataset.earlyS3Item;
    mutate((s) => {
      if (t.checked) s[itemId] = true;
      else delete s[itemId];
    });
    renderEarlyStage3Card();
    if (ui.view === "program") renderProgram();
    return;
  }
  if (t.dataset?.criterion) {
    if (blocked) return;
    const cid = t.dataset.criterion;
    data.criteria ??= {};
    if (t.checked) data.criteria[cid] = true;
    else delete data.criteria[cid];
    persist();
    renderStageBanner();
    renderRunningCard();
    renderEarlyStage3Card();
    if (ui.view === "program") renderProgram();
    toast(
      t.checked
        ? cid === "iso_6m_lsi85"
          ? "6. Ay İzokinetik ≥ %85 LSI onaylandı — Faz 3B kilidi açıldı!"
          : "Klinik aşama kriteri tamamlandı olarak işaretlendi."
        : "Kriter işareti kaldırıldı.",
    );
    return;
  }
});

document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.dataset?.clinCustom && t.dataset?.clinField) {
    if (blocked) return;
    const fKey = t.dataset.clinField;
    if (
      !t.validity.valid ||
      t.value.length > 20 ||
      (t.value !== "" && (!Number.isFinite(Number(t.value)) || Number(t.value) < 0))
    ) {
      t.setAttribute("aria-invalid", "true");
      return;
    }
    t.removeAttribute("aria-invalid");
    data.clinicalTests ??= {};
    if (t.value === "") delete data.clinicalTests[fKey];
    else data.clinicalTests[fKey] = t.value;
    persist();
    renderPromsGuardrailOnly();
    renderHeroDashboard();
    return;
  }
  if (t.dataset?.clinCustom && t.dataset?.promIkdc) {
    if (blocked) return;
    const n = Number(t.value);
    if (
      !t.validity.valid ||
      t.value.length > 10 ||
      (t.value !== "" && (!Number.isFinite(n) || n < 0 || n > 100))
    ) {
      t.setAttribute("aria-invalid", "true");
      return;
    }
    t.removeAttribute("aria-invalid");
    data.proms ??= {};
    if (t.value === "") delete data.proms.ikdc;
    else data.proms.ikdc = t.value;
    persist();
    return;
  }
  if (!t.dataset?.lsiEx || !t.dataset?.lsiField) return;
  if (blocked) return;
  if (!t.validity.valid || t.value.length > 20) {
    t.setAttribute("aria-invalid", "true");
    return;
  }
  t.removeAttribute("aria-invalid");
  const exId = t.dataset.lsiEx;
  const field = t.dataset.lsiField;
  data.lsiTests ??= {};
  data.lsiTests[exId] ??= {};
  if (t.value === "") delete data.lsiTests[exId][field];
  else data.lsiTests[exId][field] = t.value;
  persist();
  updateLsiResultsOnly();
});

$("exercise-list").addEventListener(
  "toggle",
  (e) => {
    if (!e.target.matches(".exercise")) return;
    ui.open = [...document.querySelectorAll(".exercise[open]")].map(
      (el) => el.dataset.exercise,
    );
    saveUI();
  },
  true,
);

function handleFieldControlUpdate(control) {
  if (!control.dataset.field) return;
  const row = control.closest("[data-entry]");
  if (!row) return;
  const id = row.dataset.entry;
  const field = control.dataset.field;
  const exId = id.replace(/-\d+$/, "");

  if (control.tagName === "SELECT" && control.value === CUSTOM_SENTINEL) {
    const cellKey = `${id}:${field}`;
    customCells.add(cellKey);
    const n = Number(id.split("-").at(-1));
    const e = session().entries?.[id] || {};
    const curVal = field === "kg" ? entryLoad(e) : (e[field] ?? "");
    const ex = EXERCISES[exId];
    const r = prescription(data, ui.week, ui.day).find((x) => x.id === exId) || {
      id: exId,
      lo: 8,
      hi: 10,
      rir: ex?.rir,
    };
    const unit = ex?.unitLabel || "tekrar";
    const lm = loadMeta(exId);
    const tmp = document.createElement("div");
    tmp.innerHTML = renderFieldControl(
      r,
      id,
      n,
      field,
      curVal,
      exerciseName(session(), exId),
      lm,
      unit,
      latestWorkingSetFor(exId),
    );
    const wrap = tmp.firstElementChild;
    control.replaceWith(wrap);
    const inp = wrap.querySelector("input");
    inp?.focus();
    inp?.select?.();
    return;
  }

  if (
    (control.validity && !control.validity.valid) ||
    control.value.length > 20 ||
    (control.value !== "" &&
      (!Number.isFinite(Number(control.value)) || Number(control.value) < 0))
  ) {
    control.setAttribute("aria-invalid", "true");
    $("error-" + exId).hidden = false;
    $("error-" + exId).textContent =
      "Pozitif, geçerli bir sayı gir (ağırlık 0 olabilir); tekrar tam sayı olmalı. Geçersiz değer kaydedilmez.";
    return;
  }
  control.removeAttribute("aria-invalid");
  $("error-" + exId).hidden = true;
  mutate((s) => {
    s.entries ??= {};
    s.entries[id] ??= {};
    if (field === "kg" && loadMeta(exId).unit === "cm") {
      delete s.entries[id].cm;
      s.entries[id].kg = control.value;
    } else {
      s.entries[id][field] = control.value;
    }
    if (!control.value && ["kg", "reps"].includes(field)) {
      if (!(field === "kg" && loadMeta(exId).unit === "cm")) {
        delete s.entries[id].done;
      }
    }
  });
  updateProgress();
  const done = !!session().entries?.[id]?.done;
  row.classList.toggle("is-done", done);
  const doneButton = row.querySelector("[data-done]");
  if (doneButton) {
    doneButton.setAttribute("aria-pressed", String(done));
    doneButton.setAttribute(
      "aria-label",
      `${exerciseName(session(), exId)}, ${Number(id.split("-").at(-1)) + 1}. set ${done ? "tamamlandı, geri al" : "tamamla"}`,
    );
  }
  const exEl = control.closest(".exercise");
  if (exEl) {
    const r = prescription(data, ui.week, ui.day).find(
      (r) => r.id === exEl.dataset.exercise,
    );
    if (r) {
      exEl.querySelector(".summary-count").textContent =
        Array.from(
          { length: r.count },
          (_, n) => session().entries?.[`${r.id}-${n}`],
        ).filter((e) => e?.done).length +
        "/" +
        r.count;
    }
    const sel = exEl.querySelector("[data-alt]");
    if (sel) {
      sel.disabled = recorded(session()).some(([ek]) =>
        ek.startsWith(exEl.dataset.exercise + "-"),
      );
      if (sel.disabled)
        sel.title = "Kayıtları korumak için hareket seçimi kilitli.";
    }
  }
}

$("exercise-list").addEventListener("input", (e) => {
  if (!e.target.dataset.field) return;
  handleFieldControlUpdate(e.target);
});

$("exercise-list").addEventListener("change", (e) => {
  if (e.target.dataset.field) {
    handleFieldControlUpdate(e.target);
    return;
  }
  if (!e.target.dataset.alt) return;
  const id = e.target.dataset.alt;
  mutate((s) => {
    s.alts ??= {};
    if (e.target.value === EXERCISES[id].name) delete s.alts[id];
    else s.alts[id] = e.target.value;
  });
  renderTraining();
});

for (const f of [
  "date",
  "note",
  "next",
  "bike",
  "skipped",
  "maintenance",
  "cooldown",
  "physio",
  "reduce",
])
  $(f).addEventListener("input", (e) => {
    if (!e.target.validity.valid) return;
    mutate((s) => {
      const val =
        e.target.type === "checkbox" ? e.target.checked : e.target.value;
      if (f === "maintenance" && val) {
        s.maintenance = true;
        delete s.skipped;
        if (!s.date) s.date = isoOf(plannedDate(ui.week, ui.day));
      } else if (f === "skipped" && val) {
        s.skipped = true;
        delete s.maintenance;
      } else {
        s[f] = val;
      }
    });
    if (["physio", "reduce", "skipped", "maintenance"].includes(f)) render();
  });

// "Isınma tamam" kutusu: aktif haftanın tüm ısınma adımlarını birlikte işaretler/temizler.
$("warmup").addEventListener("input", (e) => {
  if (blocked) return;
  const on = e.target.checked;
  const activeItems = getWarmupForWeek(ui.week).items;
  mutate((s) => {
    for (const it of activeItems) {
      if (on) s[it.id] = true;
      else delete s[it.id];
    }
    if (on) s.warmup = true;
    else delete s.warmup;
  });
  render();
});

// Program başlangıç tarihi: takvim tarihleri buradan hesaplanır.
$("start-date").addEventListener("change", (e) => {
  if (blocked) return;
  const v = e.target.value;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) {
    e.target.value = data.startDate;
    return;
  }
  data.startDate = v;
  persist();
  render();
  toast("Program başlangıç tarihi güncellendi.");
});

$("ready").addEventListener("change", (e) => {
  if (blocked) return;
  data.weeks[ui.week] = e.target.checked;
  persist();
  render();
});

$("week").addEventListener("change", (e) =>
  selectSession(e.target.value, ui.day),
);
$("start-session").onclick = start;
$("mobile-start").onclick = start;
$("go-history").onclick = () => showView("history");
for (const id of ["export", "export-history"]) $(id).onclick = exportData;
$("import").onclick = () => $("import-file").click();

$("history-exercise").innerHTML +=
  "<option disabled>── Yeni Program Hareketleri ──</option>" +
  Object.entries(EXERCISES)
    .filter(
      ([id]) =>
        ![
          "chest",
          "row",
          "lat",
          "lateral",
          "preacher",
          "triceps",
          "shoulder",
          "fly",
          "reverse",
          "hammer",
        ].includes(id),
    )
    .map(([id, e]) => `<option value="${id}">${e.name}</option>`)
    .join("") +
  "<option disabled>── Önceki Blok (Arşiv) Hareketleri ──</option>" +
  ["chest", "row", "lat", "lateral", "preacher", "triceps"]
    .map((id) => `<option value="${id}">${EXERCISES[id].name}</option>`)
    .join("");

for (const id of ["history-exercise", "history-week"])
  $(id).onchange = renderHistory;

$("import-file").onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    if (file.size > 512000) throw Error("Dosya çok büyük.");
    const next = normalize(JSON.parse(await file.text()));
    if (
      !(await askConfirm(
        "Bu cihazın kayıtları yüklediğin yedekle birleştirilecek/güncellenecek. Mevcut kayıtların ayrı bir kurtarma yedeğine alınır. Buluta bağlıysan değişiklikler eşitlenir.",
      ))
    )
      return;
    storage.setItem(
      KEY + "-before-import",
      rawOriginal || JSON.stringify(data),
    );
    data = next;
    blocked = false;
    rawOriginal = null;
    if (!persist())
      throw Error(
        "Yeni yedek cihaza yazılamadı. Sayfayı kapatmadan dışa aktar.",
      );
    render();
    $("backup-status").textContent = "Yedek yüklendi ve cihaza kaydedildi.";
  } catch (err) {
    $("backup-status").textContent = "Yüklenemedi: " + err.message;
  } finally {
    e.target.value = "";
  }
};

$("print").onclick = () => {
  $("print-content").innerHTML =
    `<h1>Training Log · ACL &amp; Güray Aydın Hipertrofi Programı</h1>${$("program-days").innerHTML}<h2>Kayıtların</h2>`;
  const v = ui.view,
    oldExercise = $("history-exercise").value,
    oldWeek = $("history-week").value;
  $("history-exercise").value = "";
  $("history-week").value = "";
  renderHistory();
  $("print-content").innerHTML += $("history-list").innerHTML;
  ui.view = v;
  $("history-exercise").value = oldExercise;
  $("history-week").value = oldWeek;
  renderHistory();
  window.print();
};

document.querySelectorAll('a[href="#training"]').forEach(
  (a) =>
    (a.onclick = (e) => {
      e.preventDefault();
      showView("training");
    }),
);

window.fitnessApp = {
  getData: () => normalize(data),
  canSync: () => !blocked && saved,
  applyData(next) {
    data = normalize(next);
    const focus = document.activeElement,
      label = focus?.getAttribute("aria-label");
    const ok = persist();
    render();
    if (label)
      [...document.querySelectorAll("[data-field], input")]
        .find((i) => i.getAttribute("aria-label") === label)
        ?.focus({ preventScroll: true });
    return ok;
  },
  setStatus: status,
  isDemo: demo,
};

window.addEventListener("storage", (e) => {
  if (!demo && e.key === KEY && e.newValue) {
    blocked = true;
    $("storage-error").hidden = false;
    $("storage-error").textContent =
      "Bu günlük başka bir sekmede değişti. Üzerine yazmayı durdurduk. Gerekirse açık sekmenin yedeğini indir, ardından sayfayı yenile.";
    status("Başka sekmede değişti", "error");
    render();
  }
});

window.addEventListener("pageshow", (e) => {
  if (e.persisted) render();
});

window.addEventListener("beforeunload", (e) => {
  if (!saved) {
    e.preventDefault();
    e.returnValue = "";
  }
});

$("demo-banner").hidden = !demo;
document.body.classList.toggle("demo", demo);
render();
status(
  blocked ? "Kayıt okunamadı" : "Cihazda kayıtlı",
  blocked ? "error" : "local",
);
if (demo) {
  $("cloud-status").textContent =
    "Örnek görünüm: kurgusal kayıtlar yalnızca bu sekmede tutulur. Bulut bağlantısı kapalı.";
  $("cloud-login").hidden = true;
} else
  import("./sync.js").catch(() => {
    $("cloud-status").textContent =
      "Eşitleme bileşeni yüklenemedi. Yerel kayıtlar kullanılabilir; yeniden yükleyip dene.";
    status("Yalnızca bu cihazda");
  });
