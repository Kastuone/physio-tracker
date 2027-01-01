import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { empty, normalize, merge } from "../public/sync-core.js";
import { prescription } from "../public/program.js";
import { readRecordBlob, writeRecordBlob } from "../lib/record-store.js";
import {
  authenticated,
  issueSession,
  COOKIE,
  verifyCode,
  sameOrigin,
} from "../lib/auth.js";

const oldV3 = {
  version: 3,
  weeks: { 2: true },
  sessions: {
    "1-0": {
      entries: { "chest-0": { kg: "45", reps: "10", rir: "2", done: true } },
      date: "2026-09-15",
      bike: "15",
      warmup: true,
      cooldown: true,
    },
    "4-0": {
      entries: { "chest-0": { kg: "65", reps: "10", rir: "2", done: true } },
      date: "2026-09-29",
      warmup: true,
    },
  },
};

test("v3 personal log migration preserves legacy sessions in H-archive and seeds default history", () => {
  const result = normalize(oldV3);
  assert.equal(result.version, 4);
  assert.equal(result.sessions["H1-0"].entries["chest-0"].kg, "45");
  assert.equal(result.sessions["H4-0"].entries["chest-0"].kg, "65");
  assert.equal(result.sessions["1-0"], undefined);
  assert.deepEqual(normalize(result), result);
});

test("extra sets, dynamic weeks, runLevel and Stage 2+ exercises survive normalization and 3-way merge", () => {
  const base = empty(),
    local = structuredClone(base),
    remote = structuredClone(base);
  local.maxWeek = 26;
  local.sessions["1-0"] = {
    entries: {
      "leg_press_ecc-5": { kg: "22.5", reps: "10", done: true },
    },
    setCounts: { leg_press_ecc: 6 },
  };
  local.sessions["7-0"] = {
    warmup_bike: true,
    warmup_reverse_walk: true,
    runLevel: "2",
    early_s3_footwork: true,
    entries: {
      "uni_leg_extension-0": { kg: "15", reps: "12", rir: "2", done: true },
    },
  };
  remote.criteria = { rtr_sit_stand: true };
  remote.sessions["1-0"] = {
    note: "İkinci cihaz seans notu",
  };
  const result = merge(base, local, remote);
  assert.equal(result.conflicts.length, 0);
  assert.equal(result.data.maxWeek, 26);
  assert.equal(result.data.criteria.rtr_sit_stand, true);
  assert.equal(
    result.data.sessions["1-0"].entries["leg_press_ecc-5"].kg,
    "22.5",
  );
  assert.equal(result.data.sessions["1-0"].note, "İkinci cihaz seans notu");
  assert.equal(result.data.sessions["7-0"].runLevel, "2");
  assert.equal(result.data.sessions["7-0"].warmup_reverse_walk, true);
  assert.equal(
    result.data.sessions["7-0"].entries["uni_leg_extension-0"].kg,
    "15",
  );
  assert.equal(prescription(result.data, 1, 0)[0].count, 6);
});

test("conflicting values require explicit choice; non-conflicting fields survive both choices", () => {
  const base = empty(),
    a = structuredClone(base),
    b = structuredClone(base);
  a.sessions["1-0"] = { entries: { "leg_press_ecc-0": { kg: "20" } } };
  b.sessions["1-0"] = {
    entries: { "leg_press_ecc-0": { kg: "25" } },
    next: "Dizde şişlik yok",
  };
  const result = merge(base, a, b);
  assert.equal(result.conflicts.length, 1);
  assert.equal(
    merge(base, a, b, "remote").data.sessions["1-0"].entries["leg_press_ecc-0"]
      .kg,
    "25",
  );
  assert.equal(
    merge(base, a, b, "local").data.sessions["1-0"].next,
    "Dizde şişlik yok",
  );
});

