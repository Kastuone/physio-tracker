// Schema v4: Supports unlimited weeks (1..52), 4-stage RTP clinical criteria,
// Stage 1 (Weeks 1-6) & Stage 2+ (Week 7+ / Post-Op 17+) ACL + Güray Aydın exercises,
// treadmill running levels (1-5), early Stage 3 drills, and preserves Tamer's historical logs.

export const MAX_SETS = 20;
export const MAX_WEEKS = 52;
export const DEFAULT_START_DATE = "2026-10-19"; // 1. haftanın başladığı Pazartesi (takvim tarihleri buradan hesaplanır)
export const DEFAULT_MAX_WEEK = 22; // Covers Program Week 1 (Post-Op 12) through Program Week 22 (Post-Op 33, March Return to Play)

export const VALID_RUN_LEVELS = new Set([
  "1",
  "2",
  "3",
  "4",
  "5",
  "3a_cont",
  "3a_speed",
  "3b_cod",
]);
export const LSI_EXERCISE_IDS = new Set([
  "uni_leg_curl",
  "uni_leg_extension",
  "uni_leg_press",
]);
export const DEFAULT_CRITERIA = {
  run_lvl_5: true,
  run_3a_cont: true,
  run_3a_speed: true,
};
export const DEFAULT_LSI_TESTS = {
  uni_leg_extension: { rKg: "36", rReps: "8", lKg: "45", lReps: "8" },
  uni_leg_curl: { rKg: "32", rReps: "9", lKg: "32", lReps: "9" },
};
export const DEFAULT_PROMS = {
  date: "2027-01-01",
  nextDate: "2027-02-01",
  items: {
    m1: "9",
    m2: "8",
    m3: "8",
    m4: "7",
    m5: "9",
    m6: "8",
    m7: "9",
    m8: "9",
    m9: "6",
    m10: "9",
    m11: "9",
    m12: "8",
  },
};

export const MAINT_ITEM_IDS = new Set([
  "maint_wall_sit",
  "maint_chair_bridge",
  "maint_copenhagen",
  "maint_hip_abduction",
  "maint_calf_iso",
  "maint_step_split",
]);
export const VALID_ANT_KNEE_PAIN = new Set(["0", "1", "3"]);
export const VALID_JOINT_SWELLING = new Set(["none", "mild", "high"]);

export const CLINICAL_NUMERIC_FIELDS = [
  "iso60QuadR",
  "iso60QuadL",
  "iso180QuadR",
  "iso180QuadL",
  "iso60HamR",
  "iso60HamL",
  "iso180HamR",
  "iso180HamL",
  "slCmjR",
  "slCmjL",
  "djRsiR",
  "djRsiL",
  "singleHopLsi",
  "tripleHopLsi",
  "crossoverHopLsi",
];
export const CLINICAL_ENUM_FIELDS = {
  hyperExt: new Set(["equal", "deficit"]),
  fullFlex: new Set(["equal", "limited"]),
  effusion: new Set(["none", "present"]),
};
export const ACLRSI_ITEM_IDS = new Set([
  "m1",
  "m2",
  "m3",
  "m4",
  "m5",
  "m6",
  "m7",
  "m8",
  "m9",
  "m10",
  "m11",
  "m12",
]);

export const LEGACY_IDS = [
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
];

export const PROGRAM_IDS = [
  // Stage 1 (Weeks 1-6 · Post-Op 11-16) — Day A (Salı)
  "leg_press_ecc",
  "step_up",
  "leg_curl_21",
  "hip_abductor",
  "incline_db_press",
  "cable_cross_fly",
  "seated_ohp",
  "seated_lat_raise",
  "rope_pushdown",
  // Stage 1 (Weeks 1-6 · Post-Op 11-16) — Day B (Perşembe)
  "db_rdl",
  "uni_leg_curl",
  "ecc_step_down",
  "single_calf_raise",
  "wide_lat_pulldown",
  "supported_row",
  "rope_pullover",
  "reverse_pec_deck",
  "preacher_curl",
  // Stage 1 (Weeks 1-6 · Post-Op 11-16) — Day C (Cumartesi)
  "goblet_box_squat",
  "chair_bridge",
  "iso_leg_press",
  "balance_side_plank",
  "flat_chest_press",
  "close_pulldown",
  "cable_lat_raise",
  "arm_superset",
  // Stage 2+ & 5th-Month Optimization (Week 7+ / Week 13+) — Upgraded Lower-Body ACL Block
  "uni_leg_press",
  "bulgarian_split_squat",
  "uni_leg_extension",
  "mod_uni_leg_extension",
  "prone_deep_leg_curl",
  "nordic_curl",
  "seated_soleus_calf",
  "standing_gastroc_calf",
  "barbell_box_squat",
  "drop_land",
  "ball_squeeze_plank",
  "copenhagen_adductor",
  "hip_abd_sl_rdl",
];

