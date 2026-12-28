// "IPTV Smarters Pro: Xtream Codes or M3U?" as a pixel arcade fight: health bars, rounds, a block dissolve between stages.
const BG = "#0E0B1F", CY = "#39D0FF", PK = "#FF4F8B", YL = "#FFD23F", GN = "#4BE38A", WH = "#F5F3FF", DK = "#1D1740", LN = "#3A2F73", RE = "#FF4B3E", MU = "#A79FD6";
const FONT = "A7E1111117E B7F49494936 C3E41414122 D7F4141221C E7F49494941 F7F09090901 G3E4149497A H7F0808087F I00417F4100 J2040413F01 K7F08142241 L7F40404040 M7F020C027F N7F0408107F O3E4141413E P7F09090906 Q3E4151215E R7F09192946 S4649494931 T01017F0101 U3F4040403F V1F2040201F W3F4038403F X6314081463 Y0708700807 Z6151494543 03E5149453E 100427F4000 24261514946 32141454B31 41814127F10 52745454539 63C4A494930 70171090503 83649494936 90649 49291E !00005F0000 ?0201510906 :0036360000 .0060600000 -0808080808 /2010080402 '0005030000 +08083E0808 =1414141414".replace("90649 49291E", "9064949291E").split(" ").reduce((m, g) => { m[g[0]] = [0, 1, 2, 3, 4].map((i) => parseInt(g.slice(1 + i * 2, 3 + i * 2), 16)); return m; }, {});
/** Big pixel lettering, one path. (x, y) is the top middle, or the top left with a: "l". */
const px = (x, y, s, u, col, o = {}) => { s = s.toUpperCase().replaceAll("’", "'"); const w = s.length * 6 * u - u; if (w > 1840) throw new Error("too wide: " + s); const x0 = o.a === "l" ? x : x - w / 2; let d = "";
  [...s].forEach((c, i) => { const g = FONT[c]; if (c !== " " && !g) throw new Error("no glyph " + c); g?.forEach((b, cx) => { for (let r = 0; r < 7; r++) if ((b >> r) & 1) { let n = 1; while (r + n < 7 && (b >> (r + n)) & 1) n++; d += `M${x0 + (i * 6 + cx) * u} ${y + r * u}h${u}v${n * u}h${-u}z`; r += n; } }); });
  return (o.sh === false ? "" : `<path d="${d}" fill="${o.shc ?? "#000"}" transform="translate(${u * 0.8} ${u * 0.8})"/>`) + `<path d="${d}" fill="${col}"/>`; };
const PAL = { c: CY, d: "#1B7FB0", w: "#fff", k: "#120C2E", y: YL, p: PK, q: "#B32A5E", r: RE, g: GN };
const sprite = (rows, u) => { const g = rows.trim().split(/\s+/), W0 = g[0].length; return g.map((l, r) => [...l].map((c, i) => (c === "." ? "" : `<rect x="${(i - W0 / 2) * u}" y="${(r - g.length / 2) * u}" width="${u + 0.5}" height="${u + 0.5}" fill="${PAL[c]}"/>`)).join("")).join(""); };
const BOT = "...cccccc... ..cccccccc.. ..cwkccwkc.. ..cccccccc.. ...cddddc... .cccccccccc. cc.cyyyyc.cc cc.cyyyyc.cc cc.cccccc.cc ...cccccc... ...cc..cc... ...cc..cc... ..ddd..ddd..";
const GHO = "....pppp.... ..pppppppp.. .pppppppppp. .pwwpppwwpp. .pwkpppwkpp. .pppppppppp. .ppqqqqqppp. .pppppppppp. pppppppppppp pppppppppppp ppp.pppp.ppp .pp.pppp.pp. .p...pp...p.";
const KEY = ".yyy....... yy.yy...... yy.yyyyyyyy .yyy...y.y.";
/** Panel with stepped corners. */
const pan = (x, y, w, h, f = DK, b = LN, c = 14) => { const p = (i, k) => `M${x + k + i} ${y + i}H${x + w - k - i}v${k}h${k}V${y + h - k - i}h${-k}v${k}H${x + k + i}v${-k}h${-k}V${y + k + i}h${k}z`; return `<path d="${p(0, c)}" fill="${b}"/><path d="${p(10, c)}" fill="${f}"/>`; };
const tx = (x, y, s, size, col = WH, o = {}) => T(x, y, s, size, { w: 700, f: col, ...o });
const tm = (x, y, s, size, col = WH, o = {}) => tx(x, y, s, size, col, { a: "middle", ...o });
const okk = (u = 10) => px(0, -3.5 * u, "OK", u, GN);
const bob = (id, ph = 0) => on((t) => 0) || node(id).fx.push((t, s) => { s.y += Math.round(Math.sin(t * 5 + ph)) * 8; });
const shake = (id, at, d = 0.5, amp = 18) => node(id).fx.push((t, s) => { if (t > at && t < at + d) s.x += Math.sin((t - at) * 60) * amp * (1 - (t - at) / d); });
const stars = (k) => { let h = ""; for (let i = 0; i < 46; i++) { const a = (i * 7919 + k * 331) % 1900, b = (i * 4481 + k * 97) % 1060; h += R(a, b, i % 5 ? 6 : 10, i % 5 ? 6 : 10, i % 3 ? "#2B2358" : "#4A3E92"); } return `<g id="st${k}">${h}</g>`; };
const floor = () => R(-60, 900, 2040, 260, "#1A1440") + [0, 1, 2, 3].map((i) => R(-60, 900 + i * i * 14 + i * 22, 2040, 5, LN)).join("");
/** Black title card during the pause. */
const card = (k, big, small, col = YL) => { const s = CH[k].start; enter("tc" + k, s - 1.6, "fade", 0.05, false); leave("tc" + k, s + 0.15, "fade", 0.15); enter("tca" + k, s - 1.3, "pop", 0.35); enter("tcb" + k, s - 0.8, "fade", 0.1, false);
  return G("tc" + k, 0, 0, R(-60, -60, 2040, 1200, BG) + G("tca" + k, 960, 400, px(0, -60, big, big.length > 14 ? 16 : 22, col)) + G("tcb" + k, 960, 660, small ? px(0, -30, small, small.length > 20 ? 9 : 11, WH) : "")); };
