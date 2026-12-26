/**
 * countdown-card / countdown-mini-card: the days left until birthdays, holidays, trips and anniversaries. The next one in
 * big with its picture, the age reached or the years, its date, then those coming up.
 * https://github.com/juju35/ha-countdown-card
 */

// The calendars are asked for their events over this many days at most (`days_ahead` beyond it still counts for the
// entities and the `events` list).
const CD_FETCH_DAYS = 400;
// Colour and icon of each type of event.
const CD_COLORS = { birthday: "#d6336c", holiday: "#1c7ed6", trip: "#0c8599", anniversary: "#7048e8", event: "#e67700" };
const CD_ICONS = { birthday: "mdi:cake-variant", holiday: "mdi:beach", trip: "mdi:airplane", anniversary: "mdi:gift", event: "mdi:calendar-star" };
// The same icons as SVG paths, for the calendar page drawn in the mini card's banner.
const CD_PATHS = {
  birthday:
    "M12,6C13.11,6 14,5.1 14,4C14,3.62 13.9,3.27 13.71,2.97L12,0L10.29,2.97C10.1,3.27 10,3.62 10,4A2,2 0 0,0 12,6M16.6,16L15.53,14.92L14.45,16C13.15,17.29 10.87,17.3 9.56,16L8.5,14.92L7.4,16C6.75,16.64 5.88,17 4.96,17C4.23,17 3.56,16.77 3,16.39V21A1,1 0 0,0 4,22H20A1,1 0 0,0 21,21V16.39C20.44,16.77 19.77,17 19.04,17C18.12,17 17.25,16.64 16.6,16M18,9H13V7H11V9H6A3,3 0 0,0 3,12V13.54C3,14.62 3.88,15.5 4.96,15.5C5.5,15.5 6,15.3 6.34,14.93L8.5,12.8L10.61,14.93C11.35,15.67 12.64,15.67 13.38,14.93L15.5,12.8L17.65,14.93C18,15.3 18.5,15.5 19.03,15.5C20.11,15.5 21,14.62 21,13.54V12A3,3 0 0,0 18,9Z",
  holiday:
    "M15,18.54C17.13,18.21 19.5,18 22,18V22H5C5,21.35 8.2,19.86 13,18.9V12.4C12.16,12.65 11.45,13.21 11,13.95C10.39,12.93 9.27,12.25 8,12.25C6.73,12.25 5.61,12.93 5,13.95C5.03,10.37 8.5,7.43 13,7.04V7A1,1 0 0,1 14,6A1,1 0 0,1 15,7V7.04C19.5,7.43 22.96,10.37 23,13.95C22.39,12.93 21.27,12.25 20,12.25C18.73,12.25 17.61,12.93 17,13.95C16.55,13.21 15.84,12.65 15,12.39V18.54M7,2A5,5 0 0,1 2,7V2H7Z",
  trip: "M20.56 3.91C21.15 4.5 21.15 5.45 20.56 6.03L16.67 9.92L18.79 19.11L17.38 20.53L13.5 13.1L9.6 17L9.96 19.47L8.89 20.53L7.13 17.35L3.94 15.58L5 14.5L7.5 14.87L11.37 11L3.94 7.09L5.36 5.68L14.55 7.8L18.44 3.91C19 3.33 20 3.33 20.56 3.91Z",
  anniversary:
    "M9.06,1.93C7.17,1.92 5.33,3.74 6.17,6H3A2,2 0 0,0 1,8V10A1,1 0 0,0 2,11H11V8H13V11H22A1,1 0 0,0 23,10V8A2,2 0 0,0 21,6H17.83C19,2.73 14.6,0.42 12.57,3.24L12,4L11.43,3.22C10.8,2.33 9.93,1.94 9.06,1.93M9,4C9.89,4 10.34,5.08 9.71,5.71C9.08,6.34 8,5.89 8,5A1,1 0 0,1 9,4M15,4C15.89,4 16.34,5.08 15.71,5.71C15.08,6.34 14,5.89 14,5A1,1 0 0,1 15,4M2,12V20A2,2 0 0,0 4,22H20A2,2 0 0,0 22,20V12H13V20H11V12H2Z",
  event: "M19 19H5V8H19M16 1V3H8V1H6V3H5C3.9 3 3 3.9 3 5V19C3 20.11 3.9 21 5 21H19C20.11 21 21 20.11 21 19V5C21 3.9 20.11 3 19 3H18V1M10.88 12H7.27L10.19 14.11L9.08 17.56L12 15.43L14.92 17.56L13.8 14.12L16.72 12H13.12L12 8.56L10.88 12Z",
};
// One loop of the banner's animations (s): the balloons sway once, the confetti fall once.
const CD_LOOP = 3;
// How often the calendars are fetched again (ms), and at each new day.
const CD_REFRESH = 30 * 60 * 1000;

// ── Banner ───────────────────────────────────────────────────────────────────
// The mini card's calendar page: the month on a band of the event's colour, its day, its type's icon.
const cdPage = ({ night, month, day, type }) => {
  const c = CD_COLORS[type];
  return `<rect x=".5" y=".5" width="41" height="57" rx="6" fill="${night ? "#3b3141" : "#fff"}" stroke="${night ? "#6b5c73" : "#d9ccd3"}"/>
    <path d="M0 6a6 6 0 0 1 6-6h30a6 6 0 0 1 6 6v8H0z" fill="${c}"/>
    <text x="21" y="11" text-anchor="middle" font-family="Roboto,sans-serif" font-size="8" font-weight="700" fill="#fff">${rcEsc(month)}</text>
    <text x="21" y="36" text-anchor="middle" font-family="Roboto,sans-serif" font-size="18" font-weight="700" fill="${night ? "#fff" : "#0d2a45"}">${rcEsc(day)}</text>
    <path transform="translate(15.5 40.5) scale(.46)" d="${CD_PATHS[type]}" fill="${c}"/>`;
};