export const ALL_EXERCISE_IDS = new Set([...PROGRAM_IDS, ...LEGACY_IDS]);

// Tamer's recorded historical sessions from training-log-2026-10-18.json,
// preserved as default archived history ("H1-0" .. "H4-1").
export const DEFAULT_HISTORY_SESSIONS = {
  "H1-0": {
    entries: {
      "chest-0": { kg: "45", reps: "10", rir: "2", done: true },
      "chest-1": { kg: "45", reps: "10", rir: "1", done: true },
      "row-0": { kg: "10", reps: "10", rir: "2", done: true },
      "row-1": { kg: "10", reps: "10", rir: "2", done: true },
      "lat-0": { kg: "35", reps: "10", rir: "2", done: true },
      "lat-1": { kg: "45", reps: "10", rir: "0", done: true },
      "lateral-0": { kg: "5", reps: "12", rir: "1", done: true },
      "lateral-1": { kg: "5", reps: "12", rir: "1", done: true },
      "preacher-0": { kg: "15", reps: "10", rir: "1", done: true },
      "preacher-1": { kg: "15", reps: "10", rir: "1", done: true },
      "triceps-0": { kg: "20", reps: "12", rir: "1", done: true },
      "triceps-1": { kg: "20", reps: "12", rir: "1", done: true },
    },
    date: "2026-09-15",
    bike: "15",
    warmup: true,
    cooldown: true,
  },
  "H1-2": {
    entries: {
      "chest-0": { kg: "50", reps: "10", rir: "1", done: true },
      "chest-1": { kg: "50", reps: "10", rir: "1", done: true },
      "lat-0": { kg: "45", reps: "10", rir: "2", done: true },
      "lat-1": { kg: "45", reps: "10", rir: "1", done: true },
      "row-0": { kg: "12.5", reps: "10", rir: "2", done: true },
      "row-1": { kg: "12.5", reps: "10", rir: "1", done: true },
      "lateral-0": { kg: "5", reps: "10", rir: "2", done: true },
      "lateral-1": { kg: "5", reps: "10", rir: "1", done: true },
      "preacher-0": { kg: "15", reps: "10", rir: "1", done: true },
      "preacher-1": { kg: "15", reps: "10", rir: "0", done: true },
      "triceps-0": { kg: "20", reps: "10", rir: "2", done: true },
      "triceps-1": { kg: "25", reps: "10", rir: "1", done: true },
    },
    date: "2026-06-12",
    bike: "12.5",
    warmup: true,
    cooldown: true,
  },
  "H2-0": {
    entries: {
      "chest-0": { kg: "55", reps: "10", rir: "2", done: true },
      "chest-1": { kg: "55", reps: "10", rir: "2", done: true },
      "chest-2": { kg: "55", reps: "10", rir: "2", done: true },
      "row-0": { kg: "15", reps: "10", rir: "2", done: true },
      "row-1": { kg: "15", reps: "10", rir: "2", done: true },
      "row-2": { kg: "15", reps: "10", rir: "2", done: true },
      "lat-0": { kg: "45", reps: "10", rir: "2", done: true },
      "lat-1": { kg: "45", reps: "10", rir: "2", done: true },
      "lateral-0": { kg: "7", reps: "12", rir: "2", done: true },
      "lateral-1": { kg: "7", reps: "12", rir: "2", done: true },
      "preacher-0": { kg: "15", reps: "10", rir: "1", done: true },
      "preacher-1": { kg: "15", reps: "10", rir: "0", done: true },
      "triceps-0": { kg: "20", reps: "12", rir: "2", done: true },
      "triceps-1": { kg: "20", reps: "12", rir: "1", done: true },
    },
    date: "2026-09-15",
    bike: "15",
    warmup: true,
    cooldown: true,
  },
  "H3-2": {
    entries: {
      "chest-0": { kg: "60", reps: "10", rir: "2", done: true },
      "chest-1": { kg: "60", reps: "10", rir: "2", done: true },
      "chest-2": { kg: "60", reps: "10", rir: "2", done: true },
      "lat-0": { kg: "45", reps: "10", rir: "3", done: true },
      "lat-1": { kg: "45", reps: "10", rir: "1", done: true },
      "lat-2": { kg: "45", reps: "5", rir: "0", done: true },
      "row-0": { kg: "17.5", reps: "10", rir: "1", done: true },
      "row-1": { kg: "17.5", reps: "10", rir: "2", done: true },
      "row-2": { kg: "17.5", reps: "10", rir: "1", done: true },
      "lateral-0": { kg: "7", reps: "12", rir: "2", done: true },
      "lateral-1": { kg: "7", reps: "12", rir: "1", done: true },
      "lateral-2": { kg: "7", reps: "12", rir: "1", done: true },
      "preacher-0": { kg: "15", reps: "10", rir: "1", done: true },
      "preacher-1": { kg: "15", reps: "8", rir: "0", done: true },
      "preacher-2": { kg: "10", reps: "10", rir: "1", done: true },
      "triceps-0": { kg: "25", reps: "12", rir: "2", done: true },
      "triceps-1": { kg: "25", reps: "12", rir: "2", done: true },
      "triceps-2": { kg: "25", reps: "12", rir: "2", done: true },
    },
    setCounts: {
      chest: 3,
      lat: 3,
      row: 3,
      lateral: 3,
      preacher: 3,
      triceps: 3,
    },
    date: "2026-09-26",
    warmup: true,
  },
  "H4-0": {
    entries: {
      "chest-0": { kg: "65", reps: "10", rir: "2", done: true },
      "chest-1": { kg: "65", reps: "10", rir: "1", done: true },
      "chest-2": { kg: "65", reps: "10", rir: "0", done: true },
      "row-0": { kg: "20", reps: "10", rir: "2", done: true },
      "row-1": { kg: "20", reps: "10", rir: "1", done: true },
      "row-2": { kg: "20", reps: "10", rir: "0", done: true },
      "lateral-0": { kg: "12.5", reps: "6", rir: "0", done: true },
      "lateral-1": { kg: "10", reps: "6", rir: "0", done: true },
      "lateral-2": { kg: "7.5", reps: "10", rir: "0", done: true },
      "lateral-3": { kg: "7", reps: "12", rir: "0", done: true },
      "preacher-0": { kg: "10", reps: "10", rir: "2", done: true },
      "preacher-1": { kg: "15", reps: "10", rir: "1", done: true },
      "preacher-2": { kg: "15", reps: "10", rir: "0", done: true },
      "triceps-0": { kg: "25", reps: "12", rir: "2", done: true },
      "triceps-1": { kg: "25", reps: "12", rir: "1", done: true },
      "triceps-2": { kg: "25", reps: "12", rir: "0", done: true },
    },
    setCounts: {
      chest: 3,
      row: 3,
      lateral: 4,
      preacher: 3,
      triceps: 3,
    },
    date: "2026-09-29",
    warmup: true,
    cooldown: true,
  },
  "H4-1": {
    date: "2026-09-29",
    warmup: true,
    cooldown: true,
  },
};

