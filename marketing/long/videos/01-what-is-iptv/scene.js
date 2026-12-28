// "What is IPTV?" as a subway map: each chapter is a station on the IPTV line.
const line = (k, i) => CH[k].starts[i];
const POS = [[0, 0], [1100, 0], [2050, 700], [3150, 700], [4100, 0], [5200, 0], [6150, 700], [7250, 700], [8200, 0]];
const scenes = [];
function scene(k, bg, build) { scope = { k, nodes: {}, fns: [] }; const html = R(0, 0, W, H, bg) + build(CH[k].start, CH[k].end); scenes.push({ ...scope, html }); }
/** One picture inside a scene. */
function shot(id, from, to, inner, kin = "fade") { const h = G(id, 0, 0, inner); show(id, from - 0.02, to + 0.02); if (kin) { enter(id, from, kin, kin === "fade" ? 0.3 : 0.55, false); leave(id, to - 0.25, "fade", 0.25); } return h; }
/** Full colour panel that slides over the last one, like train doors. */
function panel(id, from, to, col, inner) { ev(from, "whoosh"); show(id, from, to); on((t) => { const u = P(t, from, 0.6, E.io); $(id + "L").setAttribute("x", -W / 2 - 40 + (W / 2 + 40) * u - W / 2 + W / 2); $(id + "R").setAttribute("x", W - W / 2 * u); $(id + "I").style.opacity = P(t, from + 0.4, 0.3); }); return `<g id="${id}">` + R(-W, 0, W / 2 + 41, H, col, 0, `id="${id}L"`) + R(W, 0, W / 2 + 1, H, col, 0, `id="${id}R"`) + `<g id="${id}I">${inner}</g></g>`; }
const chip = (k) => { const w = 118 + CH[k].title.length * 18.5; enter("chip" + k, CH[k].start - 1, "fade", 0.1, false); return G("chip" + k, 70 + w / 2, 84, sign(w, 72, CH[k].title, { b: String(k), fs: 38 })); };
const kinetic = (pre, x, y, words, size, o = {}) => words.map((w, i) => G(pre + i, x, y + i * size * (o.lh ?? 1.12), T(0, 0, w, size, o))).join("");

// ---------------------------------------------------------------- 0 hook
scene(0, "#13203A", (s, e) => {
  const aEnd = C.iptv - 0.15, bEnd = line(0, 3) - 0.2;
  let a = R(0, 0, W, 800, "#24406F") + R(0, 800, W, 280, "#6B4A3A") + R(0, 790, W, 16, "#F3E3C8") + `<ellipse cx="960" cy="935" rx="620" ry="70" fill="#C9553F"/><ellipse cx="960" cy="935" rx="540" ry="52" fill="none" stroke="#F3E3C8" stroke-width="7"/>` + R(560, 812, 800, 74, "#3B2820", 10) + R(600, 830, 350, 38, "#543A2E", 6) + R(970, 830, 350, 38, "#543A2E", 6) + L("hw1", "M300 700C300 860 660 900 700 780", "#0F1B33", 14) + L("hw2w", "M1610 500C1610 700 1480 640 1440 560", "#0F1B33", 14) + L("hw3", "M300 330C340 440 420 380 480 420", "#0F1B33", 14);
  a += G("hbox", 280, 690, cablebox()) + G("hdish", 1640, 420, dish(), 1.15) + G("hant", 290, 270, antenna(), 1.15);
  a += G("htv", 960, 490, tv(980, 570, wall("hwall", 952, 542, 3, 9)));
  on((t) => $("hwall").setAttribute("transform", `translate(0 ${-t * 46})`));
  for (const [id, w, at, r] of [["hbox", "hw1", C.nobox, -30], ["hdish", "hw2w", C.nodish, 40], ["hant", "hw3", C.noant, -50]]) {
    ev(at + 0.15, "snap"); node(id).fx.push((t, q) => { const u = Math.max(0, t - at - 0.15); q.y += -260 * u + 1500 * u * u; q.r += r * u; }); float(id, 5, 1, r);
    on((t) => { const p = $(w); p.setAttribute("pathLength", 1); const u = P(t, at + 0.1, 0.35, E.in); p.style.strokeDasharray = "1 1"; p.style.strokeDashoffset = -u; p.style.visibility = u >= 1 ? "hidden" : "visible"; });
  }
  move("htv", aEnd - 0.45, 0.6, { s: 2.2 }, E.in);
  let b = "";
  b += L("bl1", "M960 330V400L860 500H480L380 600V700", GREEN, 26) + L("bl2", "M960 330V660", BLUE, 26) + L("bl3", "M960 330V400L1060 500H1440L1540 600V700", ORANGE, 26);
  b += G("four", 960, 520, ["I", "P", "T", "V"].map((c, i) => G("L" + c, (i - 1.5) * 330, 0, O(0, 0, 146, ORANGE) + T(0, 70, c, 200, { a: "middle", w: 700, f: "#fff" }))).join(""));
  ["I", "P", "T", "V"].forEach((c, i) => enter("L" + c, C.iptv + 0.02 + i * 0.2, "pop", 0.45));
  move("four", C.three - 1.0, 0.7, { y: -300, s: 0.5 });
  ["bl1", "bl2", "bl3"].forEach((id, i) => draw(id, C.three - 0.4 + i * 0.12, 0.8));
  const card = (id, x, col, n, big, sub, at) => { enter(id, at, "pop"); return G(id, x, 760, R(-250, -120, 500, 240, col, 24) + T(0, -10, big, big.length > 9 ? 68 : 80, { a: "middle", f: "#fff", w: 700 }) + `<g id="${id}s">${T(0, 62, sub, 40, { a: "middle", f: "#fff", w: 400 })}</g>`); };
  b += card("c1", 380, GREEN, 1, "FREE", "with ads", C.free) + card("c2", 960, BLUE, 2, "MONTHLY", "big-name services", C.big) + card("c3", 1540, ORANGE, 3, "INDEPENDENT", "great value…", C.ind);
  const flip = C.ind + 1.75; ev(flip, "stamp"); b += G("waste", 1540, 905, R(-250, -40, 500, 84, RED, 12) + T(0, 19, "…or money gone", 50, { a: "middle", f: "#fff", w: 700 }), 1, -3); enter("waste", flip, "stamp", 0.3, false); pulse("c3", flip + 0.25, -0.05, 0.3);
  const icons = [`<path d="M-14 -24L26 0L-14 24z" fill="#fff"/>`, O(-24, 0, 10, "#fff") + O(0, 0, 10, "#fff") + O(24, 0, 10, "#fff"), R(-28, -20, 56, 36, "#fff", 5) + R(-14, 22, 28, 6, "#fff"), `<path d="M0 -30L26 -18V4Q22 24 0 34Q-22 24 -26 4V-18z" fill="#fff"/>`];
  const rows = ["How IPTV works", "Which kind is which", "What you need", "How to avoid getting burned"], at = [C.l1, C.l2, C.l3, C.l4];
  let c = L("lv", "M420 -40V1120", "#33466B", 26) + L("lvo", "M420 -40V1120", ORANGE, 26);
  on((t) => { const p = $("lvo"); p.setAttribute("pathLength", 1); p.style.strokeDasharray = "1 1.1"; let u = P(t, line(0, 3) - 0.2, 0.9, E.io) * 0.1; at.forEach((q, i) => (u += P(t, q - 0.3, 0.6, E.io) * (i ? 0.19 : 0.12))); p.style.strokeDashoffset = 1 - u; });
  rows.forEach((r, i) => { const y = 210 + i * 220; c += G("ld" + i, 420, y, O(0, 0, 62, "#13203A", `stroke="${ORANGE}" stroke-width="14"`) + icons[i]) + G("lt" + i, 560, y + 34, T(0, 0, r, 100, { f: "#fff", w: 600 })); enter("ld" + i, at[i] - 0.05); enter("lt" + i, at[i], "left", 0.5); });
  return shot("ha", 0, aEnd + 0.3, a, null) + shot("hb", aEnd, bEnd, b) + shot("hc", bEnd, e + 3, c);
});