// The status pill's place, decided by measurement after each render and each new width (the same rule on every
// card): on the title row, right after the title, only when the whole title and the pill's whole label fit there;
// otherwise on its own line under the subtitle (clamped to one line). When the label is still cut there, or the text
// block leaves the banner or runs over its ground strip, the pill keeps its dot alone, on the title row (its label
// stays in title and aria-label). A card of 200 px or less shows the dot alone anyway (CSS), beside the title.
// A text's whole width (px, fractional), cut or not: its text measured by a range, which neither the ellipsis nor the
// box clips — scrollWidth and clientWidth are whole pixels, so a text cut by less than one went unseen.
const cdTextWidth = (el) => {
  let w = 0;
  try {
    const range = el.ownerDocument.createRange();
    range.selectNodeContents(el);
    w = range.getBoundingClientRect().width;
  } catch {
    // No range (an old engine): the box's measures below.
  }
  return Math.max(w, el.scrollWidth > el.clientWidth ? el.scrollWidth : el.getBoundingClientRect().width);
};
const cdPlacePill = (head, row, ground) => {
  if (!head) return;
  head.removeAttribute("data-wrap");
  head.removeAttribute("data-dot");
  const pill = row.querySelector(":scope > .bpill, :scope > .pill");
  const text = pill?.querySelector(".bpt, .pt");
  if (!text?.getBoundingClientRect || text.getBoundingClientRect().width <= 1) return;
  const name = row.querySelector(".title");
  const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
  const title = name ? cdTextWidth(name) + gap : 0;
  if (title + pill.getBoundingClientRect().width <= row.getBoundingClientRect().width + 0.05) return;
  head.setAttribute("data-wrap", "");
  const box = row.parentElement.getBoundingClientRect();
  const frame = head.getBoundingClientRect();
  const out = ground && (box.bottom > ground.getBoundingClientRect().top + 0.5 || box.top < frame.top - 0.5);
  if (cdTextWidth(text) > text.getBoundingClientRect().width + 0.05 || out) {
    head.removeAttribute("data-wrap");
    head.setAttribute("data-dot", "");
  }
};

// ── Card ─────────────────────────────────────────────────────────────────────
// What was read of the calendars, the forecasts and the lists, kept from one card to the next: Home Assistant builds the
// cards again at every change of view, and a card filled late would move the page. Kept in the tab's session storage too,
// for the page loaded again; gone with the tab.
const CD_STORE = "ha-countdown-card";
const cdKept = () => {
  try {
    return JSON.parse(sessionStorage.getItem(CD_STORE)) || [];
  } catch {
    // No storage (private browsing), or something else in it.
    return [];
  }
};
const CD_KEPT = new Map(cdKept());
const cdKeep = (key, value) => {
  CD_KEPT.delete(key);
  CD_KEPT.set(key, value);
  if (CD_KEPT.size > 40) CD_KEPT.delete(CD_KEPT.keys().next().value);
  try {
    sessionStorage.setItem(CD_STORE, JSON.stringify([...CD_KEPT]));
  } catch {
    // Full or refused: this page's memory is enough.
  }
};

class CountdownCard extends RcCard {
  static tag = "countdown-card";
  static i18n = CD_I18N;
  static defaults = { illustration: true, illustration_theme: "auto", show_subtitle: true, animations: true, days_ahead: 365, max_items: 4 };

  // The Anniversaries sensors of the home, when there are some.
  static getStubConfig(hass) {
    const entities = hass ? cdSources(hass).slice(0, 4) : [];
    return entities.length ? { entities } : {};
  }

  getCardSize() {
    return 5;
  }

  connectedCallback() {
    super.connectedCallback?.();
    this._timer ??= setInterval(() => this._fetch(), CD_REFRESH);
    // A click elsewhere folds the packing list back.
    this._foldTrip ??= watchOutside(this, (ev) => {
      if (rcOutside(this, ev)) this._setPack({});
    });
    this._foldTrip.on();
    // Back on the page: the trip's forecast and list are followed again.
    if (this._config && this._hass) this._render();
    // A new width: the status pill is fitted again (in the next frame, and only for a new width).
    if (typeof ResizeObserver !== "function") return;
    this._resize ??= new ResizeObserver((entries) => {
      // The exact width: a CSS breakpoint crossed by a fraction of a pixel changes the header too.
      const w = entries.at(-1).contentRect.width;
      if (w === this._fitWidth) return;
      this._fitWidth = w;
      cancelAnimationFrame(this._fitFrame);
      this._fitFrame = requestAnimationFrame(() => this._fitPill());
    });
    this._resize.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback?.();
    clearInterval(this._timer);
    this._timer = undefined;
    this._foldTrip?.off();
    this._pack = {};
    this._watchTrip(null);
    this._sig = null;
    this._resize?.disconnect();
    this._fitWidth = undefined;
    if (this._fitFrame) cancelAnimationFrame(this._fitFrame);
  }

  _ahead() {
    return Math.min(1500, Math.max(1, Number(this._config.days_ahead) || 365));
  }

  // The calendars' events over the next `days_ahead` days, from Home Assistant's REST API.
  async _fetch() {
    const h = this._hass;
    const ids = this._config.calendars || [];
    const key = this._calKey();
    if (!h?.callApi || !ids.length || this._busy) return;
    this._busy = true;
    const today = cdMidnight(Date.now());
    const start = new Date(today).toISOString();
    // At most CD_FETCH_DAYS ahead: a daily recurring event over 1500 days would bring back thousands of occurrences.
    const end = new Date(today + Math.min(this._ahead(), CD_FETCH_DAYS) * 86400000).toISOString();
    try {
      const lists = await Promise.all(ids.map((id) => Promise.resolve(h.callApi("GET", `calendars/${id}?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`)).catch(() => [])));
      this._cal = { day: today, key: ids.join(","), lists: Object.fromEntries(ids.map((id, i) => [id, lists[i]])) };
      cdKeep(key, this._cal);
    } finally {
      this._busy = false;
    }
    this._sig = null;
    this._render();
  }

  _date(t, opts = { weekday: "short", day: "numeric", month: "short" }) {
    try {
      return cdIntl(Intl.DateTimeFormat, this._lang(), opts).format(new Date(t));
    } catch {
      return new Date(t).toDateString();
    }
  }

  _calKey() {
    return `cal|${this._ahead()}|${(this._config.calendars || []).join(",")}`;
  }

