// Shared by long videos 2-5: scenes, quick helpers, and a stage that each video's world plugs its own transition into.
const line = (k, i) => CH[k].starts[i];
const LAST = CH.length - 1;
const scenes = [];
function scene(k, bg, build) { scope = { k, nodes: {}, fns: [] }; const html = (bg ? R(-60, -60, W + 120, H + 120, bg) : "") + build(CH[k].start, CH[k].end); scenes.push({ ...scope, html }); }
/** One picture inside a chapter; the next one fades in over it. */
function shot(id, from, to, inner, kin = "fade") { const h = G(id, 0, 0, inner); show(id, from - 0.02, to + 0.02); if (kin) { enter(id, from, kin, kin === "fade" ? 0.3 : 0.55, false); leave(id, to - 0.25, "fade", 0.25); } return h; }
/** Group that comes in at `at` and, with o.out, leaves again. */
const put = (id, x, y, inner, at, kin = "pop", o = {}) => { enter(id, at, kin, o.d ?? 0.5, o.snd ?? true); if (o.out) leave(id, o.out); return G(id, x, y, inner, o.s ?? 1, o.r ?? 0); };
const word = (id, x, y, s, size, at, o = {}) => put(id, x, y, T(0, 0, s, size, o), at, o.kin ?? "rise", o);
const mid = (o = {}) => ({ a: "middle", w: 700, ...o });
const LOGO = (r = 150, round = 60) => `<image href="../../../../public/logo.png" x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" clip-path="inset(0 round ${round}px)"/>`;
const between = (id, a, b) => show(id, a, b);
/** Spin the inside of a spinner. */
const spinOn = (id, sp = 330) => on((t) => { const e = $(id).firstElementChild?.nextElementSibling; if (e) e.setAttribute("transform", `rotate(${(t * sp) % 360})`); });

/** Put it all on stage. world: { under, over, gap(t, k, u, set), inside(t, k) }. u runs 0..1 through the pause after chapter k. */
function mount(world) {
  const html = scenes.map((s) => `<g id="sc${s.k}"><g id="fit${s.k}">${s.html}</g></g>`).join("");
  $("stage").innerHTML = (world.under ?? "") + `<g id="scenes">${html}</g>` + (world.over ?? "");
  const seen = new Set(); document.querySelectorAll("[id]").forEach((e) => { if (seen.has(e.id)) throw new Error("duplicate id " + e.id); seen.add(e.id); });
  for (let k = 1; k <= LAST; k++) ev(CH[k - 1].end + 0.15, world.sound ?? "travel");
  EVENTS.push([0, "chapters", CH.map((c) => [c.start, c.end])]);
  const movers = scenes.flatMap((sc) => [...$("sc" + sc.k).querySelectorAll(".mv")].map((el, i) => ({ el, sc: sc.k, m: el.dataset.m, i: +(el.dataset.i ?? 0), ph: Math.floor(i / 7) * 0.9 })));
  window.seek = (t) => {
    const k = CH.findIndex((c, i) => i === LAST || t < CH[i + 1].start), a = CH[k].end + 0.12, b = (CH[k + 1]?.start ?? 1e9) + 0.02;
    const u = k < LAST && t > a ? clamp((t - a) / (b - a)) : 0;
    const vis = { [k]: "" }; if (u > 0) vis[k + 1] = "";
    const set = (i, tr) => { vis[i] = tr; };           // null hides a chapter
    world.gap?.(t, k, u, set);
    // slow drift, so no shot is ever frozen
    const s0 = CH[k].start, calm = clamp((t - s0) / 1.5) * clamp((a - t) / 0.8), w = (t - s0) * 0.42, D = world.drift ?? 1;
    const g = calm * D * (0.010 + 0.007 * Math.sin(w - 1.57)), sx = Math.sin(w * 0.73) * 860 * g, sy = Math.cos(w * 0.61) * 480 * g;
    for (const sc of scenes) {
      const v = vis[sc.k], el = $("sc" + sc.k);
      if (v === undefined || v === null) { el.style.display = "none"; continue; }
      el.style.display = ""; el.setAttribute("transform", v);
      $("fit" + sc.k).setAttribute("transform", sc.k === k && calm > 0 ? `translate(${960 - sx} ${540 - sy}) scale(${1 + g}) translate(-960 -540)` : "");
      apply(sc, t);
    }
    for (const e of movers) if (vis[e.sc] !== undefined && vis[e.sc] !== null) e.el.setAttribute("transform", MOTION[e.m](t + e.ph, e.i));
    world.inside?.(t, k, u);
  };
  document.fonts.load(world.font ?? '600 40px "Bahnschrift"').finally(() => { seek(0); window.READY = true; });
}
