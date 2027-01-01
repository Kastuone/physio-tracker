import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
import * as core from "../public/sync-core.js";
import * as program from "../public/program.js";
import { icon } from "../public/icons.js";
import { getExerciseVisual } from "../public/exercise-visuals.js";

const html = await readFile(
  new URL("../public/index.html", import.meta.url),
  "utf8",
);
const src = (
  await readFile(new URL("../public/app.js", import.meta.url), "utf8")
)
  .replace(/\r\n/g, "\n")
  .replace(/^import[\s\S]*?;\n/gm, "")
  .replace(/import\(["']\.\/sync\.js["']\)/, "Promise.resolve()");

const KEY = "upper-body-4weeks-v1";

function app({ demo = false, stored = {}, quota = false } = {}) {
  const dom = new JSDOM(html, {
    url: "https://test.invalid/" + (demo ? "?demo=1" : ""),
    runScripts: "outside-only",
    pretendToBeVisual: true,
  });
  const w = dom.window;
  w.scrollTo = () => {};
  w.setInterval = () => 1;
  w.matchMedia = () => ({ matches: true });
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  w.__deps = { ...core, ...program, icon, getExerciseVisual };
  for (const [k, v] of Object.entries(stored)) w.localStorage.setItem(k, v);
  if (quota)
    w.Storage.prototype.setItem = function () {
      throw new Error("QuotaExceededError");
    };
  w.eval(
    "const {empty,normalize,merge,MAX_SETS,MAX_WEEKS,DEFAULT_MAX_WEEK,DAYS,EXERCISES,STAGES,WARMUP_PROTOCOL,SURGERY_DATE,ISO_6M_TARGET_DATE,RTS_TARGET_WEEKS,RTC_MIN_MONTHS,RTC_TARGET_DATE,CLINICAL_PROFILE,PR_TRACKED_EXERCISES,ACLRSI_SUBSCALES,ACLRSI_ITEMS,calcAclRsiScores,STAGE2_UPGRADE_WEEK,STAGE3A_START_WEEK,JAN15_RAMP_WEEK,STAGE3B_START_WEEK,STAGE4A_START_WEEK,STAGE4B_START_WEEK,RUNNING_PROTOCOL,EARLY_STAGE3_PROTOCOL,OUTDOOR_DRILLS_PROTOCOL,SINGLE_LEG_FAST_FLOW_NOTE,EXAM_MAINTENANCE_PROTOCOL,RETURN_RAMP_NOTE,LSI_TEST_EXERCISES,CLINICAL_MILESTONES,ACTIVE_RESTRICTIONS,formatRunLevel,formatRunLevelShort,getWarmupForWeek,getDayRows,getDayFocus,getStageForWeek,getSubPhaseForWeek,postOpWeek,postOpWeekForDate,postOpMonthsForDate,isNineMonthsPostOp,programWeekForDate,prescription,icon,getExerciseVisual}=window.__deps;\n" +
      src,
  );
  return {
    dom,
    w,
    d: w.document,
    close: () => setTimeout(() => w.close(), 20),
  };
}

function fill(a, selector, value) {
  const el = a.d.querySelector(selector);
  assert.ok(el, selector);
  el.value = value;
  el.dispatchEvent(new a.w.Event("input", { bubbles: true }));
}

const input = (key, field) => `[data-entry="${key}"] [data-field="${field}"]`;
const click = (a, selector) => {
  const el = a.d.querySelector(selector);
  assert.ok(el, selector);
  el.click();
};

test("complete flow: log ACL & hypertrophy sets, switch days, verify background & embedded history", () => {
  let a = app();
  assert.equal(a.d.documentElement.dataset.theme, "dark");
  assert.equal(a.d.body.dataset.day, "0");

  assert.equal(a.d.getElementById("hero-showcase").hidden, false);
  assert.equal(a.d.getElementById("hero-weekly-pct").textContent, "0%");
  assert.equal(a.d.getElementById("hero-weekly-volume").textContent, "0 kg");
  assert.equal(a.d.querySelectorAll(".hero-prog-item.is-done").length, 0);
  assert.match(
    a.d.getElementById("hero-program-title").textContent,
    /BUGÜNKÜ PROGRAM \(GÜN A: SALI\)/,
  );
  assert.equal(a.d.querySelectorAll(".hero-prog-item").length, 4);

  click(a, "#theme-toggle");
  assert.equal(a.d.documentElement.dataset.theme, "light");
  click(a, "#theme-toggle");
  assert.equal(a.d.documentElement.dataset.theme, "dark");

  fill(a, input("leg_press_ecc-0", "kg"), "20");
  fill(a, input("leg_press_ecc-0", "reps"), "12");
  click(a, '[data-done="leg_press_ecc-0"]');
  assert.equal(
    a.w.fitnessApp.getData().sessions["1-0"].entries["leg_press_ecc-0"].done,
    true,
  );

  click(a, '[data-day="1"]');
  assert.equal(a.d.body.dataset.day, "1");
  assert.equal(a.d.querySelectorAll(".hero-prog-item.is-done").length, 0);
  assert.match(
    a.d.getElementById("hero-program-title").textContent,
    /BUGÜNKÜ PROGRAM \(GÜN B: PERŞEMBE\)/,
  );
  click(a, '[data-day="0"]');
  assert.equal(a.d.querySelector(input("leg_press_ecc-0", "kg")).value, "20");

  const stored = a.w.localStorage.getItem(KEY);
  a.close();
  a = app({ stored: { [KEY]: stored } });
  assert.equal(a.d.querySelector(input("leg_press_ecc-0", "kg")).value, "20");

  click(a, '[data-view="history"]');
  assert.equal(a.d.getElementById("hero-showcase").hidden, true);
  const historyText = a.d.getElementById("history-list").textContent;
  assert.match(historyText, /20 kg × 12 tekrar/);
  assert.match(historyText, /65 \/ 65 \/ 65 kg × 10 \/ 10 \/ 10 tekrar/);
  a.close();
});

test("dashboard completion and volume use workout records, not preview defaults or stale UI checks", () => {
  const uiState = JSON.stringify({
    week: 1,
    day: 0,
    view: "training",
    heroChecks: { "1-0-leg_press_ecc": true, "1-0-step_up": true },
  });
  let a = app({ stored: { "fitness-ui-v2": uiState } });
  assert.equal(a.d.querySelectorAll(".hero-prog-item.is-done").length, 0);
  assert.equal(a.d.getElementById("hero-weekly-duration"), null);
  assert.ok(a.d.getElementById("hero-ring-value"));
  assert.ok(a.d.getElementById("hero-ring-phase"));
  assert.ok(a.d.getElementById("hero-ring-rts"));
  assert.match(
    a.d.getElementById("hero-roadmap-countdown").textContent,
    /6\. Ay İzokinetik.*Mart 2027 Sahaya Dönüş/s,
  );
  a.close();

  a = app();
  for (let n = 0; n < 4; n++) {
    fill(a, input(`leg_press_ecc-${n}`, "kg"), "20");
    fill(a, input(`leg_press_ecc-${n}`, "reps"), "12");
    click(a, `[data-done="leg_press_ecc-${n}"]`);
  }
  assert.equal(a.d.querySelectorAll(".hero-prog-item.is-done").length, 1);
  assert.equal(a.d.getElementById("hero-weekly-done").textContent, "4/90 set");
  assert.equal(a.d.getElementById("hero-weekly-volume").textContent, "960 kg");
  assert.match(a.d.getElementById("hero-perf-chart").textContent, /960/);
  a.close();
});

test("unlimited week addition and 4-stage periodization transitions work", () => {
  const a = app();
  assert.match(a.d.getElementById("stage-banner").textContent, /1\. AŞAMA/);
  assert.equal(a.d.getElementById("running-protocol-card").hidden, true);
  assert.equal(a.d.getElementById("early-stage3-card").hidden, true);

  // Select week 7 -> Post-Op Week 17 (Stage 2) auto-upgrade
  const weekSelect = a.d.getElementById("week");
  weekSelect.value = "7";
  weekSelect.dispatchEvent(new a.w.Event("change", { bubbles: true }));
  assert.match(a.d.getElementById("stage-banner").textContent, /2\. AŞAMA/);
  assert.equal(a.d.getElementById("running-protocol-card").hidden, false);
  assert.equal(a.d.getElementById("early-stage3-card").hidden, false);

  // Verify 10-min warm-up (2 steps: bike + reverse walk) and Unilateral Leg Extension on Tuesday & Saturday
  assert.equal(a.d.querySelectorAll("[data-warmup-item]").length, 2);
  assert.ok(a.d.getElementById("exercise-uni_leg_extension"));
  assert.ok(a.d.getElementById("exercise-bulgarian_split_squat"));

  // Log treadmill running level 3
  click(a, '[data-run-level="3"]');
  assert.equal(a.w.fitnessApp.getData().sessions["7-0"].runLevel, "3");
  assert.match(
    a.d.getElementById("running-status-badge").textContent,
    /Seviye 3/,
  );

  // Switch to Saturday on Week 7 -> verify 2nd frequency Unilateral Leg Extension & Drop Land
  click(a, '[data-day="2"]');
  assert.ok(a.d.getElementById("exercise-uni_leg_extension"));
  assert.ok(a.d.getElementById("exercise-drop_land"));

  // Add a new week beyond default maxWeek (22 -> 23, Stage 4)
  click(a, "#add-week");
  assert.equal(a.w.fitnessApp.getData().maxWeek, 23);
  assert.equal(a.d.getElementById("week").value, "23");
  assert.match(a.d.getElementById("stage-banner").textContent, /4\. AŞAMA/);
  a.close();
});

test("add/remove set retains hidden values and restores them after reload", () => {
  let a = app();
  click(a, '[data-plus="leg_press_ecc"]');
  fill(a, input("leg_press_ecc-4", "kg"), "25");
  fill(a, input("leg_press_ecc-4", "reps"), "10");
  click(a, '[data-done="leg_press_ecc-4"]');
  click(a, '[data-minus="leg_press_ecc"]');
  assert.equal(a.d.querySelector(input("leg_press_ecc-4", "kg")), null);
  assert.equal(
    a.w.fitnessApp.getData().sessions["1-0"].entries["leg_press_ecc-4"].kg,
    "25",
  );
  const stored = a.w.localStorage.getItem(KEY);
  a.close();
  a = app({ stored: { [KEY]: stored } });
  click(a, '[data-plus="leg_press_ecc"]');
  assert.equal(a.d.querySelector(input("leg_press_ecc-4", "kg")).value, "25");
  assert.equal(
    a.d
      .querySelector('[data-done="leg_press_ecc-4"]')
      .getAttribute("aria-pressed"),
    "true",
  );
  a.close();
});

test("clearing completed weight reopens set; negative values in custom input are never saved", () => {
  const a = app();
  fill(a, input("leg_press_ecc-0", "kg"), "0");
  fill(a, input("leg_press_ecc-0", "reps"), "12");
  click(a, '[data-done="leg_press_ecc-0"]');
  fill(a, input("leg_press_ecc-0", "kg"), "");
  assert.equal(
    a.w.fitnessApp.getData().sessions["1-0"].entries["leg_press_ecc-0"].done,
    undefined,
  );
  // Switch kg cell to custom input ("Özel...") and attempt invalid negative value
  const sel = a.d.querySelector(input("leg_press_ecc-0", "kg"));
  sel.value = "__custom__";
  sel.dispatchEvent(new a.w.Event("change", { bubbles: true }));
  fill(a, input("leg_press_ecc-0", "kg"), "-10");
  assert.equal(
    a.w.fitnessApp.getData().sessions["1-0"].entries["leg_press_ecc-0"].kg,
    undefined,
  );
  assert.equal(
    a.d
      .querySelector(input("leg_press_ecc-0", "kg"))
      .getAttribute("aria-invalid"),
    "true",
  );
  a.close();
});

test("quota failure never reports saved and blocks sync, retaining in-memory draft", () => {
  const a = app({ quota: true });
  fill(a, input("leg_press_ecc-0", "kg"), "20");
  assert.equal(a.w.fitnessApp.canSync(), false);
  assert.equal(
    a.w.fitnessApp.getData().sessions["1-0"].entries["leg_press_ecc-0"].kg,
    "20",
  );
  assert.equal(a.d.getElementById("save-label").textContent, "Kaydedilemedi");
  assert.equal(a.d.getElementById("storage-error").hidden, false);
  a.close();
});

test("corrupt local data is not overwritten and cannot sync", () => {
  const a = app({ stored: { [KEY]: "{corrupt" } });
  assert.equal(a.w.localStorage.getItem(KEY), "{corrupt");
  assert.equal(a.w.fitnessApp.canSync(), false);
  assert.equal(
    a.d.querySelector(input("leg_press_ecc-0", "kg")).disabled,
    true,
  );
  a.close();
});

test("all 3 days render exercise visuals and prior references from archived logs", () => {
  const a = app();
  const expectedCounts = [9, 9, 8];
  for (const day of [0, 1, 2]) {
    click(a, `[data-day="${day}"]`);
    assert.equal(a.d.querySelectorAll(".exercise").length, expectedCounts[day]);
    assert.ok(
      a.d.querySelectorAll(".exercise-visual-card svg").length >=
        expectedCounts[day],
    );
  }
  click(a, '[data-day="0"]');
  assert.match(
    a.d.getElementById("exercise-incline_db_press").textContent,
    /65 \/ 65 \/ 65 kg × 10 \/ 10 \/ 10 tekrar/,
  );
  a.close();
});

const UIKEY = "fitness-ui-v2";
const tick = (a, el, checked) => {
  el.checked = checked;
  el.dispatchEvent(new a.w.Event("change", { bubbles: true }));
};

test("old warm-up flag does not pre-tick the three warm-up steps, and each step can be unticked", () => {
  const stored = JSON.stringify({
    version: 4,
    weeks: {},
    sessions: { "1-0": { warmup: true } },
  });
  const a = app({ stored: { [KEY]: stored } });
  const boxes = () => [...a.d.querySelectorAll("[data-warmup-item]")];
  assert.equal(boxes().length, 3);
  assert.ok(boxes().every((b) => !b.checked));
  assert.equal(a.d.getElementById("warmup").checked, false);
  assert.match(a.d.getElementById("warmup-status-badge").textContent, /0\/3/);

  boxes().forEach((b) =>
    tick(
      a,
      boxes().find((x) => x.dataset.warmupItem === b.dataset.warmupItem),
      true,
    ),
  );
  assert.ok(boxes().every((b) => b.checked));
  assert.equal(a.w.fitnessApp.getData().sessions["1-0"].warmup, true);

  tick(a, boxes()[0], false);
  assert.equal(boxes()[0].checked, false);
  assert.equal(boxes()[1].checked, true);
  assert.equal(a.w.fitnessApp.getData().sessions["1-0"].warmup, undefined);
  a.close();
});

test("'Isınma tamam' checklist box ticks and clears all active warm-up steps together", () => {
  const a = app();
  const box = a.d.getElementById("warmup");
  box.checked = true;
  box.dispatchEvent(new a.w.Event("input", { bubbles: true }));
  assert.equal(a.d.querySelectorAll("[data-warmup-item]:checked").length, 3);
  const cb = a.d.getElementById("warmup");
  cb.checked = false;
  cb.dispatchEvent(new a.w.Event("input", { bubbles: true }));
  assert.equal(a.d.querySelectorAll("[data-warmup-item]:checked").length, 0);
  a.close();
});

test("previous performance lists every set's weight, e.g. 25 / 30 / 35", () => {
  const stored = JSON.stringify({
    version: 4,
    weeks: {},
    sessions: {
      "1-0": {
        date: "2026-10-20",
        entries: {
          "leg_press_ecc-0": { kg: "25", reps: "12", done: true },
          "leg_press_ecc-1": { kg: "30", reps: "10", done: true },
          "leg_press_ecc-2": { kg: "35", reps: "10", done: true },
        },
      },
    },
  });
  const a = app({
    stored: {
      [KEY]: stored,
      [UIKEY]: JSON.stringify({ week: 2, day: 0, view: "training" }),
    },
  });
  assert.match(
    a.d.getElementById("exercise-leg_press_ecc").textContent,
    /25 \/ 30 \/ 35 kg\s*× 12 \/ 10 \/ 10 tekrar/,
  );
  a.close();
});

test("weeks and days show real calendar dates and the start date can be changed", () => {
  const a = app();
  const opt = a.d.querySelector('#week option[value="1"]').textContent;
  assert.match(opt, /19–25 Ekim/);
  assert.match(
    a.d.querySelector('[data-day="0"]').textContent,
    /Salı · 20 Eki/,
  );
  assert.match(
    a.d.querySelector('[data-day="2"]').textContent,
    /Cumartesi · 24 Eki/,
  );
  assert.match(a.d.getElementById("session-kicker").textContent, /20 EKİ/);

  const start = a.d.getElementById("start-date");
  start.value = "2026-11-02";
  start.dispatchEvent(new a.w.Event("change", { bubbles: true }));
  assert.equal(a.w.fitnessApp.getData().startDate, "2026-11-02");
  assert.match(
    a.d.querySelector('#week option[value="1"]').textContent,
    /2–8 Kasım/,
  );
  assert.match(a.d.querySelector('[data-day="0"]').textContent, /Salı · 3 Kas/);
  a.close();
});

test("'Spora gitmedim' is saved per day, shows in tabs, history and the performance card, and can be undone", () => {
  const a = app();
  click(a, "#skip-toggle");
  let s = a.w.fitnessApp.getData().sessions["1-0"];
  assert.equal(s.skipped, true);
  assert.equal(s.date, "2026-10-20");
  assert.match(
    a.d.querySelector('[data-day="0"]').textContent,
    /Spora gitmedim/,
  );
  assert.match(
    a.d.getElementById("hero-recent-timeline").textContent,
    /Spora gitmedim/,
  );

  click(a, '[data-view="history"]');
  const text = a.d.getElementById("history-list").textContent;
  assert.match(text, /Spora gitmedim/);
  assert.match(text, /Salı/);
  assert.match(text, /20 Ekim 2026/);

  click(a, '[data-view="training"]');
  click(a, "#skip-toggle");
  s = a.w.fitnessApp.getData().sessions["1-0"];
  assert.equal(s?.skipped, undefined);
  assert.equal(s?.date, undefined);
  a.close();
});

test("performance card lists each day separately with weekday, date and workout", () => {
  const a = app();
  const rows = [...a.d.querySelectorAll(".hero-day-row")];
  assert.ok(rows.length >= 2);
  for (const r of rows) {
    assert.ok(r.querySelector(".hero-day-date strong").textContent.length > 0);
    assert.ok(r.querySelector(".hero-day-info b").textContent.length > 0);
  }
  a.close();
});

test("dual Post-Op vs Program week counters, Faz 3A/3B lock-unlock, and no sled references", () => {
  // Exact calendar verification: 2026-07-30 surgery, 2026-10-19 start
  assert.equal(program.postOpWeekForDate("2026-12-17"), 20);
  assert.equal(program.programWeekForDate("2026-12-17", "2026-10-19"), 9);
  assert.equal(program.postOpWeek(9, "2026-10-19"), 20);
  assert.equal(program.postOpWeek(21, "2026-10-19"), 32);

  // No sled / kızak references remain in program exercises or stages
  const programDump = JSON.stringify({
    EXERCISES: program.EXERCISES,
    STAGES: program.STAGES,
    DAYS: program.DAYS,
  });
  assert.doesNotMatch(programDump, /sled|kızak/i);

  const a = app();
  const weekSelect = a.d.getElementById("week");
  // Switch to Program Week 9 -> Post-Op 20 (Faz 3A Aktif)
  weekSelect.value = "9";
  weekSelect.dispatchEvent(new a.w.Event("change", { bubbles: true }));
  const banner = a.d.getElementById("stage-banner").textContent;
  assert.match(banner, /FAZ 3A — AKTİF/);
  assert.match(banner, /Program 9\. Hafta/);
  assert.match(banner, /Post-Op 20\. Hafta/);

  // Log Faz 3A running level ("3a_cont")
  click(a, '[data-run-level="3a_cont"]');
  assert.equal(a.w.fitnessApp.getData().sessions["9-0"].runLevel, "3a_cont");
  assert.match(
    a.d.getElementById("running-status-badge").textContent,
    /Faz 3A Kesintisiz/,
  );

  // Outdoor Faz 3A drill is checkable; Faz 3B drill is locked until iso_6m_lsi85
  const f3a = a.d.querySelector('[data-early-s3-item="field_3a_fig8_shuffle"]');
  const f3b = a.d.querySelector('[data-early-s3-item="field_3b_cuts_decel"]');
  assert.equal(f3a.disabled, false);
  assert.equal(f3b.disabled, true);
  tick(a, f3a, true);
  assert.equal(a.w.fitnessApp.getData().sessions["9-0"].field_3a_fig8_shuffle, true);

  // Open Program view -> check criteria-locked Faz 3A/3B & Faz 4A RTT / Faz 4B RTC roadmap and unlock via iso_6m_lsi85
  click(a, '[data-view="program"]');
  const roadmapText = a.d.getElementById("stage-roadmap").textContent;
  assert.match(roadmapText, /FAZ 3A — AKTİF/);
  assert.match(roadmapText, /FAZ 3B — KİLİTLİ/);
  assert.match(roadmapText, /FAZ 4A — RTT/);
  assert.match(roadmapText, /FAZ 4B — RTC/);
  assert.match(roadmapText, /2\.5 Nm\/kg/);
  assert.match(roadmapText, /3\.0 Nm\/kg/);
  // run_lvl_5, run_3a_cont, and run_3a_speed are checked by default
  assert.equal(
    a.d.querySelector('[data-criterion="run_lvl_5"]').checked,
    true,
  );
  assert.equal(
    a.d.querySelector('[data-criterion="run_3a_cont"]').checked,
    true,
  );
  assert.equal(
    a.d.querySelector('[data-criterion="run_3a_speed"]').checked,
    true,
  );
  // Unlock Faz 3B by checking 6-month isokinetic milestone
  tick(a, a.d.querySelector('[data-criterion="iso_6m_lsi85"]'), true);
  assert.equal(
    a.d.querySelector('[data-early-s3-item="field_3b_cuts_decel"]').disabled,
    false,
  );
  a.close();
});

test("drop_land displays Kutu (cm), reads legacy kg values cleanly, and excludes them from kg volume", () => {
  const stored = JSON.stringify({
    version: 4,
    weeks: {},
    sessions: {
      "9-2": {
        date: "2026-12-19",
        entries: {
          "drop_land-0": { kg: "30", reps: "8", rir: "2", done: true },
          "drop_land-1": { kg: "40", reps: "6", rir: "2", done: true },
          "flat_chest_press-0": { kg: "50", reps: "10", rir: "2", done: true },
        },
      },
    },
  });
  const a = app({
    stored: {
      [KEY]: stored,
      [UIKEY]: JSON.stringify({ week: 9, day: 2, view: "training" }),
    },
  });
  const dl = a.d.getElementById("exercise-drop_land");
  assert.match(dl.textContent, /KUTU\s*cm/i);
  assert.match(dl.textContent, /Ağırlıksız \(vücut ağırlığıyla\)/);
  assert.equal(a.d.querySelector(input("drop_land-0", "kg")).value, "30");
  assert.equal(a.d.querySelector(input("drop_land-1", "kg")).value, "40");
  // Volume should count ONLY flat_chest_press (50*10 = 500 kg), NOT drop_land (30*8 + 40*6)
  assert.equal(a.d.getElementById("hero-weekly-volume").textContent, "500 kg");

  click(a, '[data-view="history"]');
  const histText = a.d.getElementById("history-list").textContent;
  assert.match(histText, /30 \/ 40 cm\s*× 8 \/ 6 tekrar/);
  a.close();
});

test("LSI calculator computes Epley 1RM and Right/Left LSI percentage and persists across reload", () => {
  let a = app();
  click(a, '[data-view="program"]');
  const card = a.d.getElementById("lsi-clinical-card");
  assert.match(
    card.textContent,
    /Salonda makine ağırlıklarıyla H\/Q oranı hesaplanmaz/,
  );
  assert.match(card.textContent, /Adductor/);
  assert.match(card.textContent, /buz pateni/);

  fill(a, '[data-lsi-ex="uni_leg_extension"][data-lsi-field="rKg"]', "36");
  fill(a, '[data-lsi-ex="uni_leg_extension"][data-lsi-field="rReps"]', "10");
  fill(a, '[data-lsi-ex="uni_leg_extension"][data-lsi-field="lKg"]', "40");
  fill(a, '[data-lsi-ex="uni_leg_extension"][data-lsi-field="lReps"]', "10");

  // Epley: Right = 36*(1+10/30)=48.0, Left = 40*(1+10/30)=53.33 -> LSI = 90.0%
  assert.match(
    card.querySelector('[data-lsi-result="uni_leg_extension"]').textContent,
    /%90\.0/,
  );
  const stored = a.w.localStorage.getItem(KEY);
  a.close();

  a = app({ stored: { [KEY]: stored } });
  click(a, '[data-view="program"]');
  assert.equal(
    a.d.querySelector('[data-lsi-ex="uni_leg_extension"][data-lsi-field="rKg"]')
      .value,
    "36",
  );
  assert.match(
    a.d.querySelector('[data-lsi-result="uni_leg_extension"]').textContent,
    /%90\.0/,
  );
  a.close();
});

test("all rest timer components and chips are completely removed", () => {
  const a = app();
  assert.equal(a.d.querySelector(".timer-panel"), null);
  assert.equal(a.d.getElementById("timer-display"), null);
  assert.equal(a.d.getElementById("timer-toggle"), null);
  assert.equal(a.d.getElementById("timer-reset"), null);
  assert.equal(a.d.querySelectorAll(".rest-chip, [data-seconds]").length, 0);
  a.close();
});

test("exam maintenance mode records 'Evde Bakım' distinctly from 'skipped' and shows return ramp note", () => {
  const a = app();
  assert.equal(a.d.getElementById("exam-maintenance-card").hidden, true);
  click(a, "#maintenance-toggle");
  assert.equal(a.d.getElementById("exam-maintenance-card").hidden, false);
  assert.equal(a.w.fitnessApp.getData().sessions["1-0"].maintenance, true);
  assert.equal(a.w.fitnessApp.getData().sessions["1-0"].skipped, undefined);

  // Tick Wall Sit & Isometric Calf Hold
  tick(a, a.d.querySelector('[data-maint-item="maint_wall_sit"]'), true);
  tick(a, a.d.querySelector('[data-maint-item="maint_calf_iso"]'), true);
  assert.equal(a.w.fitnessApp.getData().sessions["1-0"].maint_wall_sit, true);
  assert.equal(a.w.fitnessApp.getData().sessions["1-0"].maint_calf_iso, true);
  assert.match(
    a.d.querySelector('[data-day="0"]').textContent,
    /Evde Bakım/,
  );
  assert.match(
    a.d.getElementById("hero-recent-timeline").textContent,
    /Evde Bakım \(2\/6\)/,
  );

  // History shows Evde Bakım chip and does NOT mark as skipped
  click(a, '[data-view="history"]');
  const hist = a.d.getElementById("history-list").textContent;
  assert.match(hist, /Evde Bakım · 2\/6 adım/);
  assert.doesNotMatch(
    a.d.querySelector(".history-day.is-maintenance").className,
    /is-skipped/,
  );

  // Program view includes Return Ramp Week Note
  click(a, '[data-view="program"]');
  const rampText = a.d.getElementById("return-ramp-card").textContent;
  assert.match(rampText, /%80–85'i ile 2–3 temiz idman/);
  assert.match(rampText, /9\.0–9\.5 km\/s/);
  a.close();
});

test("single-leg exercises show Fast-Flow note, dropdown selectors work with custom input and preserve unlisted legacy values", () => {
  const stored = JSON.stringify({
    version: 4,
    weeks: {},
    sessions: {
      "9-0": {
        date: "2026-12-19",
        entries: {
          // Legacy unlisted values (e.g. 117.5 kg, 23 reps, 5 RIR) must be preserved as selected options
          "uni_leg_press-0": { kg: "117.5", reps: "23", rir: "5", done: true },
        },
      },
    },
  });
  const a = app({
    stored: {
      [KEY]: stored,
      [UIKEY]: JSON.stringify({ week: 9, day: 0, view: "training" }),
    },
  });

  // Single-leg Fast-Flow note visible on uni_leg_press & uni_leg_extension
  for (const id of ["uni_leg_press", "bulgarian_split_squat", "uni_leg_extension"]) {
    assert.match(
      a.d.getElementById("exercise-" + id).textContent,
      /HIZLI AKIŞ.*Sağ bacak bitince dinlenmeden direkt sola geç/,
    );
  }

  // Legacy unlisted values remain selected in <select> controls
  const kgSel = a.d.querySelector(input("uni_leg_press-0", "kg"));
  const repSel = a.d.querySelector(input("uni_leg_press-0", "reps"));
  const rirSel = a.d.querySelector(input("uni_leg_press-0", "rir"));
  assert.equal(kgSel.tagName, "SELECT");
  assert.equal(kgSel.value, "117.5");
  assert.equal(repSel.value, "23");
  assert.equal(rirSel.value, "5");

  // Select RIR "0" -> saves "0", label is "0 (Tükeniş)"
  const rir1 = a.d.querySelector(input("uni_leg_press-1", "rir"));
  assert.match(rir1.textContent, /0 \(Tükeniş\)/);
  rir1.value = "0";
  rir1.dispatchEvent(new a.w.Event("change", { bubbles: true }));
  assert.equal(
    a.w.fitnessApp.getData().sessions["9-0"].entries["uni_leg_press-1"].rir,
    "0",
  );

  // Switch kg cell on set 2 to "Özel..." -> becomes <input> and saves custom weight "13.75"
  const kg1 = a.d.querySelector(input("uni_leg_press-1", "kg"));
  kg1.value = "__custom__";
  kg1.dispatchEvent(new a.w.Event("change", { bubbles: true }));
  const customInp = a.d.querySelector(input("uni_leg_press-1", "kg"));
  assert.equal(customInp.tagName, "INPUT");
  fill(a, input("uni_leg_press-1", "kg"), "13.75");
  assert.equal(
    a.w.fitnessApp.getData().sessions["9-0"].entries["uni_leg_press-1"].kg,
    "13.75",
  );

  // Switch to Saturday -> drop_land dropdown offers 0 cm (Yerden) and 15..40 cm options and passive Teknik tag for RIR
  click(a, '[data-day="2"]');
  const dropSel = a.d.querySelector(input("drop_land-0", "kg"));
  assert.equal(dropSel.tagName, "SELECT");
  assert.match(dropSel.textContent, /0 cm \(Yerden\).*15 cm.*40 cm/);
  assert.equal(a.d.querySelector(input("drop_land-0", "rir")), null);
  assert.match(
    a.d.getElementById("exercise-drop_land").textContent,
    /Teknik/,
  );
  a.close();
});

test("compact 3-card hero: 3 concentric rings, day chips, Son Kayıt + Ramp %85 + Evde Bakım switch, and tabbed Hacim/Bacak PR/LSI", () => {
  const stored = JSON.stringify({
    version: 4,
    weeks: {},
    criteria: { run_lvl_5: true },
    lsiTests: {
      uni_leg_extension: { rKg: "36", rReps: "10", lKg: "40", lReps: "10" },
      uni_leg_curl: { rKg: "27", rReps: "10", lKg: "30", lReps: "10" },
    },
    sessions: {
      "8-0": {
        date: "2026-12-08",
        entries: {
          "uni_leg_press-0": { kg: "50", reps: "8", rir: "2", done: true },
          "uni_leg_extension-0": { kg: "27", reps: "10", rir: "1", done: true },
        },
      },
      "8-1": {
        date: "2026-12-10",
        entries: {
          "db_rdl-0": { kg: "60", reps: "8", rir: "2", done: true },
          "uni_leg_curl-0": { kg: "25", reps: "10", rir: "1", done: true },
        },
      },
    },
  });
  const a = app({
    stored: {
      [KEY]: stored,
      [UIKEY]: JSON.stringify({ week: 9, day: 0, view: "training" }),
    },
  });

  // Left card: 3 rings, day chips (Sal, Per, Cmt), no Süre takibi
  assert.equal(a.d.getElementById("hero-weekly-duration"), null);
  assert.match(a.d.getElementById("hero-day-chips").textContent, /Sal.*Per.*Cmt/);
  assert.match(a.d.getElementById("hero-ring-legend").textContent, /Faz 3A/);

  // Middle card: automatic Son Kayıt shows 50 kg × 8 for uni_leg_press & 27 kg × 10 for uni_leg_extension
  const progText = a.d.getElementById("hero-program-list").textContent;
  assert.match(progText, /Son: 50 kg × 8/);
  assert.match(progText, /Son: 27 kg × 10/);

  // Smart weight dropdown centered on prior 50 kg -> includes 40..60 (NOT 100 kg bloat)
  const pressKg = a.d.querySelector(input("uni_leg_press-0", "kg"));
  const pressOpts = [...pressKg.options].map((o) => o.value);
  assert.ok(pressOpts.includes("50") && pressOpts.includes("47.5") && pressOpts.includes("52.5"));
  assert.equal(pressOpts.includes("100"), false);

  // Smart rep dropdown for Faz 3A uni_leg_press (6-8 reps) -> 5..10 ONLY, never 25/30/60
  const pressReps = a.d.querySelector(input("uni_leg_press-0", "reps"));
  const repOpts = [...pressReps.options].map((o) => o.value);
  assert.deepEqual(repOpts, ["", "5", "6", "7", "8", "9", "10", "__custom__"]);

  // Switch middle card to Rampa (%85) -> 50 kg -> 42.5 kg shown in hero AND included in dropdown
  click(a, '[data-hero-mode="ramp"]');
  assert.match(
    a.d.getElementById("hero-program-list").textContent,
    /50 kg → 42\.5 kg/,
  );
  assert.match(
    a.d.querySelector(input("uni_leg_press-0", "kg")).textContent,
    /42\.5 \(Rampa %85\)/,
  );

  // Switch middle card to Evde Bakım -> shows 4 maintenance exercises & syncs session.maintenance
  click(a, '[data-hero-mode="maintenance"]');
  assert.equal(a.w.fitnessApp.getData().sessions["9-0"].maintenance, true);
  assert.match(
    a.d.getElementById("hero-program-list").textContent,
    /Wall Sit/,
  );
  assert.match(a.d.getElementById("hero-day-chips").textContent, /Evde/);

  // Right card: 3 recent rows max + "Tümünü gör →" + Bacak PR & LSI tabs
  assert.ok(a.d.querySelectorAll("#hero-recent-timeline .hero-day-row").length <= 3);
  click(a, '[data-perf-tab="pr"]');
  const prText = a.d.getElementById("hero-perf-chart").textContent;
  assert.match(prText, /RDL.*60 kg × 8/s);
  assert.match(prText, /Tek Bacak Leg Ext\..*27 kg × 10/s);
  assert.match(prText, /Unilateral Leg Curl.*25 kg × 10/s);

  click(a, '[data-perf-tab="lsi"]');
  const lsiText = a.d.getElementById("hero-perf-chart").textContent;
  assert.match(lsiText, /Kuadriseps LSI.*%90\.0/s);
  assert.match(lsiText, /Hamstring LSI.*%90\.0/s);
  a.close();
});

test("5th-month clinical optimization: profile, baselines, Pro Lab Panel, PROMs guardrail, Jan 1-14 home & Jan 15+ gym, and safety guardrails", () => {
  const a = app();

  // 1) Hero Performans card shows at-a-glance seeded baseline summary: Q-LSI %80 · H-LSI %100 · ACL-RSI 82.5
  const stripText = a.d
    .getElementById("hero-clinical-strip")
    .textContent.replace(/\s+/g, " ")
    .trim();
  assert.equal(stripText, "Q-LSI %80 · H-LSI %100 · ACL-RSI 82.5");
  assert.equal(a.d.getElementById("hero-tissue-alert").hidden, true);
  assert.equal(a.d.getElementById("load-conflict-banner").hidden, true);

  // 2) Program & Aşamalar: Clinical Profile, stacked Sağ (Ameliyatlı) / Sol (Sağlam) LSI, Hamstring 100% sub-note, Pro Lab, and PROMs
  click(a, '[data-view="program"]');
  const profText = a.d.getElementById("clinical-profile-card").textContent;
  assert.match(profText, /2026-07-30/);
  assert.match(
    profText,
    /İzole Sağ Hamstring Otogrefti ACLR \(Menisküs\/Kıkırdak\/LET yok\)/,
  );
  assert.match(profText, /95 kg \/ 190 cm \/ Futbol 9 Numara/);

  const lsiCard = a.d.getElementById("lsi-clinical-card");
  assert.equal(lsiCard.querySelectorAll(".lsi-limb-tag.is-op").length, 3);
  assert.equal(lsiCard.querySelectorAll(".lsi-limb-tag.is-healthy").length, 3);
  assert.match(lsiCard.textContent, /Sağ \(Ameliyatlı\)/);
  assert.match(lsiCard.textContent, /Sol \(Sağlam\)/);
  assert.match(
    lsiCard.querySelector('[data-lsi-result="uni_leg_extension"]').textContent,
    /%80\.0/,
  );
  assert.match(
    lsiCard.querySelector('[data-lsi-result="uni_leg_curl"]').textContent,
    /%100\.0/,
  );
  assert.match(
    lsiCard.textContent,
    /Oturarak orta açı eşitlendi — derin fleksiyon \(>90°\) ve eksantrik Nordic takibi devam\./,
  );

  // Pro Clinical Test Panel: enter 60 deg/s Quad R=285 Nm (3.00 Nm/kg @ 95 kg), L=300 Nm (95.0% LSI), Ham R=185 Nm (H/Q = 0.65)
  const proCard = a.d.getElementById("pro-clinical-card");
  const setSelect = (sel, val) => {
    const el = a.d.querySelector(sel);
    assert.ok(el, sel);
    el.value = val;
    el.dispatchEvent(new a.w.Event("change", { bubbles: true }));
  };
  setSelect('[data-clin-field="iso60QuadR"]', "285");
  setSelect('[data-clin-field="iso60QuadL"]', "300");
  setSelect('[data-clin-field="iso60HamR"]', "185");
  setSelect('[data-clin-field="iso60HamL"]', "195");
  click(a, '[data-clin-enum="hyperExt"][data-val="equal"]');
  click(a, '[data-clin-enum="effusion"][data-val="none"]');
  assert.match(a.d.getElementById("pro-clinical-card").textContent, /%95\.0/);
  assert.match(
    a.d.getElementById("pro-clinical-card").textContent,
    /3\.00 Nm\/kg · RTS >= 3\.0/,
  );
  assert.match(
    a.d.getElementById("pro-clinical-card").textContent,
    /H\/Q 0\.65 \(%65\) · RTS >= 0\.60/,
  );

  // PROMs (ACL-RSI 82.5 baseline: Perf 86.0, Risk 85.0, Emotion 78.0, low M4=7, M9=6) + Overconfidence Guardrail (< 9 months post-op)
  const promsText = a.d.getElementById("proms-card").textContent;
  assert.match(promsText, /82\.5/);
  assert.match(promsText, /86\.0/);
  assert.match(promsText, /85\.0/);
  assert.match(promsText, /78\.0/);
  assert.match(promsText, /M4=7, M9=6/);
  assert.match(
    promsText,
    /Zihinsel hazırlık biyolojik\/fiziksel eşiklerin önünde — kararları hisle değil objektif testlerle ver\./,
  );
  setSelect('[data-prom-ikdc="proms_ikdc"]', "75");
  assert.match(a.d.getElementById("proms-card").textContent, /75\/100 · 6\. Ay >= 70/);

  // 3) Switch to Antrenman Week 13 (15 Ocak Rampa %85 & New Gym Block)
  click(a, '[data-view="training"]');
  const weekSelect = a.d.getElementById("week");
  weekSelect.value = "13";
  weekSelect.dispatchEvent(new a.w.Event("change", { bubbles: true }));

  // Day A (Salı): Modifiye Tek Bacak Leg Extension (with 60-70 deg Isometric & 90-40 deg chips), Kalça Abd/Tek Bacak RDL, Ayakta Gastroc Calf
  assert.ok(a.d.getElementById("exercise-mod_uni_leg_extension"));
  assert.ok(a.d.getElementById("exercise-hip_abd_sl_rdl"));
  assert.ok(a.d.getElementById("exercise-standing_gastroc_calf"));
  // Switch Modifiye Leg Extension to 60-70 deg Isometric -> unit becomes sn & RIR becomes passive İzometrik
  click(
    a,
    '[data-angle-ex="mod_uni_leg_extension"][data-angle-val*="60°–70° İzometrik"]',
  );
  assert.match(
    a.d.querySelector(input("mod_uni_leg_extension-0", "reps")).textContent,
    /30 sn.*45 sn/,
  );
  assert.equal(
    a.d.querySelector(input("mod_uni_leg_extension-0", "rir")),
    null,
  );

  // Day B (Perşembe): Prone Derin Leg Curl, Eksantrik/Asiste Nordic, Oturarak Soleus Calf Raise
  click(a, '[data-day="1"]');
  assert.ok(a.d.getElementById("exercise-prone_deep_leg_curl"));
  assert.ok(a.d.getElementById("exercise-nordic_curl"));
  assert.ok(a.d.getElementById("exercise-seated_soleus_calf"));

  // Day C (Cumartesi): Kontrollü Eksantrik Step-Down (with 10 & 15 cm options) & Copenhagen Adductor
  click(a, '[data-day="2"]');
  assert.ok(a.d.getElementById("exercise-ecc_step_down"));
  assert.ok(a.d.getElementById("exercise-copenhagen_adductor"));
  assert.match(
    a.d.querySelector(input("ecc_step_down-0", "kg")).textContent,
    /10 cm.*15 cm/,
  );

  // 4) Same-Day Acute Load Conflict Guardrail: Heavy leg set + >= 9.0 km/s Faz 3A Hız Bloğu
  fill(a, input("barbell_box_squat-0", "kg"), "60");
  fill(a, input("barbell_box_squat-0", "reps"), "6");
  click(a, '[data-done="barbell_box_squat-0"]');
  setSelect("#run-level-select", "3a_speed");
  assert.equal(a.d.getElementById("load-conflict-banner").hidden, false);
  assert.match(
    a.d.getElementById("load-conflict-banner").textContent,
    /Akut yük sıçraması uyarısı: Max kuvvet testi ile yüksek tempolu koşuyu ayrı güne al; aynı gün zorunluysa koşuyu ağırlıktan önce yap\./,
  );

  // 5) 24-Hour Tissue Response: Belirgin pain/swelling or Achilles >= 3 shows Hero De-load badge
  click(a, '[data-tissue-chip="antKneePain"][data-val="3"]');
  assert.equal(a.d.getElementById("hero-tissue-alert").hidden, false);
  assert.match(
    a.d.getElementById("hero-tissue-alert").textContent,
    /Doku Hassasiyeti: %85 Rampa veya İzometrik De-load Önerilir/,
  );
  // Clear pain to Yok, test Achilles score = 3
  click(a, '[data-tissue-chip="antKneePain"][data-val="0"]');
  assert.equal(a.d.getElementById("hero-tissue-alert").hidden, true);
  setSelect('[data-tissue-select="achillesScore"]', "3");
  assert.equal(a.d.getElementById("hero-tissue-alert").hidden, false);

  // 6) Home Maintenance (1-14 Ocak) has 6 drills with conditional date/pain badges & Smart Dropdowns
  click(a, "#maintenance-toggle");
  const maintBody = a.d.getElementById("exam-maintenance-body").textContent;
  assert.equal(a.d.querySelectorAll("[data-maint-item]").length, 6);
  assert.match(maintBody, /4 Ocak sonrası aktif/);
  assert.match(maintBody, /Sadece 8–14 Ocak ve ağrı <= 1\/10 ise/);
  assert.match(maintBody, /Copenhagen Adductor/);

  // 7) Strictly zero emojis in rendered DOM across all 3 main tabs & mobile nav clearance rule present
  const emojiRegex = /\p{Emoji_Presentation}|\uFE0F/u;
  for (const view of ["training", "program", "history"]) {
    click(a, `[data-view="${view}"]`);
    assert.equal(
      emojiRegex.test(a.d.body.textContent),
      false,
      `Unexpected emoji found in ${view} view`,
    );
  }
  a.close();
});