const head = (k, s) => { enter("hd" + k, CH[k].start + 0.1, "fade", 0.1, false); return G("hd" + k, 80, 62, px(0, 0, s, 8, YL, { a: "l" })); };
// the fight: names, health, wins
const HP = { 3: [100, 100, 100, 68], 4: [100, 100, 68, 38], 5: [100, 100, 38, 12], 6: [100, 78, 12, 12] };
function arena(k, win, body) { const [x0, x1, m0, m1] = HP[k], loser = k === 6 ? "x" : "m", bar = (x, id, col) => pan(x, 118, 700, 74, "#2A0F1E", WH, 10) + `<rect id="${id}" x="${x + 16}" y="134" width="668" height="42" fill="${col}"/>`;
  on((t) => { const u = P(t, win + 0.35, 0.7); const X = lerp(x0, x1, u), M0 = lerp(m0, m1, u); $("hx" + k).setAttribute("width", 6.68 * X); $("hm" + k).setAttribute("width", 6.68 * M0); $("hm" + k).setAttribute("x", 1174 + 6.68 * (100 - M0)); });
  bob("fx" + k); bob("fm" + k, 1.6); move(loser === "m" ? "fx" + k : "fm" + k, win, 0.28, { x: loser === "m" ? 120 : -120 }); move(loser === "m" ? "fx" + k : "fm" + k, win + 0.4, 0.4, { x: loser === "m" ? -120 : 120 }); shake((loser === "m" ? "fm" : "fx") + k, win + 0.3, 0.7, 26); ev(win + 0.3, "thud");
  const wins = k === 6 ? [3, 0] : [k - 3, 0], st = (x, n, on1) => [0, 1, 2].map((i) => R(x + i * 44, 206, 30, 30, i < n ? YL : LN)).join("") + (on1 ? "" : "");
  return stars(k) + floor() + bar(60, "hx" + k, CY) + bar(1158, "hm" + k, PK) + px(60, 58, "XTREAM", 7, CY, { a: "l" }) + px(1734, 58, "M3U", 7, PK, { a: "l" }) + px(960, 116, k === 6 ? "4" : String(k - 2), 12, YL) + st(66, wins[0]) + st(1730, wins[1]) + put("wn" + k, loser === "m" ? 66 + wins[0] * 44 : 1730, 206, R(0, 0, 30, 30, YL), win + 0.8, "stamp", { d: 0.25 }) + G("fx" + k, 170, 830, sprite(BOT, 15)) + G("fm" + k, 1750, 830, sprite(GHO, 15)) + body + put("ko" + k, 960, 900, px(0, -50, loser === "m" ? "XTREAM WINS" : "M3U WINS", 13, loser === "m" ? CY : PK), win + 0.7, "stamp", { d: 0.3 }); }
const inp = (x, y, w, name, id, val, at, cps = 22, col = CY) => { type(id, at, cps); ev(at, "type", { dur: Math.min(2, val.length / cps) }); return tx(x, y - 16, name, 34, MU) + pan(x, y, w, 80, "#0A0718", LN, 8) + tx(x + 28, y + 54, val, 42, col, { id }); };