  // Every event of the next `days_ahead` days, soonest first.
  _collect() {
    const h = this._hass;
    const c = this._config;
    const today = cdMidnight(Date.now());
    const ids = c.calendars || [];
    // At the first draw, what the last card read of the same calendars, until the answer is in.
    const first = !this._cal;
    if (first && ids.length) {
      const known = CD_KEPT.get(this._calKey());
      if (known?.day === today) this._cal = known;
    }
    const cal = this._cal;
    // Fetched at first, every CD_REFRESH, and at each new day.
    if (ids.length && h.callApi && !this._busy && (first || cal.day !== today || cal.key !== ids.join(","))) this._fetch();
    const entities = c.entities || (c.events || ids.length ? [] : cdSources(h));
    const all = [
      ...(c.events || []).map((e) => cdFromConfig(e, today)),
      ...entities.map((id) => cdFromEntity(h, typeof id === "string" ? id : id?.entity, today)),
      ...(cal ? ids.flatMap((id) => cdFromCalendar(id, cal.lists[id], today)) : []),
    ]
      .filter((e) => e && cdDays(e.date, today) <= this._ahead())
      .map((e) => cdWithBirthYear(e, c.birth_years));
    all.sort((a, b) => a.date - b.date || a.name.localeCompare(b.name));
    const items = all.slice(0, Math.max(1, Math.round(Number(c.max_items) || 4))).map((e) => ({ ...e, days: cdDays(e.date, today) }));
    const next = items[0];
    return {
      items,
      next,
      trip: this._trip(next),
      state: !next ? "none" : next.days === 0 ? "today" : next.days <= 7 ? "soon" : "later",
      name: c.title || this._t("title"),
      today,
    };
  }

  // ── The next event when it is a trip ──
  // Its forecast and its packing list: the event's own `weather` and `packing`, else the card's `trip_weather` and
  // `trip_packing`. Null for another event, and for a trip with neither of them nor a last day (the plain hero).
  _trip(e) {
    const known = (id, domain) => (typeof id === "string" && id.startsWith(`${domain}.`) && this._hass.states[id] ? id : null);
    const c = this._config;
    const weather = e?.type === "trip" ? known(e.weather || c.trip_weather, "weather") : null;
    const packing = e?.type === "trip" ? known(e.packing || c.trip_packing, "todo") : null;
    this._watchTrip({ weather, packing });
    const last = e?.end > e?.date ? e.end : null;
    if (e?.type !== "trip" || !(weather || packing || last)) return null;
    const live = this._live || {};
    const list = packing && live.items ? cdPacking(live.items) : null;
    return {
      last,
      weather,
      days: weather ? cdTripForecast(live.forecast, e.date, last ?? e.date) : [],
      pack: list?.total ? { ...list, id: packing, edit: Boolean(Number(this._hass.states[packing].attributes?.supported_features) & 4) } : null,
      open: this._pack || {},
    };
  }

  // Follows the forecast and the list of the next trip, while the card is on the page. What they send is kept, and the
  // card drawn again only when it shows something else (_changed).
  _watchTrip(want) {
    const h = this._hass;
    const { weather, packing } = want || {};
    const forecast = weather ? cdForecastType(h.states[weather]) : null;
    const on = this.isConnected && h?.connection?.subscribeMessage;
    const key = on && (forecast || packing) ? `${forecast}|${forecast && weather}|${packing}` : "";
    if (key === (this._liveKey || "")) return;
    this._liveKey = key;
    for (const stop of this._stops || []) Promise.resolve(stop).then((off) => off?.(), () => {});
    this._stops = [];
    const seen = { forecast: `${forecast}|${weather}`, items: `todo|${packing}` };
    this._live = key ? { forecast: forecast && CD_KEPT.get(seen.forecast), items: packing && CD_KEPT.get(seen.items) } : {};
    if (!key) return;
    const live = this._live;
    const follow = (message, keep) => {
      const got = (data) => {
        // A late answer for a trip no longer shown.
        if (this._live !== live) return;
        keep(data);
        if (this._pressing) this._deferred = true;
        else this._render();
      };
      const sub = Promise.resolve(h.connection.subscribeMessage(got, message));
      sub.catch(() => {});
      this._stops.push(sub);
    };
    if (forecast)
      follow({ type: "weather/subscribe_forecast", forecast_type: forecast, entity_id: weather }, (d) => {
        live.forecast = d?.forecast;
        cdKeep(seen.forecast, live.forecast);
      });
    if (packing)
      follow({ type: "todo/item/subscribe", entity_id: packing }, (d) => {
        live.items = d?.items;
        cdKeep(seen.items, live.items);
      });
  }

  // The packing list unfolded or folded by hand (`list`), and what is already packed (`done`); {} back to the default.
  _setPack(open) {
    if (JSON.stringify(open) === JSON.stringify(this._pack || {})) return;
    this._pack = open;
    this._render();
  }

  _night() {
    const theme = this._config.illustration_theme;
    if (theme === "night" || theme === "day") return theme === "night";
    return this._dark();
  }

  _dark() {
    return !!this._hass.themes?.darkMode;
  }

  _animate() {
    if (this._config.animations === false) return false;
    try {
      return !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    } catch {
      return true;
    }
  }

  // "Today", "Tomorrow", "In 3 days".
  _when(days) {
    return days === 0 ? this._t("st_today") : days === 1 ? this._t("st_tomorrow") : this._tn("in", days, { n: days });
  }

  // What follows an event's date: the age reached, the years, how many days it lasts.
  _extra(e) {
    if (e.years && e.type === "birthday") return this._tn("turns", e.years);
    if (e.years) return this._tn("year", e.years, { n: e.years });
    if (e.end && e.end > e.date) return this._tn("day", Math.round((e.end - e.date) / 86400000) + 1, { n: Math.round((e.end - e.date) / 86400000) + 1 });
    return "";
  }

  // The illustrated header: the badge, the title, `sub` and the pill on the left, the setting of the next event at the right, a 10 px
  // ground strip edge to edge. `scene`: the drawing; `page`: the mini card's calendar page, in front of it.
  _banner(m, sub, scene, pill = "", page = "") {
    const c = this._config;
    const nav = c.navigation_path;
    const night = this._night();
    const chip = pill ? `<span class="bpill" title="${rcEsc(pill)}" aria-label="${rcEsc(pill)}"><span class="bdot"></span><span class="bpt">${rcEsc(pill)}</span></span>` : "";
    return `
      <div class="banner p-${m.next?.type ?? "birthday"}${night ? " night" : ""}">
        <div class="head${nav ? " nav" : ""}"${nav ? ' role="link" tabindex="0"' : ""}>
          <div class="badge"><ha-icon icon="${rcEsc(m.next ? m.next.icon || CD_ICONS[m.next.type] : "mdi:calendar-star")}"></ha-icon></div>
          <div class="tt"><div class="trow"><div class="title">${rcEsc(m.name)}</div>${chip}</div>${sub}</div>
        </div>
        <svg class="room" viewBox="200 0 230 80" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${scene}</svg>${page ? `<svg class="cal" viewBox="0 0 42 58" aria-hidden="true">${page}</svg>` : ""}
        <div class="ground"></div>
      </div>`;
  }