test("prescription reflects Stage 1 & Stage 2+ sets, Stage 3 rep shift, and autoregulation reductions", () => {
  const d = empty(),
    total = (w, day) =>
      prescription(d, w, day).reduce((n, r) => n + r.target, 0);
  // Stage 1 (Week 1): Day A = 33 sets, Day B = 32 sets, Day C = 25 sets
  assert.deepEqual(
    [0, 1, 2].map((i) => total(1, i)),
    [33, 32, 25],
  );
  // Stage 2+ (Week 7 / Post-Op 17): Day A = 32 sets, Day B = 33 sets, Day C = 28 sets
  assert.deepEqual(
    [0, 1, 2].map((i) => total(7, i)),
    [32, 33, 28],
  );
  // Stage 3A (Week 9+ / Week 14) shifts ACL compounds to 6-8 and uni_leg_extension to 8-10
  const stage3aRows = prescription(d, 9, 0);
  assert.equal(stage3aRows[0].lo, 6);
  assert.equal(stage3aRows[0].hi, 8);
  assert.equal(stage3aRows[2].id, "uni_leg_extension");
  assert.equal(stage3aRows[2].lo, 8);
  assert.equal(stage3aRows[2].hi, 10);
  const stage3Row = prescription(d, 14, 0)[0];
  assert.equal(stage3Row.lo, 6);
  assert.equal(stage3Row.hi, 8);
  // Autoregulation reduce (-1 per exercise)
  d.sessions["1-0"] = { reduce: true };
  assert.equal(total(1, 0), 24);
});

test("Faz 3A run levels, default run_lvl_5 toggle, outdoor drill flags, drop_land cm/kg, and lsiTests survive normalize and merge", () => {
  const base = empty();
  assert.equal(base.criteria.run_lvl_5, true);
  const local = structuredClone(base),
    remote = structuredClone(base);
  delete local.criteria.run_lvl_5; // user can uncheck default criterion
  local.sessions["9-0"] = {
    runLevel: "3a_speed",
    field_3a_fig8_shuffle: true,
    maintenance: true,
    maint_wall_sit: true,
    maint_calf_iso: true,
    entries: {
      "drop_land-0": { kg: "30", reps: "8", done: true },
    },
  };
  remote.lsiTests = {
    uni_leg_press: { rKg: "60", rReps: "10", lKg: "70", lReps: "10" },
  };
  const result = merge(base, local, remote);
  assert.equal(result.conflicts.length, 0);
  assert.equal(result.data.criteria.run_lvl_5, undefined);
  assert.equal(result.data.sessions["9-0"].runLevel, "3a_speed");
  assert.equal(result.data.sessions["9-0"].field_3a_fig8_shuffle, true);
  assert.equal(result.data.sessions["9-0"].maintenance, true);
  assert.equal(result.data.sessions["9-0"].maint_wall_sit, true);
  assert.equal(result.data.sessions["9-0"].maint_calf_iso, true);
  assert.equal(result.data.sessions["9-0"].entries["drop_land-0"].kg, "30");
  assert.equal(result.data.lsiTests.uni_leg_press.rKg, "60");
});