// ---------------------------------------------------------------- 1 meaning
scene(1, "#BFE3F5", (s, e) => {
  const aEnd = C.plain - 0.1, bEnd = line(1, 1) - 0.1, cEnd = line(1, 5) - 0.1, d0 = C.def;
  let a = R(0, 0, W, H, "#F3F6F8");
  [["I", "nternet"], ["P", "rotocol"], ["T", "ele"], ["", ""]].slice(0, 3).forEach((w, i) => {
    const x = 330, y = 380 + i * 235, txt = i < 2 ? `<tspan fill="${ORANGE}">${w[0]}</tspan>${w[1]}` : `<tspan fill="${ORANGE}">T</tspan>ele<tspan fill="${ORANGE}">v</tspan>ision`;
    a += G("w" + i, x, y, `<text font-size="230" font-weight="700" fill="${INK}">${txt}</text>`); enter("w" + i, [d0 + 1.35, d0 + 1.75, d0 + 2.3][i], "left", 0.45); ev([d0 + 1.35, d0 + 1.75, d0 + 2.3][i], "pop");
  });
  let b = R(0, 0, W, H, ORANGE) + T(960, 250, "TV that arrives over your internet", 104, { a: "middle", f: "#fff", w: 700 });
  b += L("pl", "M560 660H1100", "#fff", 26) + G("cloud", 420, 640, `<path d="M-150 90a80 80 0 0 1 0-160 120 120 0 0 1 226-30 95 95 0 0 1 74 190z" fill="#fff"/>` + T(0, 40, "internet", 58, { a: "middle", w: 700, f: ORANGE })) + G("ptv", 1400, 650, tv(600, 360, `<g transform="translate(-300 -169)">${tile("sport", 0, 0, 600)}</g>`));
  draw("pl", C.plain + 0.5, 0.8); enter("cloud", C.plain + 0.1); enter("ptv", C.plain + 0.9); float("cloud", 7);
  b += [0, 1, 2].map((i) => G("pk" + i, 0, 660, R(-26, -26, 52, 52, YEL, 10))).join("");
  on((t) => [0, 1, 2].forEach((i) => { const u = (t * 0.7 + i / 3) % 1, el = $("pk" + i); el.setAttribute("transform", `translate(${580 + u * 500} 660)`); el.style.opacity = t > C.plain + 1.3 ? 1 : 0; }));
  // the house
  let c = R(0, 0, W, 860, "#BFE3F5") + `<path d="M0 780Q400 690 900 770T1920 740V1080H0z" fill="#A5D39A"/>` + R(0, 900, W, 180, "#7DB878");
  c += [[180, 180, 1], [1350, 130, 0.8], [700, 110, 0.7]].map(([x, y, q], i) => G("cl" + i, x, y, `<path d="M-90 30a40 40 0 0 1 0-70 70 70 0 0 1 130-10 45 45 0 0 1 40 80z" fill="#fff"/>`, q)).join("");
  on((t) => [0, 1, 2].forEach((i) => { base["cl" + i].x0 ??= base["cl" + i].x; $("cl" + i).setAttribute("transform", `translate(${base["cl" + i].x0 + (t - s) * 9} ${base["cl" + i].y}) scale(${base["cl" + i].s})`); }));
  c += `<path d="M560 520L960 250L1360 520z" fill="#B5483A"/>` + R(620, 510, 680, 400, "#FBF1E2") + R(650, 540, 620, 340, "#F6DFB8", 6) + R(620, 880, 680, 30, "#A9835A");
  c += G("htv2", 960, 700, tv(330, 200, wall("hw2", 302, 172, 2, 3, 8))) + R(790, 838, 340, 44, "#8A5E3B", 6);
  on((t) => { const o = clamp(P(t, C.cable + 1.2, 0.3) + 0); $("hw2").style.opacity = o; });
  c += L("cab", "M150 330C260 420 420 560 600 760H700", "#5D6A77", 14) + R(136, 250, 26, 640, "#8A5E3B", 5) + R(80, 300, 138, 18, "#8A5E3B", 5) + G("cbox", 745, 815, `<g transform="scale(.42)">${cablebox()}</g>`);
  c += G("sat", 1640, 150, satellite()) + L("beam", "M1580 200L1235 372", "#6C5BD4", 12, "") + G("rdish", 1190, 372, `<g transform="scale(.62)">${dish()}</g>`);
  c += L("ip", "M1960 960H1500Q1420 960 1400 900L1370 850H1210", ORANGE, 24) + G("rt", 1185, 828, `<g transform="scale(.5)">${router()}</g>`) + G("wf", 1185, 768, `<g transform="scale(.42)">${wifi("wfa")}</g>`);
  c += G("app", 960, 690, R(-140, -76, 280, 152, ORANGE, 14) + T(0, 22, "IPTV app", 58, { a: "middle", w: 700, f: "#fff" }));
  draw("cab", C.cable, 0.9); enter("cbox", C.cable + 2.9); draw("beam", C.sat + 0.7, 0.6); enter("sat", C.sat + 0.1, "drop"); enter("rdish", C.sat + 1.5); draw("ip", C.ip + 0.2, 1.1); enter("rt", C.ip + 1.1); enter("wf", C.ip + 1.6, "fade", 0.3); enter("app", C.ip + 3.9); float("sat", 8);
  for (const [id, x, y, w, t0, b1, col, at] of [["sg1", 350, 250, 340, "Cable", "C", "#5D6A77", C.cable], ["sg2", 1610, 330, 390, "Satellite", "S", "#6C5BD4", C.sat], ["sg3", 1640, 850, 300, "IPTV", "IP", ORANGE, C.ip]]) { c += G(id, x, y, sign(w, 104, t0, { b: b1, bc: col, fs: 58 })); enter(id, at + 0.05); }
  for (const [ids, from] of [[["cab", "cbox"], C.sat], [["beam", "rdish", "sat"], C.ip]]) on((t) => ids.forEach((i) => { const el = $(i); el.style.filter = ""; if (t > from) el.style.opacity = Math.min(+el.style.opacity || 1, 1 - 0.65 * P(t, from, 0.4)); }));
  // devices
  let d = R(0, 0, W, H, "#F3F6F8") + T(960, 250, "The “box” can be something you own", 92, { a: "middle", w: 700 }) + R(0, 840, W, 240, "#DDE5EA");
  const scr = (id, w) => `<g transform="translate(${-w / 2} ${-w * 0.28})">${tile(id, 0, 0, w)}</g>`;
  const dv = [["Smart TV", 350, tv(460, 280, scr("sport", 480)), C.d1, 560], ["Streaming stick", 850, `<g transform="scale(1.05) translate(30 -60)">${stick()}</g>`, C.d2, 560], ["Phone", 1225, phone(320, `<g transform="translate(-240 -140)">${tile("music", 0, 0, 500)}</g>`), C.d3, 560], ["Laptop", 1600, laptop(400, scr("film", 420)), C.d4, 570]];
  dv.forEach(([n, x, art, at, y], i) => { d += G("dv" + i, x, y, art) + G("dn" + i, x, 930, T(0, 0, n, 60, { a: "middle", w: 600 })); enter("dv" + i, at, "drop", 0.5); enter("dn" + i, at + 0.1, "rise", 0.4); });
  return shot("ma", s - 2.5, aEnd + 0.25, a, null) + shot("mb", aEnd, bEnd + 0.25, b) + shot("mc", bEnd, cEnd + 0.25, c) + shot("md", cEnd, e + 3, d) + chip(1);
});