  // The picture of the next event's type, its date on the calendar page.
  _scene(m, mini = false) {
    const e = m.next;
    return countdownScene({
      night: this._night(),
      type: e?.type,
      month: e ? this._month(e) : "",
      day: e ? this._date(e.date, { day: "numeric" }) : "",
      color: CD_COLORS[e?.type] || CD_COLORS.birthday,
      today: m.state === "today",
      mini,
      loop: this._animate() ? CD_LOOP : 0,
    });
  }

  _month(e) {
    return this._date(e.date, { month: "short" }).replace(".", "").toUpperCase();
  }

  // The status pill's place, on the banner and on the classic header (see cdPlacePill).
  _fitPill() {
    for (const row of this.shadowRoot?.querySelectorAll?.(".trow") || []) {
      const banner = row.closest(".banner");
      cdPlacePill(banner || row.closest(".head"), row, banner?.querySelector(".ground"));
    }
    fitScene(this.shadowRoot, ".trow > .title, .subt, .bpill", 0.6);
  }

  // The days left in big: "3 days", "Today!"; `more` after the unit.
  _big(e, more = "") {
    if (e.days === 0) return `<span class="bn0">${rcEsc(this._t("today_big"))}</span>`;
    const [before, after] = this._t(rcPluralKey(CD_I18N, this._lang(), "day", e.days), { n: "\u0000" }).split("\u0000");
    return `${before.trim() ? `<span class="bu">${rcEsc(before.trim())}</span>` : ""}<span class="bn">${e.days}</span><span class="bu">${rcEsc(`${after.trim()} ${more}`.trim())}</span>`;
  }

  // The boarding pass of a trip: its name and date, the days left, the return and the packing, the weather on arrival on
  // its stub; then the forecast of its days and the packing list.
  _pass(e, trip) {
    const { days, pack, weather, last } = trip;
    const short = { day: "numeric", month: "short" };
    const nights = last ? Math.round((last - e.date) / 86400000) + 1 : 0;
    const facts = [
      last && ["back", this._date(last, short)],
      last && ["length", this._tn("day", nights, { n: nights })],
      pack && ["suitcase", pack.missing.length ? this._t("n_of", { n: pack.packed.length, total: pack.total }) : this._t("packed")],
    ].filter(Boolean);
    const arrival = days[0]?.date === e.date && days[0].hi != null ? days[0] : null;
    const sky = (d) => CD_WEATHER[d.condition] || CD_WEATHER.exceptional;
    const icon = (d) => `<ha-icon class="${sky(d)[1]}" icon="${sky(d)[0]}"></ha-icon>`;
    const stub = !weather
      ? ""
      : arrival
        ? `<span class="ps">${icon(arrival)}<b>${arrival.hi}°</b><small>${rcEsc(this._t("on_arrival"))}</small></span>`
        : `<span class="ps"><ha-icon icon="mdi:weather-partly-cloudy"></ha-icon><small>${rcEsc(this._t("weather_soon"))}</small></span>`;
    return `<button class="pass t-trip"${e.id ? ` data-id="${rcEsc(e.id)}"` : ""}>
        <span class="ph"><ha-icon icon="${rcEsc(e.icon || CD_ICONS.trip)}"></ha-icon><span class="pn">${rcEsc(e.name)}</span><span class="pd">${rcEsc(this._date(e.date))}</span></span>
        <span class="pb"><span class="pm"><span class="hb">${this._big(e, this._t("before_dep"))}</span>${
          facts.length ? `<span class="pf">${facts.map(([k, v]) => `<span><small>${rcEsc(this._t(k))}</small><b>${rcEsc(v)}</b></span>`).join("")}</span>` : ""
        }</span>${stub}</span>
      </button>${
        days.length > 1
          ? `<div class="wx" style="--n:${days.length}">${days
              .map((d) => `<div class="wd"><span>${rcEsc(this._date(d.date, { weekday: "short", day: "numeric" }))}</span>${icon(d)}<b>${d.hi ?? "–"}°${d.lo == null ? "" : ` <i>${d.lo}°</i>`}</b></div>`)
              .join("")}</div>`
          : ""
      }${pack ? this._packing(e, trip) : ""}`;
  }

  // The packing list: one line while the departure is far or once everything is packed, else what is missing, with what
  // is packed behind a line. A tap on an item ticks it in the to-do list.
  _packing(e, { pack, open }) {
    const { missing, packed, total } = pack;
    const ready = !missing.length;
    const shown = open.list ?? (!ready && e.days <= CD_PACK_DAYS);
    const row = (i) =>
      `<button class="ck${i.done ? " on" : ""}" role="checkbox" aria-checked="${i.done}" data-uid="${rcEsc(i.uid)}" data-k="${rcEsc(`ck-${i.uid}`)}"${pack.edit ? "" : " disabled"}><ha-icon icon="${i.done ? "mdi:checkbox-marked-outline" : "mdi:checkbox-blank-outline"}"></ha-icon><span>${rcEsc(i.name)}</span></button>`;
    const fold = `<button class="pk" data-fold="list" data-k="fold" aria-expanded="${shown}">
        <span class="ri${ready ? " ok" : ""}"><ha-icon icon="${ready ? "mdi:check" : "mdi:bag-suitcase"}"></ha-icon></span>
        <span class="rt"><span class="rn">${rcEsc(this._t("suitcase"))}</span><span class="rs2">${rcEsc(ready ? this._t("all_packed") : this._t("to_pack", { n: missing.length }))}</span></span>
        <span class="pc">${rcEsc(this._t("n_of", { n: packed.length, total }))}</span>
        <ha-icon class="pv" icon="${shown ? "mdi:chevron-down" : "mdi:chevron-right"}"></ha-icon>
      </button>`;
    const done = packed.length
      ? `${ready ? "" : `<button class="pk pa" data-fold="done" data-k="done" aria-expanded="${Boolean(open.done)}"><span>${rcEsc(this._t("already", { n: packed.length }))}</span><ha-icon class="pv" icon="${open.done ? "mdi:chevron-down" : "mdi:chevron-right"}"></ha-icon></button>`}${ready || open.done ? packed.map(row).join("") : ""}`
      : "";
    const share = Math.round((packed.length / total) * 100);
    return `<div class="box pack t-trip">${fold}${shown ? `<div class="pg"><i style="width:${share}%"></i></div>${missing.map(row).join("")}${done}` : ""}</div>`;
  }