export const empty = ({ withDefaultHistory = true } = {}) => ({
  version: 4,
  maxWeek: DEFAULT_MAX_WEEK,
  startDate: DEFAULT_START_DATE,
  weeks: {},
  criteria: withDefaultHistory ? { ...DEFAULT_CRITERIA } : {},
  lsiTests: withDefaultHistory ? structuredClone(DEFAULT_LSI_TESTS) : {},
  clinicalTests: {},
  proms: withDefaultHistory ? structuredClone(DEFAULT_PROMS) : {},
  sessions: withDefaultHistory ? structuredClone(DEFAULT_HISTORY_SESSIONS) : {},
});

const object = (v) => v && typeof v === "object" && !Array.isArray(v);

function isLegacyOnlySession(s) {
  if (!object(s)) return false;
  const entryKeys = Object.keys(s.entries || {});
  const countKeys = Object.keys(s.setCounts || {});
  const altKeys = Object.keys(s.alts || {});
  const exIds = [
    ...entryKeys.map((k) => k.replace(/-\d+$/, "")),
    ...countKeys,
    ...altKeys,
  ];
  if (exIds.some((id) => PROGRAM_IDS.includes(id))) return false;
  if (exIds.some((id) => LEGACY_IDS.includes(id))) return true;
  if (s.date && s.date <= "2026-10-05") return true;
  return false;
}