// ---------------------------------------------------------------- 2 how it works
scene(2, "#0D3A42", (s, e) => {
  // simulate the stream: pieces leave the server, wait in the reserve, then play
  const N = [], CAP = 5, dt = 1 / 60; let emit = C.s3 + 0.5, play = C.s4 + 2.7, q = 0, stall = null;
  for (let t = C.s3; t < e + 4; t += dt) {
    const slow = t > C.slow + 0.2, waiting = N.filter((p) => p.play === undefined).length;
    if (t >= emit && (slow || waiting < CAP + 1)) { N.push({ out: t, arr: t + (slow ? 2.4 : 1.1) }); emit = t + (slow ? 2.6 : 0.55); }
    if (t >= play && stall === null) { const p = N.find((p) => p.play === undefined && p.arr <= t && p !== undefined); if (p) { p.play = t; play = t + (slow ? 0.5 : 0.8); } else if (slow && stall === null && t >= C.spin - 0.6) stall = t; }
  }
  const spinAt = stall ?? C.spin; ev(C.s3 + 0.5, "roll"); ev(spinAt, "low");
  let h = R(0, 0, W, H, "#0D3A42") + R(0, 760, W, 320, "#0A2D34");
  h += L("", "M770 300H1560", "#1D5963", 18, `stroke-dasharray="2 34"`) + L("", "M1580 590H700", "#1D5963", 56) + L("", "M1580 590H700", "#2A7682", 8, `stroke-dasharray="4 26"`);
  h += G("srv", 1680, 450, server(270, 460)) + T(1680, 740, "Server", 48, { a: "middle", f: "#CFE6EA" });
  h += G("stv", 430, 440, tv(640, 390, `<g id="ui">` + ["News 24", "Sports One", "Movie Night", "Kids Club"].map((n, i) => R(-280, -160 + i * 82, 560, 70, "#1B2A3A", 10) + T(-190, -112 + i * 82, n, 38, { f: "#fff", w: 400 }) + O(-240, -125 + i * 82, 17, [BLUE, GREEN, ORANGE, YEL][i])).join("") + R(-286, -166, 572, 82, "none", 14, `id="sel" stroke="${ORANGE}" stroke-width="8"`) + `</g><g id="vid"><g transform="translate(-320 -180)">${tile("pitch", 0, 0, 640)}</g>${G("ball", 0, 0, O(0, 0, 26, "#fff") + O(0, 0, 9, INK))}</g>` + `<g id="dim">${R(-320, -200, 640, 400, "#000000B0")}${spinner("spn", 66)}</g>`));
  on((t) => { const u = P(t, C.s1 + 0.3, 0.3) + P(t, C.s1 + 0.9, 0.3); $("sel").setAttribute("y", -166 + 82 * Math.min(1, u)); $("sel").setAttribute("fill", t > C.s1 + 1.5 ? "#F26A1B55" : "none"); const pl = N.find((p) => p.play !== undefined).play; $("ui").style.display = t < pl ? "" : "none"; $("vid").style.display = t >= pl ? "" : "none"; $("dim").style.display = t > spinAt ? "" : "none"; $("spn").setAttribute("transform", `rotate(${t * 300})`); const q = Math.min(t, spinAt); $("ball").setAttribute("transform", `translate(${Math.sin(q * 1.3) * 200} ${Math.cos(q * 2.1) * 90}) rotate(${q * 200})`); });
  ev(C.s1 + 0.3, "tick"); ev(C.s1 + 1.5, "pop");
  h += G("req", 0, 300, R(-120, -38, 240, 76, YEL, 38) + T(0, 17, "Sports One?", 38, { a: "middle", w: 700 }));
  on((t) => { const u = P(t, C.s2 + 0.2, 1.4, E.io), el = $("req"); el.setAttribute("transform", `translate(${lerp(820, 1500, u)} 300)`); el.style.opacity = t < C.s2 ? 0 : u >= 1 ? 1 - P(t, C.s2 + 1.6, 0.2) : P(t, C.s2, 0.2); }); ev(C.s2 + 0.2, "whoosh");
  // reserve tray and pieces
  h += G("tray", 1010, 590, R(-245, -62, 490, 124, "#ffffff10", 20, `stroke="#fff" stroke-width="6" stroke-dasharray="16 14"`)) + G("trayl", 1010, 712, R(-130, -34, 260, 68, "#fff", 12) + `<g id="tl1">${T(0, 16, "reserve", 44, { a: "middle", w: 700 })}</g><g id="tl2">${T(0, 17, "BUFFER", 48, { a: "middle", w: 700, f: ORANGE })}</g>`);
  enter("tray", C.s4 + 0.6); enter("trayl", C.s4 + 0.9); on((t) => { $("tl1").style.display = t < C.buf + 0.9 ? "" : "none"; $("tl2").style.display = t < C.buf + 0.9 ? "none" : ""; }); pulse("trayl", C.buf + 0.85, 0.25); ev(C.buf + 0.9, "ding");
  h += N.slice(0, 60).map((_, i) => `<g id="n${i}">${R(-40, -40, 80, 80, ORANGE, 14) + T(0, 17, String(i + 1), 46, { a: "middle", w: 700, f: "#fff" })}</g>`).join("");
  on((t) => { const gone = N.reduce((n, p) => n + (p.play !== undefined ? P(t, p.play, 0.25, E.io) : 0), 0); N.forEach((p, i) => { const el = $("n" + i); if (!el) return; if (t < p.out || (p.play !== undefined && t > p.play + 0.4)) return void (el.style.display = "none"); el.style.display = ""; const slot = 820 + Math.max(0, i - gone) * 95, u = clamp((t - p.out) / (p.arr - p.out)); let x = Math.max(slot, lerp(1580, 810, u)), o = clamp((t - p.out) * 6); if (p.play !== undefined && t > p.play) { x = lerp(820, 700, P(t, p.play, 0.4, E.in)); o = 1 - P(t, p.play + 0.15, 0.25); } el.setAttribute("transform", `translate(${x} 590)`); el.style.opacity = o; }); });
  const steps = [["1", "Pick a channel in the app", C.s1], ["2", "The app asks a server for it", C.s2], ["3", "Video comes back in small pieces", C.s3], ["4", "The app keeps a few seconds in reserve", C.s4], ["✓", "Pieces arrive fast: smooth picture", C.fast, GREEN], ["!", "Pieces arrive slowly: the reserve runs out", C.slow, RED]];
  steps.forEach(([n, txt, at, col], i) => { const to = steps[i + 1]?.[2] ?? 1e9; h += G("st" + i, 200, 930, bullet(n, 58, col ?? ORANGE) + T(100, 27, txt, 76, { f: "#fff", w: 600 })); enter("st" + i, at, "rise", 0.35); leave("st" + i, to - 0.15, "fade", 0.15); });
  h += G("st00", 200, 930, T(-60, 27, "What happens when you press play?", 84, { f: "#fff", w: 700 })); enter("st00", s - 0.3, "fade", 0.2); leave("st00", C.s1 - 0.2, "fade", 0.2);
  on((t) => document.querySelectorAll(".led").forEach((el) => (el.style.opacity = Math.sin(t * 9 + el.dataset.i * 2.1) > 0 ? 1 : 0.25)));
  return h + chip(2);
});

