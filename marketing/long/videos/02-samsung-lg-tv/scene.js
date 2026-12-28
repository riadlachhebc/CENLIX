// "IPTV on Samsung and LG TVs" as a printed instruction manual: line drawings, one blue accent, pages that turn.
const K = "#1D1D1B", PAP = "#FBF7EE", AC = "#0B63CE", RD = "#E0402F", GR = "#1E9A57", SOFT = "#DCE9FA";
const st = (sw = 8, c = K) => `stroke="${c}" stroke-width="${sw}" stroke-linejoin="round"`;
const box = (x, y, w, h, rx = 16, f = "#fff", sw = 8) => R(x, y, w, h, f, rx, st(sw));
const ltv = (w, h, inner = "", f = "#fff") => L("", `M${-w * 0.24} ${h / 2}l-26 46M${w * 0.24} ${h / 2}l26 46`, K, 9) + box(-w / 2, -h / 2, w, h, 16) + clipTo(R(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36, "#000", 6), R(-w / 2, -h / 2, w, h, f) + inner) + R(-w / 2 + 18, -h / 2 + 18, w - 36, h - 36, "none", 6, st(5));
const lphone = (w, h, inner = "") => box(-w / 2, -h / 2, w, h, 40) + clipTo(R(-w / 2 + 16, -h / 2 + 44, w - 32, h - 88, "#000", 8), R(-w / 2, -h / 2, w, h, "#fff") + inner) + R(-w / 2 + 16, -h / 2 + 44, w - 32, h - 88, "none", 8, st(5)) + R(-38, -h / 2 + 18, 76, 10, K, 5) + O(0, h / 2 - 22, 9, K);
const lremote = () => box(-46, -150, 92, 300, 40) + O(0, -126, 9, RD) + O(0, -84, 24, "none", st(7)) + O(0, -84, 8, K) + [0, 1, 2].map((r) => [-1, 1].map((c) => O(c * 17, -20 + r * 40, 9, K)).join("")).join("");
const lstick = () => box(-150, -42, 230, 84, 20) + box(80, -22, 52, 44, 4) + O(-104, 0, 8, AC);
const lrouter = () => L("", "M-80 -30L-104 -140M80 -30L104 -140", K, 10) + box(-140, -36, 280, 88, 20) + O(-96, 8, 9, AC) + O(-62, 8, 9, AC) + O(-28, 8, 9, K);
/** The little person every manual has. */
const man = (id, mood = "ok") => `<g id="${id}">` + `<path d="M-62 190V40a62 62 0 0 1 124 0v150z" fill="#fff" ${st(9)}/>` + O(0, -78, 62, "#fff", st(9)) + O(-22, -86, 7, K) + O(22, -86, 7, K) + L("", mood === "ok" ? "M-24 -58q24 24 48 0" : mood === "sad" ? "M-22 -46q22 -22 44 0" : "M-18 -52h36", K, 8) + `</g>`;
const bubble = (w, h, inner) => box(-w / 2, -h / 2, w, h, 40) + `<path d="M${-w * 0.2} ${h / 2 - 4}l-34 58 90 -58z" fill="#fff" ${st(8)}/>` + R(-w * 0.2 - 2, h / 2 - 14, 62, 12, "#fff") + inner;
const no = (r = 60) => O(0, 0, r, "#fff", st(r * 0.24, RD)) + L("", `M${-r * 0.42} ${-r * 0.42}L${r * 0.42} ${r * 0.42}M${r * 0.42} ${-r * 0.42}L${-r * 0.42} ${r * 0.42}`, RD, r * 0.24);
const yes = (r = 60) => O(0, 0, r, "#fff", st(r * 0.24, GR)) + L("", `M${-r * 0.44} ${r * 0.02}L${-r * 0.1} ${r * 0.36}L${r * 0.48} ${-r * 0.34}`, GR, r * 0.24);
const numb = (n, r = 62) => O(0, 0, r, AC) + T(0, r * 0.38, String(n), r * 1.1, mid({ f: "#fff" }));
const art = (k, w = 320) => `<g transform="translate(${-w / 2} ${(-w * 9) / 32})">${tile(k, 0, 0, w)}</g>`;
const label = (s, size = 58, o = {}) => T(0, 0, s, size, mid({ f: K, ...o }));
const field = (x, y, w, name, id, val, at, cps = 24) => { type(id, at, cps); ev(at, "type", { dur: val.length / cps }); return T(x, y - 18, name, 38, { f: "#6A675F", w: 400 }) + box(x, y, w, 82, 10, "#fff", 6) + T(x + 26, y + 55, val, 44, { id, w: 700, f: K }); };
/** Title card while the page settles, then a header. */
const page = (k, inner) => { const s = CH[k].start, t = CH[k].title, fs = Math.min(150, 2700 / t.length), step = /^Step (\d): (.*)/.exec(t);
  const card = step ? G("tcb" + k, 960, 400, numb(step[1], 150)) + T(960, 780, step[2], Math.min(140, 2700 / step[2].length), mid({ f: K })) : T(960, 540 + fs * 0.36, t, fs, mid({ f: K }));
  if (step) enter("tcb" + k, s - 1.0, "pop");
  enter("tc" + k, s - 1.5, "fade", 0.3, false); leave("tc" + k, s + 0.1, "fade", 0.25);
  enter("hd" + k, s + 0.2, "left", 0.5); enter("in" + k, s + 0.2, "fade", 0.3, false);
  return `<g>` + L("", "M110 176H1810", K, 6) + T(1810, 1020, "page " + (k + 1), 38, { a: "end", f: "#8B877C", w: 400 }) + `</g>` + G("tc" + k, 0, 0, R(60, 60, 1800, 900, PAP) + card) + G("hd" + k, 110, 140, step ? `<g transform="translate(40 -26)">${numb(step[1], 44)}</g>` + T(110, 0, step[2], 66, { w: 700, f: K }) : T(0, 0, t, 66, { w: 700, f: K })) + G("in" + k, 0, 0, inner); };

