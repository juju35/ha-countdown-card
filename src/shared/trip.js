// ── Trip ─────────────────────────────────────────────────────────────────────
// The next event when it is a trip: the forecast of a weather entity for its days and the packing list of a to-do list.
// Pure functions: the card subscribes to both (countdown-card.js, _watchTrip).
import { cdMidnight } from "./countdown.js";

// Icon and tone (sun, rain, or none) of Home Assistant's weather conditions.
export const CD_WEATHER = {
  sunny: ["mdi:weather-sunny", "sun"],
  "clear-night": ["mdi:weather-night", ""],
  partlycloudy: ["mdi:weather-partly-cloudy", "sun"],
  cloudy: ["mdi:weather-cloudy", ""],
  fog: ["mdi:weather-fog", ""],
  hail: ["mdi:weather-hail", "rain"],
  lightning: ["mdi:weather-lightning", "sun"],
  "lightning-rainy": ["mdi:weather-lightning-rainy", "rain"],
  pouring: ["mdi:weather-pouring", "rain"],
  rainy: ["mdi:weather-rainy", "rain"],
  snowy: ["mdi:weather-snowy", "rain"],
  "snowy-rainy": ["mdi:weather-snowy-rainy", "rain"],
  windy: ["mdi:weather-windy", ""],
  "windy-variant": ["mdi:weather-windy-variant", ""],
  exceptional: ["mdi:alert-circle-outline", ""],
};
// Days of forecast shown at most, and items of the list read at most.
export const CD_TRIP_DAYS = 5;
export const CD_PACK_MAX = 100;
// The packing list opens by itself this many days before the departure.
export const CD_PACK_DAYS = 7;

// The forecast a weather entity gives by day: "daily", else "twice_daily" (day and night), else none.
export const cdForecastType = (st) => {
  const f = Number(st?.attributes?.supported_features) || 0;
  return f & 1 ? "daily" : f & 4 ? "twice_daily" : null;
};

// The forecast of the trip's days: { date, condition, hi, lo } from the departure (`from`, local midnight) to `to`. A
// day given twice (day and night) is one day: its condition by day, the higher and the lower temperature.
export const cdTripForecast = (forecast, from, to) => {
  const days = new Map();
  const degrees = (v) => (v == null || !Number.isFinite(Number(v)) ? [] : [Number(v)]);
  for (const f of forecast || []) {
    const at = new Date(f?.datetime).getTime();
    if (Number.isNaN(at)) continue;
    const date = cdMidnight(at);
    if (date < from || date > to) continue;
    const d = days.get(date) || { date, condition: null, t: [] };
    if (!d.condition || f.is_daytime) d.condition = f.condition || d.condition;
    d.t.push(...degrees(f.temperature), ...degrees(f.templow));
    days.set(date, d);
  }
  return [...days.values()]
    .sort((a, b) => a.date - b.date)
    .slice(0, CD_TRIP_DAYS)
    .map(({ date, condition, t }) => {
      const hi = t.length ? Math.round(Math.max(...t)) : null;
      const lo = t.length > 1 ? Math.round(Math.min(...t)) : null;
      return { date, condition, hi, lo };
    });
};

// The packing list from the to-do items: what is missing, then what is packed.
export const cdPacking = (items) => {
  const all = (items || [])
    .filter((i) => i?.summary)
    .slice(0, CD_PACK_MAX)
    .map((i) => ({ uid: i.uid || i.summary, name: i.summary, done: i.status === "completed" }));
  return { total: all.length, missing: all.filter((i) => !i.done), packed: all.filter((i) => i.done) };
};