// ---------------------------------------------------------------- 3 the three kinds
scene(3, "#F3F6F8", (s, e) => {
  let a = R(0, 0, W, H, "#F3F6F8") + L("k0a", "M-40 420H1960", GREEN, 40) + L("k0b", "M-40 620H1960", BLUE, 40) + L("k0c", "M-40 820H1960", ORANGE, 40);
  ["k0a", "k0b", "k0c"].forEach((id, i) => draw(id, s - 0.3 + i * 0.2, 1.1));
  a += [["1", GREEN, 420], ["2", BLUE, 620], ["3", ORANGE, 820]].map(([n, c, y], i) => { enter("kb" + i, s + 0.4 + i * 0.25); return G("kb" + i, 430, y, O(0, 0, 86, "#fff") + bullet(n, 72, c)); }).join("") + G("kt", 1130, 270, T(0, 0, "Three kinds of IPTV", 120, { a: "middle", w: 700 })); enter("kt", s, "rise");
  const head = (id, n, col, txt, at) => { enter(id, at + 0.4, "left", 0.5); return G(id, 230, 260, O(0, 0, 90, "#fff") + T(0, 46, n, 130, { a: "middle", w: 700, f: col }) + T(140, 38, txt, 108, { f: "#fff", w: 700 })); };
  const p1e = C.k2, p2e = C.k3, p3e = C.vary - 0.1;
  let g = head("h1", "1", GREEN, "Free, with ads", C.k1);
  [["Pluto TV", "film", C.pluto], ["Tubi", "kids", C.tubi], ["Samsung TV Plus", "news", C.sam]].forEach(([n, k, at], i) => { const x = 400 + i * 560; g += G("fr" + i, x, 590, tv(470, 290, `<g transform="translate(-235 -133)">${tile(k, 0, 0, 470)}</g>` + G("ad" + i, 0, 0, R(-235, -145, 470, 290, YEL) + T(0, 50, "AD", 150, { a: "middle", w: 700 }))) + T(0, 260, n, 62, { a: "middle", f: "#fff", w: 700 })); enter("fr" + i, at, "drop"); node("ad" + i).fx.push((t, q) => { q.x += 480 * (1 - P(t, C.k1c + 0.9 + i * 0.15, 0.45, E.out)); }); ev(C.k1c + 0.9 + i * 0.15, "tick"); });
  g += G("miss", 960, 985, R(-560, -52, 1120, 104, "#0F6B3C", 16) + T(0, 21, "Not included: most big sports and premium channels", 46, { a: "middle", f: "#fff" })); enter("miss", C.k1c + 2.1, "rise");
  let b = head("h2", "2", BLUE, "Big-name live TV services", C.k2);
  const pr = C.price - 0.1; [["YouTube TV", "sport", C.yt], ["Sling", "news", C.sling]].forEach(([n, k, at], i) => { b += G("yt" + i, 560 + i * 800, 620, tv(600, 360, `<g transform="translate(-300 -169)">${tile(k, 0, 0, 600)}</g>` + G("yd" + i, 0, 0, R(-300, -180, 600, 360, "#0B0F15"))) + G("yn" + i, 0, 290, T(0, 0, n, 76, { a: "middle", f: "#fff", w: 700 }))); enter("yt" + i, C.k2 + 0.8 + i * 0.15, "drop"); enter("yn" + i, at, "pop"); node("yd" + i).fx.push((t, q) => { q.o = 1 - P(t, at, 0.3); }); leave("yt" + i, pr, "fade", 0.25); });
  b += G("pb", 960, 640, R(-620, -230, 1240, 460, INK, 30) + T(0, -120, "YouTube TV main plan, per month", 60, { a: "middle", f: "#fff" }) + `<g id="op">${T(0, 110, "$82.99", 230, { a: "middle", f: "#fff", w: 700 })}</g><g id="np">${T(0, 110, "$89.99", 230, { a: "middle", f: YEL, w: 700 })}</g>` + G("pl1", 0, 195, T(0, 0, "the old price", 48, { a: "middle", f: "#B9C6D3" })) + G("pl2", 0, 195, T(0, 0, "new customers since Dec 3, 2026 · members from Jan 6", 42, { a: "middle", f: "#B9C6D3" }))); enter("pb", pr + 0.1, "drop");
  const fl = C.price + 2.1; ev(fl, "flap"); leave("pl1", fl, "fade", 0.2); enter("pl2", fl + 0.3, "fade", 0.3); on((t) => { const u = P(t, fl, 0.5, E.io); $("op").setAttribute("transform", `translate(0 ${30 * (1 - Math.cos(u * Math.PI / 2))}) scale(1 ${Math.max(0.001, 1 - 2 * u)})`); $("np").setAttribute("transform", `scale(1 ${Math.max(0.001, 2 * u - 1)})`); $("op").style.opacity = u < 0.5 ? 1 : 0; $("np").style.opacity = u >= 0.5 ? 1 : 0; });
  let c = head("h3", "3", ORANGE, "Independent subscriptions", C.k3);
  c += L("fl1", "M560 620H760", "#fff", 18) + L("fl2", "M1160 620H1360", "#fff", 18); draw("fl1", C.k3d - 0.3, 0.4); draw("fl2", C.k3e - 0.3, 0.4);
  const cd = (id, x, art, txt, at) => { enter(id, at, "pop"); return G(id, x, 620, R(-190, -190, 380, 380, "#fff", 30) + `<g transform="translate(0 -30)">${art}</g>` + T(0, 148, txt, 47, { a: "middle", w: 700 })); };
  c += G("what", 960, 910, R(-560, -80, 1120, 160, "#fff", 30) + T(0, 27, "What many people call “IPTV”", 76, { a: "middle", w: 700, f: ORANGE })); enter("what", C.k3b, "pop"); leave("what", C.k3c - 0.25, "fade", 0.2);
  ["Provider A", "Provider B", "Provider C"].forEach((n, i) => { c += G("pv" + i, 460 + i * 500, 590, `<g transform="scale(1.15)">${shop([GREEN, BLUE, "#6C5BD4"][i])}</g>` + T(0, 195, n, 50, { a: "middle", f: "#fff", w: 600 })); enter("pv" + i, C.k3 + 0.9 + i * 0.25, "drop"); leave("pv" + i, C.k3c - 0.25, "fade", 0.2); });
  c += cd("i1", 370, `<g transform="scale(1.9)">${coin(44)}</g>`, "Pay a provider", C.k3c) + cd("i2", 960, R(-120, -80, 240, 160, INK, 16) + R(-94, -48, 188, 34, "#fff", 8) + R(-94, 12, 188, 34, "#fff", 8) + T(-80, 40, "••••••", 34), "Get a login", C.k3d) + cd("i3", 1550, tv(260, 160, `<g transform="translate(-130 -73)">${tile("film", 0, 0, 260)}</g>`), "Use a player app", C.k3e);
  let d = R(0, 0, W, H, "#F3F6F8") + T(960, 260, "It varies a lot between providers", 96, { a: "middle", w: 700 });
  ["Quality", "Legality"].forEach((n, i) => { const y = 480 + i * 260; d += T(300, y + 24, n, 84, { w: 700 }) + `<defs><linearGradient id="gr"><stop stop-color="${RED}"/><stop offset=".5" stop-color="${YEL}"/><stop offset="1" stop-color="${GREEN}"/></linearGradient></defs>` + R(740, y - 22, 880, 44, "url(#gr)", 22) + `<g id="kn${i}">${O(0, 0, 50, INK) + O(0, 0, 22, "#fff")}</g>`; on((t) => $("kn" + i).setAttribute("transform", `translate(${1180 + Math.sin((t - C.vary) * (2.1 + i * 0.6) + i * 2) * 400} ${y})`)); });
  return shot("ka", s - 2.5, C.k1 + 0.6, a, null) + panel("p1", C.k1 - 0.1, p1e + 0.6, GREEN, g) + panel("p2", C.k2 - 0.1, p2e + 0.6, BLUE, b) + panel("p3", C.k3 - 0.1, p3e + 0.8, ORANGE, c) + panel("p4", p3e, e + 3, "#F3F6F8", d) + chip(3);
});

