// Render a scene page to video or stills with a private headless browser (no extra packages).
// node render.mjs video  <page.html> <timing.json> <out.mp4> <ffmpeg> [workers] [from] [to]
// node render.mjs stills <page.html> <outDir> t1,t2,...      node render.mjs events <page.html> <out.json>
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { pathToFileURL } from "node:url";

const FPS = 30;
const BROWSER = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe"].find(existsSync);

const running = new Set();
process.on("exit", () => { for (const p of running) p.kill(); });   // never leave a browser behind after an error

async function open(page, w = 1920, h = 1080) {
  const dir = mkdtempSync(join(tmpdir(), "cenlix-render-"));
  const proc = spawn(BROWSER, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--no-first-run", "--hide-scrollbars",
    "--force-device-scale-factor=1", "--allow-file-access-from-files", "--force-color-profile=srgb", "--mute-audio", "--disable-extensions", "--disable-sync", "--disable-background-networking", "--disable-component-update", "--disable-default-apps", "--renderer-process-limit=1", "--disable-features=Translate,msEdgeSidebarV2,msStartupBoost,OptimizationHints,MediaRouter", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  running.add(proc);
  const port = await new Promise((ok, no) => {
    let s = "";
    proc.stderr.on("data", (d) => { s += d; const m = s.match(/ws:\/\/127\.0\.0\.1:(\d+)/); if (m) ok(m[1]); });
    setTimeout(() => no(new Error("browser did not start")), 20000).unref();
  });
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
  await new Promise((ok) => (ws.onopen = ok));
  let id = 0; const wait = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) { const [ok, no] = wait.get(d.id); wait.delete(d.id); d.error ? no(new Error(d.error.message)) : ok(d.result); } };
  const send = (method, params = {}) => new Promise((ok, no) => { wait.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params })); });
  const evalJs = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: pathToFileURL(resolve(page)).href });
  for (let i = 0; i < 100; i++) {
    await new Promise((r) => setTimeout(r, 100));
    const s = await evalJs("window.ERR||(window.READY===true?'ok':'')").catch(() => "");
    if (s === "ok") break;
    if (s) throw new Error(s);
    if (i === 99) throw new Error("page never became ready");
  }
  const shot = async (t, format = "jpeg") => {
    await evalJs(`seek(${t})`);
    const r = await send("Page.captureScreenshot", { format, ...(format === "jpeg" ? { quality: 95 } : {}), optimizeForSpeed: true });
    return Buffer.from(r.data, "base64");
  };
  const close = async () => { await Promise.race([send("Browser.close").catch(() => {}), new Promise((r) => setTimeout(r, 1500))]); ws.close(); await new Promise((r) => setTimeout(r, 500)); proc.kill(); try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} };
  return { shot, evalJs, close };
}

