// Tiny deterministic animation stage: seek(t) draws the exact picture for time t.
const W = 1920, H = 1080, C = TIMING.cues, CH = TIMING.chapters, EVENTS = [];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u;
const E = {
  lin: (u) => u, out: (u) => 1 - (1 - u) ** 3, in: (u) => u ** 3, io: (u) => (u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2),
  back: (u) => 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2,
};
const P = (t, at, dur, e = E.out) => e(clamp((t - at) / dur));
const $ = (id) => document.getElementById(id);
const base = {}, nodes = {}; let scope = null; const scopes = [];
const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;");
/** A movable group whose own origin is (x, y). */
const G = (id, x, y, inner, s = 1, r = 0) => { if (base[id]) throw new Error("duplicate id " + id); base[id] = { x, y, s, r }; return `<g id="${id}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`; };
const T = (x, y, s, size, o = {}) => `<text ${o.id ? `id="${o.id}"` : ""} x="${x}" y="${y}" font-size="${size}" font-weight="${o.w ?? 600}" text-anchor="${o.a ?? "start"}" fill="${o.f ?? "#14181F"}" style="font-stretch:${o.st ?? 100}%;letter-spacing:${o.ls ?? 0}px">${esc(s)}</text>`;
const R = (x, y, w, h, f, rx = 0, x2 = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${x2}/>`;
const O = (x, y, r, f, x2 = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`;
const L = (id, d, col, w, x2 = "") => `<path ${id ? `id="${id}"` : ""} d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x2}/>`;
let uid = 0;
const clipTo = (shape, inner) => { const i = "cp" + uid++; return `<clipPath id="${i}">${shape}</clipPath><g clip-path="url(#${i})">${inner}</g>`; };
const ev = (at, kind, p = {}) => EVENTS.push([+at.toFixed(3), kind, p]);

const on = (fn) => scope.fns.push(fn);
const node = (id) => (scope.nodes[id] ??= { id, fx: [] });
const KIN = {
  pop: (u) => ({ s: 0.4 + 0.6 * E.back(u), o: clamp(u * 3) }), rise: (u) => ({ y: 90 * (1 - E.out(u)), o: clamp(u * 2) }),
  drop: (u) => ({ y: -140 * (1 - E.back(u)), o: clamp(u * 3) }), left: (u) => ({ x: -260 * (1 - E.out(u)), o: clamp(u * 2) }),
  right: (u) => ({ x: 260 * (1 - E.out(u)), o: clamp(u * 2) }), fade: (u) => ({ o: u }), offL: (u) => ({ x: -2000 * (1 - E.out(u)) }), offR: (u) => ({ x: 2000 * (1 - E.out(u)) }),
  offD: (u) => ({ y: 1200 * (1 - E.out(u)) }), offU: (u) => ({ y: -1200 * (1 - E.out(u)) }), stamp: (u) => ({ s: 1 + 1.6 * (1 - E.in(u)), o: clamp(u * 3) }),
};
const SND = { pop: "pop", drop: "pop", stamp: "stamp", offL: "whoosh", offR: "whoosh", offD: "whoosh", offU: "whoosh" };
/** Bring a node in at time `at`. */
const enter = (id, at, k = "pop", dur = 0.5, snd = true) => { node(id).fx.push((t, s) => { const u = clamp((t - at) / dur); if (t < at) s.o = 0; else mix(s, KIN[k](u)); }); if (snd && SND[k]) ev(at, SND[k]); };
const leave = (id, at, k = "fade", dur = 0.35) => node(id).fx.push((t, s) => { if (t > at) { const u = clamp((t - at) / dur); if (u >= 1) s.o = 0; else mix(s, KIN[k](1 - u)); } });
const move = (id, at, dur, d, e = E.io) => node(id).fx.push((t, s) => { const u = P(t, at, dur, e); s.x += (d.x ?? 0) * u; s.y += (d.y ?? 0) * u; s.r += (d.r ?? 0) * u; s.s *= 1 + ((d.s ?? 1) - 1) * u; if (d.o !== undefined) s.o *= 1 + (d.o - 1) * u; });
const float = (id, a = 6, sp = 1, ph = 0) => node(id).fx.push((t, s) => { s.y += Math.sin(t * sp * 1.7 + ph) * a; });
const pulse = (id, at, amt = 0.12, dur = 0.5) => node(id).fx.push((t, s) => { const u = clamp((t - at) / dur); s.s *= 1 + amt * Math.sin(Math.PI * u); });
const mix = (s, m) => { s.x += m.x ?? 0; s.y += m.y ?? 0; s.r += m.r ?? 0; s.s *= m.s ?? 1; s.o *= m.o ?? 1; };
/** Draw a line on, or take it away again. */
const draw = (id, at, dur = 0.8, e = E.io) => on((t) => { const p = $(id); p.setAttribute("pathLength", 1); p.style.strokeDasharray = "1 1.1"; const u = P(t, at, dur, e); p.style.strokeDashoffset = 1 - u; p.style.visibility = u <= 0.001 ? "hidden" : "visible"; });
const type = (id, at, cps = 22) => { const el = () => $(id); let full; on((t) => { full ??= el().textContent; el().textContent = full.slice(0, Math.max(0, Math.floor((t - at) * cps))) || "\u200b"; }); };
const show = (id, from, to = 1e9) => on((t) => { $(id).style.display = t >= from && t < to ? "" : "none"; });
function apply(sc, t) {
  for (const n of Object.values(sc.nodes)) {
    const b = base[n.id]; if (!b) throw new Error("no node " + n.id);
    const s = { ...b, o: 1 }; for (const f of n.fx) f(t, s);
    const el = (n.el ??= $(n.id)); el.setAttribute("transform", `translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) rotate(${s.r.toFixed(2)}) scale(${Math.max(0.0001, s.s).toFixed(4)})`);
    el.style.opacity = clamp(s.o); el.style.visibility = s.o <= 0.001 ? "hidden" : "visible";
  }
  for (const f of sc.fns) f(t);
}