// ---------------------------------------------------------------- 4 legal
scene(4, YEL, (s, e) => {
  const b0 = C.some - 0.1, c0 = C.ask - 0.1;
  let a = R(0, 0, W, H, YEL) + G("lq", 960, 300, T(0, 0, "Is IPTV legal?", 150, { a: "middle", w: 700 })); enter("lq", s - 0.4, "fade", 0.1, false);
  const col = (id, x, t1, t2, art, at) => { enter(id, at, "rise", 0.5); ev(at, "pop"); return G(id, x, 690, R(-400, -260, 800, 520, "#fff", 30) + T(0, -165, t1, 66, { a: "middle", w: 700 }) + `<g transform="translate(0 10)">${art}</g>` + T(0, 205, t2, 52, { a: "middle", w: 400 })); };
  a += col("la1", 510, "The technology", "Legal", `<g transform="translate(-130 30) scale(.9)">${router()}</g>` + G("lk", 170, 0, tick(76)), C.tech) + col("la2", 1410, "The service", "Depends on its rights", tv(330, 200, `<g transform="translate(-165 -93)">${tile("sport", 0, 0, 330)}</g>`) + G("lk2", 150, -70, O(0, 0, 70, INK) + T(0, 40, "?", 116, { a: "middle", f: YEL, w: 700 })), C.rights); enter("lk", C.tech + 0.5, "stamp", 0.3); enter("lk2", C.rights + 1.2, "stamp", 0.3);
  let b = R(0, 0, W, H, "#F3F6F8") + R(0, 800, W, 280, "#CBD5DC") + G("bt", 960, 265, T(0, 0, "Some sellers don’t have the rights", 100, { a: "middle", w: 700 })); enter("bt", b0 + 0.1, "rise");
  const ok = [1, 0, 1, 0]; [300, 740, 1180, 1620].forEach((x, i) => {
    b += G("sh" + i, x, 640, `<g transform="scale(1.45)">${shop([GREEN, RED, BLUE, "#6C5BD4"][i])}</g>` + G("ba" + i, 0, -235, ok[i] ? tick(52) : cross(52)) + clipTo(R(-174, -80, 348, 240, "#000"), G("su" + i, 0, 0, R(-174, -80, 348, 240, "#8693A0") + [0, 1, 2, 3, 4, 5, 6].map((k) => R(-174, -52 + k * 32, 348, 5, "#5D6A77")).join("") + R(-120, 0, 240, 84, RED, 8) + T(0, 58, "CLOSED", 56, { a: "middle", w: 700, f: "#fff" }))));
    enter("sh" + i, b0 + 0.15 + i * 0.1, "rise", 0.4); enter("ba" + i, C.some + 0.9 + i * 0.12); node("su" + i).fx.push((t, q) => { q.y += -250 * (1 - (ok[i] ? 0 : P(t, C.shut + 1.2 + i * 0.1, 0.5, E.in))); }); if (!ok[i]) ev(C.shut + 1.6 + i * 0.1, "thud");
  });
  b += G("law", 960, 935, sign(1500, 110, "US law: running an unlicensed streaming service for profit can be a crime", { fs: 42 })); enter("law", C.some + 2.4, "rise"); leave("law", C.shut + 0.2);
  b += G("lost", 960, 935, sign(1100, 110, "Customers can lose what they’ve paid", { bg: RED, fs: 58 })); enter("lost", C.shut + 2.6, "rise");
  b += T(960, 1045, "General information, not legal advice", 34, { a: "middle", w: 400, f: "#4A5663" });
  let c = R(0, 0, W, H, YEL) + G("q1", 720, 440, speech(1080, 220, INK, -1) + T(0, 26, "Where do your channels come from?", 62, { a: "middle", f: "#fff", w: 600 })) + G("q2", 1330, 730, speech(880, 220, "#fff", 1) + T(0, 26, "Don’t worry about it 👍", 66, { a: "middle", w: 600 }));
  enter("q1", C.ask + 2.6, "pop"); enter("q2", C.vague - 0.1, "pop"); c += G("ans", 500, 850, R(-330, -80, 660, 160, RED, 14) + T(0, 27, "THAT’S YOUR ANSWER", 60, { a: "middle", f: "#fff", w: 700 }), 1, -6); enter("ans", C.vague + 1.4, "stamp", 0.3);
  c += G("ev", 960, 250, T(0, 0, "Ask every provider, including us", 88, { a: "middle", w: 700 })); enter("ev", c0 + 0.2, "rise");
  return shot("lga", s - 2.5, b0 + 0.25, a, null) + shot("lgb", b0, c0 + 0.25, b) + shot("lgc", c0, e + 3, c) + chip(4);
});

