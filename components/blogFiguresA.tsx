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
  type FigureArt,
} from "./figureKit";

/** Figures for: buyer's checklist, player apps, Fire TV, M3U vs Xtream. */

const MONO = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" };

/** A little server stack icon. */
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

export const FIGURES_A: Record<string, FigureArt> = {
  /* ---------- How to choose ---------- */
  "choose-checklist": (a) => {
    const items = [
      "What you receive",
      "Legitimate and stable",
      "Free trial first",
      "Refund and renewal terms",
      "The right connections",
      "Your device and player",
      "Safe payment",
      "No red flags",
    ];
    return (
      <>
        <Txt x={300} y={40} size={24} font="d" spacing={1}>
          BEFORE YOU PAY: 8 CHECKS
        </Txt>
        {items.map((label, i) => {
          const col = i < 4 ? 0 : 1;
          const row = i % 4;
          const x = 36 + col * 272;
          const y = 62 + row * 60;
          return (
            <g key={label}>
              <Card x={x} y={y} w={256} h={48} r={10} />
              <Num cx={x + 26} cy={y + 24} n={i + 1} fill={a} r={14} />
              <Txt x={x + 52} y={y + 30} size={17} anchor="start">
                {label}
              </Txt>
            </g>
          );
        })}
      </>
    );
  },

  "choose-payment": (a, b) => {
    const cols = [
      { title: "CREDIT CARD", line1: "Dispute process under", line2: "the Fair Credit Billing Act", ok: "yes" as const },
      { title: "PAYPAL", line1: "Check the provider's own", line2: "buyer protection terms", ok: "check" as const },
      { title: "CRYPTO / GIFT CARD", line1: "Typically not reversible", line2: "once you've paid", ok: "no" as const },
    ];
    return (
      <>
        {cols.map((c, i) => {
          const x = 26 + i * 188;
          const color = c.ok === "yes" ? a : c.ok === "check" ? b : "#FF4A27";
          return (
            <g key={c.title}>
              <Card x={x} y={34} w={172} h={250} stroke={color} />
              {i === 0 && (
                <g>
                  <rect x={x + 46} y={62} width={80} height={52} rx={8} fill={SCREEN} stroke={W} strokeWidth={2} />
                  <rect x={x + 46} y={74} width={80} height={9} fill={W} opacity={0.7} />
                  <rect x={x + 56} y={96} width={26} height={8} rx={2} fill={color} />
                </g>
              )}
              {i === 1 && (
                <g>
                  <rect x={x + 62} y={56} width={48} height={66} rx={8} fill={SCREEN} stroke={W} strokeWidth={2} />
                  <circle cx={x + 86} cy={86} r={14} fill={color} />
                  <Tick cx={x + 84} cy={87} color="#101010" s={7} width={3} />
                </g>
              )}
              {i === 2 && (
                <g>
                  <circle cx={x + 64} cy={88} r={26} fill={SCREEN} stroke={W} strokeWidth={2} />
                  <circle cx={x + 64} cy={88} r={17} fill="none" stroke={MUTED} strokeWidth={2} />
                  <rect x={x + 92} y={66} width={46} height={44} rx={6} fill={SCREEN} stroke={W} strokeWidth={2} />
                  <line x1={x + 115} y1={66} x2={x + 115} y2={110} stroke={color} strokeWidth={4} />
                </g>
              )}
              <Txt x={x + 86} y={154} size={18} font="d" spacing={1}>
                {c.title}
              </Txt>
              <Txt x={x + 86} y={186} size={14} opacity={0.85}>
                {c.line1}
              </Txt>
              <Txt x={x + 86} y={206} size={14} opacity={0.85}>
                {c.line2}
              </Txt>
              <circle cx={x + 86} cy={248} r={18} fill={color} />
              {c.ok === "no" ? (
                <Cross cx={x + 86} cy={248} color="#101010" s={7} />
              ) : c.ok === "yes" ? (
                <Tick cx={x + 84} cy={249} color="#101010" s={8} />
              ) : (
                <Txt x={x + 86} y={256} size={22} font="d" fill="#101010">
                  ?
                </Txt>
              )}
            </g>
          );
        })}
      </>
    );
  },

  "choose-red-flags": (a, b) => {
    const flags = [
      "Countdown timers and 'spots left'",
      "'Lifetime' subscriptions",
      "Crypto or gift card only",
      "No written refund policy",
      "Modified 'premium unlocked' apps",
    ];
    return (
      <>
        <path d="M 120 52 L 208 212 L 32 212 Z" fill="#FF4A27" stroke="#FF4A27" strokeWidth={10} strokeLinejoin="round" />
        <rect x={113} y={100} width={14} height={66} rx={7} fill="#101010" />
        <circle cx={120} cy={186} r={9} fill="#101010" />
        <Txt x={120} y={262} size={24} font="d" spacing={1}>
          RED FLAGS
        </Txt>
        {flags.map((f, i) => (
          <g key={f}>
            <Card x={244} y={34 + i * 52} w={332} h={42} r={10} stroke={i % 2 ? b : a} />
            <Cross cx={268} cy={55 + i * 52} color="#FF4A27" s={6} />
            <Txt x={288} y={61 + i * 52} size={16} anchor="start">
              {f}
            </Txt>
          </g>
        ))}
      </>
    );
  },

  /* ---------- Best player apps ---------- */
  "players-how": (a, b) => (
    <>
      <Card x={24} y={72} w={160} h={150} />
      <Server x={72} y={98} color={a} />
      <Txt x={104} y={196} size={17} font="d" spacing={1}>
        YOUR PROVIDER
      </Txt>
      <Arrow x1={192} y1={147} x2={236} y2={147} color={a} />
      <Txt x={214} y={134} size={12} fill={a}>
        LOGIN
      </Txt>

      <Card x={244} y={72} w={160} h={150} stroke={a} />
      <rect x={294} y={94} width={60} height={60} rx={14} fill={a} />
      <Play cx={324} cy={124} r={16} fill="#101010" />
      <Txt x={324} y={196} size={17} font="d" spacing={1}>
        PLAYER APP
      </Txt>
      <Arrow x1={412} y1={147} x2={456} y2={147} color={b} />
      <Txt x={434} y={134} size={12} fill={b}>
        VIDEO
      </Txt>

      <Card x={464} y={72} w={112} h={150} />
      <Tv x={478} y={96} w={84} h={54}>
        <Play cx={520} cy={123} r={12} fill={b} />
      </Tv>
      <Txt x={520} y={196} size={17} font="d" spacing={1}>
        SCREEN
      </Txt>

      <Txt x={104} y={254} size={13} opacity={0.8}>
        Channels and login
      </Txt>
      <Txt x={324} y={254} size={13} opacity={0.8}>
        Guide, menus, playback
      </Txt>
      <Txt x={324} y={274} size={13} fill={a}>
        Paid upgrades unlock features only
      </Txt>
      <Txt x={520} y={254} size={13} opacity={0.8}>
        TV, phone or computer
      </Txt>
    </>
  ),

  "players-device-map": (a, b) => {
    const rows = [
      { device: "FIRE TV · ANDROID TV", apps: ["TIVIMATE"] },
      { device: "APPLE TV · IPHONE · IPAD", apps: ["UHF", "IPTVX"] },
      { device: "WINDOWS · MAC · LINUX", apps: ["KODI", "VLC"] },
      { device: "SAMSUNG · LG TVS", apps: ["TV STORE PLAYER"] },
    ];
    return (
      <>
        {rows.map((r, i) => {
          const y = 30 + i * 70;
          return (
            <g key={r.device}>
              <Card x={24} y={y} w={250} h={52} r={10} />
              <Txt x={44} y={y + 32} size={17} anchor="start">
                {r.device}
              </Txt>
              <Arrow x1={282} y1={y + 26} x2={322} y2={y + 26} color={MUTED} />
              {r.apps.map((app, j) => {
                const w = r.apps.length === 1 ? 246 : 118;
                const x = 332 + j * 128;
                const color = (i + j) % 2 ? b : a;
                return (
                  <g key={app}>
                    <rect x={x} y={y + 6} width={w} height={40} rx={20} fill={color} />
                    <Txt x={x + w / 2} y={y + 32} size={17} fill="#101010" font="d" spacing={1}>
                      {app}
                    </Txt>
                  </g>
                );
              })}
            </g>
          );
        })}
      </>
    );
  },

  "players-fake-check": (a, b) => (
    <>
      <Card x={28} y={34} w={290} h={252} />
      <rect x={48} y={56} width={64} height={64} rx={16} fill={a} />
      <Play cx={80} cy={88} r={16} fill="#101010" />
      <rect x={128} y={62} width={150} height={12} rx={6} fill={W} />
      <rect x={124} y={84} width={170} height={26} rx={8} fill="none" stroke={b} strokeWidth={3} />
      <rect x={132} y={92} width={110} height={9} rx={4.5} fill={b} opacity={0.9} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M ${56 + i * 20} 140 l 4 8 l 9 1 l -7 6 l 2 9 l -8 -5 l -8 5 l 2 -9 l -7 -6 l 9 -1 Z`}
          fill={i < 4 ? W : MUTED}
        />
      ))}
      <rect x={48} y={178} width={250} height={8} rx={4} fill={MUTED} />
      <rect x={48} y={196} width={200} height={8} rx={4} fill={MUTED} />
      <rect x={48} y={228} width={250} height={38} rx={19} fill={a} />
      <Txt x={173} y={253} size={17} fill="#101010" font="d" spacing={1}>
        INSTALL
      </Txt>
      <circle cx={306} cy={98} r={24} fill="rgba(16,16,16,0.7)" stroke={b} strokeWidth={6} />
      <path d="M 323 115 L 340 132" stroke={b} strokeWidth={8} strokeLinecap="round" />

      {[
        "Developer name matches",
        "Official store or site",
        "No 'premium unlocked' copy",
        "Free version tried first",
      ].map((t, i) => (
        <g key={t}>
          <circle cx={370} cy={74 + i * 56} r={15} fill={i === 0 ? b : a} />
          <Tick cx={368} cy={75 + i * 56} color="#101010" s={7} width={3} />
          <Txt x={393} y={80 + i * 56} size={15} anchor="start">
            {t}
          </Txt>
        </g>
      ))}
    </>
  ),

  /* ---------- Fire TV ---------- */
  "firetv-steps": (a, b) => {
    const steps = ["INSTALL A PLAYER", "ADD YOUR LOGIN", "LOAD THE GUIDE"];
    return (
      <>
        {steps.map((s, i) => {
          const x = 24 + i * 194;
          return (
            <g key={s}>
              <Card x={x} y={46} w={164} h={214} stroke={i === 1 ? a : W} />
              <Num cx={x + 82} cy={46} n={i + 1} fill={i === 1 ? a : b} r={17} />
              {i === 0 && (
                <g>
                  <rect x={x + 52} y={84} width={60} height={60} rx={14} fill={SCREEN} stroke={W} strokeWidth={2} />
                  <Arrow x1={x + 82} y1={94} x2={x + 82} y2={128} color={b} width={5} />
                  <rect x={x + 64} y={132} width={36} height={5} rx={2.5} fill={b} />
                </g>
              )}
              {i === 1 && (
                <g>
                  {[0, 1, 2].map((r) => (
                    <rect key={r} x={x + 34} y={84 + r * 22} width={96} height={16} rx={5} fill={SCREEN} stroke={MUTED} strokeWidth={1.5} />
                  ))}
                  <rect x={x + 34} y={152} width={96} height={10} rx={5} fill={a} />
                </g>
              )}
              {i === 2 && (
                <g>
                  {[0, 1, 2].map((r) => (
                    <g key={r}>
                      <rect x={x + 30} y={86 + r * 22} width={22} height={16} rx={3} fill={SCREEN} />
                      <rect x={x + 56} y={86 + r * 22} width={r === 1 ? 74 : 40} height={16} rx={3} fill={r === 1 ? a : MUTED} />
                      {r !== 1 && <rect x={x + 100} y={86 + r * 22} width={34} height={16} rx={3} fill={b} opacity={0.8} />}
                    </g>
                  ))}
                </g>
              )}
              <Txt x={x + 82} y={196} size={18} font="d" spacing={1}>
                {s}
              </Txt>
              <Txt x={x + 82} y={226} size={13} opacity={0.8}>
                {i === 0 ? "Appstore or Downloader" : i === 1 ? "Xtream Codes details" : "Wait for the EPG"}
              </Txt>
              {i < 2 && <Arrow x1={x + 168} y1={153} x2={x + 190} y2={153} color={MUTED} />}
            </g>
          );
        })}
        <Txt x={300} y={296} size={14} opacity={0.75}>
          Most people finish in about 15 minutes
        </Txt>
      </>
    );
  },

  "firetv-devopts": (a, b) => {
    const chips = ["SETTINGS", "MY FIRE TV", "ABOUT", "DEVELOPER OPTIONS", "INSTALL UNKNOWN APPS"];
    return (
      <>
        {chips.map((c, i) => {
          const x = 40 + i * 50;
          const y = 18 + i * 46;
          const w = i === 4 ? 270 : i === 3 ? 200 : 150;
          return (
            <g key={c}>
              <Card x={x} y={y} w={w} h={36} r={10} stroke={i === 4 ? a : W} />
              <Txt x={x + 16} y={y + 24} size={16} anchor="start">
                {c}
              </Txt>
              {i < 4 && <Arrow x1={x + 22} y1={y + 38} x2={x + 52} y2={y + 46} color={MUTED} width={2.5} />}
              {i === 2 && (
                <g>
                  <rect x={x + 162} y={y + 3} width={170} height={30} rx={15} fill={b} />
                  <Txt x={x + 247} y={y + 24} size={14} fill="#101010">
                    SELECT DEVICE NAME 7×
                  </Txt>
                </g>
              )}
              {i === 4 && (
                <g>
                  <rect x={x + 214} y={y + 8} width={42} height={20} rx={10} fill={a} />
                  <circle cx={x + 245} cy={y + 18} r={7} fill="#101010" />
                </g>
              )}
            </g>
          );
        })}
        <Card x={24} y={252} w={330} h={56} r={10} stroke="#FF4A27" dash="6 5" />
        <Txt x={44} y={275} size={14} anchor="start" fill="#FF4A27">
          VEGA OS STICKS (E.G. FIRE TV STICK 4K SELECT)
        </Txt>
        <Txt x={44} y={296} size={14} anchor="start" opacity={0.85}>
          No unknown-apps option: Appstore apps only
        </Txt>
      </>
    );
  },

  "firetv-login": (a, b) => (
    <>
      <Card x={24} y={24} w={340} h={272} />
      <Txt x={44} y={56} size={16} anchor="start" fill={a}>
        ADD PLAYLIST · XTREAM CODES
      </Txt>
      {[
        { label: "SERVER URL", value: "http://server.example.com:8080" },
        { label: "USERNAME", value: "YOUR_USERNAME" },
        { label: "PASSWORD", value: "••••••••••" },
      ].map((f, i) => (
        <g key={f.label}>
          <Txt x={44} y={90 + i * 62} size={12} anchor="start" opacity={0.7}>
            {f.label}
          </Txt>
          <rect x={44} y={98 + i * 62} width={300} height={30} rx={7} fill={SCREEN} stroke={i === 0 ? b : MUTED} strokeWidth={i === 0 ? 2.5 : 1.5} />
          <text x={54} y={118 + i * 62} fill={W} fontSize={13} style={MONO}>
            {f.value}
          </text>
        </g>
      ))}
      <rect x={224} y={248} width={120} height={34} rx={17} fill={a} />
      <Txt x={284} y={271} size={16} fill="#101010" font="d" spacing={1}>
        NEXT
      </Txt>

      {[
        { t: "Include http://", y: 112 },
        { t: "…and the :port", y: 136 },
        { t: "Case-sensitive", y: 174 },
        { t: "No space at the end", y: 236 },
      ].map((n, i) => (
        <g key={n.t}>
          <Arrow x1={440} y1={n.y - 5} x2={374} y2={i < 2 ? 113 : i === 2 ? 175 : 237} color={i < 2 ? b : MUTED} width={2.5} />
          <Txt x={448} y={n.y} size={15} anchor="start" fill={i < 2 ? b : W}>
            {n.t}
          </Txt>
        </g>
      ))}
    </>
  ),

  /* ---------- M3U vs Xtream Codes ---------- */
  "m3u-anatomy": (a, b) => {
    const line1 = [
      { t: "http://server.example.com", label: "SERVER", c: a },
      { t: ":8080", label: "PORT", c: b },
      { t: "/get.php", label: "PLAYLIST", c: MUTED },
    ];
    const line2 = [
      { t: "?username=YOU", label: "USERNAME", c: a },
      { t: "&password=•••", label: "PASSWORD", c: "#FF4A27" },
      { t: "&type=m3u_plus", label: "LIST FORMAT", c: b },
      { t: "&output=ts", label: "STREAM TYPE", c: MUTED },
    ];
    const render = (segs: typeof line1, y: number) => {
      let x = 30;
      return segs.map((s) => {
        const w = s.t.length * 8.6 + 14;
        const el = (
          <g key={s.t}>
            <rect x={x} y={y} width={w} height={32} rx={6} fill={SCREEN} stroke={s.c} strokeWidth={2.5} />
            <text x={x + 7} y={y + 21} fill={W} fontSize={14} style={MONO}>
              {s.t}
            </text>
            <Txt x={x + w / 2} y={y + 54} size={12} fill={s.c === MUTED ? W : s.c} opacity={s.c === MUTED ? 0.7 : 1}>
              {s.label}
            </Txt>
          </g>
        );
        x += w + 6;
        return el;
      });
    };
    return (
      <>
        <Txt x={30} y={38} size={20} anchor="start" font="d" spacing={1}>
          ANATOMY OF AN M3U PLAYLIST URL
        </Txt>
        {render(line1, 60)}
        {render(line2, 160)}
        <rect x={30} y={262} width={300} height={36} rx={18} fill="#FF4A27" opacity={0.15} stroke="#FF4A27" strokeWidth={1.5} />
        <rect x={48} y={276} width={14} height={11} rx={2} fill="#FF4A27" />
        <path d="M 51 276 v -4 a 4 4 0 0 1 8 0 v 4" stroke="#FF4A27" strokeWidth={2.2} fill="none" />
        <Txt x={74} y={286} size={14} anchor="start" fill={W}>
          Contains your password: keep it private
        </Txt>
      </>
    );
  },

  "m3u-vs-xc-flow": (a, b) => (
    <>
      <line x1={300} y1={20} x2={300} y2={300} stroke={MUTED} strokeWidth={1.5} strokeDasharray="5 6" />
      <Txt x={150} y={36} size={20} font="d" spacing={1} fill={a}>
        M3U PLAYLIST
      </Txt>
      <Txt x={450} y={36} size={20} font="d" spacing={1} fill={b}>
        XTREAM CODES
      </Txt>

      {/* M3U side: one long list */}
      <Server x={118} y={50} color={a} />
      <Arrow x1={150} y1={118} x2={150} y2={136} color={a} />
      <Card x={86} y={140} w={128} h={102} r={8} />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <circle cx={100} cy={154 + i * 13} r={2.5} fill={i % 3 === 0 ? a : MUTED} />
          <rect x={108} y={151 + i * 13} width={i % 2 ? 70 : 90} height={5} rx={2.5} fill={MUTED} />
        </g>
      ))}
      <Txt x={150} y={262} size={13} opacity={0.8}>
        One long list, reloaded in full
      </Txt>
      <Arrow x1={150} y1={270} x2={150} y2={288} color={a} />
      <Txt x={150} y={306} size={13} fill={a}>
        PLAYER
      </Txt>

      {/* Xtream side: separate requests */}
      <Server x={418} y={50} color={b} />
      {["LIVE", "MOVIES", "SERIES", "EPG"].map((s, i) => {
        const x = 330 + i * 64;
        return (
          <g key={s}>
            <Arrow x1={450} y1={118} x2={x + 28} y2={150} color={MUTED} width={2} />
            <rect x={x} y={154} width={56} height={30} rx={8} fill={i % 2 ? a : b} />
            <Txt x={x + 28} y={174} size={13} fill="#101010">
              {s}
            </Txt>
            <Arrow x1={x + 28} y1={188} x2={450} y2={226} color={MUTED} width={2} />
          </g>
        );
      })}
      <Card x={384} y={230} w={132} h={40} r={10} stroke={b} />
      <Txt x={450} y={256} size={14}>
        Sorted sections
      </Txt>
      <Txt x={450} y={296} size={13} opacity={0.8}>
        Asks only for what it needs
      </Txt>
    </>
  ),

  "m3u-choose": (a, b) => (
    <>
      <Card x={140} y={22} w={320} h={60} r={14} />
      <Txt x={300} y={58} size={18}>
        Does your player offer Xtream Codes?
      </Txt>
      <Arrow x1={230} y1={86} x2={160} y2={134} color={a} />
      <Arrow x1={370} y1={86} x2={440} y2={134} color={b} />
      <Txt x={176} y={110} size={14} fill={a}>
        YES
      </Txt>
      <Txt x={424} y={110} size={14} fill={b}>
        NO
      </Txt>

      <Card x={36} y={140} w={250} h={92} stroke={a} />
      <Txt x={161} y={176} size={20} font="d" spacing={1} fill={a}>
        USE XTREAM CODES
      </Txt>
      <Txt x={161} y={202} size={13} opacity={0.85}>
        Movies and series sections,
      </Txt>
      <Txt x={161} y={220} size={13} opacity={0.85}>
        guide loads automatically
      </Txt>

      <Card x={314} y={140} w={250} h={92} stroke={b} />
      <Txt x={439} y={176} size={20} font="d" spacing={1} fill={b}>
        USE THE M3U URL
      </Txt>
      <Txt x={439} y={202} size={13} opacity={0.85}>
        Works almost everywhere,
      </Txt>
      <Txt x={439} y={220} size={13} opacity={0.85}>
        including VLC
      </Txt>

      <Card x={36} y={250} w={528} h={48} r={10} fill={SCREEN} stroke={MUTED} sw={1.5} />
      <Txt x={300} y={280} size={14} opacity={0.9}>
        Empty guide on M3U? Add the EPG (XMLTV) URL, or switch to Xtream Codes
      </Txt>
    </>
  ),
};
