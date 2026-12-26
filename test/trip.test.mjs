// A trip as the next event: its boarding pass, the forecast of its days, its packing list, and no redraw for nothing.
import assert from "node:assert/strict";
import { test } from "node:test";
import { day, makeHass, NOW, st } from "./hass.mjs";
import { fakeNode, load } from "./load.mjs";

const json = (v) => JSON.parse(JSON.stringify(v));
const at = (m, d, h = 12) => new Date(2026, m - 1, d, h).toISOString();
const FORECAST = [
  { datetime: at(11, 24), condition: "rainy", temperature: 9, templow: 5 },
  { datetime: at(11, 26), condition: "sunny", temperature: 16.4, templow: 8.6 },
  { datetime: at(11, 27), condition: "cloudy", temperature: 15, templow: 9 },
  { datetime: at(11, 28), condition: "rainy", temperature: 14, templow: 10 },
  { datetime: at(11, 30), condition: "sunny", temperature: 20, templow: 11 },
];
const item = (summary, status = "needs_action") => ({ uid: summary.toLowerCase(), summary, status });
const CONFIG = { events: [{ name: "Weekend in Lisbon", date: "2026-11-26", end: "2026-11-28", type: "trip" }], trip_weather: "weather.lisbon", trip_packing: "todo.suitcase" };

const make = (tag, config = CONFIG, { now = () => NOW, features = 1, edit = 15 } = {}) => {
  const cd = load({ now });
  const subs = [];
  const calls = [];
  const hass = makeHass({ calendar: false });
  Object.assign(hass.states, {
    "weather.lisbon": st("weather.lisbon", "sunny", { supported_features: features }),
    "todo.suitcase": st("todo.suitcase", "2", { supported_features: edit }),
  });
  hass.callService = async (...a) => calls.push(a);
  hass.connection = {
    async subscribeMessage(cb, msg) {
      const sub = { cb, msg, on: true };
      subs.push(sub);
      return () => {
        sub.on = false;
      };
    },
  };
  const card = new cd.cards[tag]();
  card.attachShadow();
  const root = card.shadowRoot;
  let html = "";
  let draws = 0;
  Object.defineProperty(root, "innerHTML", {
    get: () => html,
    set: (v) => {
      html = v;
      draws++;
    },
  });
  root.querySelector = (s) => (s === "ha-card" ? null : fakeNode());
  card.setConfig({ type: `custom:${tag}`, ...config });
  card.hass = hass;
  const send = (type, data) => {
    for (const s of subs) if (s.on && s.msg.type === type) s.cb(data);
  };
  return { cd, card, hass, subs, calls, html: () => html, draws: () => draws, weather: (f) => send("weather/subscribe_forecast", { forecast: f }), list: (items) => send("todo/item/subscribe", { items }) };
};

test("the forecast of the trip's days only, day and night in one", () => {
  const { cd } = make("countdown-card");
  const days = json(cd.cdTripForecast(FORECAST, day(11, 26), day(11, 28)));
  assert.deepEqual(days.map((d) => [d.date, d.condition, d.hi, d.lo]), [
    [day(11, 26), "sunny", 16, 9],
    [day(11, 27), "cloudy", 15, 9],
    [day(11, 28), "rainy", 14, 10],
  ]);
  const twice = json(cd.cdTripForecast([
    { datetime: at(11, 26, 2), condition: "clear-night", temperature: 7, is_daytime: false },
    { datetime: at(11, 26, 14), condition: "sunny", temperature: 15, is_daytime: true },
  ], day(11, 26), day(11, 26)));
  assert.deepEqual(twice, [{ date: day(11, 26), condition: "sunny", hi: 15, lo: 7 }]);
  assert.deepEqual(json(cd.cdTripForecast([{ datetime: "?" }, null, { datetime: at(11, 26), temperature: null }], day(11, 26), day(11, 26))), [{ date: day(11, 26), condition: null, hi: null, lo: null }]);
  assert.deepEqual([1, 3, 4, 2, 0].map((supported_features) => cd.cdForecastType({ attributes: { supported_features } })), ["daily", "daily", "twice_daily", null, null]);
});