// ---------------------------------------------------------------- 5 what you need
scene(5, "#DDF0E6", (s, e) => {
  const names = ["Internet", "Device", "Player app", "Login"], at = [C.n1, C.n2, C.n3, C.n4], last = C.conn - 0.15;
  let left = R(0, 0, 620, H, "#0F4A3A") + names.map((n, i) => G("nm" + i, 130, 300 + i * 190, O(0, 0, 56, "#1F6B55") + `<g id="nd${i}">${O(0, 0, 56, ORANGE)}</g>` + T(0, 24, String(i + 1), 66, { a: "middle", f: "#fff", w: 700 }) + T(90, 25, n, 72, { f: "#fff", w: 600 }))).join("");
  names.forEach((_, i) => { enter("nm" + i, s + 0.2 + i * 0.18, "left", 0.4); ev(s + 0.2 + i * 0.18, "tick"); on((t) => { $("nd" + i).style.opacity = P(t, at[i], 0.2); }); pulse("nm" + i, at[i], 0.12, 0.5); });
  const cx = 1270;
  let a = G("nr", cx, 330, `<g transform="scale(1.3)">${router()}</g>`) + G("nwf", cx, 190, `<g transform="scale(.9)">${wifi("nwfa", GREEN)}</g>`); enter("nr", C.n1 + 0.1); enter("nwf", C.n1 + 0.6, "fade");
  [["HD", "5–8 Mbps", 0.3, C.hd, GREEN], ["4K", "25 Mbps", 1, C.uhd, ORANGE]].forEach(([n, v, f, t0, col], i) => { const y = 600 + i * 170; a += T(740, y + 30, n, 84, { w: 700 }) + R(880, y - 36, 860, 84, "#BFDccc", 16) + R(880, y - 36, 0, 84, col, 16, `id="sb${i}"`) + G("sv" + i, 1720, y + 30, T(0, 0, v, 70, { w: 700, a: "end", f: i ? "#fff" : INK })); on((t) => $("sb" + i).setAttribute("width", 860 * f * P(t, t0, 1))); enter("sv" + i, t0 + 0.7, "fade", 0.3); ev(t0, "grow"); });
  a += T(cx, 960, "per screen · FCC guideline", 48, { a: "middle", w: 400 });
  const scr = (k, w) => `<g transform="translate(${-w / 2} ${-w * 0.28})">${tile(k, 0, 0, w)}</g>`;
  let b = G("b0", 960, 380, tv(440, 270, scr("sport", 460))) + G("b1", 1560, 350, `<g transform="translate(20 -50)">${stick()}</g>`) + G("b2", 960, 800, phone(330, `<g transform="translate(-240 -140)">${tile("music", 0, 0, 500)}</g>`)) + G("b3", 1540, 790, laptop(420, scr("film", 440)));[0, 1, 2, 3].forEach((i) => enter("b" + i, C.n2 + 0.1 + i * 0.15));
  let c = G("ap", cx, 500, R(-480, -310, 960, 620, INK, 30) + R(-480, -310, 960, 96, "#27343F", 30) + R(-480, -250, 960, 36, "#27343F") + T(-440, -240, "Player app", 48, { f: "#fff" }) + [0, 1, 2, 3, 4, 5].map((i) => R(-440 + (i % 3) * 300, -180 + Math.floor(i / 3) * 220, 280, 190, "none", 14, `stroke="#5D6A77" stroke-width="5" stroke-dasharray="14 12"`)).join("") + [0, 1, 2, 3, 4, 5].map((i) => G("fi" + i, -300 + (i % 3) * 300, -85 + Math.floor(i / 3) * 220, clipTo(R(-140, -95, 280, 190, "#000", 14), tile(KINDS[i], -169, -95, 338)))).join("") + G("em", 0, 40, R(-250, -64, 500, 128, YEL, 16) + T(0, 24, "0 channels", 76, { a: "middle", w: 700 }))); enter("ap", C.n3 + 0.1, "rise"); enter("em", C.empty + 0.9, "stamp", 0.3);
  [0, 1, 2, 3, 4, 5].forEach((i) => enter("fi" + i, C.n4 + 1.8 + i * 0.12)); leave("em", C.n4 + 1.6, "fade", 0.2); leave("apn", C.n4, "fade", 0.2);
  c += G("lgk", cx, 910, R(-330, -62, 660, 124, ORANGE, 62) + T(0, 22, "Your login fills it", 64, { a: "middle", w: 700, f: "#fff" })); enter("lgk", C.n4 + 0.4);
  c += G("apn", cx, 920, T(0, 0, "TiviMate · IPTV Smarters", 64, { a: "middle", w: 600 })); enter("apn", C.n3 + 1.9, "rise");
  // login types
  let d = G("xc", cx, 300, R(-540, -190, 1080, 380, "#fff", 26) + T(-490, -110, "Xtream Codes", 66, { w: 700, f: BLUE }) + ["Server", "Username", "Password"].map((n, i) => T(-490, -30 + i * 82, n, 44, { w: 400, f: "#4A5663" }) + R(-240, -78 + i * 82, 740, 66, "#EDF2F5", 10) + T(-215, -30 + i * 82, ["http://server.example.com:8080", "your-username", "••••••••••"][i], 40, { id: "xv" + i, w: 600 })).join("")); enter("xc", C.xc, "rise");
  [0.7, 1.7, 2.4].forEach((q, i) => { type("xv" + i, C.xc + q, 34); ev(C.xc + q, "type", { dur: 0.5 }); });
  d += G("mu", cx, 660, R(-540, -120, 1080, 240, "#fff", 26) + T(-490, -36, "M3U link", 66, { w: 700, f: "#6C5BD4" }) + R(-490, 4, 990, 76, "#EDF2F5", 10) + T(-465, 55, "http://server.example.com:8080/get.php?username=…", 38, { id: "mv", w: 600 })); enter("mu", C.m3u, "rise"); type("mv", C.m3u + 0.8, 40); ev(C.m3u + 0.8, "type", { dur: 1.1 });
  d += G("best", 1740, 130, tick(62)); enter("best", C.pick + 1.3, "stamp", 0.3); move("mu", C.pick + 1.2, 0.4, { o: 0.35 });
  ["Live TV", "Movies", "Series", "TV guide"].forEach((n, i) => { d += G("so" + i, 860 + i * 274, 900, R(-126, -46, 252, 92, [GREEN, ORANGE, BLUE, "#6C5BD4"][i], 46) + T(0, 18, n, 50, { a: "middle", w: 700, f: "#fff" })); enter("so" + i, C.pick + 3 + i * 0.35 + (i === 3 ? 1 : 0)); });
  let f = R(0, 0, W, H, "#0F4A3A") + T(960, 240, "Connections = screens playing at once", 92, { a: "middle", f: "#fff", w: 700 });
  ["sport", "film", "kids"].forEach((k, i) => { f += G("cn" + i, 400 + i * 560, 560, tv(460, 280, scr(k, 480))) + G("cx" + i, 400 + i * 560, 850, bullet(String(i + 1), 76, ORANGE)); enter("cn" + i, C.conn + 1.9 + i * 0.35, "drop"); enter("cx" + i, C.conn + 2.1 + i * 0.35); });
  const S = (id, a0, b0, x) => shot(id, a0, b0 + 0.2, x);
  return left + S("na", s, C.n2, a) + S("nb", C.n2, C.n3, b) + S("nc", C.n3, C.xc - 0.15, c) + S("ne", C.xc - 0.15, last, d) + shot("nf", last, e + 3, f) + chip(5);
});

// ---------------------------------------------------------------- 6 five checks (a punched ticket)
scene(6, "#4A2A63", (s, e) => {
  const at = [C.c1, C.c2, C.c3, C.c4, C.c5], names = ["Test it first", "Refund policy in writing", "Does it auto-renew?", "Skip “lifetime” deals", "Pay by credit card"];
  let h = R(0, 0, W, H, "#4A2A63") + G("tk", 560, 570, `<g transform="rotate(-2)">` + R(-430, -400, 860, 860, "#00000033", 26, `transform="translate(14 16)"`) + R(-430, -400, 860, 860, "#FFF3DC", 26) + R(-430, -400, 860, 130, ORANGE, 26) + R(-430, -310, 860, 40, ORANGE) + T(0, -308, "BEFORE YOU PAY", 76, { a: "middle", f: "#fff", w: 700 }) + names.map((n, i) => { const y = -180 + i * 134; return O(-350, y, 44, "none", `stroke="#4A2A63" stroke-width="6" stroke-dasharray="10 9"`) + `<g id="hole${i}">${O(-350, y, 44, "#4A2A63")}</g>` + T(-275, y + 20, n, 57, { w: 600 }) + (i < 4 ? R(-390, y + 65, 780, 3, "#E3CFA5") : ""); }).join("") + `</g>`);
  enter("tk", s - 0.4, "fade", 0.1); at.forEach((q, i) => { ev(q + 0.45, "punch"); on((t) => { $("hole" + i).style.opacity = t >= q + 0.45 ? 1 : 0; }); node("tk").fx.push((t, z) => { const u = clamp((t - q - 0.45) / 0.3); z.y += Math.sin(u * Math.PI) * 10; }); });
  const X = 1460, V = (i, inner) => shot("v" + i, at[i], (at[i + 1] ?? 1e6) + 0.1, inner);
  h += V(0, G("v0a", X, 480, tv(700, 420, `<g transform="translate(-350 -197)">${tile("sport", 0, 0, 700)}</g>`)) + G("v0b", X - 210, 850, R(-190, -60, 380, 120, "#fff", 60) + O(-130, 0, 36, "#4A2A63") + O(-116, -10, 30, "#fff") + T(-70, 22, "8:00 PM", 62, { w: 700 })) + G("v0c", X + 220, 850, R(-190, -60, 380, 120, GREEN, 60) + T(0, 21, "Your own TV", 58, { a: "middle", w: 700, f: "#fff" })));
  enter("v0a", C.c1 + 0.1, "drop"); enter("v0c", C.c1 + 1.7); enter("v0b", C.c1 + 2.7);
  h += V(1, G("v1a", X, 540, R(-270, -350, 540, 700, "#fff", 16) + T(0, -240, "Refund policy", 62, { a: "middle", w: 700 }) + [0, 1, 2, 3, 4, 5, 6].map((i) => R(-210, -170 + i * 58, i % 3 === 2 ? 270 : 420, 18, "#CBD5DC", 9)).join("") + G("v1b", 120, 230, tick(82)))); enter("v1a", C.c2 + 0.1, "rise"); enter("v1b", C.c2 + 1.8, "stamp", 0.3);
  h += V(2, G("v2a", X, 540, L("rn", "M-190 -60A200 200 0 0 1 170 -105M190 60A200 200 0 0 1 -170 105", YEL, 44) + `<path d="M215 -190V-50L90 -96z" fill="${YEL}"/><path d="M-215 190V50L-90 96z" fill="${YEL}"/>`) + G("v2b", X, 540, `<g transform="scale(2)">${coin(44)}</g>`)); node("v2a").fx.push((t, q) => { q.r += (t - C.c3) * 80; }); enter("v2a", C.c3 + 0.1); enter("v2b", C.c3 + 0.3);
  h += V(3, G("v3a", X, 540, `<path d="M-400 -150H250L400 0L250 150H-400z" fill="#FFF3DC"/>` + O(290, 0, 24, "#4A2A63") + T(-60, 40, "LIFETIME", 120, { a: "middle", w: 700 }), 1, -8) + G("v3s", X, 540, R(-300, -9, 480, 18, RED, 9), 1, -8) + G("v3b", X + 40, 800, cross(100))); enter("v3a", C.c4 + 0.1, "drop"); enter("v3s", C.c4 + 1.0, "left", 0.25); enter("v3b", C.c4 + 1.1, "stamp", 0.3);
  h += V(4, G("v4a", X, 400, R(-300, -185, 600, 370, BLUE, 30) + R(-300, -120, 600, 76, "#163F87") + R(-250, 0, 110, 80, YEL, 12) + T(-250, 145, "•••• •••• •••• ••••", 48, { f: "#fff" })) + G("v4b", X + 260, 250, tick(74)) + G("v4c", X, 680, R(-330, -56, 660, 112, GREEN, 56) + T(0, 20, "You can dispute a charge", 54, { a: "middle", f: "#fff", w: 700 })) + G("v4d", X, 860, R(-390, -56, 780, 112, RED, 56) + T(0, 20, "Crypto: usually can’t be reversed", 52, { a: "middle", f: "#fff", w: 700 }))); enter("v4a", C.c5 + 0.1, "drop"); enter("v4b", C.c5 + 1.8, "stamp", 0.3); enter("v4c", C.c5 + 4.2); enter("v4d", C.crypto);
  h += shot("v9", s - 2.5, at[0] + 0.1, G("five", X, 700, T(0, 0, "5", 620, { a: "middle", f: YEL, w: 700 }) + T(0, 130, "quick checks", 110, { a: "middle", f: "#fff", w: 700 })), null); enter("five", s - 0.4, "fade", 0.1);
  return h + chip(6);
});