// ---------------------------------------------------------------- 0 choose your fighter
scene(0, BG, (s) => {
  const b0 = C.pick - 0.15, c0 = line(0, 2) - 0.2;
  let a = stars(0) + put("tt", 960, 90, px(0, 0, "IPTV SMARTERS PRO", 13, YL), 0, "fade", { d: 0.05, snd: false }) + put("ts", 960, 250, px(0, 0, "CHOOSE YOUR LOGIN", 9, WH), 1.2, "fade", { d: 0.1 });
  a += put("ca", 520, 640, pan(-350, -270, 700, 560, DK, CY) + G("sx0", 0, -50, sprite(BOT, 24)) + px(0, 170, "XTREAM CODES", 8, CY), C.q1 - 0.1, "drop") + put("cb", 1400, 640, pan(-350, -270, 700, 560, DK, PK) + G("sm0", 0, -50, sprite(GHO, 24)) + px(0, 170, "M3U", 11, PK), C.q2 - 0.1, "drop") + put("vs", 960, 640, px(0, -50, "VS", 15, YL), C.q2 + 0.5, "stamp", { d: 0.3 }) + G("cur", 520, 1000, px(0, -20, "?", 9, YL));
  a = a.replace(`<g id="ca"`, put("q0a", 520, 640, pan(-350, -270, 700, 560, DK, LN) + px(0, -110, "?", 34, LN), 0.3, "drop", { out: C.q1 + 0.2 }) + put("q0b", 1400, 640, pan(-350, -270, 700, 560, DK, LN) + px(0, -110, "?", 34, LN), 0.5, "drop", { out: C.q2 + 0.2 }) + `<g id="ca"`); bob("sx0"); bob("sm0", 1.5); on((t) => { $("cur").style.display = t > C.q2 + 0.8 ? "" : "none"; }); node("cur").fx.push((t, q) => { q.x = Math.floor(t * 2) % 2 ? 520 : 1400; });
  let b = stars(10) + put("wr", 960, 110, px(0, 0, "WRONG PICK?", 16, RE), b0 + 0.1, "stamp", { d: 0.3 }) + [0, 1, 2].map((i) => put("bq" + i, 360 + i * 600, 620, pan(-270, -260, 540, 520, "#170B18", "#4A1B2E") + px(0, -90, "?", 26, "#4A1B2E"), b0 + 0.3 + i * 0.12, "drop", { snd: false })).join("");
  [["l1", "NO TV GUIDE", () => pan(-130, -90, 260, 180, "#0A0718", LN, 8) + [0, 1, 2].map((r) => R(-104, -58 + r * 44, [180, 120, 205][r], 26, "#2B2358")).join("")], ["l2", "MESSY MOVIES", () => ["film", "kids", "news", "music"].map((q, i) => `<g transform="translate(${-96 + (i % 2) * 90} ${-72 + Math.floor(i / 2) * 60}) rotate(${[-9, 12, 7, -14][i]})">${tile(q, 0, 0, 120)}</g>`).join("")], ["l3", "LOGIN FAILED", () => sprite(KEY, 20) + put("lx3", 60, 30, px(0, -40, "X", 13, RE), C.l3 + 0.6, "stamp", { d: 0.25 })]].forEach(([q, t, ic], i) => { b += put("bad" + i, 360 + i * 600, 620, pan(-270, -260, 540, 520, "#2A0F1E", RE) + `<g transform="translate(0 -60)">${ic()}</g>` + px(0, 130, t, 6.4, WH), C[q] - 0.05, "stamp", { d: 0.3 }); shake("bad" + i, C[q] + 0.2, 0.4); });
  let c = stars(11) + put("gm", 960, 120, px(0, 0, "GAME PLAN", 16, YL), c0 + 0.1, "fade", { d: 0.1 });
  [["rr", "4 ROUNDS", CY], ["set", "THE SETUP", GN], ["err", "ERROR FIXES", PK]].forEach(([q, t, col], i) => { c += put("gp" + i, 560, 400 + i * 190, px(0, -50, t, 14, col, { a: "l" }), C[q], "left"); });
  c += G("gcur", 440, 400, `<path d="M-40 -50v100l70 -50z" fill="${YL}"/>`); show("gcur", C.rr); node("gcur").fx.push((t, q) => { q.y = 400 + (t > C.err ? 380 : t > C.set ? 190 : 0) - 0; q.x += Math.round(Math.sin(t * 8)) * 8; });
  return shot("h0", s - 9, b0 + 0.1, a, null) + shot("h1", b0, c0 + 0.1, b) + shot("h2", c0, 1e6, c);
});
// ---------------------------------------------------------------- 1 the app is a player
scene(1, BG, (s) => {
  const b0 = C.free - 0.15, cell = (i) => [-410 + (i % 4) * 210, -150 + Math.floor(i / 4) * 150];
  let g = ""; for (let i = 0; i < 12; i++) { const [x, y] = cell(i); g += R(x, y, 190, 130, "#17113A") + G("ce" + i, x + 95, y + 65, clipTo(R(-95, -65, 190, 130, "#000"), tile(KINDS[(i * 5 + (i >> 2)) % 6], -116, -65, 231))); enter("ce" + i, C.prov + 1.6 + i * 0.1, "pop", 0.25, i % 3 === 0); }
  const a = head(1, "WHAT THE APP IS") + put("sc", 1180, 590, pan(-490, -340, 980, 760, "#0A0718", WH) + px(0, -290, "IPTV SMARTERS PRO", 6, YL) + g + G("nc", 0, 70, pan(-320, -80, 640, 160, "#2A0F1E", RE) + px(0, -32, "0 CHANNELS", 9, WH)), s + 0.2, "drop") + put("ky", 340, 520, sprite(KEY, 32), C.prov, "left") + put("kl", 340, 690, tm(0, 0, "your login", 58, CY), C.prov + 0.3, "fade");
  enter("nc", C.empty, "stamp", 0.3); leave("nc", C.prov + 1.4, "fade", 0.1); move("ky", C.prov + 0.9, 0.5, { x: 190 }); ev(C.prov + 1.4, "ding");
  const b = put("f1", 560, 560, pan(-380, -280, 760, 560, DK, GN) + px(0, -200, "THE APP", 10, WH) + px(0, -40, "FREE", 22, GN), b0 + 0.1, "drop") + put("f2", 1370, 560, pan(-380, -280, 760, 560, "#2A0F1E", RE) + px(0, -200, "PAY FOR IT?", 9, WH) + `<g transform="translate(0 20)">${coin(90)}</g>`, C.stopp - 0.1, "drop") + put("f3", 1370, 700, px(0, -20, "WHO ARE THEY?", 7, YL), C.stopp + 1.4, "stamp", { d: 0.3 });
  return stars(1) + shot("p0", s, b0 + 0.1, a) + shot("p1", b0, 1e6, b) + card(1, "START", "WHAT THE APP IS");
});
// ---------------------------------------------------------------- 2 real or fake
scene(2, BG, (s) => {
  const b0 = C.mod - 0.15;
  let a = head(2, "GET THE REAL APP");
  [["play", "Android", "Not in Google Play", RE, "beware of look-alikes"], ["ios", "iPhone / iPad", "Smarters Player Lite", GN, "by WHMCS Smarters"], ["stv", "Samsung / LG", "The TV’s own app store", GN, "search: IPTV Smarters"], ["fire", "Fire TV stick", "Maker’s website", GN, "with the Downloader app"], ["vega", "Vega OS sticks", "Can’t install it", RE, "the newest Fire TV sticks"]].forEach(([q, d, t, col, n], i) => { const y = 160 + i * 172; a += put("rw" + i, 0, 0, pan(80, y, 1760, 152, DK, col) + tx(130, y + 94, d, 58, WH) + tx(680, y + 72, t, 56, col) + tx(680, y + 124, n, 38, MU, q === "ios" ? { id: "whm0" } : {}) + `<g transform="translate(1740 ${y + 76})">${col === GN ? tick(38) : cross(38)}</g>`, C[q] - 0.05, "left"); });
  on((t) => $("whm0").setAttribute("fill", t > C.whm ? YL : MU));
  const b = put("mg", 960, 360, `<g>${sprite(GHO.replaceAll("p", "r"), 28)}</g>`, b0 + 0.1, "drop") + put("m1", 960, 620, pan(-660, -70, 1320, 140, "#2A0F1E", RE) + px(0, -28, "PREMIUM UNLOCKED", 8.5, WH), C.mod + 1.2, "stamp", { d: 0.3 }) + put("m2", 960, 800, tm(0, 0, "your login + a stranger’s app", 74, YL), C.mod2, "rise") + put("m3", 960, 900, px(0, 0, "GAME OVER", 12, RE), C.mod2 + 1.3, "stamp", { d: 0.3 }); bob("mg");
  return stars(2) + shot("g0", s, b0 + 0.1, a) + shot("g1x", b0, 1e6, b) + card(2, "BONUS STAGE", "GET THE REAL APP");
});
// ---------------------------------------------------------------- 3-5 rounds
scene(3, BG, () => {
  const link = "http://server.example.com:8080/get.php?username=your-name&password=••••••••&type=m3u_plus"; let l = "";
  for (let i = 0; i < 5; i++) { const q = link.slice(i * 20, i * 20 + 20); l += tx(1130, 384 + i * 76, q, 42, PK, { id: "ml" + i }); type("ml" + i, C.m1 + 0.3 + i * 0.75, 27); } ev(C.m1 + 0.3, "type", { dur: 2 }); ev(C.m1 + 2.3, "type", { dur: 1.6 });
  return arena(3, C.w1 + 0.9, put("r1a", 0, 0, pan(320, 270, 590, 480, DK, CY) + inp(360, 350, 510, "Server", "ra1", "server…:8080", C.x1 + 1.6) + inp(360, 490, 510, "Username", "ra2", "your-name", C.x1 + 2.9) + inp(360, 630, 510, "Password", "ra3", "••••••••", C.x1 + 3.7), CH[3].start + 0.2, "left") + put("r1b", 0, 0, pan(1070, 270, 590, 480, DK, PK) + l, CH[3].start + 0.4, "right")) + card(3, "ROUND 1", "TYPING IT IN");
});
scene(4, BG, () => {
  let g = "", h = ""; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const w = [[150, 220, 130], [230, 130, 140], [120, 160, 220], [190, 190, 120]][r], x = 350 + w.slice(0, c).reduce((p, q) => p + q + 10, 0); g += G("gg" + r + c, x + w[c] / 2, 400 + r * 86, R(-w[c] / 2, -36, w[c], 72, [CY, "#1B7FB0", "#2B69C9"][(r + c) % 3])); enter("gg" + r + c, C.x2 + 1.0 + (r * 3 + c) * 0.13, "pop", 0.25, c === 0); h += R(1100 + (x - 350), 364 + r * 86, w[c], 72, "#2B2358"); }
  return arena(4, C.w2 + 0.3, put("r2a", 0, 0, pan(320, 270, 590, 480, DK, CY) + px(615, 294, "TV GUIDE", 5, WH) + g, CH[4].start + 0.2, "left") + put("r2b", 0, 0, pan(1070, 270, 590, 480, DK, PK) + px(1365, 294, "TV GUIDE", 5, WH) + h + G("sl", 1365, 530, pan(-250, -80, 500, 160, "#2A0F1E", RE) + px(0, -28, "2ND LINK?", 8, WH)), CH[4].start + 0.4, "right")) + (enter("sl", C.m2 + 1.6, "stamp", 0.3), "") + card(4, "ROUND 2", "THE TV GUIDE");
});
scene(5, BG, () => {
  let a = ""; [["LIVE TV", "sport"], ["MOVIES", "film"], ["SERIES", "kids"]].forEach(([n, q], i) => { a += put("fo" + i, 615, 370 + i * 142, pan(-260, -62, 520, 124, "#0A0718", CY, 8) + clipTo(R(-236, -46, 150, 92, "#000"), tile(q, -243, -46, 164)) + px(-60, -26, n, 7, WH, { a: "l" }), C.x3 + 1.9 + i * 0.75, "left"); });
  const names = ["News 24", "Movie: The Lake", "S01 E04", "Sports One", "Movie: Night Bus", "Kids Club", "S02 E01", "Weather Now", "Movie: Old Town", "S01 E05", "Music Hits", "S03 E09"]; let l = ""; for (let i = 0; i < 24; i++) l += tx(1110, 330 + i * 58, names[i % 12], 44, [WH, PK, MU][i % 3]);
  enter("mix0", C.m3, "fade", 0.2, false); on((t) => $("mix").setAttribute("transform", `translate(0 ${-((Math.max(0, t - C.m3) * 70) % 696)})`));
  return arena(5, C.w3 + 0.3, put("r3a", 0, 0, pan(320, 270, 590, 480, DK, CY), CH[5].start + 0.2, "left") + a + put("r3b", 0, 0, pan(1070, 270, 590, 480, DK, PK) + `<g data-free="1">` + G("mix0", 0, 0, clipTo(R(1090, 290, 550, 440, "#000"), `<g id="mix">${l}</g>`)) + `</g>`, CH[5].start + 0.4, "right")) + card(5, "ROUND 3", "MOVIES AND SERIES");
});
// ---------------------------------------------------------------- 6 last round, verdict, the link trick
scene(6, BG, (s) => {
  const b0 = C.verdict - 0.15, c0 = C.trick - 0.15, d0 = C.warn - 0.15; let r = "";
  for (let i = 0; i < 8; i++) r += put("ap" + i, 480 + (i % 4) * 320, 400 + Math.floor(i / 4) * 230, pan(-120, -90, 240, 180, "#0A0718", PK, 10) + `<path d="M-26 -52v80l64 -40z" fill="${[CY, GN, YL, PK, WH, CY, YL, GN][i]}"/>` + tm(0, 66, "player " + (i + 1), 32, MU) + `<g transform="translate(96 -70)">${tick(26)}</g>`, C.m4 + 0.3 + i * 0.16, "pop", { snd: i % 2 === 0 });
  const a = arena(6, C.w4 + 0.5, r);
  const b = stars(12) + put("vt", 960, 110, px(0, 0, "THE VERDICT", 14, YL), b0 + 0.1, "stamp", { d: 0.3 }) + put("v1", 620, 620, pan(-400, -330, 800, 660, DK, CY) + G("vb", 0, -110, sprite(BOT, 25)) + px(0, 100, "XTREAM CODES", 9, CY) + G("vu", 0, 210, px(0, 0, "USE THIS", 9, GN)), b0 + 0.3, "drop") + put("v2", 1440, 700, pan(-290, -250, 580, 500, DK, PK) + G("vg", 0, -90, sprite(GHO, 17)) + px(0, 60, "M3U", 9, PK) + G("vk", 0, 155, px(0, 0, "BACKUP", 8, WH)), b0 + 0.5, "drop"); bob("vb"); bob("vg", 2); enter("vu", C.verdict + 1.6, "stamp", 0.3); enter("vk", C.verdict + 3.4, "stamp", 0.3);
  const seg = [["http://server.example.com:8080", CY, "SERVER"], ["/get.php?username=", MU, ""], ["your-name", GN, "USERNAME"], ["&password=", MU, ""], ["••••••••", YL, "PASSWORD"]];
  let c = stars(13) + put("tk", 960, 110, px(0, 0, "LOOK INSIDE THE LINK", 11, YL), c0 + 0.1, "fade", { d: 0.1 }) + put("tp", 960, 460, pan(-840, -190, 1680, 350, "#0A0718", PK), c0 + 0.2, "drop"); const pos = [[180, 390], [1170, 390], [180, 500], [477, 500], [807, 500]]; seg.forEach(([t, col], i) => { c += put("sg" + i, pos[i][0], pos[i][1] + 40, tx(0, 0, t, 60, MU, { id: "sgt" + i }), c0 + 0.4, "fade", { snd: false, d: 0.2 }); if (i % 2 === 0) { const at = C.trick + 3.2 + i * 0.45; on((q) => $("sgt" + i).setAttribute("fill", q > at ? col : MU)); c += put("sl" + i, 440 + i * 260, 800, pan(-230, -80, 460, 160, DK, col) + px(0, -28, seg[i][2], 8, col), at, "drop"); } });
  const d = put("nv", 960, 440, px(0, 0, "NEVER SHARE IT", 16, RE), C.warn + 1.0, "stamp", { d: 0.3 }) + put("nw", 960, 760, sprite(KEY, 22), C.warn + 3.0, "drop") + put("nt", 960, 930, tm(0, 0, "That link is your login", 80, WH), C.warn + 3.2, "rise");
  return shot("w0", s, b0 + 0.1, a) + shot("w1", b0, c0 + 0.1, b) + shot("w2", c0, d0 + 0.1, c) + shot("w3", d0, 1e6, stars(14) + d) + card(6, "ROUND 4", "WORKS EVERYWHERE");
});
// ---------------------------------------------------------------- 7 setup, a level with six steps
scene(7, BG, (s) => {
  const q = [C.s1, C.s2, C.s3, C.s4, C.s5, C.s6]; let bar = "";
  q.forEach((at, i) => { bar += (i < 5 ? R(264 + i * 296, 985, 208, 10, LN) : "") + G("sp" + i, 220 + i * 296, 990, pan(-44, -44, 88, 88, DK, LN, 10) + px(0, -21, String(i + 1), 6, WH)) + put("sq" + i, 220 + i * 296, 990, pan(-44, -44, 88, 88, GN, WH, 10) + px(0, -21, String(i + 1), 6, BG, { sh: false }), at, "pop", { d: 0.25 }); });
  const scr = (id, a, b, inner) => shot(id, a, b, inner, "fade");
  const b1 = C.s2 - 0.1, b2 = C.s3 - 0.15, b3 = C.s5 + 1.0, b4 = C.s6 - 0.1;
  let S = scr("u0", s, b1 + 0.1, tm(960, 420, "IPTV Smarters Pro", 90, YL) + put("u0b", 960, 640, pan(-240, -60, 480, 120, GN, WH, 10) + tm(0, 20, "I accept", 58, BG), C.s1 + 0.6, "pop"));
  S += scr("u1", b1, b2 + 0.1, tm(960, 260, "How do you want to log in?", 58, MU) + [["Login with Xtream Codes API", CY], ["Load your playlist or file/URL", LN]].map(([t, col], i) => pan(420, 340 + i * 200, 1080, 150, i ? DK : "#123A57", col) + tm(960, 434 + i * 200, t, 58, i ? MU : WH)).join("") + G("u1c", 340, 415, `<path d="M-40 -45v90l62 -45z" fill="${YL}"/>`) + put("u1k", 1580, 415, tick(48), C.s2 + 1.6, "stamp", { d: 0.25 })); node("u1c").fx.push((t, z) => { z.x += Math.round(Math.sin(t * 8)) * 8; });
  S += scr("u2", b2, b3 + 0.1, inp(400, 235, 1120, "Any name", "z1", "My TV", C.s3 + 0.4, 14, WH) + inp(400, 370, 1120, "Username", "z2", "your-name", C.s4 + 0.7, 16, GN) + inp(400, 505, 1120, "Password", "z3", "••••••••", C.s4b + 0.1, 18, YL) + inp(400, 640, 1120, "Server address", "z4", "http://server.example.com:8080", C.s4c + 0.4, 18) + pan(660, 750, 600, 110, CY, WH, 10) + G("adb", 960, 808, tm(0, 16, "ADD USER", 56, BG))); pulse("adb", C.s5, 0.25, 0.4);
  on((t) => $("ld").setAttribute("width", 860 * clamp((t - b3) / (b4 - b3 - 0.3)))); S += scr("u3", b3, b4 + 0.1, px(960, 400, "LOADING", 14, WH) + pan(500, 580, 920, 100, "#0A0718", WH, 10) + `<rect id="ld" x="530" y="606" height="48" width="10" fill="${GN}"/>`);
  S += scr("u4", b4, 1e6, [["LIVE TV", "sport", CY], ["MOVIES", "film", PK], ["SERIES", "kids", YL]].map(([n, k, col], i) => put("ti" + i, 500 + i * 460, 470, pan(-205, -200, 410, 400, DK, col) + clipTo(R(-175, -168, 350, 200, "#000"), tile(k, -178, -168, 356)) + px(0, 80, n, 7.5, WH), b4 + 0.1 + i * 0.15, "drop")).join("") + put("tic", 500, 750, `<path d="M-45 40h90l-45 -62z" fill="${YL}"/>`, C.s6 + 1.0) + put("s7t", 960, 856, tm(0, 0, "Your screen may look a little different", 50, MU), C.s7, "fade")); bob("tic");
  return stars(7) + head(7, "THE SETUP") + pan(140, 150, 1640, 740, "#0A0718", WH) + S + bar + card(7, "LEVEL UP", "THE SETUP");
});
// ---------------------------------------------------------------- 8 errors
scene(8, BG, (s) => {
  const c = [C.e5 - 0.15, C.e6 - 0.15, C.e7 - 0.15];
  let a = put("ef", 960, 190, px(0, 0, "LOGIN REFUSED", 13, RE), s + 0.1, "stamp", { d: 0.3 }); [["e1", "CAPITAL LETTERS", "Your-Name"], ["e2", "SPACE AT THE END", "your-name_"], ["e3", "THE NUMBER", "server.com:8080"], ["e4", "PLAN ENDED?", "check the date"]].forEach(([q, t, x], i) => { a += put("er" + i, 510 + (i % 2) * 900, 500 + Math.floor(i / 2) * 290, pan(-410, -120, 820, 250, DK, CY) + px(0, -74, t, 7, YL) + tm(0, 80, x, 66, WH), C[q] - 0.05, "drop"); });
  const pic = (id, t, inner, fix, at, at2) => put(id + "t", 960, 190, px(0, 0, t, 13, RE), at, "stamp", { d: 0.3 }) + inner + put(id + "f", 960, 940, pan(-760, -66, 1520, 132, "#0F3A2A", GN) + tm(0, 21, fix, 58, WH), at2, "rise");
  let grid = "", fill = ""; for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) { grid += R(440 + q * 262, 370 + r * 115, 250, 100, "#2B2358"); fill += G("gf" + r + q, 565 + q * 262, 420 + r * 115, R(-125, -50, 250, 100, [CY, PK, GN, YL][(r * 3 + q) % 4])); enter("gf" + r + q, C.e5 + 2.6 + (r * 4 + q) * 0.05, "pop", 0.2, q === 0); }
  const b = pic("ga", "EMPTY GUIDE", grid + fill, "Wait a few minutes, then refresh it", c[0] + 0.1, C.e5 + 1.2);
  const dcl = pic("gb", "BLACK SCREEN", put("bk", 960, 590, pan(-430, -240, 860, 480, "#000", WH) + G("bkp", 0, 0, clipTo(R(-405, -215, 810, 430, "#000"), tile("sport", -405, -228, 810))) + [0, 1, 2, 3, 4].map((i) => `<rect id="eq${i}" x="${-110 + i * 48}" y="-60" width="32" height="100" fill="${CY}"/>`).join(""), c[1] + 0.2, "drop"), "Settings: switch the video decoder", c[1] + 0.1, C.e6 + 2.2); enter("bkp", C.e6 + 3.6, "fade", 0.1); on((t) => [0, 1, 2, 3, 4].forEach((i) => { const h = 40 + 90 * Math.abs(Math.sin(t * (4 + i) + i)); const e = $("eq" + i); e.setAttribute("height", h); e.setAttribute("y", -h / 2); e.style.display = t > C.e6 + 3.6 ? "none" : ""; }));
  const e = pic("gc", "IT KEEPS STOPPING", [0, 1, 2].map((i) => put("tvx" + i, 420 + i * 540, 590, pan(-230, -150, 460, 300, "#000", i === 0 ? RE : WH) + clipTo(R(-206, -126, 412, 252, "#000"), tile(["sport", "film", "kids"][i], -224, -126, 448)) + (i ? "" : G("tvo", 0, 0, R(-206, -126, 412, 252, "#000000CC") + px(0, -30, "STOP", 9, RE))), c[2] + 0.2 + i * 0.35, "drop")).join(""), "Too many screens for your plan?", c[2] + 0.1, C.e7 + 2.2); enter("tvo", c[2] + 1.6, "stamp", 0.3);
  return stars(8) + head(8, "FIX THE ERRORS") + shot("x0", s, c[0] + 0.1, a) + shot("x1", c[0], c[1] + 0.1, b) + shot("x2", c[1], c[2] + 0.1, dcl) + shot("x3", c[2], 1e6, e) + card(8, "BOSS LEVEL", "FIX THE ERRORS", RE);
});
// ---------------------------------------------------------------- 9 continue?
scene(9, BG, (s) => {
  const b0 = C.trial - 0.15, c0 = C.sub - 0.12;
  const a = put("lo", 960, 400, LOGO(160, 0), s + 0.1, "drop") + put("ln", 960, 640, px(0, 0, "CENLIX", 22, WH), C.cen + 0.4, "fade", { d: 0.1 }) + put("lt", 960, 900, tm(0, 0, "We sell IPTV subscriptions", 66, MU), C.cen + 1.6, "fade");
  const b = put("fr", 960, 170, px(0, 0, "FREE PLAY", 22, GN), b0 + 0.2, "stamp", { d: 0.3 }) + put("f24", 960, 440, px(0, 0, "24 HOURS", 15, WH), C.trial + 2.0, "drop") + put("fnp", 960, 660, tm(0, 0, "No payment needed", 80, YL), C.trial + 3.6, "rise") + put("fwa", 960, 850, pan(-620, -100, 1240, 200, "#0F3A2A", GN) + `<g transform="translate(-500 0)">${chat(66)}</g>` + tx(-390, 0, "Message us on WhatsApp", 68, WH) + tx(-390, 58, "Link in the description", 44, MU), C.wa, "rise"); ev(C.wa, "ding");
  const d = put("slg", 430, 430, pan(-180, -180, 360, 360, DK, WH) + LOGO(150, 0), c0 + 0.1) + put("sb", 430, 700, pan(-230, -58, 460, 116, RE, WH, 10) + px(0, -24, "SUBSCRIBE", 7, WH, { shc: "#7A140C" }), c0 + 0.3) + put("nx", 1270, 490, pan(-456, -266, 912, 532, "#070B18", "#7B6BFF") + px(0, -110, "TIVIMATE", 13, "#8FE9FF") + [0, 1, 2].map((r) => [0, 1, 2].map((q) => R(-380 + q * 260, 30 + r * 66, 240, 52, r === 1 && q === 1 ? "#7B6BFF" : "#1A2348")).join("")).join(""), C.bye, "drop") + put("nt9", 1270, 130, px(0, 0, "NEXT STAGE", 9, YL), C.bye + 0.2, "fade") + put("ur", 960, 960, tm(0, 0, "cenlixiptv.com", 70, CY), C.bye + 1.4, "fade"); pulse("sb", c0 + 1.2, 0.12);
  return stars(9) + shot("k0", s, b0 + 0.1, a) + shot("k1", b0, c0 + 0.1, b) + shot("k2", c0, 1e6, d) + card(9, "CONTINUE?", "TRY IT YOURSELF");
});

// ---------------------------------------------------------------- block dissolve and scan lines
const ORDER = [...Array(144).keys()].map((i) => [((i * 73 + 41) % 144) / 144, i]);
mount({
  font: '700 40px Consolas', sound: "arcade", drift: 0.7,
  over: `<path id="blk" fill="#000"/><path d="${[...Array(180).keys()].map((i) => `M0 ${i * 6 + 4}h1920v2h-1920z`).join("")}" fill="#000" opacity=".13"/>`,
  gap(t, k, u, set) {
    const a = clamp(u / 0.2), b = clamp((u - 0.24) / 0.2); let d = "";
    if (u > 0 && u < 0.45) for (const [r, i] of ORDER) if (r < a && r >= b) d += `M${(i % 16) * 120} ${Math.floor(i / 16) * 120}h121v121h-121z`;
    $("blk").setAttribute("d", d); if (u > 0) set(u < 0.22 ? k + 1 : k, null);
  },
});