const [mode, page, ...a] = process.argv.slice(2);
if (mode === "stills") {
  const [outDir, list, size] = a; mkdirSync(outDir, { recursive: true });
  const ts = list.split(",").map(Number), n = Math.min(4, ts.length);
  await Promise.all([...Array(n)].map(async (_, k) => {
    const b = await open(page, ...(size ? size.split("x").map(Number) : []));
    for (let i = k; i < ts.length; i += n) writeFileSync(join(outDir, `f_${ts[i].toFixed(2).padStart(7, "0")}.jpg`), await b.shot(ts[i]));
    await b.close();
  }));
} else if (mode === "speed") {
  // node render.mjs speed <page.html> t1,t2,...   milliseconds per frame, drawing and capture
  const b = await open(page);
  for (const t of a[0].split(",").map(Number)) { await b.shot(t); const t0 = Date.now(); let d = 0; for (let i = 1; i <= 15; i++) { const q = Date.now(); await b.evalJs(`seek(${t + i / 30})`); d += Date.now() - q; await b.shot(t + i / 30); } console.log(t, "draw", Math.round(d / 15), "ms, frame", Math.round((Date.now() - t0 - d) / 15), "ms"); }
  await b.close();
} else if (mode === "lint") {
  // node render.mjs lint <page.html> [step]   words that leave the screen, or that overlap each other, checked through the whole video
  const b = await open(page);
  console.log(await b.evalJs(`(() => { const bad = new Map(), M = 24, texts = [...document.querySelectorAll("text")];
    const seen = (e) => { for (let n = e, o = 1; n && n.id !== "stage"; n = n.parentNode) { const s = n.style; if (s.display === "none" || s.visibility === "hidden") return 0; o *= s.opacity === "" ? 1 : +s.opacity; if (o < 0.6) return 0; } return 1; };
    const add = (k, t) => { const v = bad.get(k); if (v) { v[1] = t; v[2]++; } else bad.set(k, [t, t, 1]); };
    for (let t = 0; t < TIMING.duration; t += ${a[0] ?? 0.5}) { if (CH.some((c, i) => i < CH.length - 1 && t > c.end + 0.05 && t < CH[i + 1].start)) continue; seek(t); const vis = [];
      for (const e of texts) { if (!e.textContent.trim() || !seen(e) || e.closest("[data-free]")) continue; const r = e.getBoundingClientRect(); if (r.width < 2) continue; if (r.right < 0 || r.left > 1920 || r.bottom < 0 || r.top > 1080) continue;
        if (!e.closest("[clip-path]") && (r.left < M || r.right > 1920 - M || r.top < -10 || r.bottom > 1080 + 6)) add("EDGE  " + e.textContent, t); const h = r.height; vis.push([e, r.left + 4, r.right - 4, r.top + h * 0.25, r.bottom - h * 0.25]); }
      for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) { const p = vis[i], q = vis[j]; if (p[1] < q[2] && q[1] < p[2] && p[3] < q[4] && q[3] < p[4]) add("OVER  " + p[0].textContent + "  ><  " + q[0].textContent, t); } }
    return [...bad].filter(([, v]) => v[2] > 1).map(([k, v]) => v[0].toFixed(1) + "-" + v[1].toFixed(1) + "  " + k).join("\\n") || "no text problems"; })()`));
  await b.close();
} else if (mode === "events") {
  const b = await open(page); writeFileSync(a[0], await b.evalJs("JSON.stringify(EVENTS)")); await b.close();
} else if (mode === "video") {
  const [timing, out, ffmpeg, workers = "6", from = "0", to] = a;
  const f0 = Math.round(+from * FPS), f1 = Math.round((to ? +to : JSON.parse(readFileSync(timing)).duration) * FPS), n = +workers;
  // many short parts, taken from a queue, so slow stretches don't leave workers idle
  const size = Math.ceil((f1 - f0) / (n * 4)), parts = [];
  for (let s = f0; s < f1; s += size) parts.push([s, Math.min(f1, s + size), join(dirname(out), `part_${String(parts.length).padStart(3, "0")}.mp4`)]);
  let next = 0, done = 0; const t0 = Date.now();
  await Promise.all([...Array(n)].map(async () => {
    const b = await open(page);
    while (next < parts.length) {
      const [s, e, file] = parts[next++];
      const ff = spawn(ffmpeg, ["-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", String(FPS), "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
        "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-threads", "2", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", file], { stdio: ["pipe", "inherit", "inherit"] });
      const end = new Promise((ok, no) => ff.on("close", (c) => (c ? no(new Error("ffmpeg " + c)) : ok())));
      for (let f = s; f < e; f++) { if (!ff.stdin.write(await b.shot(f / FPS))) await new Promise((r) => ff.stdin.once("drain", r)); done++; }
      ff.stdin.end(); await end;
      console.log(`${done}/${f1 - f0} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    await b.close();
  }));
  const list = join(dirname(out), "parts.txt");
  writeFileSync(list, parts.map((p) => `file '${resolve(p[2]).replaceAll("\\", "/")}'`).join("\n"));
  await new Promise((ok, no) => spawn(ffmpeg, ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", out], { stdio: "inherit" }).on("close", (c) => (c ? no(new Error("concat " + c)) : ok())));
  for (const p of parts) rmSync(p[2]); rmSync(list);
}
process.exit(0);