  // The next event in big: its icon, the days left, its name with the age or the years, its date.
  _hero(e) {
    const extra = this._extra(e);
    const big = this._big(e);
    const title = extra && e.years ? `${e.name} — ${extra}` : e.name;
    const date = [this._date(e.date), e.end && e.end > e.date ? this._date(e.end) : ""].filter(Boolean).join(" – ");
    return `<button class="hero t-${e.type}"${e.id ? ` data-id="${rcEsc(e.id)}"` : ""}>
      <span class="hi"><ha-icon icon="${rcEsc(e.icon || CD_ICONS[e.type])}"></ha-icon></span>
      <span class="ht"><span class="hb">${big}</span><span class="hn">${rcEsc(title)}</span><span class="hd">${rcEsc(date)}${extra && !e.years ? ` · ${rcEsc(extra)}` : ""}</span></span>
    </button>`;
  }

  _row(e) {
    const sub = [this._date(e.date), this._extra(e)].filter(Boolean).join(" · ");
    const pill = e.days <= 1 ? this._when(e.days) : this._tn("day", e.days, { n: e.days });
    return `<button class="row t-${e.type}"${e.id ? ` data-id="${rcEsc(e.id)}"` : ""}>
      <span class="ri"><ha-icon icon="${rcEsc(e.icon || CD_ICONS[e.type])}"></ha-icon></span>
      <span class="rt"><span class="rn">${rcEsc(e.name)}</span><span class="rs2">${rcEsc(sub)}</span></span>
      <span class="rp">${rcEsc(pill)}</span>
    </button>`;
  }

  // Today's date: the next event's name, date and days left are all in big right under the banner, so the header
  // repeats none of them (on the event's day, today's date would be its date: no subtitle then).
  _sub(m) {
    if (!m.next?.days || this._config.show_subtitle === false) return "";
    return `<div class="subt">${rcEsc(this._date(Date.now()))}</div>`;
  }

  _draw(m) {
    const c = this._config;
    const dark = this._dark();
    const night = this._night();
    if (!this._changed([m.items, m.state, m.trip, dark, night])) return;
    const level = m.next ? m.next.type : "none";
    const head =
      c.illustration !== false
        ? this._banner(m, this._sub(m), this._scene(m))
        : `<div class="head${c.navigation_path ? " nav" : ""}"${c.navigation_path ? ' role="link" tabindex="0"' : ""}>
            <div class="badge"><ha-icon icon="${rcEsc(m.next ? m.next.icon || CD_ICONS[m.next.type] : "mdi:calendar-star")}"></ha-icon></div>
            <div class="tt"><div class="trow"><div class="title">${rcEsc(m.name)}</div></div>${this._sub(m)}</div>
          </div>`;
    const rest = m.items.slice(1);
    const body = m.next
      ? `${m.trip ? this._pass(m.next, m.trip) : this._hero(m.next)}${rest.length ? `<div class="box up"><div class="uh">${rcEsc(this._t("coming_up"))}</div>${rest.map((e) => this._row(e)).join("")}</div>` : ""}`
      : `<div class="box none">${rcEsc(this._t("nothing"))}</div>`;
    this._paint(level, head + body, "", ` st-${m.state}${m.state === "today" ? " today" : ""}${dark ? " dk" : ""}`);
    this._fitPill();
  }

  _bindAfter(root) {
    for (const b of root.querySelectorAll(".hero[data-id], .pass[data-id], .row[data-id]") || []) b.addEventListener("click", () => rcMoreInfo(this, b.dataset.id));
    for (const b of root.querySelectorAll(".pk[data-fold]") || [])
      b.addEventListener("click", () => this._setPack({ ...this._pack, [b.dataset.fold]: b.getAttribute("aria-expanded") !== "true" }));
    for (const b of root.querySelectorAll(".ck[data-uid]") || []) b.addEventListener("click", () => this._tick(b.dataset.uid));
  }

  // Ticks an item of the packing list, or unticks it; the list sends its new state back.
  _tick(uid) {
    const pack = this._items?.trip?.pack;
    const item = pack && [...pack.missing, ...pack.packed].find((i) => i.uid === uid);
    if (item) rcCall(this._hass, "todo", "update_item", { entity_id: pack.id, item: uid, status: item.done ? "needs_action" : "completed" });
  }