// ---------------------------------------------------------------- 0 intro (the cover)
scene(0, PAP, (s) => {
  const a1 = line(0, 1) - 0.2, a2 = line(0, 2) - 0.2;
  let a = put("t1", 520, 470, ltv(680, 410, art("sport", 760)), s - 0.4, "fade", { d: 0.1, snd: false }) + put("t2", 1400, 470, ltv(680, 410, art("film", 760)), s - 0.4, "fade", { d: 0.1, snd: false }) + word("n1", 520, 830, "Samsung", 100, C.sam, mid()) + word("n2", 1400, 830, "LG", 100, C.lg, mid());
  a += put("bx", 960, 880, box(-150, -46, 300, 92, 14) + O(-100, 0, 10, K) + R(-60, -8, 150, 16, K, 8), C.nobox, "drop") + put("bn", 960, 880, no(84), C.nobox + 0.7, "stamp", { d: 0.3 });
  let b = G("m0", 330, 640, man("mm0", "hm"), 1.35) + put("mb", 520, 290, bubble(200, 180, T(0, 50, "?", 150, mid({ f: AC }))), a1 + 0.5) + put("ap", 1230, 430, ltv(760, 460), a1 + 0.1, "right");
  b += put("aa", 1230, 430, box(-190, -90, 380, 180, 30, SOFT) + T(0, 19, "Android app", 54, mid({ f: K })), C.wrong + 0.8, "drop") + put("ab", 1230, 430, no(120), C.wrong + 1.9, "stamp", { d: 0.3, out: C.typ - 0.1 });
  leave("aa", C.typ - 0.1); b += put("ty", 1230, 430, T(0, -30, "login: _ _ _ _", 74, mid({ f: K })) + L("", "M-260 40H260", K, 7), C.typ) + put("rm", 1700, 800, lremote(), C.typ + 0.2, "rise", { r: -20 }) + put("tb", 1480, 610, no(100), C.typ + 1.5, "stamp", { d: 0.3 });
  let c = word("ih", 960, 210, "In this manual", 110, a2 + 0.1, mid());
  [["i1", "The setup, step by step", (x) => numb(1, 58)], ["i2", "Fixes when channels don’t load", () => L("", "M-34 34L16 -16", AC, 26) + O(26, -26, 34, "none", st(20, AC))], ["i3", "When a stick is the better choice", () => `<g transform="scale(.46)">${lstick()}</g>`]].forEach(([q, t, ic], i) => { c += put("ii" + i, 330, 420 + i * 190, ic() + T(130, 24, t, 74, { w: 700, f: K }), C[q], "left"); });
  float("t1", 5, 0.8); float("t2", 5, 0.8, 2);
  return shot("h0", s - 9, a1 + 0.25, a, null) + shot("h1", a1, a2 + 0.25, b) + shot("h2", a2, 1e6, c);
});
// ---------------------------------------------------------------- 1 which system
scene(1, PAP, (s) => {
  const b0 = C.gtv - 0.15;
  let a = put("q1", 500, 460, ltv(620, 380), s + 0.3, "rise") + put("q2", 1420, 460, ltv(620, 380), s + 0.5, "rise") + word("qs", 500, 480, "Samsung", 84, s + 0.6, mid({ out: C.tiz })) + word("ql", 1420, 480, "LG", 84, s + 0.8, mid({ out: C.web }));
  a += put("o1", 500, 460, label("Tizen", 110, { f: AC }) + T(0, 80, "Samsung", 50, mid({ w: 400, f: K })), C.tiz + 0.2) + put("o2", 1420, 460, label("webOS", 110, { f: AC }) + T(0, 80, "LG", 50, mid({ w: 400, f: K })), C.web + 0.2);
  a += put("an", 960, 860, box(-330, -72, 660, 144, 24, SOFT) + label("Android apps", 76).replace('y="0"', 'y="26"'), C.noand, "rise") + put("x1", 500, 740, no(64), C.noand + 0.9, "stamp", { d: 0.3 }) + put("x2", 1420, 740, no(64), C.noand + 1.1, "stamp", { d: 0.3 }) + word("tm", 960, 1000, "TiviMate won’t install on either", 60, C.notiv, mid({ f: RD }));
  let b = put("g1", 960, 520, ltv(860, 520, T(0, -30, "Google TV", 110, mid({ f: K })) + T(0, 90, "or Android TV", 76, mid({ f: K, w: 400 }))), b0 + 0.2, "rise") + put("g2", 960, 925, yes(56) + T(90, 24, "Android apps work. Skip these steps.", 66, { w: 700, f: K }), C.gtv2, "left");
  base.g2.x = 340;
  return page(1, shot("c0", s, b0 + 0.25, a) + shot("c1", b0, 1e6, b));
});
// ---------------------------------------------------------------- 2 parts list
scene(2, PAP, (s) => {
  const b0 = C.xt - 0.15;
  const cell = (id, x, n, t, ic, at) => put(id, x, 600, box(-270, -330, 540, 660, 24) + `<g transform="translate(0 -40)">${ic}</g>` + T(-240, 296, n + "x", 64, { w: 700, f: AC }) + T(-140, 296, t, 52, { w: 700, f: K }), at, "rise");
  const a = cell("p1", 370, 1, "Your TV", ltv(420, 260, art("kids", 480)) + `<g transform="translate(0 -210) scale(.62)">${wifi("pw", AC)}</g>`, C.n1) + cell("p2", 960, 1, "Phone", lphone(230, 420, art("music", 420)), C.n2) + cell("p3", 1550, 1, "Your login", box(-190, -120, 380, 240, 18, SOFT) + [0, 1, 2].map((i) => box(-150, -84 + i * 62, 300, 44, 8, "#fff", 5)).join(""), C.n3);
  let b = put("lx", 510, 580, box(-390, -330, 780, 660, 24) + T(0, -235, "Xtream Codes", 76, mid({ f: AC })) + field(-330, -140, 660, "Server address", "f1", "http://server…:8080", C.xt + 1.2) + field(-330, 20, 660, "Username", "f2", "your-name", C.xt + 2.4) + field(-330, 180, 660, "Password", "f3", "••••••••", C.xt + 3.3), b0 + 0.2, "rise");
  b += put("or", 960, 600, label("or", 66), C.mu) + put("lm", 1410, 580, box(-390, -330, 780, 660, 24) + T(0, -235, "M3U link", 76, mid({ f: AC })) + field(-330, -140, 660, "One long address", "f4", "http://server…/get.php", C.mu + 1.0, 26) + [0, 1, 2, 3].map((i) => R(-320, 0 + i * 60, [620, 560, 600, 340][i], 20, "#E4DFD2", 10)).join(""), C.mu + 0.2, "rise");
  return page(2, shot("n0", s, b0 + 0.25, a) + shot("n1x", b0, 1e6, b));
});
// ---------------------------------------------------------------- 3 step 1
scene(3, PAP, (s) => {
  const b0 = C.search - 0.15, c0 = C.three - 0.15, d0 = C.fee - 0.15;
  const store = (nm) => T(0, -96, nm, 58, mid({ f: K })) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => box(-262 + (i % 4) * 136, -56 + Math.floor(i / 4) * 106, 114, 84, 16, i % 3 ? "#fff" : SOFT, 5)).join("");
  let a = put("s1", 510, 560, ltv(720, 450, store("Apps")), s + 0.4, "rise") + put("s2", 1410, 560, ltv(720, 450, store("Apps / Content Store")), s + 0.6, "rise") + word("s1n", 510, 910, "Samsung", 70, C.store + 1.2, mid()) + word("s2n", 1410, 910, "LG", 70, C.store + 2.6, mid());
  type("sq", C.search + 0.2, 7); ev(C.search + 0.2, "type", { dur: 0.6 });
  let b = put("sb", 960, 550, ltv(1300, 660, box(-560, -290, 1120, 110, 55, "#fff", 6) + O(-500, -240, 20, "none", st(8)) + L("", "M-486 -224l18 18", K, 9) + T(-430, -216, "IPTV", 64, { w: 700, id: "sq" }) + G("r1", 0, 0, box(-540, -130, 520, 170, 24, SOFT, 6) + T(-280, -26, "IBO Player", 60, mid())) + G("r2", 0, 0, box(20, -130, 520, 170, 24, SOFT, 6) + T(280, -26, "IPTV Smarters", 60, mid())) + G("r3", 0, 0, [0, 1, 2].map((i) => box(-540 + i * 370, 80, 340, 150, 24, "#fff", 6) + T(-370 + i * 370, 174, "?", 80, mid({ f: "#B5AF9F" }))).join(""))), b0 + 0.1, "rise");
  enter("r1", C.search + 2.2); enter("r2", C.search + 3.0); enter("r3", C.vary); b += word("vr", 960, 1000, "Your list depends on country, model and year", 50, C.vary + 0.5, mid({ f: RD }));
  let c = ""; [["c1", "Accepts Xtream Codes?"], ["c2", "Free trial?"], ["c3", "Price after the trial?"]].forEach(([q, t], i) => { c += put("k" + i, 360, 370 + i * 200, box(-60, -60, 120, 120, 14) + T(130, 30, t, 86, { w: 700, f: K }), c0 + 0.3 + i * 0.12, "left", { snd: false }) + put("kt" + i, 360, 370 + i * 200, L("", "M-34 0L-6 30L52 -52", GR, 22), C[q] + 0.5, "stamp", { d: 0.25 }); });
  let d = put("d1", 400, 560, ltv(520, 330, T(0, 0, "Activate", 70, mid()) + T(0, 70, "this TV", 48, mid({ w: 400 }))), d0 + 0.2, "left") + put("d2", 1180, 400, box(-300, -110, 600, 220, 24, SOFT) + T(0, 26, "App maker", 76, mid()), C.sep - 0.6, "rise") + put("d3", 1180, 770, box(-300, -110, 600, 220, 24) + T(0, 26, "IPTV provider", 76, mid()), C.sep - 0.3, "rise");
  d += L("dl", "M700 520H760L820 400H860", K, 9) + put("d4", 1610, 400, yes(74), C.sep + 1.0, "stamp", { d: 0.3 }) + put("d5", 1610, 770, no(74), C.sep + 2.2, "stamp", { d: 0.3 }) + G("cn", 700, 520, coin(48)); draw("dl", C.fee + 1.2, 0.8); enter("cn", C.fee + 1.6); move("cn", C.fee + 2.2, 1.1, { x: 150, y: -120 });
  return page(3, shot("w0", s, b0 + 0.25, a) + shot("w1", b0, c0 + 0.25, b) + shot("w2", c0, d0 + 0.25, c) + shot("w3", d0, 1e6, d));
});
// ---------------------------------------------------------------- 4 step 2
scene(4, PAP, (s) => {
  const scr = put("e1", 0, -150, T(0, 0, "Device ID (MAC)", 44, mid({ w: 400 })) + T(0, 76, "a1:b2:c3:d4:e5:f6", 78, mid({ f: AC })), C.did, "rise") + put("e2", 0, 20, T(0, 0, "Device key", 44, mid({ w: 400 })) + T(0, 72, "482913", 78, mid({ f: AC })), C.dkey, "rise") + put("e3", 0, 190, T(0, 0, "Add your playlist at", 40, mid({ w: 400 })) + T(0, 60, "player-website.example", 56, mid()), C.durl, "rise");
  leave("oa", C.did - 0.2);
  let a = put("e0", 800, 570, ltv(1160, 680, G("oa", 0, 0, box(-120, -120, 240, 240, 50, SOFT) + `<path d="M-36 -54L56 0L-36 54z" fill="${AC}"/>`) + scr), s + 0.4, "rise"); enter("oa", C.oapp);
  a += put("ph", 1610, 650, lphone(290, 540, `<g transform="scale(.23)">${T(0, -170, "a1:b2:c3:d4:e5:f6", 96, mid({ f: AC }))}${T(0, 0, "482913", 110, mid({ f: AC }))}${T(0, 160, "player-website", 90, mid())}</g>`), C.photo, "right") + put("fl", 800, 570, R(-580, -340, 1160, 680, "#fff", 16), C.photo + 1.0, "fade", { d: 0.06, out: C.photo + 1.1 }) + put("oc", 1610, 325, yes(56), C.photo + 1.5) + word("on", 800, 1010, "One wrong character = no channels", 56, C.onech, mid({ f: RD }));
  ev(C.photo + 1.0, "snap"); pulse("e1", C.onech + 0.2, 0.08);
  return page(4, a);
});
// ---------------------------------------------------------------- 5 step 3
scene(5, PAP, (s) => {
  const b0 = C.ent - 0.15, c0 = C.exact - 0.15, d0 = C.save - 0.15, e0 = C.ontv - 0.15;
  type("ur", C.url + 0.3, 16); ev(C.url + 0.3, "type", { dur: 1.4 });
  let a = put("u1", 480, 570, ltv(620, 400, T(0, -20, "Add your playlist at", 40, mid({ w: 400 })) + T(0, 46, "player-website.example", 44, mid({ f: AC }))), s + 0.4, "left") + put("u2", 1350, 590, lphone(420, 720, box(-180, -280, 360, 74, 37, "#fff", 5) + T(-150, -232, "player-website.example", 26, { w: 700, id: "ur" }) + R(-160, -150, 320, 50, SOFT, 10) + [0, 1, 2, 3].map((i) => R(-160, -60 + i * 56, [300, 260, 310, 200][i], 20, "#E4DFD2", 10)).join("")), s + 0.6, "right") + L("ar", "M830 570H1090M1050 530l42 40-42 40", AC, 14); draw("ar", C.url + 0.2, 0.7);
  a += put("ns", 960, 940, box(-430, -62, 860, 124, 62) + O(-360, -6, 20, "none", st(8)) + L("", "M-346 10l18 18", K, 9) + T(-290, 20, "search for the website", 58, { w: 400, f: "#6A675F" }), C.nosearch, "rise") + put("nx", 1420, 940, no(66), C.nosearch + 0.9, "stamp", { d: 0.3 });
  const fw = 760; let b = put("v1", 540, 590, box(-440, -370, 880, 740, 24) + field(-fw / 2, -270, fw, "Device ID", "g1f", "a1:b2:c3:d4:e5:f6", C.ent + 0.4) + field(-fw / 2, -120, fw, "Device key", "g2f", "482913", C.ent + 1.4) + field(-fw / 2, 60, fw, "Your login", "g3f", "Xtream Codes", C.usex + 0.2) + R(-fw / 2, 200, fw, 100, AC, 14) + T(0, 268, "Add playlist", 58, mid({ f: "#fff" })), b0 + 0.1, "left");
  [["Movies", "film"], ["Series", "kids"], ["TV guide", "news"]].forEach(([t, q], i) => { b += put("vv" + i, 1430, 350 + i * 240, box(-330, -96, 660, 192, 20) + `<g transform="translate(-206 0)">${clipTo(R(-104, -76, 208, 152, "#000", 10), art(q, 280))}</g>` + T(-70, 22, t, 66, { w: 700 }), C.usex + 2.6 + i * 0.7, "right"); });
  let c = word("z0", 960, 400, "Copy it exactly", 90, c0 + 0.2, mid()) + put("z1", 960, 600, box(-760, -90, 1520, 180, 24) + T(0, 34, "http://server.example.com:8080", 88, { a: "middle", w: 700, f: K }), c0 + 0.4, "rise") + put("z2", 345, 740, L("", "M-100 0V24H130V0", AC, 12) + T(15, 100, "keep this", 56, mid({ f: AC })), C.exact + 1.8) + put("z3", 1560, 740, L("", "M-130 0V24H130V0", AC, 12) + T(0, 100, "and this", 56, mid({ f: AC })), C.exact + 2.8);
  let d = put("y1", 960, 570, ltv(1160, 680, G("yl", 0, 0, T(0, 20, "Restarting…", 90, mid({ f: "#8B877C" }))) + G("yw", 0, 0, wall("yww", 1140, 660, 4, 3, 16))), d0 + 0.1, "rise") + word("yt", 960, 1000, "The first load can take a few minutes", 54, C.load, mid({ f: K, w: 400 })); leave("yl", C.load + 0.2); enter("yw", C.load + 0.3, "fade", 0.4); 
  let e = put("kk1", 700, 570, ltv(900, 560, T(0, -120, "Add login", 70, mid()) + box(-300, -60, 600, 80, 10, "#fff", 5) + box(-300, 50, 600, 80, 10, "#fff", 5)), e0 + 0.1, "left") + put("k2r", 1480, 560, lremote(), e0 + 0.4, "right", { s: 1.5, r: 12 }) + word("k3", 700, 1000, "Same details, typed on the TV", 58, C.ontv + 2.2, mid());
  return page(5, shot("x5a", s, b0 + 0.25, a) + shot("x5b", b0, c0 + 0.25, b) + shot("x5c", c0, d0 + 0.25, c) + shot("x5d", d0, e0 + 0.25, d) + shot("x5e", e0, 1e6, e));
});
// ---------------------------------------------------------------- 6 fixes
scene(6, PAP, (s) => {
  const q = ["f1", "f2", "f3", "f4"], cut = q.map((x, i) => (i ? C[x] - 0.15 : s)).concat(1e6), names = ["No channels", "Slow or frozen", "Login refused", "Buffering"];
  let tabs = ""; names.forEach((n, i) => { on((t) => { const a = t >= cut[i] && t < cut[i + 1]; $("tb" + i).setAttribute("fill", a ? AC : "#fff"); $("tx" + i).setAttribute("fill", a ? "#fff" : K); }); tabs += R(110 + i * 432, 215, 404, 92, "#fff", 16, st(6) + ` id="tb${i}"`) + T(312 + i * 432, 276, n, 44, mid({ id: "tx" + i })); });
  const a = put("a6", 600, 680, ltv(760, 460, T(0, -10, "Device ID", 56, mid({ w: 400 })) + T(0, 74, "a1:b2:c3:d4:e5:f6", 72, mid({ f: AC }))), s + 0.3, "left") + put("a6b", 1160, 620, numb(1, 50) + T(90, 22, "Check the ID", 72, { w: 700 }), C.f1 + 1.2, "left") + put("a6c", 1160, 780, numb(2, 50) + T(90, 22, "Restart the app", 72, { w: 700 }), C.f1 + 2.6, "left");
  let b = put("b6", 420, 690, lremote(), cut[1] + 0.2, "rise", { s: 1.5 }) + put("b6h", 420, 690 - 189, O(0, 0, 34, "none", st(12, AC)), C.f2 + 3.2) + word("b6t", 420, 1010, "Samsung: hold Power", 50, C.f2 + 3.4, mid()) + put("b6v", 1000, 650, ltv(520, 330, G("b6on", 0, 0, art("sport", 560))), cut[1] + 0.3, "rise") + put("b6p", 1600, 640, box(-130, -130, 260, 260, 40) + O(-46, 0, 18, K) + O(46, 0, 18, K), C.f2b, "rise") + word("b6q", 1600, 900, "30 seconds", 66, C.f2b + 1.2, mid({ f: AC })) + word("b6r", 1600, 970, "unplugged", 46, C.f2b + 1.3, mid({ w: 400 }));
  on((t) => { const x = C.f2 + 4.6; $("b6on").style.visibility = t > x && t < x + 1.3 ? "hidden" : "visible"; });
  const c = word("c6l", 960, 560, "Your-Name", 170, cut[2] + 0.2, mid()) + put("c6a", 545, 640, L("", "M-60 0H70", RD, 16) + T(0, 80, "capital letter?", 52, mid({ f: RD })), C.f3 + 1.0) + put("c6b", 1435, 500, R(-28, -76, 60, 150, "#FFE3DF", 8, st(6, RD)) + T(0, 220, "space at the end?", 52, mid({ f: RD })), C.f3 + 2.3) + put("c6m", 960, 840, man("mm6", "hm"), cut[2] + 0.4, "rise", { s: 0.8 });
  const d = put("d6r", 460, 720, lrouter(), cut[3] + 0.1, "left", { s: 1.5 }) + put("d6t", 1400, 640, ltv(680, 420, art("sport", 760)), cut[3] + 0.2, "right") + L("d6c", "M700 750C840 900 960 900 1060 760", AC, 18) + word("d6x", 960, 1000, "A cable beats Wi-Fi", 60, C.f4 + 1.4, mid()); draw("d6c", C.f4 + 0.9, 0.9);
  return page(6, tabs + shot("y6a", s, cut[1] + 0.25, a) + shot("y6b", cut[1], cut[2] + 0.25, b) + shot("y6c", cut[2], cut[3] + 0.25, c) + shot("y6d", cut[3], 1e6, d));
});
// ---------------------------------------------------------------- 7 app or stick
scene(7, PAP, (s) => {
  const b0 = C.p3 - 0.15, c0 = C.same - 0.15;
  const col = (x, id, t, ic, at) => put(id, x, 590, box(-400, -370, 800, 750, 24) + T(0, -280, t, 72, mid({ f: AC })) + ic, at, "rise");
  const row = (id, x, y, t, at) => put(id, x, y, L("", "M-22 0L-4 20L34 -34", GR, 16) + T(60, 18, t, 47, { w: 700 }), at, "left");
  const a = col(530, "a7", "TV app", `<g transform="translate(0 -80)">${ltv(400, 250, art("film", 460))}</g>`, s + 0.4) + col(1390, "b7", "Streaming stick", `<g transform="translate(0 -80)">${ltv(330, 210, art("sport", 380))}<g transform="translate(236 0) scale(.62) rotate(180)">${lstick()}</g></g>`, s + 0.6) + row("r7a", 220, 780, "Runs smoothly? Keep it", C.p1 + 0.3) + row("r7b", 220, 875, "One remote, no extras", C.p1 + 1.8) + row("r7c", 1080, 780, "Older TV, or no good app", C.p2 + 0.6) + row("r7d", 1080, 875, "More players to pick from", C.p2b);
  const b = word("v7s", 960, 290, "Newest Fire TV sticks:", 70, b0 + 0.3, mid()) + put("v7", 960, 490, lstick(), b0 + 0.2, "drop", { s: 2.4 }) + word("v7t", 960, 760, "Vega OS", 130, C.p3 + 2.6, mid({ f: RD })) + word("v7u", 960, 880, "only installs apps from Amazon’s store", 64, C.p3 + 4.0, mid({ w: 400 }));
  const c = put("w7", 960, 330, box(-300, -80, 600, 160, 24, SOFT) + T(0, 26, "One login", 80, mid()), c0 + 0.2, "drop") + L("w7a", "M760 410L560 560", AC, 12) + L("w7b", "M1160 410L1360 560", AC, 12) + put("w7c", 520, 740, ltv(480, 300, art("sport", 540)), c0 + 0.8, "rise") + put("w7d", 1400, 740, ltv(480, 300, G("w7s", 0, 0, art("kids", 540))), c0 + 1.0, "rise") + put("w7e", 960, 740, no(80), C.same2 + 0.5, "stamp", { d: 0.3 }) + word("w7f", 960, 1000, "1 connection = 1 screen at a time", 60, C.same2 + 1.0, mid());
  draw("w7a", c0 + 0.6, 0.5); draw("w7b", c0 + 0.8, 0.5); leave("w7s", C.same2 + 0.6);
  return page(7, shot("z7a", s, b0 + 0.25, a) + shot("z7b", b0, c0 + 0.25, b) + shot("z7c", c0, 1e6, c));
});
// ---------------------------------------------------------------- 8 back cover
scene(8, PAP, (s) => {
  const b0 = C.trial - 0.15, c0 = C.sub - 0.12;
  enter("tc8", s - 1.5, "fade", 0.3, false); leave("tc8", s + 0.1, "fade", 0.25);
  const a = put("l8", 960, 400, LOGO(150, 50), s + 0.2) + word("l8n", 960, 720, "CENLIX", 170, C.cen + 0.4, mid({ ls: 8 })) + word("l8t", 960, 830, "We sell IPTV subscriptions", 62, C.cen + 1.6, mid({ w: 400 }));
  const b = put("t8", 520, 560, ltv(700, 430, art("sport", 780)), b0 + 0.2, "left") + word("t8a", 940, 400, "24 hours free", 122, C.trial + 2.6, { w: 700, f: AC }) + word("t8b", 940, 500, "No payment needed", 70, C.trial + 4.2, { w: 400 }) + put("t8c", 1340, 720, box(-400, -100, 800, 200, 100) + `<g transform="translate(-300 0)">${chat(66)}</g>` + T(-205, 0, "Message us on WhatsApp", 45, { w: 700 }) + T(-205, 52, "Link in the description", 40, { w: 400, f: "#6A675F" }), C.wa, "rise"); ev(C.wa, "ding");
  const c = put("s8", 430, 420, O(0, 0, 158, "#fff", st(9)) + `<g transform="scale(.98)">${LOGO(150, 150)}</g>`, c0 + 0.1) + put("s8b", 430, 680, R(-190, -52, 380, 104, RD, 52) + T(0, 20, "Subscribe", 58, mid({ f: "#fff" })), c0 + 0.3) + put("x8", 1270, 490, box(-446, -256, 892, 512, 18, "#fff", 10) + clipTo(R(-440, -250, 880, 500, "#000", 12), R(-440, -250, 880, 500, "#1B1638") + T(0, -70, "XTREAM", 120, mid({ f: "#39D0FF" })) + T(0, 30, "VS", 74, mid({ f: "#fff" })) + T(0, 150, "M3U", 120, mid({ f: "#FF4F8B" }))), C.bye, "rise") + word("x8t", 1270, 185, "Next manual", 66, C.bye + 0.2, mid()) + word("x8u", 960, 960, "cenlixiptv.com", 70, C.bye + 2, mid({ f: AC })); pulse("s8b", c0 + 1.2, 0.12);
  return G("tc8", 960, 580, T(0, 0, CH[8].title, 150, mid())) + shot("v8a", s, b0 + 0.25, a) + shot("v8b", b0, c0 + 0.25, b) + shot("v8c", c0, 1e6, c);
});