test("the pass: the days left, the return, the weather on arrival, what is left to pack", () => {
  const c = make("countdown-card");
  assert.match(c.html(), /Weather to come/, "before the forecast");
  c.weather(FORECAST);
  c.list([item("Passports"), item("Chargers", "completed"), item("Adapter")]);
  const html = c.html();
  assert.match(html, /class="pass t-trip"/);
  assert.doesNotMatch(html, /class="hero/);
  assert.match(html, /<span class="bn">4<\/span><span class="bu">days before departure<\/span>/);
  assert.match(html, /<small>Return<\/small><b>Nov 28<\/b>/);
  assert.match(html, /<small>Length<\/small><b>3 days<\/b>/);
  assert.match(html, /<b>16°<\/b><small>on arrival<\/small>/);
  assert.equal(html.match(/class="wd"/g).length, 3);
  assert.match(html, /To pack: 2/);
  assert.match(html, />Passports</);
  assert.match(html, /Already packed: 1/);
  assert.doesNotMatch(html, />Chargers</, "what is packed is folded");
  assert.doesNotMatch(html, /undefined|NaN|null/);
});

test("everything packed, or a far departure: the list is one line, opened by a tap", () => {
  const ready = make("countdown-card");
  ready.list([item("Passports", "completed")]);
  assert.match(ready.html(), /Everything is packed/);
  assert.doesNotMatch(ready.html(), /class="ck/);
  const far = make("countdown-card", { ...CONFIG, events: [{ ...CONFIG.events[0], date: "2026-12-10", end: "2026-12-12" }] });
  far.list([item("Passports")]);
  assert.doesNotMatch(far.html(), /class="ck/);
  far.card._setPack({ list: true });
  assert.match(far.html(), /class="ck/);
  far.card._setPack({});
  assert.doesNotMatch(far.html(), /class="ck/, "folded back");
});

test("a tap ticks the item in the to-do list; a list that cannot be edited is read only", () => {
  const c = make("countdown-card");
  c.list([item("Passports"), item("Chargers", "completed")]);
  c.card._tick("passports");
  c.card._tick("chargers");
  c.card._tick("nothing");
  assert.deepEqual(json(c.calls), [
    ["todo", "update_item", { entity_id: "todo.suitcase", item: "passports", status: "completed" }],
    ["todo", "update_item", { entity_id: "todo.suitcase", item: "chargers", status: "needs_action" }],
  ]);
  const read = make("countdown-card", CONFIG, { edit: 0 });
  read.list([item("Passports")]);
  assert.match(read.html(), /class="ck"[^>]* disabled/);
});

test("an event's own weather and list win over the card's; names are escaped", () => {
  const c = make("countdown-card", { ...CONFIG, trip_packing: "todo.none", events: [{ ...CONFIG.events[0], name: "<b>Lisbon</b>", packing: "todo.suitcase" }] });
  assert.deepEqual(json(c.subs.map((s) => s.msg)), [
    { type: "weather/subscribe_forecast", forecast_type: "daily", entity_id: "weather.lisbon" },
    { type: "todo/item/subscribe", entity_id: "todo.suitcase" },
  ]);
  c.list([item('<img src=x onerror="1">')]);
  assert.doesNotMatch(c.html(), /<img|<b>Lisbon/);
});

test("a trip with nothing to show, and any other event, keep the plain hero and follow nothing", () => {
  for (const event of [{ name: "Trip to the coast", date: "2026-11-26" }, { name: "Concert", date: "2026-11-26", end: "2026-11-28" }]) {
    const c = make("countdown-card", { events: [event] });
    assert.match(c.html(), /class="hero/);
    assert.equal(c.subs.length, 0);
  }
  const other = make("countdown-card", { ...CONFIG, events: [{ name: "Concert", date: "2026-11-25" }, ...CONFIG.events] });
  assert.equal(other.subs.length, 0, "the trip is not the next event");
});

test("subscribed once, and no longer once off the page", async () => {
  const c = make("countdown-card");
  for (let i = 0; i < 5; i++) c.card.hass = { ...c.hass };
  assert.equal(c.subs.length, 2);
  c.card.isConnected = false;
  c.card._watchTrip(null);
  await new Promise((r) => setTimeout(r, 0));
  assert.deepEqual(c.subs.map((s) => s.on), [false, false]);
});

test("redraw: a hundred updates of the same states, forecast and list draw nothing", () => {
  let now = NOW;
  for (const tag of ["countdown-card", "countdown-mini-card"]) {
    const c = make(tag, CONFIG, { now: () => now });
    c.weather(FORECAST);
    c.list([item("Passports")]);
    const before = c.draws();
    for (let i = 0; i < 100; i++) {
      now += 160;
      c.card.hass = { ...c.hass, states: { ...c.hass.states } };
      // The same degrees once rounded: nothing new to show.
      if (i % 10 === 0) c.weather(FORECAST.map((f) => ({ ...f, temperature: f.temperature + 0.01 })));
      if (i % 10 === 5) c.list([item("Passports")]);
    }
    assert.equal(c.draws(), before, tag);
    c.list([item("Passports", "completed")]);
    assert.equal(c.draws(), before + 1, `${tag}: a real change is drawn`);
  }
});

test("mini card: the weather on arrival and what is left to pack under the banner", () => {
  const c = make("countdown-mini-card");
  assert.doesNotMatch(c.html(), /class="tc"/);
  c.weather(FORECAST);
  c.list([item("Passports"), item("Adapter")]);
  assert.match(c.html(), /16° on arrival/);
  assert.match(c.html(), /To pack: 2/);
});
