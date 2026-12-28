// Flat illustrations shared by the long videos. All drawn around their own centre.
const INK = "#14181F", PAPER = "#F3F6F8", GREEN = "#1B9A59", BLUE = "#2360C5", ORANGE = "#F26A1B", YEL = "#F9C632", RED = "#DB3B30", GREY = "#8693A0";
const TILE = {
  sport: () => R(0, 0, 320, 180, "#2FA35B") + R(0, 0, 80, 180, "#2A9552") + R(160, 0, 80, 180, "#2A9552") + `<circle cx="160" cy="90" r="42" fill="none" stroke="#fff" stroke-width="5"/>` + R(158, 0, 5, 180, "#fff") + `<g class="mv" data-m="ball">` + O(214, 118, 17, "#fff") + O(214, 118, 6, INK) + `</g>`,
  pitch: () => TILE.sport().split('<g class="mv"')[0],
  news: () => R(0, 0, 320, 180, "#1F3F77") + `<g class="mv" data-m="nod">` + O(160, 66, 27, "#F1C9A5") + `</g>` + `<path d="M104 142q0-46 56-46t56 46z" fill="#0F1E3B"/><path d="M150 97l10 16 10-16z" fill="#fff"/>` + R(0, 138, 320, 42, RED) + `<g class="mv" data-m="tick">` + [0, 1, 2].map((i) => R(18 + i * 300, 152, 190, 13, "#fff", 6) + R(222 + i * 300, 152, 70, 13, "#ffffff88", 6)).join("") + `</g>`,
  film: () => R(0, 0, 320, 180, "#F08A4B") + `<g class="mv" data-m="sun">` + O(228, 72, 32, "#FFE08A") + `</g>` + `<path d="M0 180V120l70-54 74 62 52-38 124 90z" fill="#8C3B52"/><path d="M0 180v-26l96-34 110 40 114-22v42z" fill="#4B2140"/>`,
  kids: () => R(0, 0, 320, 180, "#7FD1E8") + `<g class="mv" data-m="hop">` + O(98, 100, 44, "#FFD23F") + O(84, 92, 6, INK) + O(112, 92, 6, INK) + `<path d="M80 112q18 18 36 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/></g>` + `<g class="mv" data-m="hop2">` + R(180, 62, 78, 78, "#F2607D", 12) + O(204, 92, 6, INK) + O(234, 92, 6, INK) + `</g>`,
  music: () => R(0, 0, 320, 180, "#5B3FA8") + [50, 96, 70, 120, 84, 104, 58].map((h, i) => `<g class="mv" data-m="bar" data-i="${i}">` + R(38 + i * 36, 146 - h, 22, h, i % 2 ? "#FF7FB0" : "#FFC24B", 8) + `</g>`).join(""),
  weather: () => R(0, 0, 320, 180, "#4A90D9") + O(120, 78, 36, "#FFD85A") + `<g class="mv" data-m="cloud"><path d="M126 136a30 30 0 0 1 4-60 42 42 0 0 1 80 10 26 26 0 0 1 0 50z" fill="#fff"/></g>` + R(18, 152, 120, 12, "#ffffffaa", 6),
};
// programs keep moving on every screen
const MOTION = {
  ball: (t) => `translate(${-54 + Math.sin(t * 1.1) * 110} ${-28 + Math.sin(t * 1.9 + 1) * 48})`, nod: (t) => `translate(${Math.sin(t * 1.4) * 3} ${Math.sin(t * 2.6) * 2.5})`, tick: (t) => `translate(${-((t * 45) % 300)} 0)`,
  sun: (t) => `translate(${Math.sin(t * 0.35) * 14} ${Math.cos(t * 0.35) * 12})`, hop: (t) => `translate(0 ${-Math.abs(Math.sin(t * 3)) * 22})`, hop2: (t) => `translate(0 ${-Math.abs(Math.sin(t * 3 + 1.2)) * 22})`,
  bar: (t, i) => { const k = 0.62 + 0.38 * Math.sin(t * (3.2 + (i % 3)) + i * 1.7); return `translate(0 ${146 * (1 - k)}) scale(1 ${k})`; }, cloud: (t) => `translate(${Math.sin(t * 0.8) * 16} 0)`,
};
const KINDS = Object.keys(TILE).filter((k) => k !== "pitch");
const tile = (k, x, y, w) => `<g transform="translate(${x} ${y}) scale(${w / 320})">${TILE[k]()}</g>`;
/** Channel wall that fills w × h; give it an id to scroll it. */
const wall = (id, w, h, cols = 3, rows = 8, gap = 14) => { const tw = (w - gap * (cols + 1)) / cols, th = (tw * 9) / 16; let s = ""; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += tile(KINDS[(r * 5 + c * 2 + ((r * c) % 3)) % 6], -w / 2 + gap + c * (tw + gap), -h / 2 + gap + r * (th + gap), tw); return G(id, 0, 0, s); };
/** A TV: w × h outside size, `screen` drawn around the screen centre. */
const tv = (w, h, screen, body = "#1B222C", back = "#0B0F15") => R(-w * 0.27, h / 2 - 4, 16, 44, body, 4, `transform="skewX(-14)"`) + R(w * 0.27 - 16, h / 2 - 4, 16, 44, body, 4, `transform="skewX(14)"`) + R(-w / 2, -h / 2, w, h, body, 20) + clipTo(R(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, "#000", 9), R(-w / 2, -h / 2, w, h, back) + screen);
const phone = (h, screen) => { const w = h * 0.5; return R(-w / 2, -h / 2, w, h, "#1B222C", h * 0.09) + clipTo(R(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, "#000", h * 0.065), R(-w / 2, -h / 2, w, h, "#0B0F15") + screen) + R(-w * 0.14, -h / 2 + 18, w * 0.28, 9, "#1B222C", 5); };
const laptop = (w, screen) => { const h = w * 0.62; return R(-w / 2, -h / 2, w, h, "#1B222C", 16) + clipTo(R(-w / 2 + 13, -h / 2 + 13, w - 26, h - 26, "#000", 6), R(-w / 2, -h / 2, w, h, "#0B0F15") + screen) + `<path d="M${-w * 0.62} ${h / 2}H${w * 0.62}l-16 24H${-w * 0.62 + 16}z" fill="#AEB9C4"/>` + R(-w * 0.09, h / 2, w * 0.18, 8, "#8693A0", 4); };
const stick = () => R(-140, -38, 220, 76, "#1B222C", 16) + R(80, -20, 44, 40, "#AEB9C4", 4) + R(90, -10, 24, 8, "#5D6A77") + O(-96, 0, 7, "#5BE38F") + `<g transform="translate(-30 160)">` + R(-34, -96, 68, 200, "#1B222C", 26) + O(0, -46, 24, "#3A4553") + O(0, -46, 9, "#8693A0") + O(-14, 6, 7, "#8693A0") + O(14, 6, 7, "#8693A0") + O(-14, 32, 7, "#8693A0") + O(14, 32, 7, ORANGE) + `</g>`;
const server = (w = 240, h = 380) => { const n = 5, uh = (h - 40) / n; let s = R(-w / 2, -h / 2, w, h, "#0F1720", 18); for (let i = 0; i < n; i++) s += R(-w / 2 + 18, -h / 2 + 20 + i * uh + 5, w - 36, uh - 10, "#27343F", 8) + O(-w / 2 + 42, -h / 2 + 20 + (i + 0.5) * uh, 7, "#5BE38F", `class="led" data-i="${i}"`) + O(-w / 2 + 64, -h / 2 + 20 + (i + 0.5) * uh, 7, YEL) + [0, 1, 2, 3].map((j) => R(w / 2 - 112 + j * 20, -h / 2 + 20 + (i + 0.5) * uh - 13, 9, 26, "#0F1720", 4)).join(""); return s; };
const router = () => L("", "M-70 -20L-92 -120M70 -20L92 -120", "#1B222C", 13) + R(-120, -30, 240, 76, "#1B222C", 18) + O(-80, 8, 8, "#5BE38F") + O(-52, 8, 8, "#5BE38F") + O(-24, 8, 8, YEL) + R(30, 2, 64, 12, "#3A4553", 6);
const wifi = (id, col = ORANGE) => `<g id="${id}">` + [46, 86, 126].map((r) => L("", `M${-r * 0.7} ${-r * 0.7}A${r} ${r} 0 0 1 ${r * 0.7} ${-r * 0.7}`, col, 15)).join("") + `</g>`;
const dish = () => `<path d="M-96 -58A112 112 0 0 0 58 96z" fill="#DCE4EA"/><path d="M-96 -58A112 112 0 0 0 58 96" fill="none" stroke="#AEB9C4" stroke-width="10"/>` + L("", "M-19 19L52 -52", "#5D6A77", 9) + O(54, -54, 14, RED) + L("", "M-40 46L-40 120M-76 120H-4", "#5D6A77", 13);
const satellite = () => R(-34, -40, 68, 80, "#DCE4EA", 10) + [-1, 1].map((k) => R(k * 100 - 58, -28, 116, 56, "#2F62B5", 4) + [0, 1, 2].map((i) => R(k * 100 - 30 + i * 28, -28, 4, 56, "#8FB4EE")).join("")).join("") + `<path d="M-26 52A40 40 0 0 0 26 52z" fill="#AEB9C4"/>`;
const cablebox = (t = "CABLE BOX") => R(-150, -48, 300, 96, "#1B222C", 14) + R(-126, -24, 112, 48, "#0B0F15", 6) + T(-70, 13, "12:00", 34, { f: "#FF6A4D", a: "middle", w: 600 }) + O(44, 0, 9, "#5BE38F") + O(76, 0, 9, GREY) + O(108, 0, 14, "#3A4553");
const antenna = () => L("", "M0 40L-96 -110M0 40L96 -110", "#AEB9C4", 10) + O(-96, -110, 11, "#DCE4EA") + O(96, -110, 11, "#DCE4EA") + `<path d="M-60 70q0-46 60-46t60 46z" fill="#1B222C"/>`;
const tick = (r = 40, col = GREEN) => O(0, 0, r, col) + L("", `M${-r * 0.42} ${r * 0.04}L${-r * 0.1} ${r * 0.36}L${r * 0.46} ${-r * 0.34}`, "#fff", r * 0.24);
const cross = (r = 40, col = RED) => O(0, 0, r, col) + L("", `M${-r * 0.36} ${-r * 0.36}L${r * 0.36} ${r * 0.36}M${r * 0.36} ${-r * 0.36}L${-r * 0.36} ${r * 0.36}`, "#fff", r * 0.24);
const bullet = (s, r, col, f = "#fff") => O(0, 0, r, col) + T(0, r * 0.4, s, r * 1.15, { a: "middle", w: 700, f });
/** Black enamel station sign. */
const sign = (w, h, title, o = {}) => R(-w / 2, -h / 2, w, h, o.bg ?? INK, 12) + (o.b ? `<g transform="translate(${-w / 2 + h * 0.52} 0)">${bullet(o.b, h * 0.33, o.bc ?? ORANGE)}</g>` : "") + T(o.b ? -w / 2 + h * 0.98 : 0, h * 0.17, title, o.fs ?? h * 0.48, { f: o.f ?? "#fff", a: o.b ? "start" : "middle", w: 600 });
const coin = (r = 34) => O(0, 0, r, "#F2B21C") + O(0, 0, r * 0.76, YEL) + T(0, r * 0.38, "$", r * 1.1, { a: "middle", w: 700, f: "#8A5A00" });
const shop = (col, licensed) => R(-120, -60, 240, 170, "#F6DFB8", 6) + R(-100, -14, 96, 124, "#39424E", 4) + R(16, -14, 84, 66, "#BFE3F5", 4) + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-132 + i * 44} -96h44v44a22 22 0 0 1-44 0z" fill="${i % 2 ? "#fff" : col}"/>`).join("") + R(-132, -108, 264, 16, INK, 4);
const speech = (w, h, col, side = -1) => R(-w / 2, -h / 2, w, h, col, 34) + `<path d="M${side * w * 0.32} ${h / 2 - 4}l${side * 46} 52 ${-side * 104} -52z" fill="${col}"/>`;
const chat = (r = 80) => O(0, 0, r, "#25A55F") + `<path d="M${-r * 0.42} ${r * 0.5}l${r * 0.1} -${r * 0.3}a${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.22} ${r * 0.2}z" fill="#fff"/>` + [-0.2, 0.05, 0.3].map((k) => O(r * k, -r * 0.04, r * 0.07, "#25A55F")).join("");
const spinner = (id, r = 60) => G(id, 0, 0, `<circle r="${r}" fill="none" stroke="#ffffff30" stroke-width="${r * 0.2}"/>` + L("", `M0 ${-r}A${r} ${r} 0 0 1 ${r} 0`, "#fff", r * 0.2));