// ---------------------------------------------------------------- pages turn between chapters
mount({
  font: '700 40px "Century Gothic"', sound: "page",
  over: `<g id="edge">` + R(0, 0, 26, 1080, "url(#sp)") + [250, 540, 830].map((y) => R(12, y - 44, 10, 88, "#A9A392", 5)).join("") + `</g><g id="turn"><path id="flap" fill="#F1EBDB"/><rect id="shade" x="0" y="0" width="1920" height="1080" fill="#1D1D1B"/></g><defs><linearGradient id="sp"><stop offset="0" stop-color="#1D1D1B" stop-opacity=".28"/><stop offset="1" stop-color="#1D1D1B" stop-opacity="0"/></linearGradient><clipPath id="pc"><rect id="pcr" width="1920" height="1080"/></clipPath></defs>`,
  gap(t, k, u, set) {
    // the page lifts at the right edge and folds over to the left
    const f = E.io(clamp((u - 0.03) / 0.42)), x = 1920 * (1 - f), on = u > 0.03 && f < 1;
    for (const s of scenes) $("sc" + s.k).removeAttribute("clip-path");
    $("scenes").appendChild($("sc" + k));                         // the page being turned lies on top
    if (u > 0) { if (f >= 1) set(k, null); else { $("sc" + k).setAttribute("clip-path", "url(#pc)"); $("pcr").setAttribute("width", Math.max(0, x)); } }
    $("turn").style.display = on ? "" : "none";
    if (on) { const w = Math.min(x, (1920 - x) * 0.62 + 40), lift = 60 * Math.sin(Math.PI * f); $("flap").setAttribute("d", `M${x} 0L${x - w} ${-lift}Q${x - w * 0.5} ${540} ${x - w} ${1080 + lift}L${x} 1080z`); $("shade").setAttribute("x", x); $("shade").setAttribute("width", 90); $("shade").style.opacity = 0.16 * Math.sin(Math.PI * f); }
  },
});