function normalizeSession(s) {
  if (!object(s)) throw Error("Seans biçimi geçersiz.");
  const t = { entries: {}, alts: {}, setCounts: {} };
  for (const field of ["date", "bike", "note", "next"]) {
    const v = s[field];
    if (v === undefined || v === "") continue;
    if (typeof v !== "string" || v.length > 5000)
      throw Error("Kayıt alanı geçersiz.");
    t[field] = v;
  }
  // Optional treadmill / field running level logged in this session ("1".."5", "3a_cont", "3a_speed", "3b_cod")
  if (s.runLevel !== undefined && s.runLevel !== "") {
    if (typeof s.runLevel !== "string" || !VALID_RUN_LEVELS.has(s.runLevel)) {
      throw Error("Koşu seviyesi geçersiz.");
    }
    t.runLevel = s.runLevel;
  }
  // Optional 24-hour tissue response monitoring fields (chip/dropdown values)
  if (s.antKneePain !== undefined && s.antKneePain !== "") {
    if (
      typeof s.antKneePain !== "string" ||
      !VALID_ANT_KNEE_PAIN.has(s.antKneePain)
    )
      throw Error("Diz önü ağrı değeri geçersiz.");
    t.antKneePain = s.antKneePain;
  }
  if (s.achillesScore !== undefined && s.achillesScore !== "") {
    const n = Number(s.achillesScore);
    if (
      typeof s.achillesScore !== "string" ||
      !Number.isInteger(n) ||
      n < 0 ||
      n > 10
    )
      throw Error("Aşil skoru geçersiz.");
    t.achillesScore = String(n);
  }
  if (s.jointSwelling !== undefined && s.jointSwelling !== "") {
    if (
      typeof s.jointSwelling !== "string" ||
      !VALID_JOINT_SWELLING.has(s.jointSwelling)
    )
      throw Error("Eklem şişliği değeri geçersiz.");
    t.jointSwelling = s.jointSwelling;
  }
  for (const field of [
    "physio",
    "reduce",
    "warmup",
    "cooldown",
    "skipped",
    "maintenance",
    "maxLsiTest",
    "maint_wall_sit",
    "maint_chair_bridge",
    "maint_copenhagen",
    "maint_hip_abduction",
    "maint_calf_iso",
    "maint_step_split",
    "warmup_bike",
    "warmup_slr",
    "warmup_bridge",
    "warmup_reverse_walk",
    "early_s3_footwork",
    "early_s3_pogo",
    "early_s3_wall_pass",
    "field_3a_fig8_shuffle",
    "field_3a_45deg_ladder",
    "field_3a_pass_slalom",
    "field_3b_cuts_decel",
    "field_3b_longpass_shot",
    "field_3b_hurdle_hops",
  ]) {
    if (s[field] === true) t[field] = true;
  }
  if (object(s.maintPresc)) {
    t.maintPresc = {};
    for (const [mid, presc] of Object.entries(s.maintPresc)) {
      if (!MAINT_ITEM_IDS.has(mid)) continue;
      if (typeof presc !== "string" || presc.length > 64)
        throw Error("Evde bakım seçimi geçersiz.");
      if (presc) t.maintPresc[mid] = presc;
    }
    if (!Object.keys(t.maintPresc).length) delete t.maintPresc;
  }
  if (object(s.alts)) {
    for (const [id, alt] of Object.entries(s.alts)) {
      if (!ALL_EXERCISE_IDS.has(id)) continue;
      if (typeof alt !== "string" || alt.length > 160)
        throw Error("Hareket adı geçersiz.");
      t.alts[id] = alt;
    }
  }
  if (object(s.setCounts)) {
    for (const [id, count] of Object.entries(s.setCounts)) {
      if (!ALL_EXERCISE_IDS.has(id)) continue;
      if (!Number.isInteger(count) || count < 0 || count > MAX_SETS)
        throw Error("Set sayısı geçersiz.");
      t.setCounts[id] = count;
    }
  }
  if (object(s.entries)) {
    for (const [ek, v] of Object.entries(s.entries)) {
      const m = /^([a-z0-9_]+)-(\d+)$/.exec(ek);
      if (!m || !ALL_EXERCISE_IDS.has(m[1]) || Number(m[2]) >= MAX_SETS) {
        throw Error(
          "Desteklenmeyen set kaydı. İçe aktarma durduruldu; dosyan korunuyor.",
        );
      }
      if (!object(v)) continue;
      const e = {};
      for (const f of ["kg", "cm", "reps", "rir", "seconds"]) {
        if (v[f] === undefined || v[f] === "") continue;
        if (
          typeof v[f] !== "string" ||
          v[f].length > 20 ||
          !Number.isFinite(Number(v[f])) ||
          Number(v[f]) < 0
        )
          throw Error("Set değeri geçersiz.");
        e[f] = v[f];
      }
      if (v.done === true) e.done = true;
      if (Object.keys(e).length) t.entries[ek] = e;
    }
  }
  for (const f of ["entries", "alts", "setCounts"])
    if (!Object.keys(t[f]).length) delete t[f];
  return t;
}

