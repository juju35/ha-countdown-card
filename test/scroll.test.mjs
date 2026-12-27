// The page does not move when a card is drawn again (needs `npm run build`; skipped without Chromium, but not in CI):
// scrolled to its end, it stays there, although <ha-card> renders its slot after the card's own layout reads. Without the browser's scroll
// anchoring, which hides the jump in Chromium.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { after, test } from "node:test";

let harness;
let mock;
try {
  harness = await import("../scripts/screenshots/harness.mjs");
  mock = await import("../scripts/screenshots/mock.mjs");
} catch {}
const built = process.env.CI || existsSync(new URL("../dist/ha-countdown-card.js", import.meta.url));
const browser = built ? await harness?.launch().catch((err) => {
  if (process.env.CI) throw err;
  return null;
}) : null;
after(() => browser?.close());

test("a redraw keeps the scroll position", { skip: !browser && "no Chromium or no build" }, async () => {
  for (const [tag, scene] of ["countdown-card", "countdown-mini-card"].flatMap((t) => ["soon", "trip"].map((s) => [t, s]))) {
    const page = await harness.openServedPage(browser, { theme: "light", width: 460, script: mock.pageScript(scene) });
    await page.setViewportSize({ width: 500, height: 400 });
    const { hass, config } = mock.setup({ scene, config: {} });
    const out = await page.evaluate(
      async ({ tag, hass, config }) => {
        const frames = async (n) => {
          while (n--) await new Promise(requestAnimationFrame);
        };
        document.scrollingElement.style.overflowAnchor = "none";
        const root = document.getElementById("root");
        root.innerHTML = '<div style="height: 900px"></div>';
        const el = document.createElement(tag);
        el.setConfig({ type: `custom:${tag}`, ...config });
        const update = () => {
          el._sig = null;
          el.hass = { ...hass, themes: { darkMode: false }, callService: async () => {}, callWS: window.__ws, connection: window.__connection };
        };
        update();
        root.appendChild(el);
        await frames(4);
        window.scrollTo(0, 1e6);
        await frames(2);
        const before = [window.scrollY, el.offsetHeight];
        // Drawn again in place: the same node, without the mark that no markup has.
        const banner = el.shadowRoot.querySelector(".banner");
        banner.setAttribute("data-was", "");
        update();
        const redrawn = el.shadowRoot.querySelector(".banner") === banner && !banner.hasAttribute("data-was");
        await frames(4);
        return { redrawn, before, after: [window.scrollY, el.offsetHeight] };
      },
      { tag, hass, config },
    );
    assert.ok(out.redrawn && out.before[0] > 0, `${tag}, ${scene}: drawn again, on a scrolled page`);
    assert.deepEqual(out.after, out.before, `${tag}, ${scene}`);
    await page.close();
  }
});

// The heights of a card at its first frames, then once Home Assistant's answers are in (they take a moment).
const heights = (page, tag, hass, config, times) =>
  page.evaluate(
    async ({ tag, hass, config, times }) => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const { subscribeMessage } = window.__connection;
      const connection = { subscribeMessage: async (...args) => (await wait(80), subscribeMessage(...args)) };
      const out = [];
      for (let i = 0; i < times; i++) {
        const el = document.createElement(tag);
        el.setConfig({ type: `custom:${tag}`, ...config });
        el.hass = { ...hass, callService: async () => {}, callApi: async (...args) => (await wait(80), window.__api.apply(hass, args)), connection };
        document.getElementById("root").replaceChildren(el);
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const start = el.offsetHeight;
        await wait(300);
        out.push([start, el.offsetHeight]);
      }
      return out;
    },
    { tag, hass, config, times },
  );

test("a card built again, at a change of view or in the page loaded again, has its full height at once", { skip: !browser && "no Chromium or no build" }, async () => {
  for (const [tag, scene] of ["countdown-card", "countdown-mini-card"].flatMap((t) => ["soon", "trip"].map((s) => [t, s]))) {
    const { hass, config } = mock.setup({ scene, config: {} });
    const open = async (saved) => {
      const page = await harness.openServedPage(browser, { theme: "light", width: 460, script: `${mock.pageScript(scene)}\nif (${JSON.stringify(saved ?? null)}) sessionStorage.setItem("ha-countdown-card", ${JSON.stringify(saved ?? "")});` });
      return page;
    };
    const page = await open();
    const [first, again] = await heights(page, tag, hass, config, 2);
    assert.deepEqual(again, [first[1], first[1]], `${tag}, ${scene}`);
    const saved = await page.evaluate(() => sessionStorage.getItem("ha-countdown-card"));
    await page.close();
    const loaded = await open(saved);
    assert.deepEqual(await heights(loaded, tag, hass, config, 1), [[first[1], first[1]]], `${tag}, ${scene}, loaded again`);
    await loaded.close();
  }
});

test("a drawing in place keeps the nodes and the focus, and binds each listener once", { skip: !browser && "no Chromium or no build" }, async () => {
  const source = readFileSync(new URL("../src/shared/in-place-redraw.js", import.meta.url), "utf8");
  const code = source.match(/\/\/ ── In-place redraw ──[\s\S]*?rcMorphChildren\(el, next\.content\);\n\};/)[0].replace(/^export /gm, "");
  const page = await browser.newPage();
  await page.addScriptTag({ content: `${code}\nwindow.rc = { rcMorph, rcOn };` });
  const out = await page.evaluate(() => {
    const { rcMorph, rcOn } = window.rc;
    const card = document.body;
    let taps = 0;
    const draw = (rows) => {
      rcMorph(card, rows.map(([id, text]) => `<button data-id="${id}">${text}</button>`).join(""));
      for (const el of card.querySelectorAll("button:not([data-rc-own])")) rcOn(el, "click", () => (taps += 1));
    };
    draw([["a", 1], ["b", 2]]);
    const b = card.querySelector('[data-id="b"]');
    b.focus();
    const own = document.createElement("button");
    own.setAttribute("data-rc-own", "");
    card.append(own);
    draw([["a", 1], ["b", 3]]);
    draw([["c", 0], ["a", 1], ["b", 4]]);
    const focused = document.activeElement === b;
    b.click();
    return { taps, focused, kept: b.isConnected, own: own.isConnected, text: [...card.children].map((el) => el.textContent).join() };
  });
  assert.deepEqual(out, { taps: 1, focused: true, kept: true, own: true, text: "0,1,4," });
  await page.close();
});