  static styles = `
    ha-card { --c: #d6336c; }
    ha-card.lvl-birthday { --c: #d6336c; } ha-card.lvl-holiday { --c: #1c7ed6; } ha-card.lvl-trip { --c: #0c8599; }
    ha-card.lvl-anniversary { --c: #7048e8; } ha-card.lvl-event { --c: #e67700; } ha-card.lvl-none { --c: var(--rc-idle); }
    .t-birthday { --t: #d6336c; } .t-holiday { --t: #1c7ed6; } .t-trip { --t: #0c8599; } .t-anniversary { --t: #7048e8; } .t-event { --t: #e67700; }
    .tt { flex: 1 1 0; min-width: 5ch; display: flex; flex-direction: column; }
    .tt .title { flex: none; }
    .subt { font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    :host([hide-title]) .head .tt { visibility: hidden; }
    .box { margin-top: 10px; border-radius: 12px; padding: 10px 12px; background: var(--secondary-background-color, rgba(127,127,127,.08)); }
    .none { font-size: 13px; color: var(--secondary-text-color); }
    .hero { all: unset; box-sizing: border-box; width: 100%; margin-top: 12px; display: flex; align-items: center; gap: 16px; padding: 16px;
            border-radius: 12px; background: color-mix(in srgb, var(--t) 12%, var(--card-background-color, #fff)); }
    .hero[data-id] { cursor: pointer; }
    .hero:focus-visible, .row:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .hi { flex: none; width: 76px; height: 76px; border-radius: 50%; display: grid; place-items: center; color: var(--t);
          background: var(--card-background-color, #fff); }
    .hi ha-icon { --mdc-icon-size: 40px; }
    .ht { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .hb { display: flex; align-items: baseline; gap: 6px; color: color-mix(in srgb, var(--t) 85%, var(--primary-text-color, #212121)); }
    .bn { font-size: 44px; font-weight: 700; line-height: 1; }
    .bn0 { font-size: 30px; font-weight: 700; line-height: 1.1; }
    .bu { font-size: 17px; font-weight: 500; }
    .hn { font-size: 16px; font-weight: 500; color: var(--primary-text-color); overflow-wrap: anywhere; }
    .hd { font-size: 13px; color: var(--secondary-text-color); }
    .up { padding: 8px 12px 4px; }
    .uh { font-size: 12px; color: var(--secondary-text-color); padding: 2px 0 8px; border-bottom: 1px solid var(--divider-color, rgba(127,127,127,.2)); }
    .row { all: unset; box-sizing: border-box; width: 100%; display: flex; align-items: center; gap: 12px; padding: 8px 0; }
    .row + .row { border-top: 1px solid var(--divider-color, rgba(127,127,127,.2)); }
    .row[data-id] { cursor: pointer; }
    .ri { flex: none; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; color: var(--t);
          background: color-mix(in srgb, var(--t) 14%, transparent); }
    .ri ha-icon { --mdc-icon-size: 20px; }
    .rt { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    .rn { font-size: 14px; font-weight: 500; color: var(--primary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .rs2 { font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .rp { flex: none; font-size: 13px; font-weight: 500; padding: 3px 10px; border-radius: 999px; white-space: nowrap;
          color: color-mix(in srgb, var(--t) 60%, var(--primary-text-color, #212121)); background: color-mix(in srgb, var(--t) 14%, transparent); }
    /* A trip: its boarding pass (the stub behind a dashed line), the forecast of its days, the packing list. */
    .pass { all: unset; box-sizing: border-box; display: block; width: 100%; margin-top: 12px; border-radius: 12px; overflow: hidden;
            border: 1px solid color-mix(in srgb, var(--t) 24%, var(--divider-color, rgba(127,127,127,.2))); }
    .pass[data-id] { cursor: pointer; }
    .pass:focus-visible, .pk:focus-visible, .ck:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .ph { display: flex; align-items: center; gap: 8px; padding: 8px 14px; font-size: 14px; font-weight: 500;
          color: color-mix(in srgb, var(--t) 65%, var(--primary-text-color, #212121)); background: color-mix(in srgb, var(--t) 14%, transparent); }
    .ph ha-icon { --mdc-icon-size: 18px; flex: none; }
    .pn { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .pd { flex: none; font-size: 12px; font-weight: 400; }
    .pb { display: flex; }
    .pm { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center; gap: 12px; padding: 14px; }
    .pass .hb { flex-wrap: wrap; } .pass .bn { font-size: 38px; } .pass .bu { font-size: 16px; }
    .pf { display: flex; flex-wrap: wrap; gap: 8px 24px; } .pf > span { display: flex; flex-direction: column; }
    .pass small { font-size: 12px; color: var(--secondary-text-color); } .pf b { font-size: 14px; font-weight: 500; color: var(--primary-text-color); }
    .ps { flex: none; box-sizing: border-box; width: 30%; max-width: 150px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
          padding: 10px; text-align: center; border-inline-start: 2px dashed var(--divider-color, rgba(127,127,127,.3)); color: var(--secondary-text-color); }
    .ps ha-icon { --mdc-icon-size: 36px; } .ps b { font-size: 22px; line-height: 1.2; color: var(--primary-text-color); }
    .sun { color: color-mix(in srgb, #f59b00 80%, var(--primary-text-color, #212121)); } .rain { color: color-mix(in srgb, #1e88e5 80%, var(--primary-text-color, #212121)); }
    .wx { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 8px; margin-top: 10px; }
    .wd { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 2px; border-radius: 10px; font-size: 12px; white-space: nowrap;
          color: var(--secondary-text-color); background: var(--secondary-background-color, rgba(127,127,127,.08)); }
    .wd ha-icon { --mdc-icon-size: 26px; } .wd b { font-size: 14px; font-weight: 500; color: var(--primary-text-color); }
    .wd i { font-style: normal; font-weight: 400; color: var(--secondary-text-color); }
    .pack { padding: 8px 10px; }
    .pk { all: unset; box-sizing: border-box; width: 100%; min-height: 40px; display: flex; align-items: center; gap: 10px; cursor: pointer; }
    .pk .ri.ok { --t: var(--rc-ok, #43a047); }
    .pc { flex: none; font-size: 12px; color: var(--secondary-text-color); }
    .pv { --mdc-icon-size: 20px; flex: none; color: var(--secondary-text-color); }
    .pa { justify-content: space-between; font-size: 13px; color: var(--secondary-text-color); padding-inline-start: 4px; }
    .pg { height: 6px; margin: 8px 0 4px; border-radius: 3px; overflow: hidden; background: color-mix(in srgb, var(--t) 18%, transparent); }
    .pg i { display: block; height: 100%; border-radius: 3px; background: var(--t); }
    .ck { all: unset; box-sizing: border-box; width: 100%; min-height: 40px; display: flex; align-items: center; gap: 10px; padding: 4px; font-size: 14px; cursor: pointer; color: var(--primary-text-color); }
    .ck[disabled] { cursor: default; }
    .ck ha-icon { --mdc-icon-size: 22px; flex: none; color: var(--secondary-text-color); } .ck span { min-width: 0; overflow-wrap: anywhere; }
    .ck.on ha-icon { color: var(--t); } .ck.on span { text-decoration: line-through; color: var(--secondary-text-color); }
    /* The mini card's line under the banner, for a trip. */
    .tc { display: flex; flex-wrap: wrap; gap: 6px; padding: 10px 12px; }
    .tc span { display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 999px; font-size: 12px; font-weight: 500; color: var(--primary-text-color);
               background: color-mix(in srgb, var(--c) 14%, transparent); }
    .tc ha-icon { --mdc-icon-size: 15px; }
    ha-card.dk .rp, ha-card.dk .hb { color: color-mix(in srgb, var(--t) 55%, #fff); }
    @container (max-width: 340px) {
      .hero { gap: 12px; padding: 12px; }
      .hi { width: 56px; height: 56px; } .hi ha-icon { --mdc-icon-size: 30px; }
      .bn { font-size: 36px; }
      .pf { gap: 6px 14px; } .pm { padding: 12px 10px; } .wx { gap: 4px; } .wd ha-icon { --mdc-icon-size: 22px; } .wd b { font-size: 12px; }
    }
    /* Illustrated header (banner): 90 px, edge to edge, the title on a pink party wall, the picture at the right, a 10 px
       parquet strip at the bottom. The badge's icon is in the next event's colour, by day and night. */
    .banner { position: relative; display: flex; height: 90px; margin: -12px -12px 0; overflow: hidden;
              --stripes: repeating-linear-gradient(90deg, rgba(255,255,255,.28) 0 8px, transparent 8px 16px); --skirt: linear-gradient(#fff, #fff) 0 calc(100% - 10px) / 100% 6px no-repeat;
              background: var(--skirt), var(--stripes), linear-gradient(180deg, #fff0f5, #fbd7e4);
              --bt: #0d2a45; --bs: #3b5b78; --ic: color-mix(in srgb, var(--c) 85%, #10283f); --sw: min(200px, 56%); }
    .banner.night { --stripes: repeating-linear-gradient(90deg, rgba(255,255,255,.03) 0 8px, transparent 8px 16px); --skirt: linear-gradient(#3f4656, #3f4656) 0 calc(100% - 10px) / 100% 6px no-repeat;
                    background: var(--skirt), var(--stripes), linear-gradient(180deg, #3b2335, #4b2d43); --bt: #fff; --bs: rgba(255,255,255,.78); --ic: color-mix(in srgb, var(--c) 72%, #fff); }
    /* The wall (or the sky) of each type of event. */
    .banner.p-holiday { background: linear-gradient(180deg, #bfe6fb, #eaf7fe); } .banner.p-holiday.night { background: linear-gradient(180deg, #14233f, #2c4570); }
    .banner.p-trip { background: var(--skirt), linear-gradient(180deg, #e3f4f6, #bfe0e5); } .banner.p-trip.night { background: var(--skirt), linear-gradient(180deg, #1f3238, #2c464e); }
    .banner.p-anniversary { background: var(--skirt), var(--stripes), linear-gradient(180deg, #f3ecfd, #dccff5); } .banner.p-anniversary.night { background: var(--skirt), var(--stripes), linear-gradient(180deg, #2a2140, #3b2f58); }
    .banner.p-event { background: linear-gradient(180deg, #fdeedd, #f7d0a2); } .banner.p-event.night { background: linear-gradient(180deg, #2f2430, #46323f); }
    /* The badge's icon: the event's colour today and in the coming week, grey further off or with nothing coming. */
    .st-later .banner, .st-none .banner { --ic: #6b7680; }
    .st-later .banner.night, .st-none .banner.night { --ic: #a7b0b8; }
    .banner .head { position: relative; z-index: 1; flex: 1; min-width: 0; height: 80px; box-sizing: border-box;
                    padding: 0 calc(var(--sw) + 4px) 0 14px; flex-wrap: nowrap; }
    .banner .head::after { content: none; }
    .banner .badge { position: relative; color: var(--ic); background: rgba(255,255,255,.7); box-shadow: inset 0 0 0 1px rgba(13,42,69,.12); }
    .banner.night .badge { background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); }
    .banner .title { color: var(--bt); }
    .banner .subt { color: var(--bs); font-size: 13px; }
    .banner .room { position: absolute; right: 0; bottom: 10px; width: calc(230px * var(--sk, 1)); height: calc(80px * var(--sk, 1));
                    -webkit-mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px)); mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px)); }
    /* The mini card's calendar page, in front of the picture, clear of the zoom button. */
    .banner .cal { position: absolute; right: 34px; bottom: 14px; width: 42px; height: 58px; }
    .banner .ground { position: absolute; left: 0; right: 0; bottom: 0; height: 10px; background: linear-gradient(#a57a4e, #a57a4e) 0 0 / 100% 1px no-repeat, repeating-linear-gradient(90deg, #c79a6b 0 40px, #b98a5c 40px 41px); }
    .banner.night .ground { background: linear-gradient(#6b4d3a, #6b4d3a) 0 0 / 100% 1px no-repeat, repeating-linear-gradient(90deg, #5b4130 0 40px, #4a3426 40px 41px); }
    .p-holiday .ground { background: linear-gradient(180deg, #f3d79a, #e6c27c); } .p-holiday.night .ground { background: linear-gradient(180deg, #7d6a45, #665536); }
    /* The mini card's expand / collapse button: 24 px, frosted, 5 px from the banner's top right corner. */
    .banner .zoom { position: absolute; z-index: 2; top: 5px; right: 5px; width: 24px; height: 24px; margin: 0; color: #33506b;
                    background: rgba(255,255,255,.55); box-shadow: inset 0 0 0 1px rgba(255,255,255,.7); backdrop-filter: blur(4px); }
    .banner.night .zoom { color: #fff; background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.2); }
    .banner .zoom:hover { background: rgba(255,255,255,.75); color: #33506b; }
    .banner.night .zoom:hover { background: rgba(255,255,255,.22); color: #fff; }
    .banner .tt { min-width: 0; flex: 1 1 auto; }
    /* Status pill right after the title (see cdPlacePill). */
    .trow { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .trow > .title { flex: 0 1 auto; min-width: 0; }
    .trow > .bpill, .trow > .pill { flex: none; max-width: none; }
    :host([hide-title]) .trow .title { visibility: hidden; }
    .head:has(.trow) { flex-wrap: nowrap; }
    .head:has(.trow)::after { content: none; }
    .bpill { display: inline-flex; align-items: center; gap: 4px; min-width: 0; box-sizing: border-box; overflow: hidden;
             white-space: nowrap; padding: 1px 8px; border-radius: 12px; font-size: 11px; font-weight: 500; line-height: 16px;
             background: color-mix(in srgb, var(--c) 18%, rgba(255,255,255,.78)); color: color-mix(in srgb, var(--c) 45%, #0d2a45); }
    .banner.night .bpill { background: color-mix(in srgb, var(--c) 30%, rgba(8,18,38,.55)); color: color-mix(in srgb, var(--c) 35%, #ffffff); }
    .bdot { width: 7px; height: 7px; border-radius: 50%; background: var(--c); flex: none; }
    .bpt { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
    [data-wrap] .trow { display: contents; }
    [data-wrap] .trow > .bpill, [data-wrap] .trow > .pill { order: 9; align-self: flex-start; max-width: 100%; margin-top: 3px; }
    .banner[data-wrap] .trow > .bpill { max-width: calc(100cqw - 80px); }
    [data-wrap] .subt { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    [data-dot] .bpill { padding: 0; background: none; }
    [data-dot] .bpt, [data-dot] .trow > .pill .pt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    [data-dot] .trow > .pill { padding: 0; width: 18px; height: 18px; justify-content: center; background: none; }
    [data-dot] .trow > .pill::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--c); }
    @container (max-width: 200px) {
      .bpill { padding: 0; background: none; }
      .bpt, .trow > .pill .pt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
      .trow > .pill { padding: 0; width: 18px; height: 18px; justify-content: center; background: none; }
      .trow > .pill::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--c); }
    }
    /* The mini card: the banner alone, its readings as chips on the wall. */
    ha-card.bn { padding: 0; }
    ha-card.bn > .banner { margin: 0; --sw: min(200px, 46%); }
    /* Narrower cards: less room kept for the picture beside the text, then a smaller picture (62 %, 50 %). */
    @container (max-width: 420px) { .banner, ha-card.bn > .banner { --sw: 150px; } }
    @container (max-width: 340px) { .banner, ha-card.bn > .banner { --sw: 112px; --sk: .62; } }
    @container (max-width: 260px) { .banner, ha-card.bn > .banner { --sw: 70px; --sk: .5; } }
    /* The calendar page is narrow: the mini card's text keeps the rest of the banner, so the status pill stays on the
       title row and the card reads on two lines. */
    ha-card.bn > .banner { --sw: 80px; }
    /* Under 340 px the event's line needs the room: the calendar page is hidden, as the other mini cards hide theirs. */
    @container (max-width: 340px) { ha-card.bn > .banner :is(.room, .cal) { display: none; } ha-card.bn > .banner .head { padding-right: 34px; } }
    /* The mini card's second line: the event's name (and the age reached), plain text cut with an ellipsis. */
    .banner .evt { all: unset; display: block; min-width: 0; color: var(--bs); font-size: 13px; font-weight: 400; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .banner .evt[data-id] { cursor: pointer; }
    .banner .evt:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; border-radius: 4px; }
  `;
}

