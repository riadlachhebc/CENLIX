import React from "react";
import {
  W,
  PANEL,
  SCREEN,
  MUTED,
  Tv,
  Play,
  Txt,
  Card,
  Arrow,
  Num,
  Tick,
  Cross,
  Phone,
  Laptop,
  type FigureArt,
} from "./figureKit";
import { STREAM_QUALITIES, HEADROOM_PERCENT, requiredMbps } from "@/lib/speedFigures";
import { getSubscriptionPrice } from "@/lib/pricingData";

/** Figures for: internet speed, connections, troubleshooting, Samsung & LG. */

const mbps = (id: (typeof STREAM_QUALITIES)[number]["id"]) => STREAM_QUALITIES.find((q) => q.id === id)!.mbps;

/** Wi-Fi arcs centred at (cx, cy). */
function Wifi({ cx, cy, color, scale = 1, fade = false }: { cx: number; cy: number; color: string; scale?: number; fade?: boolean }) {
  return (
    <g>
      {[30, 20, 10].map((r, i) => (
        <path
          key={r}
          d={`M ${cx - r * scale * 0.9} ${cy - r * scale * 0.45} A ${r * scale} ${r * scale} 0 0 1 ${cx + r * scale * 0.9} ${cy - r * scale * 0.45}`}
          fill="none"
          stroke={color}
          strokeWidth={5}
          strokeLinecap="round"
          opacity={fade ? 0.25 + i * 0.3 : 1}
        />
      ))}
      <circle cx={cx} cy={cy - 2} r={4} fill={color} />
    </g>
  );
}

function Server({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={x} y={y + i * 22} width={64} height={18} rx={4} fill={PANEL} stroke={W} strokeWidth={2} />
          <circle cx={x + 10} cy={y + 9 + i * 22} r={3} fill={i === 0 ? color : MUTED} />
          <rect x={x + 22} y={y + 7 + i * 22} width={32} height={4} rx={2} fill={MUTED} />
        </g>
      ))}
    </g>
  );
}

function Router({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <line x1={x + 16} y1={y} x2={x + 8} y2={y - 22} stroke={W} strokeWidth={4} strokeLinecap="round" />
      <line x1={x + 74} y1={y} x2={x + 82} y2={y - 22} stroke={W} strokeWidth={4} strokeLinecap="round" />
      <rect x={x} y={y} width={90} height={28} rx={8} fill={PANEL} stroke={W} strokeWidth={2.5} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 18 + i * 14} cy={y + 14} r={3.5} fill={color} />
      ))}
    </g>
  );
}