// ---------------------------------------------------------------- 7 departures board
scene(7, "#0B0E13", (s, e) => {
  const rows = [["BACKGROUND TV", "FREE", "WITH ADS", GREEN, "1", C.p1], ["BIG US NETWORKS", "LIVE TV", "PAID MONTHLY", BLUE, "2", C.p2], ["WIDE CHANNEL MIX", "INDEPENDENT", "TEST IT FIRST", ORANGE, "3", C.p3], ["SLOW INTERNET", "CABLE", "STILL FINE", "#5D6A77", "C", C.p4]];
  const abc = " ABCDEFGHIJKLMNOPQRSTUVWXYZ", cell = 50, cw = 46;
  let h = R(0, 0, W, H, "#171C24") + R(70, 150, 1780, 860, "#0B0E13", 24) + T(120, 232, "YOU WANT", 46, { f: YEL, w: 600 }) + T(1085, 232, "TAKE THIS LINE", 46, { f: YEL, w: 600 });
  const flaps = [];
  rows.forEach(([a, b, c, col, n, at], r) => {
    const y = 345 + r * 180; h += R(100, y - 78, 1720, 156, r % 2 ? "#12161D" : "#161B23", 10);
    const word = (txt, x, len, y0, sz, col2, t0) => { for (let i = 0; i < len; i++) { const id = `f${flaps.length}`, w = sz * 0.76; h += R(x + i * (w + 4), y0 - sz * 0.62, w, sz * 1.24, "#262D38", 6) + R(x + i * (w + 4), y0 - 1, w, 2, "#0B0E1399") + `<text id="${id}" x="${x + i * (w + 4) + w / 2}" y="${y0 + sz * 0.36}" font-size="${sz}" font-weight="600" text-anchor="middle" fill="${col2}"></text>` ; flaps.push([id, txt[i] ?? " ", t0 + i * 0.035]); } };
    word(a, 125, 16, y, 63, "#fff", at + 0.05); h += G("fb" + r, 1125, y, bullet(n, 50, col)); enter("fb" + r, at + 0.9); word(b, 1200, 11, y - 32, 58, "#fff", at + 1.0); word(c, 1200, 15, y + 43, 42, YEL, at + 1.4); ev(at + 0.05, "flaps", { dur: 0.9 }); ev(at + 1.0, "flaps", { dur: 0.8 });
  });
  on((t) => flaps.forEach(([id, ch, t0], i) => { const u = (t - t0) / 0.045, el = $(id); el.textContent = u < 0 ? "" : u < 9 ? abc[(Math.floor(u) * 7 + i * 5) % 26 + 1] : ch; }));
  return h + chip(7);
});

// ---------------------------------------------------------------- 8 end
scene(8, ORANGE, (s, e) => {
  const b0 = C.trial - 0.1, c0 = C.sub - 0.1, d0 = C.bye - 0.1;
  const logo = `<image href="../../../../public/logo.png" x="-150" y="-150" width="300" height="300" clip-path="inset(0 round 60px)"/>`;
  let a = R(0, 0, W, H, "#FFF3DC") + G("lg", 960, 330, logo) + G("lgn", 960, 670, T(0, 0, "CENLIX", 190, { a: "middle", w: 700, ls: 6 })) + G("lgs", 960, 780, T(0, 0, "We sell IPTV subscriptions. Check us too:", 66, { a: "middle", w: 400 })); enter("lg", s - 0.4, "fade", 0.1); enter("lgn", C.cen, "rise"); enter("lgs", C.cen + 0.9, "rise");
  [0, 1, 2, 3, 4].forEach((i) => { a += G("lp" + i, 960 + (i - 2) * 150, 920, O(0, 0, 54, "none", `stroke="${INK}" stroke-width="7" stroke-dasharray="12 10"`) + T(0, 24, String(i + 1), 66, { a: "middle", w: 700 })); enter("lp" + i, C.cen + 3 + i * 0.14); });
  let b = R(0, 0, W, H, ORANGE) + G("tr", 960, 380, T(0, 0, "Free for 24 hours", 200, { a: "middle", f: "#fff", w: 700 })) + G("tr2", 960, 510, T(0, 0, "No payment needed", 90, { a: "middle", f: "#fff", w: 400 })) + G("wa", 960, 780, R(-640, -110, 1280, 220, "#fff", 110) + `<g transform="translate(-530 0)">${chat(80)}</g>` + T(-410, -2, "Message us on WhatsApp", 80, { w: 700 }) + T(-410, 62, "Link in the description", 52, { w: 400, f: "#4A5663" })); enter("tr", b0 + 0.3, "pop"); enter("tr2", C.trial + 2.2, "rise"); enter("wa", C.wa, "rise", 0.5); ev(C.wa, "ding"); pulse("wa", C.wa + 1.9, 0.05);
  // closing card, with room for YouTube's own end-screen buttons
  let d = R(0, 0, W, H, "#13203A") + L("", "M-40 850H1960", ORANGE, 26) + [300, 700, 1100, 1500].map((x) => O(x, 850, 24, "#13203A", `stroke="${ORANGE}" stroke-width="12"`)).join("") + G("nx", 1250, 480, R(-448, -258, 896, 516, "#0B1428", 18, `stroke="#fff" stroke-width="8"`) + clipTo(R(-440, -250, 880, 500, "#000", 12), R(-440, -250, 880, 500, "#BFE3F5") + `<g transform="translate(0 -30)">` + tv(420, 260, `<g transform="translate(-210 -118)">${tile("film", 0, 0, 420)}</g>`) + `</g>` + R(-440, 160, 880, 90, INK) + T(0, 222, "IPTV on Samsung and LG TVs", 54, { a: "middle", f: "#fff", w: 700 }))) + G("nxl", 1250, 175, T(0, 0, "Next stop", 72, { a: "middle", f: YEL, w: 700 })) + G("sb", 420, 420, O(0, 0, 150, "#fff") + `<g transform="scale(.92)"><image href="../../../../public/logo.png" x="-150" y="-150" width="300" height="300" clip-path="circle(150px)"/></g>`) + G("sbt", 420, 660, R(-190, -52, 380, 104, RED, 52) + T(0, 19, "Subscribe", 56, { a: "middle", f: "#fff", w: 700 })) + G("url", 960, 985, T(0, 0, "cenlixiptv.com", 64, { a: "middle", f: "#fff", w: 600 }));
  enter("sb", c0 + 0.1); enter("sbt", c0 + 0.3); pulse("sbt", c0 + 1.2, 0.12); ev(c0 + 1.2, "ding"); enter("nx", d0 + 0.1, "rise"); enter("nxl", d0 + 0.3, "rise"); enter("url", d0 + 2.6, "rise");
  return shot("ea", s - 2.5, b0 + 0.25, a, null) + shot("eb", b0, c0 + 0.25, b) + shot("ed", c0, 1e6, d);
});