// ── Editor ───────────────────────────────────────────────────────────────────
const cdSchema = (booleans) => (lang) => [
  { name: "title", selector: { text: {} } },
  { name: "navigation_path", selector: { navigation: {} } },
  { name: "calendars", selector: { entity: { domain: "calendar", multiple: true } } },
  { name: "entities", selector: { entity: { domain: ["input_datetime", "sensor"], multiple: true } } },
  { name: "trip_weather", selector: { entity: { domain: "weather" } } },
  { name: "trip_packing", selector: { entity: { domain: "todo" } } },
  { name: "days_ahead", selector: { number: { min: 1, max: 1500, step: 1, mode: "box" } } },
  { name: "max_items", selector: { number: { min: 1, max: 12, step: 1, mode: "box" } } },
  ...rcBooleans(...booleans),
  {
    name: "illustration_theme",
    selector: { select: { mode: "dropdown", options: ["auto", "day", "night"].map((value) => ({ value, label: rcT(CD_I18N, lang, `ed_theme_${value}`) })) } },
  },
  ...rcAdvanced(CD_I18N, lang, "events", "language"),
];

const CD_HELPERS = ["title", "calendars", "entities", "trip_weather", "trip_packing", "days_ahead", "max_items", "zoom", "events", "language"];

const CountdownCardEditor = rcEditor({
  card: CountdownCard,
  helpers: CD_HELPERS,
  schema: cdSchema(["show_title", "show_subtitle", "illustration", "animations"]),
});