export const FIGURES_B: Record<string, FigureArt> = {
  /* ---------- Internet speed ---------- */
  "speed-per-stream": (a, b) => {
    const max = Math.max(...STREAM_QUALITIES.map((q) => q.mbps));
    return (
      <>
        <Txt x={30} y={40} size={20} anchor="start" font="d" spacing={1}>
          DOWNLOAD SPEED PER STREAM
        </Txt>
        {STREAM_QUALITIES.map((q, i) => {
          const y = 70 + i * 72;
          const w = (q.mbps / max) * 280;
          return (
            <g key={q.id}>
              <Txt x={30} y={y + 28} size={17} anchor="start">
                {q.label}
              </Txt>
              <rect x={190} y={y + 6} width={290} height={34} rx={17} fill={SCREEN} />
              <rect x={190} y={y + 6} width={Math.max(w, 40)} height={34} rx={17} fill={i === 2 ? b : a} />
              <Txt x={Math.max(w, 40) + 202} y={y + 30} size={18} anchor="start" font="d">
                {`${q.mbps} MBPS`}
              </Txt>
            </g>
          );
        })}
        <Txt x={30} y={296} size={13} anchor="start" opacity={0.75}>
          Planning figures based on the FCC Broadband Speed Guide
        </Txt>
      </>
    );
  },

  "speed-household": (a, b) => {
    const r = requiredMbps({ hd: 0, fhd: 2, uhd: 1 }, true);
    const fhd = mbps("fhd");
    const uhd = mbps("uhd");
    const items = [
      { label: "FULL HD", v: fhd, c: a },
      { label: "FULL HD", v: fhd, c: a },
      { label: "4K", v: uhd, c: b },
    ];
    return (
      <>
        {items.map((it, i) => {
          const x = 24 + i * 128;
          return (
            <g key={i}>
              <Tv x={x} y={56} w={100} h={64}>
                <Play cx={x + 50} cy={88} r={13} fill={it.c} />
              </Tv>
              <Txt x={x + 50} y={162} size={15} opacity={0.8}>
                {it.label}
              </Txt>
              <Txt x={x + 50} y={190} size={22} font="d" fill={it.c}>
                {`${it.v}`}
              </Txt>
              {i < 2 && (
                <Txt x={x + 114} y={98} size={30} font="d" opacity={0.7}>
                  +
                </Txt>
              )}
            </g>
          );
        })}
        <Txt x={410} y={98} size={30} font="d" opacity={0.7}>
          =
        </Txt>
        <Card x={432} y={46} w={146} h={110} stroke={a} />
        <Txt x={505} y={102} size={38} font="d">
          {`${r.base}`}
        </Txt>
        <Txt x={505} y={130} size={14} opacity={0.8}>
          MBPS
        </Txt>
        <Card x={24} y={222} w={554} h={70} fill={SCREEN} stroke={MUTED} sw={1.5} />
        <Txt x={300} y={252} size={16}>
          {`With a ${HEADROOM_PERCENT}% margin for other internet use: about ${r.total} Mbps`}
        </Txt>
        <Txt x={300} y={276} size={13} opacity={0.75}>
          Example: two Full HD TVs and one 4K TV playing at the same time
        </Txt>
      </>
    );
  },

  "speed-where-test": (a, b) => (
    <>
      <Router x={40} y={150} color={a} />
      <Wifi cx={85} cy={118} color={a} />
      <rect x={290} y={40} width={16} height={240} rx={4} fill={SCREEN} stroke={MUTED} strokeWidth={1.5} />
      <Txt x={298} y={300} size={12} opacity={0.7}>
        WALLS AND FLOORS
      </Txt>
      <Wifi cx={360} cy={130} color={a} scale={0.7} fade />
      <Tv x={420} y={110} w={150} h={88}>
        <Play cx={495} cy={154} r={16} fill={b} />
      </Tv>

      <Txt x={85} y={226} size={14} opacity={0.8}>
        AT THE ROUTER
      </Txt>
      <rect x={30} y={240} width={110} height={14} rx={7} fill={a} />
      <Txt x={85} y={278} size={13} opacity={0.75}>
        Close to your plan speed
      </Txt>

      <Txt x={495} y={240} size={14} fill={b}>
        AT THE TV: TEST HERE
      </Txt>
      <rect x={440} y={254} width={110} height={14} rx={7} fill={SCREEN} />
      <rect x={440} y={254} width={52} height={14} rx={7} fill={b} />
      <Txt x={495} y={292} size={13} opacity={0.75}>
        Often much lower over Wi-Fi
      </Txt>
    </>
  ),

  /* ---------- Simultaneous connections ---------- */
  "conn-one-stream": (a, b) => {
    const devices = [
      { kind: "tv", x: 30, playing: true },
      { kind: "tv", x: 150, playing: true },
      { kind: "phone", x: 290, playing: false },
      { kind: "laptop", x: 370, playing: false },
      { kind: "phone", x: 510, playing: false },
    ];
    return (
      <>
        {devices.map((d, i) => (
          <g key={i} opacity={d.playing ? 1 : 0.45}>
            {d.kind === "tv" && (
              <Tv x={d.x} y={70} w={104} h={66}>
                {d.playing && <Play cx={d.x + 52} cy={103} r={14} fill={i === 0 ? a : b} />}
              </Tv>
            )}
            {d.kind === "phone" && (
              <Phone x={d.x} y={64} w={44} h={80}>
                {d.playing && <Play cx={d.x + 22} cy={104} r={11} fill={a} />}
              </Phone>
            )}
            {d.kind === "laptop" && <Laptop x={d.x + 10} y={74} w={100} h={60} />}
            <Txt x={d.kind === "laptop" ? d.x + 60 : d.kind === "tv" ? d.x + 52 : d.x + 22} y={182} size={14} fill={d.playing ? (i === 0 ? a : b) : W}>
              {d.playing ? "PLAYING" : "IDLE"}
            </Txt>
          </g>
        ))}
        <Card x={60} y={216} w={480} h={74} fill={SCREEN} stroke={a} />
        <Txt x={300} y={248} size={20} font="d" spacing={1}>
          5 DEVICES SET UP · 2 PLAYING
        </Txt>
        <Txt x={300} y={274} size={15} fill={a}>
          = 2 CONNECTIONS IN USE
        </Txt>
      </>
    );
  },

  "conn-over-limit": (a, b) => {
    const x0 = 150;
    const x1 = 570;
    const t = (h: number) => x0 + ((h - 19) / 2) * (x1 - x0); // 7 PM to 9 PM
    const rows = [
      { label: "LIVING ROOM TV", start: 19, end: 20.25, c: a, stopped: true },
      { label: "BEDROOM TV", start: 19.5, end: 21, c: b, stopped: false },
      { label: "PHONE", start: 20.25, end: 21, c: a, stopped: false },
    ];
    return (
      <>
        <Txt x={30} y={36} size={18} anchor="start" font="d" spacing={1}>
          PLAN WITH 2 CONNECTIONS
        </Txt>
        {[19, 19.5, 20, 20.5, 21].map((h) => (
          <g key={h}>
            <line x1={t(h)} y1={56} x2={t(h)} y2={236} stroke={MUTED} strokeWidth={1} strokeDasharray="3 5" />
            <Txt x={t(h)} y={256} size={13} opacity={0.75}>
              {`${Math.floor(h) - 12}:${h % 1 ? "30" : "00"} PM`}
            </Txt>
          </g>
        ))}
        {rows.map((r, i) => {
          const y = 70 + i * 56;
          return (
            <g key={r.label}>
              <Txt x={30} y={y + 24} size={15} anchor="start">
                {r.label}
              </Txt>
              <rect x={t(r.start)} y={y + 4} width={t(r.end) - t(r.start)} height={28} rx={14} fill={r.c} />
              {r.stopped && (
                <g>
                  <circle cx={t(r.end)} cy={y + 18} r={14} fill="#FF4A27" stroke="#141414" strokeWidth={3} />
                  <Cross cx={t(r.end)} cy={y + 18} color="#101010" s={5} width={3} />
                </g>
              )}
            </g>
          );
        })}
        <line x1={t(20.25)} y1={56} x2={t(20.25)} y2={236} stroke="#FF4A27" strokeWidth={2.5} />
        <Txt x={300} y={292} size={15}>
          A 3rd screen starts at 8:15 PM, so the oldest stream stops
        </Txt>
      </>
    );
  },

  "conn-price": (a, b) => {
    const data = ([1, 2, 3, 4] as const).map((n) => ({ n, p: getSubscriptionPrice(3, n) }));
    const max = Math.max(...data.map((d) => d.p.price ?? 0));
    return (
      <>
        <Txt x={30} y={36} size={18} anchor="start" font="d" spacing={1}>
          3-MONTH PRICE BY CONNECTIONS
        </Txt>
        {data.map((d, i) => {
          const h = ((d.p.price ?? 0) / max) * 170;
          const x = 70 + i * 130;
          return (
            <g key={d.n}>
              <rect x={x} y={236 - h} width={80} height={h} rx={10} fill={i % 2 ? b : a} />
              <Txt x={x + 40} y={226 - h} size={18} font="d">
                {d.p.priceFormatted}
              </Txt>
              <Txt x={x + 40} y={260} size={15}>
                {`${d.n} ${d.n === 1 ? "SCREEN" : "SCREENS"}`}
              </Txt>
              <Txt x={x + 40} y={282} size={13} opacity={0.75}>
                {d.p.price ? `$${(d.p.price / d.n).toFixed(2)} each` : ""}
              </Txt>
            </g>
          );
        })}
      </>
    );
  },

  /* ---------- Troubleshooting ---------- */
  "trouble-buffer": (a, b) => {
    const row = (y: number, ok: boolean) => {
      const color = ok ? a : "#FF4A27";
      const fill = ok ? 0.85 : 0.15;
      return (
        <g>
          <Txt x={30} y={y + 4} size={15} anchor="start" fill={color}>
            {ok ? "VIDEO ARRIVES FASTER THAN IT PLAYS" : "VIDEO ARRIVES SLOWER THAN IT PLAYS"}
          </Txt>
          <Server x={30} y={y + 22} color={color} />
          <Arrow x1={104} y1={y + 55} x2={ok ? 196 : 150} y2={y + 55} color={color} width={ok ? 6 : 3} />
          <Txt x={150} y={y + 44} size={12} opacity={0.8}>
            {ok ? "FAST" : "SLOW"}
          </Txt>
          <rect x={206} y={y + 30} width={190} height={50} rx={10} fill={SCREEN} stroke={W} strokeWidth={2} />
          <rect x={212} y={y + 36} width={178 * fill} height={38} rx={7} fill={color} opacity={0.85} />
          <Txt x={301} y={y + 100} size={12} opacity={0.8}>
            {ok ? "BUFFER STAYS FULL" : "BUFFER RUNS EMPTY"}
          </Txt>
          <Arrow x1={404} y1={y + 55} x2={448} y2={y + 55} color={MUTED} />
          <Tv x={458} y={y + 22} w={110} h={66}>
            {ok ? (
              <Play cx={513} cy={y + 55} r={15} fill={b} />
            ) : (
              <circle cx={513} cy={y + 55} r={14} fill="none" stroke={W} strokeWidth={4} strokeDasharray="22 12" />
            )}
          </Tv>
        </g>
      );
    };
    return (
      <>
        {row(30, true)}
        <line x1={30} y1={160} x2={570} y2={160} stroke={MUTED} strokeWidth={1.2} strokeDasharray="5 6" />
        {row(180, false)}
      </>
    );
  },

  "trouble-restart": (a, b) => {
    const steps = [
      { t: "ROUTER", s: "Wait for a steady light" },
      { t: "DEVICE", s: "Unplug for a minute" },
      { t: "PLAYER APP", s: "Close it fully, reopen" },
      { t: "REFRESH", s: "Playlist and guide" },
    ];
    return (
      <>
        <Txt x={300} y={40} size={20} font="d" spacing={1}>
          RESTART IN THIS ORDER
        </Txt>
        {steps.map((s, i) => {
          const x = 22 + i * 146;
          return (
            <g key={s.t}>
              <Card x={x} y={74} w={126} h={180} stroke={i === 0 ? a : W} />
              <Num cx={x + 63} cy={74} n={i + 1} fill={i % 2 ? b : a} r={16} />
              {i === 0 && <Router x={x + 18} y={144} color={a} />}
              {i === 1 && (
                <Tv x={x + 23} y={112} w={80} h={50}>
                  <circle cx={x + 63} cy={137} r={10} fill="none" stroke={b} strokeWidth={3} />
                  <line x1={x + 63} y1={124} x2={x + 63} y2={135} stroke={b} strokeWidth={3} strokeLinecap="round" />
                </Tv>
              )}
              {i === 2 && (
                <g>
                  <rect x={x + 38} y={110} width={50} height={50} rx={12} fill={a} />
                  <Play cx={x + 63} cy={135} r={13} fill="#101010" />
                </g>
              )}
              {i === 3 && (
                <g>
                  <path d={`M ${x + 85} ${130} a 22 22 0 1 1 -8 -17`} fill="none" stroke={b} strokeWidth={5} strokeLinecap="round" />
                  <path d={`M ${x + 72} ${106} l 10 6 l -9 7 Z`} fill={b} />
                </g>
              )}
              <Txt x={x + 63} y={202} size={17} font="d" spacing={1}>
                {s.t}
              </Txt>
              <Txt x={x + 63} y={228} size={12} opacity={0.8}>
                {s.s}
              </Txt>
              {i < 3 && <Arrow x1={x + 128} y1={164} x2={x + 144} y2={164} color={MUTED} width={2.5} />}
            </g>
          );
        })}
      </>
    );
  },

  "trouble-isolate": (a, b) => {
    const cols = [
      { t: "ONE CHANNEL", cause: "That channel's stream", fix: "Retry later, tell support" },
      { t: "ONE DEVICE", cause: "The device or app", fix: "Restart, clear cache, update" },
      { t: "EVERY DEVICE", cause: "Your home network", fix: "Router, speed test, Ethernet" },
    ];
    return (
      <>
        {cols.map((c, i) => {
          const x = 24 + i * 190;
          const color = i === 1 ? b : a;
          return (
            <g key={c.t}>
              <Card x={x} y={30} w={172} h={262} stroke={color} />
              {i === 0 && (
                <g>
                  {[0, 1, 2].map((r) => (
                    <g key={r}>
                      <rect x={x + 26} y={60 + r * 22} width={120} height={16} rx={4} fill={r === 1 ? "#FF4A27" : SCREEN} opacity={r === 1 ? 0.9 : 1} />
                    </g>
                  ))}
                </g>
              )}
              {i === 1 && (
                <g>
                  <Phone x={x + 26} y={56} w={34} h={62} />
                  <Tv x={x + 72} y={60} w={74} h={46}>
                    <Cross cx={x + 109} cy={83} color="#FF4A27" s={8} />
                  </Tv>
                </g>
              )}
              {i === 2 && (
                <g>
                  <path d={`M ${x + 86} 52 L ${x + 140} 92 L ${x + 132} 92 L ${x + 132} 126 L ${x + 40} 126 L ${x + 40} 92 L ${x + 32} 92 Z`} fill={PANEL} stroke={W} strokeWidth={2.5} strokeLinejoin="round" />
                  <Wifi cx={x + 86} cy={112} color="#FF4A27" scale={0.6} />
                </g>
              )}
              <Txt x={x + 86} y={170} size={18} font="d" spacing={1} fill={color}>
                {c.t}
              </Txt>
              <Txt x={x + 86} y={204} size={12} opacity={0.7}>
                LIKELY CAUSE
              </Txt>
              <Txt x={x + 86} y={224} size={14}>
                {c.cause}
              </Txt>
              <Txt x={x + 86} y={254} size={12} opacity={0.7}>
                TRY
              </Txt>
              <Txt x={x + 86} y={274} size={14}>
                {c.fix}
              </Txt>
            </g>
          );
        })}
      </>
    );
  },

  /* ---------- Samsung & LG ---------- */
  "tv-activation-flow": (a, b) => {
    const steps = [
      { t: "TV APP", s: "Shows a device ID" },
      { t: "WEBSITE", s: "Enter ID on your phone" },
      { t: "PLAYLIST", s: "Add your login" },
      { t: "RESTART", s: "Channels load on TV" },
    ];
    return (
      <>
        {steps.map((s, i) => {
          const x = 22 + i * 146;
          return (
            <g key={s.t}>
              <Card x={x} y={50} w={126} h={210} stroke={i === 2 ? a : W} />
              <Num cx={x + 63} cy={50} n={i + 1} fill={i % 2 ? b : a} r={16} />
              {(i === 0 || i === 3) && (
                <Tv x={x + 18} y={86} w={90} h={58}>
                  {i === 0 ? (
                    <g>
                      <rect x={x + 30} y={104} width={66} height={14} rx={3} fill={a} />
                      <rect x={x + 30} y={122} width={44} height={8} rx={3} fill={MUTED} />
                    </g>
                  ) : (
                    <Play cx={x + 63} cy={115} r={14} fill={b} />
                  )}
                </Tv>
              )}
              {(i === 1 || i === 2) && (
                <Phone x={x + 41} y={78} w={44} h={82}>
                  {i === 1 ? (
                    <g>
                      <rect x={x + 49} y={92} width={28} height={6} rx={3} fill={b} />
                      <rect x={x + 49} y={104} width={28} height={10} rx={3} fill={SCREEN} stroke={MUTED} strokeWidth={1} />
                    </g>
                  ) : (
                    <g>
                      <rect x={x + 49} y={92} width={28} height={10} rx={3} fill={SCREEN} stroke={a} strokeWidth={1.5} />
                      <rect x={x + 49} y={108} width={28} height={10} rx={3} fill={SCREEN} stroke={MUTED} strokeWidth={1} />
                      <rect x={x + 49} y={126} width={28} height={8} rx={4} fill={a} />
                    </g>
                  )}
                </Phone>
              )}
              <Txt x={x + 63} y={200} size={18} font="d" spacing={1}>
                {s.t}
              </Txt>
              <Txt x={x + 63} y={228} size={12} opacity={0.8}>
                {s.s}
              </Txt>
              {i < 3 && <Arrow x1={x + 128} y1={155} x2={x + 144} y2={155} color={MUTED} width={2.5} />}
            </g>
          );
        })}
        <Txt x={300} y={296} size={13} opacity={0.75}>
          Type the website exactly as shown on your TV, rather than searching for it
        </Txt>
      </>
    );
  },

  "tv-os": (a, b) => {
    const cols = [
      { brand: "SAMSUNG", os: "Tizen", store: "Samsung Apps", android: false },
      { brand: "LG", os: "webOS", store: "LG Content Store", android: false },
      { brand: "ANDROID / GOOGLE TV", os: "Android", store: "Google Play", android: true },
    ];
    return (
      <>
        {cols.map((c, i) => {
          const x = 24 + i * 190;
          const color = c.android ? a : b;
          return (
            <g key={c.brand}>
              <Card x={x} y={30} w={172} h={262} stroke={color} />
              <Tv x={x + 36} y={52} w={100} h={60}>
                <rect x={x + 48} y={66} width={34} height={14} rx={3} fill={color} />
                <rect x={x + 88} y={66} width={34} height={14} rx={3} fill={SCREEN} stroke={MUTED} strokeWidth={1} />
                <rect x={x + 48} y={84} width={34} height={14} rx={3} fill={SCREEN} stroke={MUTED} strokeWidth={1} />
                <rect x={x + 88} y={84} width={34} height={14} rx={3} fill={color} opacity={0.6} />
              </Tv>
              <Txt x={x + 86} y={156} size={c.brand.length > 10 ? 15 : 19} font="d" spacing={1}>
                {c.brand}
              </Txt>
              <Txt x={x + 86} y={180} size={14} opacity={0.85}>
                {`Runs ${c.os}`}
              </Txt>
              <Txt x={x + 86} y={202} size={14} opacity={0.85}>
                {`Apps from ${c.store}`}
              </Txt>
              <Txt x={x + 86} y={238} size={12} opacity={0.7}>
                ANDROID PLAYERS (TIVIMATE)
              </Txt>
              <circle cx={x + 86} cy={264} r={15} fill={c.android ? a : "#FF4A27"} />
              {c.android ? (
                <Tick cx={x + 84} cy={265} color="#101010" s={7} width={3} />
              ) : (
                <Cross cx={x + 86} cy={264} color="#101010" s={5.5} width={3} />
              )}
            </g>
          );
        })}
      </>
    );
  },

  "tv-stick-upgrade": (a, b) => (
    <>
      <Tv x={30} y={50} w={260} h={160}>
        <Play cx={160} cy={130} r={26} fill={a} />
      </Tv>
      <rect x={292} y={150} width={10} height={36} rx={2} fill={MUTED} />
      <Txt x={330} y={204} size={12} opacity={0.75}>
        SPARE HDMI PORT
      </Txt>
      <rect x={300} y={160} width={66} height={18} rx={6} fill={b} />
      <circle cx={354} cy={169} r={3} fill="#101010" />
      {["More player choices", "Ethernet adapter option", "Easy to move between TVs"].map((t, i) => (
        <g key={t}>
          <circle cx={404} cy={78 + i * 56} r={15} fill={i === 1 ? b : a} />
          <Tick cx={402} cy={79 + i * 56} color="#101010" s={7} width={3} />
          <Txt x={428} y={84 + i * 56} size={15} anchor="start">
            {t}
          </Txt>
        </g>
      ))}
      <Txt x={300} y={292} size={13} opacity={0.75}>
        If your TV's own player app feels slow or limited
      </Txt>
    </>
  ),
};