export function normalize(raw) {
  if (
    !raw ||
    ![1, 2, 3, 4].includes(raw.version) ||
    !object(raw.sessions) ||
    !object(raw.weeks)
  )
    throw Error("Kayıt biçimi geçersiz.");

  const out = empty({ withDefaultHistory: true });

  if (
    raw.maxWeek !== undefined &&
    Number.isInteger(raw.maxWeek) &&
    raw.maxWeek >= 1 &&
    raw.maxWeek <= MAX_WEEKS
  ) {
    out.maxWeek = raw.maxWeek;
  }

  if (
    typeof raw.startDate === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(raw.startDate) &&
    !Number.isNaN(Date.parse(raw.startDate + "T12:00:00Z"))
  ) {
    out.startDate = raw.startDate;
  }

  for (let w = 1; w <= MAX_WEEKS; w++) {
    if (raw.weeks[w] === true) out.weeks[w] = true;
  }

  if (object(raw.criteria)) {
    out.criteria = {};
    for (const [cid, val] of Object.entries(raw.criteria)) {
      if (typeof cid === "string" && cid.length <= 64 && val === true) {
        out.criteria[cid] = true;
      }
    }
    // One-time migration for pre-5th-month records (where proms & clinicalTests did not exist yet):
    // seed completed Faz 3A running thresholds alongside run_lvl_5 without overriding post-migration edits.
    if (
      !object(raw.proms) &&
      !object(raw.clinicalTests) &&
      out.criteria.run_lvl_5 === true &&
      raw.criteria.run_3a_cont === undefined &&
      raw.criteria.run_3a_speed === undefined
    ) {
      out.criteria.run_3a_cont = true;
      out.criteria.run_3a_speed = true;
    }
  }

  if (object(raw.lsiTests)) {
    out.lsiTests = {};
    for (const [exId, rec] of Object.entries(raw.lsiTests)) {
      if (!LSI_EXERCISE_IDS.has(exId) || !object(rec)) continue;
      const item = {};
      for (const f of ["rKg", "rReps", "lKg", "lReps"]) {
        if (rec[f] === undefined || rec[f] === "") continue;
        if (
          typeof rec[f] !== "string" ||
          rec[f].length > 20 ||
          !Number.isFinite(Number(rec[f])) ||
          Number(rec[f]) < 0
        )
          throw Error("LSI test değeri geçersiz.");
        item[f] = rec[f];
      }
      if (Object.keys(item).length) out.lsiTests[exId] = item;
    }
  }

  if (object(raw.clinicalTests)) {
    const clin = {};
    if (
      typeof raw.clinicalTests.date === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(raw.clinicalTests.date) &&
      !Number.isNaN(Date.parse(raw.clinicalTests.date + "T12:00:00Z"))
    ) {
      clin.date = raw.clinicalTests.date;
    }
    for (const f of CLINICAL_NUMERIC_FIELDS) {
      const v = raw.clinicalTests[f];
      if (v === undefined || v === "") continue;
      if (
        typeof v !== "string" ||
        v.length > 20 ||
        !Number.isFinite(Number(v)) ||
        Number(v) < 0
      )
        throw Error("Pro klinik test değeri geçersiz.");
      clin[f] = v;
    }
    for (const [f, allowed] of Object.entries(CLINICAL_ENUM_FIELDS)) {
      const v = raw.clinicalTests[f];
      if (v === undefined || v === "") continue;
      if (typeof v !== "string" || !allowed.has(v))
        throw Error("Klinik eklem/ROM seçimi geçersiz.");
      clin[f] = v;
    }
    out.clinicalTests = clin;
  }

  if (object(raw.proms)) {
    const proms = {};
    for (const df of ["date", "nextDate"]) {
      const v = raw.proms[df];
      if (
        typeof v === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(v) &&
        !Number.isNaN(Date.parse(v + "T12:00:00Z"))
      ) {
        proms[df] = v;
      }
    }
    if (raw.proms.ikdc !== undefined && raw.proms.ikdc !== "") {
      const n = Number(raw.proms.ikdc);
      if (
        typeof raw.proms.ikdc !== "string" ||
        raw.proms.ikdc.length > 10 ||
        !Number.isFinite(n) ||
        n < 0 ||
        n > 100
      )
        throw Error("IKDC skoru geçersiz.");
      proms.ikdc = raw.proms.ikdc;
    }
    if (object(raw.proms.items)) {
      const items = {};
      for (const [mk, mv] of Object.entries(raw.proms.items)) {
        if (!ACLRSI_ITEM_IDS.has(mk) || mv === undefined || mv === "") continue;
        const n = Number(mv);
        if (
          typeof mv !== "string" ||
          mv.length > 10 ||
          !Number.isFinite(n) ||
          n < 0 ||
          n > 10
        )
          throw Error("ACL-RSI madde puanı geçersiz.");
        items[mk] = mv;
      }
      if (Object.keys(items).length) proms.items = items;
    }
    out.proms = proms;
  }

  for (const [k, s] of Object.entries(raw.sessions)) {
    if (!s) continue;
    const isArchiveKey = /^H[1-4]-[0-2]$/.test(k);
    const activeMatch = /^([1-9]|[1-4][0-9]|5[0-2])-([0-2])$/.exec(k);
    if (!isArchiveKey && !activeMatch) {
      throw Error("Desteklenmeyen seans. İçe aktarma durduruldu.");
    }
    const norm = normalizeSession(s);
    if (!Object.keys(norm).length) continue;

    if (isArchiveKey) {
      out.sessions[k] = norm;
      continue;
    }

    const w = Number(activeMatch[1]);
    if (w > out.maxWeek) out.maxWeek = w;

    // If importing a v3 personal backup (e.g. training-log-2026-10-18.json) where weeks 1-4
    // contain the September/June legacy block, preserve them in the H1..H4 archive slots
    // so Week 1..4 of the new ACL + Hypertrophy program remain clean for new sessions.
    if (
      raw.version === 3 &&
      w <= 4 &&
      isLegacyOnlySession(norm) &&
      (norm.date || k === "3-0")
    ) {
      if (k !== "3-0") out.sessions[`H${k}`] = norm;
    } else {
      out.sessions[k] = norm;
    }
  }

  return out;
}

