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
    "const {empty,normalize,merge,MAX_SETS,MAX_WEEKS,DEFAULT_MAX_WEEK,DAYS,EXERCISES,STAGES,WARMUP_PROTOCOL,STAGE2_UPGRADE_WEEK,RUNNING_PROTOCOL,EARLY_STAGE3_PROTOCOL,getWarmupForWeek,getDayRows,getDayFocus,getStageForWeek,postOpWeek,prescription,icon,getExerciseVisual}=window.__deps;\n" +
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
  assert.match(a.d.getElementById("hero-sparkline").textContent, /henüz/);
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

test("clearing completed weight reopens set; negative values are never saved", () => {
  const a = app();
  fill(a, input("leg_press_ecc-0", "kg"), "0");
  fill(a, input("leg_press_ecc-0", "reps"), "12");
  click(a, '[data-done="leg_press_ecc-0"]');
  fill(a, input("leg_press_ecc-0", "kg"), "");
  assert.equal(
    a.w.fitnessApp.getData().sessions["1-0"].entries["leg_press_ecc-0"].done,
    undefined,
  );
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
