// ---------------------------------------------------------------------------
// The illustrated header's picture: the setting of the next event
// ---------------------------------------------------------------------------

const sceneR = (x, y, w, h, fill, r = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${r ? ` rx="${r}"` : ""} ${extra}/>`;
const sceneP = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const sceneL = (d, stroke, w = 1, extra = "") =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const sceneO = (x, y, r, fill, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const sceneSeq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const sceneCloud = (x, y, s, fill, line) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><g fill="${fill}"><circle cx="-17" cy="0" r="7.5"/><circle cx="-8" cy="-7" r="9.5"/><circle cx="5" cy="-10" r="12"/><circle cx="17" cy="-3" r="9"/><circle cx="25" cy="2" r="5.6"/><rect x="-25" y="-2" width="56" height="9.6" rx="4.8"/></g>` +
  `${sceneL("M-7 3a7 7 0 0 1 9 -5M9 4a8 8 0 0 1 9 -6", line, 1.5, 'opacity=".75"')}</g>`;
// The sun or the moon, without ids: two cards on a page never share one.
const sceneOrb = (x, y, r, night) =>
  night
    ? sceneO(x, y, r * 2, "#dfe8ff", 'opacity=".16"') + sceneO(x, y, r * 0.8, "#f1ecd2") + sceneO(x - r * 0.25, y - r * 0.2, r * 0.2, "#d6cfae") + sceneO(x + r * 0.3, y + r * 0.2, r * 0.22, "#d6cfae")
    : sceneO(x, y, r * 1.8, "#ffd257", 'opacity=".28"') + sceneO(x, y, r, "#ffb91f") + sceneO(x - r * 0.3, y - r * 0.3, r * 0.45, "#ffd96a", 'opacity=".8"');
const sceneStars = () => `<g fill="#fff" opacity=".8">${[[222, 26, 0.6], [251, 8, 0.9], [279, 20, 0.6], [305, 7, 0.7], [338, 16, 0.9], [362, 30, 0.6], [392, 8, 0.8], [416, 24, 0.7]].map(([x, y, r]) => sceneO(x, y, r, "#fff")).join("")}</g>`;
const sceneMove = (dx, body) => (dx ? `<g transform="translate(${dx})">${body}</g>` : body);

const PARTY = ["#ff5f8a", "#ffc531", "#3fb8e8", "#8f6bf0", "#4fc07a"];
const FLAME = "#ff9d2e";

// The calendar page showing the next event's date, on a band of its type's colour.
const partyPage = (x, y, s, { month, day, color }) =>
  `<g class="page" transform="translate(${x} ${y}) scale(${s})">${sceneR(0, 0, 34, 37, "#fff", 3, 'stroke="#c3ccd6" stroke-width=".8"')}${sceneP("M0 3q0 -3 3 -3h28q3 0 3 3v8H0Z", color)}${sceneL("M8 -2.5v5M26 -2.5v5", "#7b8794", 2)}` +
  `<text x="17" y="8.8" text-anchor="middle" font-family="Roboto,sans-serif" font-size="7" font-weight="700" fill="#fff">${rcEsc(month)}</text><text x="17" y="29.5" text-anchor="middle" font-family="Roboto,sans-serif" font-size="17" font-weight="700" fill="#24384f">${rcEsc(day)}</text></g>`;

// The settings, 230 × 80 (x 200 to 430), by type of event. `mini`: the calendar page is drawn apart at the right (x 354 on):
// what stands there moves left, or goes. `turn(x, y, delay)`: the swaying of what hangs or floats.
const PARTY_SCENES = {
  // Bunting, three balloons, a table with the cake and a present.
  birthday: ({ k, page, mini, turn }) => {
    const balloon = ([x, y, color], i) =>
      `<g>${sceneL(`M${x} ${y + 9}Q${x + (262 - x) * 0.3} 62 262 74`, k("#b98aa0", "#a58a9b"), 0.8)}<ellipse cx="${x}" cy="${y}" rx="7" ry="8.5" fill="${color}"/>${sceneP(`M${x - 2} ${y + 10}h4l-2 -2.5Z`, color)}${sceneL(`M${x - 3.5} ${y - 2}q.5 -3.5 3 -4`, "#fff", 1.5, 'opacity=".8"')}${turn(262, 74, i)}</g>`;
    const candle = (x, color) => sceneL(`M${x} 40v-7`, color, 1.7) + sceneO(x, 30.5, 4, "#ffd166", 'opacity=".35"') + sceneP(`M${x} 28q2 2.5 0 4.5q-2 -2 0 -4.5`, FLAME);
    const cake =
      sceneL("M340 63h42", k("#fff", "#aeb8c6"), 2.6) + sceneR(344, 49, 34, 13, "#ffb3c9", 2) + sceneP("M344 51q0 -2 2 -2h30q2 0 2 2v3q-3 4 -5.7 0q-3 4 -5.7 0q-3 4 -5.7 0q-3 4 -5.7 0q-3 4 -5.7 0q-3 4 -5.5 0Z", "#fff7fa") +
      sceneR(350, 40, 22, 9, "#f58cad", 1.5) + sceneP("M350 42q0 -2 2 -2h18q2 0 2 2q-2.7 4 -5.5 0q-2.7 4 -5.5 0q-2.7 4 -5.5 0q-2.7 4 -5.5 0Z", "#fff7fa") + candle(354, "#3fb8e8") + candle(361, "#ffc531") + candle(368, "#8f6bf0");
    const gift = sceneR(390, 47, 22, 17, "#3fb8e8", 1) + sceneR(388, 43, 26, 5, "#2a9fd0", 1) + sceneL("M401 44v19", "#fff3b0", 3) + sceneL("M401 43q-8 0 -7 -4t7 4q8 0 7 -4t-7 4", "#ffd166", 1.7);
    const flags = sceneSeq(11, (i) => sceneP(`M${221 + i * 18} ${[7.4, 10.9, 12.4, 11.9, 9.9, 7.7, 6, 5.2, 5.4, 6.2, 7.4][i]}h10l-5 10Z`, PARTY[i % 5], `opacity="${k(1, 0.8)}"`));
    return `${sceneL("M210 3Q270 20 330 7T430 9", k("#c98aa5", "#8b6a80"), 1)}${flags}${[[250, 34, "#ff5f8a"], [264, 28, "#3fb8e8"], [274, 39, "#ffc531"]].map(balloon).join("")}
      ${sceneR(290, 64, 136, 4, k("#c99a68", "#7a5a40"), 1)}${sceneL("M297 68v12M419 68v12", k("#a57a4e", "#5b4130"), 3)}${page(298, 28, 0.98)}${sceneMove(mini ? -40 : 0, cake)}${mini ? "" : gift}`;
  },
  // The beach: sun, sea and a sailing boat, a palm tree, a parasol and a ball.
  holiday: ({ k, night, page, mini, turn }) => {
    const leaf = k("#3f9a4c", "#2f6b40");
    const palm = sceneL("M250 80Q246 58 254 40", "#8a6038", 4) + `<g>${["-10 -8 -20 8q9 -8 20 -10", "-8 -18 -16 -2q7.2 -8 16 -10", "9 -18 18 -2q-8.1 -8 -18 -10", "11 -6 22 10q-9.9 -8 -22 -10", "5 -22 10 -6q-4.5 -8 -10 -10"].map((v) => sceneP(`M254 40q${v}Z`, leaf)).join("")}${turn(254, 40, 0)}</g>` + sceneO(252, 42, 2.4, "#8a5a34") + sceneO(257, 43, 2.4, "#8a5a34");
    const parasol = `<g transform="translate(362 80)">${sceneP("M-34 0q17 -9 36 -5t30 5Z", k("#f3d79a", "#a08a5c"))}${sceneL("M-2 -4L8 -50", "#dfe5ea", 2.4)}${sceneP("M-20 -36Q-12 -62 12 -56Q36 -49 34 -25Q22 -36 8 -38Q-8 -42 -20 -36Z", "#ef5b62")}${sceneP("M-6 -40Q0 -58 12 -56Q22 -52 21 -33Q15 -37 8 -38Q0 -41 -6 -40Z", "#fff")}${sceneO(20, -7, 7, "#fff", 'stroke="#b9c5d1" stroke-width=".6"')}${sceneP("M20 -14a7 7 0 0 1 6 3.5l-6 3.5ZM13.5 -9.5a7 7 0 0 0 1 7l5.5 -4.5Z", "#3f8fe0")}${sceneP("M27 -7a7 7 0 0 1 -4 6.5l-3 -6.5Z", "#ffc531")}</g>`;
    const boat = sceneP("M388 44l14 -20v20ZM384 46h34l-5 6h-24Z", "#fff") + sceneP("M400 44V20l12 24Z", "#ff7a5c");
    return `${night ? sceneStars() : ""}${sceneOrb(240, 17, 8.5, night)}${sceneCloud(276, 17, 0.7, k("#fff", "#566b8e"), k("#b7cfe6", "#33456a"))}
      ${sceneR(200, 44, 230, 30, k("#3fb0e8", "#1f5f96"))}${sceneR(200, 58, 230, 16, k("#6fd0f0", "#2f7fb0"))}${sceneL("M306 50q6 -2 12 0t12 0M366 55q6 -2 12 0t12 0M244 53q6 -2 12 0", "#fff", 1.4, 'opacity=".7"')}
      ${mini ? "" : `<g>${boat}${turn(401, 52, 1)}</g>`}${sceneP("M200 72Q260 62 330 68T430 64V82H200Z", k("#f7dfa8", "#8f7a50"))}${palm}${page(292, 28, 1.12)}${sceneMove(mini ? -46 : 0, parasol)}`;
  },
  // The departure hall: a plane taking off behind the window, suitcases, a globe.
  trip: ({ k, night, page, mini, turn }) => {
    const frame = k("#fff", "#8b95a6");
    const plane = `<g transform="translate(376 30) scale(1.55) rotate(-12)">${sceneP("M-24 0q0 -4 6 -4H18q6 0 8 3q-2 3 -8 3H-18q-6 0 -6 -2Z", "#fff", 'stroke="#b3c2d0" stroke-width=".5"')}${sceneP("M-24 -2l-4 -10h5l7 8Z", "#0c8599")}${sceneP("M-4 1l-10 10h5l15 -10Z", "#c3d0dc")}${sceneP("M-2 -4l-6 -7h4l11 7Z", "#dfe8f0")}${sceneL("M-12 -1.2h26", "#4f86c6", 1.1, 'stroke-dasharray="1.4 1.7"')}${sceneP("M20 -3.5q4 .3 5 2h-5Z", "#24384f")}</g>`;
    const bag = (x, color) => `<g transform="translate(${x} 80)">${sceneL("M-6 -27v-5q0 -3 3 -3h6q3 0 3 3v5", "#7a4e30", 2.6)}${sceneR(-15, -27, 30, 25, color, 4)}${sceneR(-9.5, -27, 3.5, 25, "#000", 0, 'opacity=".18"')}${sceneR(6, -27, 3.5, 25, "#000", 0, 'opacity=".18"')}${sceneR(-3.5, -18, 7, 6, "#ffe0a0", 1)}${sceneO(-9, -1, 1.8, "#33302a")}${sceneO(9, -1, 1.8, "#33302a")}</g>`;
    const globe = `<g transform="translate(392 80)">${sceneL("M0 -5V-2M-9 0h18", "#a57a4e", 2.6)}${sceneO(0, -19, 13.5, "#4fb3e8")}${sceneP("M-9 -26q6 -5 10 -2q3 4 -1 6q-5 1 -5 5q-5 -3 -4 -9ZM3 -18q6 -2 9 2q-1 7 -7 8q-4 -5 -2 -10Z", "#6bbf59")}${sceneL("M-3 -35a16.5 16.5 0 1 0 14 29", "#a57a4e", 2)}</g>`;
    return `${sceneR(224, 4, 206, 56, frame, 2)}<svg x="228" y="8" width="198" height="48" viewBox="228 8 198 48">${sceneR(228, 8, 198, 48, k("#94cef4", "#14233f"))}${sceneR(228, 32, 198, 24, k("#dff2fd", "#2f4a75"), 0, 'opacity=".6"')}
        ${night ? sceneStars() : ""}${sceneOrb(244, 20, 5.5, night)}${sceneCloud(276, 21, 0.6, k("#fff", "#566b8e"), k("#b7cfe6", "#33456a"))}${sceneR(228, 50, 198, 6, k("#8b949e", "#4a525c"))}${sceneMove(mini ? -62 : 0, `${sceneL("M300 46q26 -4 40 -9", "#fff", 1.8, 'stroke-dasharray="1 5" opacity=".9"')}<g>${plane}${turn(376, 30, 0)}</g>`)}</svg>
      ${sceneL("M294 8V56M360 8V56", frame, 2)}${page(290, 38, 1.08)}${mini ? bag(326, "#e8604c") : sceneL("M344 45v-4h12v4", "#7b8797", 1.8) + bag(350, "#e8604c") + globe}${bag(246, "#3f8fe0")}${sceneR(270, 74, 13, 6, "#1c4f7a", 1)}${sceneR(272, 71, 12, 4, "#d6336c", 0.8)}`;
  },
  // A table for two: candles, roses, two glasses, hearts.
  anniversary: ({ k, page, mini, turn }) => {
    const heart = ([x, y, s], i) => `<g>${sceneP("M0 9q-12 -8 -9 -14q4 -6 9 0q5 -6 9 0q3 6 -9 14Z", "#e85a8f", `transform="translate(${x} ${y}) scale(${s})"`)}${turn(x, y + 30, i)}</g>`;
    const rose = ([x, y]) => sceneL(`M${x} ${y}q-1 9 1 18`, "#3f8f4c", 1.7) + sceneO(x, y, 5, "#e0315a") + sceneL(`M${x - 3} ${y}q3 -5 6 -1q-1 4 -4 3q-3 -1 -1 -3`, "#ff9db3", 1.1);
    const candle = ([x, y]) => sceneO(x, y - 5, 11, "#ffb52e", 'opacity=".22"') + sceneO(x, y - 5, 6, "#ffb52e", 'opacity=".3"') + sceneR(x - 2, y, 4, 53 - y, "#fff", 0.8, 'stroke="#d6cbe8" stroke-width=".5"') + sceneP(`M${x} ${y - 9}q4 5 0 8q-4 -3 0 -8`, FLAME);
    const glass = ([x, a]) =>
      `<g transform="rotate(${a} ${x} 57)">${sceneP(`M${x - 4} 26h8l-1 15q-3 3 -6 0Z`, "#fff", 'fill-opacity=".45" stroke="#c9d3dd" stroke-width=".9"')}${sceneP(`M${x - 3.7} 31h7.4l-.8 10q-3 2.5 -5.8 0Z`, "#ffcf5a")}${sceneL(`M${x} 43v12M${x - 5} 56h10`, "#c9d3dd", 1.5)}${sceneO(x - 1, 36, 0.8, "#fff")}${sceneO(x + 1.5, 33, 0.7, "#fff")}</g>`;
    const roses = sceneP("M346 57l-2 -16h16l-2 16Z", k("#8fd0ec", "#5f9fc0")) + [[348, 25], [357, 21], [364, 28]].map(rose).join("") + sceneP("M352 36q-8 -2 -8 -7q7 0 8 7M355 36q8 -2 9 -6q-8 0 -9 6", "#3f8f4c");
    const cloth = mini ? `${sceneR(276, 57, 150, 4, "#fff", 1)}${sceneP("M276 59H426L420 78H282Z", k("#fff", "#aeb8c6"))}` : `${sceneR(296, 57, 130, 4, "#fff", 1)}${sceneP("M296 59H426L420 78H302Z", k("#fff", "#aeb8c6"))}`;
    return `${[[234, 14, 1.1], [262, 26, 0.7], [282, 10, 0.8], ...(mini ? [] : [[412, 14, 0.9]])].map(heart).join("")}${cloth}${sceneL("M320 61v16M345 61v17M372 61v17M400 61v16", k("#dcd3ee", "#7d86a0"), 1)}${page(228, 42, 1)}
      ${sceneMove(mini ? -16 : 0, sceneR(306, 53, 24, 4, "#c9a227", 1.5) + [[312, 30], [324, 26]].map(candle).join(""))}${sceneMove(mini ? -18 : 0, roses)}${mini ? "" : [[384, -9], [400, 9]].map(glass).join("") + sceneL("M390 20l2 -5M394 19l3 -4M386 20l-1 -5", "#ffc531", 1.6)}`;
  },
  // A stage: curtains, three spotlights, speakers, a microphone, a ticket.
  event: ({ k, page, mini, turn }) => {
    const beam = ([x, a, color]) => sceneP(`M${x - 3} 8h6l16 60h-38Z`, color, `opacity=".38" transform="rotate(${a} ${x} 8)"`) + sceneR(x - 5, 7, 10, 9, "#24303d", 2);
    const speaker = (x) => sceneR(x - 9, 34, 18, 34, "#14191f", 2, 'stroke="#4a5563" stroke-width=".8"') + sceneO(x, 42, 3, "#59636f") + sceneO(x, 56, 6.5, "#59636f") + sceneO(x, 56, 3, "#24303d");
    const note = ([x, y], i) => `<g>${sceneL(`M${x} ${y}v-9l6 -2v9`, "#ffe6a8", 1.6)}${sceneO(x - 1.7, y, 2.3, "#ffe6a8")}${sceneO(x + 4.3, y - 2, 2.3, "#ffe6a8")}${turn(x, y + 24, i)}</g>`;
    const ticket = `<g transform="translate(243 16) rotate(-8)">${sceneP("M-17 -8H17v5a3 3 0 0 0 0 6v5H-17v-5a3 3 0 0 0 0 -6Z", "#e67700")}${sceneL("M8 -7v14", "#fff", 1.2, 'stroke-dasharray="1.5 2"')}${sceneP("M-5 -5l1.4 3.2l3.5 .3l-2.6 2.3l.8 3.4l-3.1 -1.8l-3.1 1.8l.8 -3.4l-2.6 -2.3l3.5 -.3Z", "#fff")}</g>`;
    return `${sceneR(276, 0, 154, 80, k("#3a2a4a", "#1d1526"))}${[[300, -12, "#ff7ac8"], [350, 0, "#ffd257"], [404, 14, "#58c1ff"]].map(beam).join("")}${sceneR(280, 5, 146, 4, "#8b98a8", 1)}
      ${sceneP("M276 0h16q4 40 -8 72h-8ZM430 0h-14q-4 40 6 72h8Z", "#c0342f")}${sceneL("M281 0q3 40 -3 70M287 0q3 36 -4 70M425 0q-3 40 2 70", "#8f1f1f", 1.2)}${sceneR(276, 68, 154, 12, k("#a5662f", "#5b3a22"))}${sceneL("M276 72H430", k("#7d4a1f", "#3d2716"), 1)}
      ${speaker(296)}${mini ? "" : speaker(396)}${sceneMove(mini ? -20 : 0, `${sceneL("M350 68V40M342 68h16", "#c3ccd6", 2)}<ellipse cx="350" cy="37" rx="3.6" ry="5" fill="#dfe5ea"/>${[[330, 30], [372, 26], [338, 20]].slice(0, mini ? 1 : 3).map(note).join("")}`)}${page(226, 36, 1.08)}${ticket}`;
  },
};

// The whole picture. `today`: confetti fall over it. `loop`: one loop of the animations (s), 0 without them.
export const countdownScene = ({ night, type, month, day, color, today, mini, loop }) => {
  const k = (light, dark) => (night ? dark : light);
  const turn = (x, y, i) => (loop ? `<animateTransform attributeName="transform" type="rotate" values="-2.5 ${x} ${y};2.5 ${x} ${y};-2.5 ${x} ${y}" dur="${loop}s" begin="${((-i * loop) / 3).toFixed(2)}s" repeatCount="indefinite"/>` : "");
  const page = (x, y, s) => (mini ? "" : partyPage(x, y, s, { month, day, color }));
  const confetti = today
    ? sceneSeq(20, (i) => {
        const x = 206 + ((i * 47) % 220);
        const y = 6 + ((i * 23) % 64);
        const fall = loop ? `<animate attributeName="y" from="-6" to="80" dur="${loop}s" begin="${((-i * loop) / 20).toFixed(2)}s" repeatCount="indefinite"/>` : "";
        return `<rect x="${x}" y="${y}" width="3" height="5" rx="1" fill="${PARTY[i % 5]}"${loop ? "" : ` transform="rotate(${(i * 47) % 180} ${x} ${y})"`}>${fall}</rect>`;
      })
    : "";
  return (PARTY_SCENES[type] || PARTY_SCENES.birthday)({ k, night, page, mini, turn }) + confetti;
};

// The picture fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the picture. `limit`: the share of the picture the text may cover at most.
export const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".banner");
  const box = banner?.querySelector?.(".room")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const from = Math.round(Math.min(Math.max(end - box.left - 4, 0), box.width * limit));
  banner.style.setProperty("--sf0", `${from}px`);
  banner.style.setProperty("--sf1", `${from + Math.round(box.width * 0.15)}px`);
};
