"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {parse, serviceFee, estimate} = require("../hive/zysk.js");
require("../hive/config.js");
const cfg = globalThis.HiveConfig;

test("parse: polskie liczby w groszach", () => {
  assert.equal(parse("2 000"), 200000);
  assert.equal(parse("149,50"), 14950);
  assert.equal(parse("12a"), null);
  assert.equal(parse(""), null);
});

test("ceny zgodne z cennikiem strony", () => {
  assert.equal(cfg.packages.meta.fee, 89900);
  assert.equal(cfg.packages.google.fee, 49900);
  assert.equal(cfg.packages.both.fee, 125000);
  assert.equal(serviceFee(89900, 50), 44950);
});

test("salon, Facebook i Instagram: 2 000 zł, 450 zł na kliencie, 1 na 2", () => {
  const r = estimate({budget: 200000, fee: 89900, margin: 45000, every: 2, prices: [6209, 14752, 13000]});
  assert.equal(r.ads, 110100);
  assert.deepEqual(r.leads, {low: 7, high: 17});
  assert.deepEqual(r.clients, {low: 3, high: 8});
  assert.deepEqual(r.profit, {low: -65000, high: 160000});
  assert.equal(r.breakEven, 5);
});

test("pusta lista cen: tylko próg opłacalności", () => {
  const r = estimate({budget: 200000, fee: 49900, margin: 70000, every: 5, prices: []});
  assert.equal(r.data, false);
  assert.equal(r.breakEven, 3);
});

test("budżet niższy niż obsługa i puste pola", () => {
  assert.equal(estimate({budget: 80000, fee: 89900, margin: 1000, every: 2}).error, "fee");
  assert.equal(estimate({budget: null, fee: 89900, margin: 1000, every: 2}).error, "budget");
  assert.equal(estimate({budget: 200000, fee: 89900, margin: null, every: 2}).error, "margin");
});

test("przykłady bez rodzaju zdarzenia nie wchodzą do szacunku", () => {
  for (const [id, c] of Object.entries(cfg.cases)) {
    if (c.kind === null) assert.ok(["R30", "R47"].includes(id));
  }
});

test("pliki komponentu istnieją", () => {
  for (const file of ["config.js", "zysk.js", "kalkulator.js", "style.css", "calendar.svg", "bee.svg"]) {
    assert.ok(fs.statSync(path.join(__dirname, "../hive", file)).size > 0);
  }
});

test("brak danych: szacunek z najbliższego źródła", () => {
  const {pickPrices} = require("../hive/zysk.js");
  assert.equal(pickPrices(cfg, "salon", "meta").level, "branza");
  assert.equal(pickPrices(cfg, "air", "google").level, "przyblizone");
  assert.equal(pickPrices(cfg, "salon", "google").level, "inny-kanal");
  assert.equal(pickPrices(cfg, "pump", "google").level, "podobna");
  const other = pickPrices(cfg, "other", "google");
  assert.equal(other.level, "ogolne");
  assert.equal(other.prices.length, 2);
  for (const sec of Object.keys(cfg.sectors)) for (const ch of ["meta", "google", "both"]) {
    assert.ok(pickPrices(cfg, sec, ch).prices.length > 0, sec + " " + ch);
  }
});