const flatten = (obj, prefix = [], out = new Map()) => {
  for (const [k, v] of Object.entries(obj)) {
    const p = [...prefix, k];
    if (v && typeof v === "object") flatten(v, p, out);
    else out.set(JSON.stringify(p), v);
  }
  return out;
};

function inflate(map) {
  const root = empty({ withDefaultHistory: false });
  for (const [key, value] of map) {
    const path = JSON.parse(key);
    let p = root;
    for (const part of path.slice(0, -1)) p = p[part] || (p[part] = {});
    p[path.at(-1)] = value;
  }
  return normalize(root);
}

export const same = (a, b) =>
  JSON.stringify(normalize(a)) === JSON.stringify(normalize(b));

export function merge(base, local, remote, choice) {
  const b = flatten(normalize(base)),
    l = flatten(normalize(local)),
    r = flatten(normalize(remote)),
    out = new Map(),
    conflicts = [];
  for (const k of new Set([...b.keys(), ...l.keys(), ...r.keys()])) {
    const path = JSON.parse(k);
    if (path[0] === "version") {
      out.set(k, 4);
      continue;
    }
    if (path[0] === "maxWeek") {
      const maxW = Math.max(
        Number(b.get(k) || DEFAULT_MAX_WEEK),
        Number(l.get(k) || DEFAULT_MAX_WEEK),
        Number(r.get(k) || DEFAULT_MAX_WEEK),
      );
      out.set(k, maxW);
      continue;
    }
    const bv = b.get(k),
      lv = l.get(k),
      rv = r.get(k),
      lc = lv !== bv,
      rc = rv !== bv;
    const conflict = lc && rc && lv !== rv;
    if (conflict) conflicts.push(path);
    const value = conflict ? (choice === "remote" ? rv : lv) : lc ? lv : rv;
    if (value !== undefined) out.set(k, value);
  }
  return { data: inflate(out), conflicts };
}