test("5th-month clinicalTests, proms (ACL-RSI & IKDC), 24h tissue response, 3b_cod and new gym exercises survive 3-way merge", () => {
  const base = empty();
  assert.equal(base.criteria.run_3a_cont, true);
  assert.equal(base.criteria.run_3a_speed, true);
  assert.equal(base.lsiTests.uni_leg_extension.rKg, "36");
  assert.equal(base.lsiTests.uni_leg_curl.rKg, "32");
  assert.equal(base.proms.date, "2027-01-01");
  assert.equal(base.proms.items.m4, "7");
  assert.equal(base.proms.items.m9, "6");

  const local = structuredClone(base),
    remote = structuredClone(base);

  local.clinicalTests = {
    date: "2027-01-30",
    iso60QuadR: "240",
    iso60QuadL: "280",
    iso60HamR: "155",
    iso60HamL: "160",
    slCmjR: "18",
    slCmjL: "20",
    singleHopLsi: "88",
    hyperExt: "equal",
    fullFlex: "equal",
    effusion: "none",
  };
  local.sessions["13-0"] = {
    runLevel: "3b_cod",
    maxLsiTest: true,
    antKneePain: "1",
    achillesScore: "2",
    jointSwelling: "none",
    maint_copenhagen: true,
    maint_hip_abduction: true,
    maintPresc: { maint_wall_sit: "4 × 45 sn (%65–70 Sağ)" },
    entries: {
      "mod_uni_leg_extension-0": { kg: "32", reps: "10", rir: "2", done: true },
      "hip_abd_sl_rdl-0": { kg: "12.5", reps: "10", rir: "2", done: true },
      "standing_gastroc_calf-0": { kg: "15", reps: "12", rir: "1", done: true },
    },
  };
  local.sessions["13-1"] = {
    entries: {
      "prone_deep_leg_curl-0": { kg: "25", reps: "10", rir: "1", done: true },
      "seated_soleus_calf-0": { kg: "30", reps: "15", rir: "1", done: true },
    },
  };
  local.sessions["13-2"] = {
    entries: {
      "copenhagen_adductor-0": { kg: "0", reps: "30", done: true },
    },
  };

  remote.proms.ikdc = "74";
  remote.proms.items.m9 = "8";

  const merged = merge(base, local, remote);
  assert.equal(merged.conflicts.length, 0);
  assert.equal(merged.data.clinicalTests.iso60QuadR, "240");
  assert.equal(merged.data.clinicalTests.effusion, "none");
  assert.equal(merged.data.proms.ikdc, "74");
  assert.equal(merged.data.proms.items.m9, "8");
  assert.equal(merged.data.proms.items.m4, "7");
  assert.equal(merged.data.sessions["13-0"].runLevel, "3b_cod");
  assert.equal(merged.data.sessions["13-0"].antKneePain, "1");
  assert.equal(merged.data.sessions["13-0"].achillesScore, "2");
  assert.equal(
    merged.data.sessions["13-0"].maintPresc.maint_wall_sit,
    "4 × 45 sn (%65–70 Sağ)",
  );
  assert.equal(
    merged.data.sessions["13-1"].entries["prone_deep_leg_curl-0"].kg,
    "25",
  );
  assert.equal(
    merged.data.sessions["13-2"].entries["copenhagen_adductor-0"].reps,
    "30",
  );
});

test("unsupported sets, invalid runLevel and corrupt imports are rejected rather than silently truncated", () => {
  const d = empty();
  d.sessions["1-0"] = { entries: { "leg_press_ecc-20": { kg: "20" } } };
  assert.throws(() => normalize(d));
  assert.throws(() => normalize({ version: 99, weeks: {}, sessions: {} }));
  d.sessions["1-0"] = { entries: { "leg_press_ecc-0": { kg: "-1" } } };
  assert.throws(() => normalize(d));
  const badRun = empty();
  badRun.sessions["7-0"] = { runLevel: "9" };
  assert.throws(() => normalize(badRun));
});

test("Blob reads preserve the strong ETag; weak versions are refused", async () => {
  let opts;
  const result = await readRecordBlob("test", async (path, o) => {
    opts = o;
    return { blob: { etag: '"strong"' } };
  });
  assert.equal(result.blob.etag, '"strong"');
  assert.equal(opts.headers["Accept-Encoding"], "identity");
  await assert.rejects(
    readRecordBlob("test", async () => ({ blob: { etag: 'W/"weak"' } })),
  );
});

test("Blob writes use ifMatch and first-write protection, never blind overwrite", async () => {
  const calls = [];
  const writer = async (...args) => {
    calls.push(args);
    return { etag: '"new"' };
  };
  await writeRecordBlob(empty(), '"old"', writer, "test");
  await writeRecordBlob(empty(), null, writer, "test");
  assert.equal(calls[0][2].ifMatch, '"old"');
  assert.equal(calls[1][2].allowOverwrite, false);
  assert.equal(calls[0][2].access, "private");
});

test("existing authentication retains signed expiry cookie and origin checks", () => {
  process.env.FITNESS_ACCESS_HASH = createHash("sha256")
    .update("fictional-test-code")
    .digest("hex");
  process.env.FITNESS_SESSION_SECRET = "test-only-secret-not-for-deployment";
  process.env.FITNESS_ORIGIN = "https://test.invalid";
  assert.equal(verifyCode("fictional-test-code"), true);
  assert.equal(verifyCode("wrong"), false);
  const token = issueSession();
  assert.equal(
    authenticated({ headers: { cookie: `${COOKIE}=${token}` } }),
    true,
  );
  assert.equal(
    authenticated({ headers: { cookie: `${COOKIE}=${token}x` } }),
    false,
  );
  assert.equal(
    sameOrigin({ headers: { origin: "https://test.invalid" } }),
    true,
  );
  assert.equal(
    sameOrigin({ headers: { origin: "https://other.invalid" } }),
    false,
  );
});