rcRegister(CountdownCard, CountdownCardEditor, "Countdown Card", "The days left until birthdays, holidays, trips and anniversaries: the next one in big, then those coming up");

// ── Mini card ────────────────────────────────────────────────────────────────
// The next event on two lines: the title and when, its name and the age reached as chips, and its calendar page at the
// right of the banner; the zoom button opens the full card in place.
class CountdownMiniCard extends rcMini(
  CountdownCard,
  "countdown-mini-card",
  `
    /* illustration: false — the line under the title, written like a chip of the plain mini card. */
    .mini .evt { all: unset; display: block; min-width: 0; max-width: 100%; box-sizing: border-box; padding: 0 5px 0 4px; font-size: 12px; font-weight: 500;
                 line-height: 24px; color: var(--primary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .mini .evt[data-id] { cursor: pointer; }
    .mini .evt:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; border-radius: 4px; }
  `,
) {
  getCardSize() {
    return this._zoomed ? super.getCardSize() : 1;
  }

  _drawMini(m) {
    const night = this._night();
    const dark = this._dark();
    if (!this._changed(["mini", m.next, m.trip, night, dark])) return;
    const e = m.next;
    const status = e ? this._when(e.days) : this._t("st_none");
    // The event's name and the age reached on one line, as the full card's hero writes them.
    const text = e ? (e.years ? `${e.name} — ${this._extra(e)}` : e.name) : this._t("nothing");
    const line = `<button class="subt evt"${e?.id ? ` data-id="${rcEsc(e.id)}"` : ""} title="${rcEsc(text)}">${rcEsc(text)}</button>`;
    const page = e ? cdPage({ night, month: this._month(e), day: this._date(e.date, { day: "numeric" }), type: e.type }) : "";
    const c = this._config;
    // A trip: the weather on arrival and what is left to pack, under the banner.
    const trip = m.trip;
    const arrival = trip?.days[0]?.date === e?.date && trip?.days[0]?.hi != null ? trip.days[0] : null;
    const chips = [
      arrival && [(CD_WEATHER[arrival.condition] || CD_WEATHER.exceptional)[0], `${arrival.hi}° ${this._t("on_arrival")}`],
      trip?.pack && ["mdi:bag-suitcase", trip.pack.missing.length ? this._t("to_pack", { n: trip.pack.missing.length }) : this._t("all_packed")],
    ].filter(Boolean);
    const more = chips.length ? `<div class="tc">${chips.map(([i, t]) => `<span><ha-icon icon="${i}"></ha-icon>${rcEsc(t)}</span>`).join("")}</div>` : "";
    // `illustration: false`: the plain mini card, like the full card's plain header.
    const banner = c.illustration !== false;
    if (banner)
      this._fill(`lvl-${e ? e.type : "none"} st-${m.state} bn${dark ? " dk" : ""}`, this._banner(m, line, this._scene(m, true), status, page) + more);
    else
      this._paintMini({
        level: e ? e.type : "none",
        icon: e ? e.icon || CD_ICONS[e.type] : "mdi:calendar-star",
        status,
        chips: line + more,
        cls: ` st-${m.state}${dark ? " dk" : ""}`,
      });
    const root = this.shadowRoot;
    if (banner && c.navigation_path) rcBindNav(root.querySelector(".head"), c.navigation_path);
    for (const el of root.querySelectorAll(".evt[data-id]")) el.addEventListener("click", () => rcMoreInfo(this, el.dataset.id));
    this._fitPill();
  }
}

const CountdownMiniCardEditor = rcEditor({
  card: CountdownMiniCard,
  helpers: CD_HELPERS,
  schema: cdSchema(["show_title", "show_subtitle", "illustration", "animations", "zoom"]),
});

rcRegister(CountdownMiniCard, CountdownMiniCardEditor, "Countdown Mini Card", "The next event on two lines: when, its name and the age reached, and its calendar page, with a zoom to the full card");