// ================================================================ the map that joins the stations
const route = POS.map(([x, y], i) => { if (!i) return `M${x - 900} ${y}L${x} ${y}`; const [px, py] = POS[i - 1]; return py === y ? `L${x} ${y}` : `L${px + 125} ${py}L${x - 125} ${y}L${x} ${y}`; }).join("") + "L9200 0";
let map = R(-2500, -1600, 13500, 3900, "#E3EAEE") + `<path d="M-2500 1300Q-600 700 500 1180T2600 1300T4600 700T6300 -350T9000 900T11000 700V1000Q9600 1300 8700 1150T6500 -80T4900 960T2700 1580T400 1430T-2500 1600z" fill="#BCD9E8"/>` + [[900, -700, 700, 380], [3600, 1050, 800, 420], [6900, -800, 900, 480], [1900, -350, 420, 300], [5300, 700, 380, 300]].map(([x, y, w, h]) => R(x, y, w, h, "#C9E2C4", 60)).join("");
map += L("", "M-2000 -420H1500L2700 780V2200", GREEN, 22) + L("", "M-2000 520H1300L3000 -1180", GREY, 22) + L("", "M2600 -1500V-300L3600 700L4800 1900", BLUE, 22) + L("", "M3300 -500H6100L7900 1300H10500", BLUE, 22) + L("", "M4600 1700L6700 -400H10000", GREEN, 22);
map += [[-400, -420], [500, -420], [1100, -420], [400, 520], [1000, 520], [2600, -900], [3900, -500], [5600, -500], [6900, 300], [8800, 1300], [5600, 700], [7300, -400], [8900, -400]].map(([x, y]) => O(x, y, 20, "#fff", `stroke="${INK}" stroke-width="8"`)).join("");
map += L("", route, "#fff", 46) + L("route", route, ORANGE, 32);
map += scenes.map((sc) => { const [x, y] = POS[sc.k], n = sc.k && sc.k < 8 ? String(sc.k) : "", t = CH[sc.k].title, w = (n ? 120 : 70) + t.length * 31; return `<g transform="translate(${x} ${y})">` + (sc.k ? `<g transform="translate(0 208)">${sign(w, 92, t, { b: n, fs: 54 })}</g>` : "") + R(-250, -145, 500, 290, "#fff", 22, `stroke="${INK}" stroke-width="10"`) + `<g transform="scale(.25) translate(-960 -540)"><g id="sc${sc.k}"><clipPath id="scc${sc.k}"><rect id="scr${sc.k}" width="1920" height="1080"/></clipPath><g clip-path="url(#scc${sc.k})">${sc.html}</g></g></g></g>`; }).join("");
$("stage").innerHTML = `<g id="world">${map}</g>`;
{ const seen = new Set(); document.querySelectorAll("[id]").forEach((e) => { if (seen.has(e.id) && e.id !== "gr") throw new Error("duplicate id " + e.id); seen.add(e.id); }); }
for (let k = 1; k < CH.length; k++) ev(CH[k - 1].end + 0.15, "travel");
EVENTS.push([0, "chapters", CH.map((c) => [c.start, c.end])]);

const rp = $("route"), len = rp.getTotalLength(), at = POS.map(([x, y]) => { let best = 0, bd = 1e9; for (let i = 0; i <= 4000; i++) { const q = rp.getPointAtLength((len * i) / 4000), d = Math.hypot(q.x - x, q.y - y); if (d < bd) { bd = d; best = (len * i) / 4000; } } return best; });
const movers = scenes.flatMap((sc) => [...$("sc" + sc.k).querySelectorAll(".mv")].map((el, i) => ({ el, sc: sc.k, m: el.dataset.m, i: +(el.dataset.i ?? 0), ph: Math.floor(i / 7) * 0.9 })));
window.seek = (t) => {
  let k = CH.findIndex((c, i) => i === CH.length - 1 || t < CH[i + 1].start), z = 4, [cx, cy] = POS[k], from = k, to = k;
  const a = CH[k].end + 0.12, b = (CH[k + 1]?.start ?? 1e9) + 0.02;
  if (k < CH.length - 1 && t > a) {
    const u = clamp((t - a) / (b - a)), hump = E.io(clamp(u / 0.36)) * (1 - E.io(clamp((u - 0.64) / 0.36))), m = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2;
    z = Math.exp(lerp(Math.log(4), Math.log(1.18), hump)); const p = rp.getPointAtLength(lerp(at[k], at[k + 1], clamp((m - 0.08) / 0.84))); cx = p.x; cy = p.y + 50 * hump; to = k + 1;
  }
  // slow drift inside a station, so no shot is ever frozen
  const s0 = CH[k].start, calm = clamp((t - s0) / 1.5) * clamp((a - t) / 0.8), w = (t - s0) * 0.42;
  if (z >= 3.999) { const g = calm * (0.010 + 0.007 * Math.sin(w - 1.57)); z *= 1 + g; const room = 1 - 1 / (1 + g); cx += Math.sin(w * 0.73) * 240 * room * 0.9; cy += Math.cos(w * 0.61) * 135 * room * 0.9; }
  $("world").setAttribute("transform", `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`);
  for (const el of movers) if (el.sc === from || el.sc === to) el.el.setAttribute("transform", MOTION[el.m](t + el.ph, el.i));
  const rx = clamp((4 - z) / 0.6) * 60;
  for (const sc of scenes) { const vis = Math.abs(sc.k - from) <= 0 || sc.k === to; $("sc" + sc.k).style.display = vis ? "" : "none"; if (vis) { $("scr" + sc.k).setAttribute("rx", rx); apply(sc, sc.k === to && to !== from ? Math.max(t, CH[to].start - 0.35 * 0) : t); } }
};
document.fonts.load('600 40px "Bahnschrift"').finally(() => { seek(0); window.READY = true; });
