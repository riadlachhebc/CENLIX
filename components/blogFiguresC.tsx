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
  Phone,
  Laptop,
  type FigureArt,
} from "./figureKit";

/** Figures for: IPTV vs cable, the program guide (EPG), home Wi-Fi. */

const MONO = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" };

function CableBox({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <rect x={x} y={y} width={76} height={26} rx={6} fill={PANEL} stroke={W} strokeWidth={2.2} />
      <rect x={x + 8} y={y + 8} width={26} height={10} rx={2} fill="#101010" />
      <rect x={x + 11} y={y + 11} width={14} height={4} rx={1} fill={color} />
      <circle cx={x + 60} cy={y + 13} r={5} fill={SCREEN} stroke={MUTED} strokeWidth={1.5} />
    </g>
  );
}

function Cloud({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <path
        d={`M ${x + 20} ${y + 60} a 20 20 0 0 1 3 -40 a 27 27 0 0 1 50 -5 a 19 19 0 0 1 9 45 Z`}
        fill={PANEL}
        stroke={W}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <Play cx={x + 52} cy={y + 38} r={13} fill={color} />
    </g>
  );
}

function RouterSmall({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <line x1={x + 12} y1={y} x2={x + 6} y2={y - 16} stroke={W} strokeWidth={3} strokeLinecap="round" />
      <line x1={x + 58} y1={y} x2={x + 64} y2={y - 16} stroke={W} strokeWidth={3} strokeLinecap="round" />
      <rect x={x} y={y} width={70} height={22} rx={6} fill={PANEL} stroke={W} strokeWidth={2.2} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 14 + i * 11} cy={y + 11} r={3} fill={color} />
      ))}
    </g>
  );
}

export const FIGURES_C: Record<string, FigureArt> = {
  /* ---------- IPTV vs cable ---------- */
  "cable-delivery": (a, b) => (
    <>
      <Txt x={30} y={44} size={18} anchor="start" font="d" spacing={1} fill={b}>
        CABLE TV
      </Txt>
      <rect x={30} y={62} width={70} height={60} rx={6} fill={PANEL} stroke={W} strokeWidth={2.2} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={40 + i * 18} y={74} width={12} height={12} rx={2} fill={MUTED} />
      ))}
      <Txt x={65} y={140} size={12} opacity={0.75}>
        PROVIDER NETWORK
      </Txt>
      <path d="M 104 92 C 150 92 150 92 196 92" stroke={b} strokeWidth={5} fill="none" />
      <Txt x={150} y={80} size={12} fill={b}>
        CABLE LINE
      </Txt>
      <CableBox x={204} y={79} color={b} />
      <Arrow x1={286} y1={92} x2={326} y2={92} color={MUTED} />
      <Tv x={336} y={58} w={100} h={62}>
        <Play cx={386} cy={89} r={12} fill={b} />
      </Tv>
      <Txt x={500} y={86} size={14} opacity={0.85}>
        Provider manages
      </Txt>
      <Txt x={500} y={106} size={14} opacity={0.85}>
        the whole path
      </Txt>

      <line x1={30} y1={168} x2={570} y2={168} stroke={MUTED} strokeWidth={1.2} strokeDasharray="5 6" />

      <Txt x={30} y={204} size={18} anchor="start" font="d" spacing={1} fill={a}>
        IPTV
      </Txt>
      <Cloud x={24} y={214} color={a} />
      <Txt x={70} y={300} size={12} opacity={0.75}>
        INTERNET
      </Txt>
      <Arrow x1={112} y1={252} x2={156} y2={252} color={a} />
      <RouterSmall x={164} y={244} color={a} />
      <Txt x={199} y={296} size={12} opacity={0.75}>
        YOUR ROUTER
      </Txt>
      <Arrow x1={240} y1={252} x2={284} y2={252} color={a} />
      <Tv x={292} y={220} w={84} h={52}>
        <Play cx={334} cy={246} r={11} fill={a} />
      </Tv>
      <Phone x={392} y={218} w={32} h={60} />
      <Laptop x={444} y={226} w={70} h={44} />
      <Txt x={500} y={300} size={12} opacity={0.75}>
        DEVICES YOU OWN
      </Txt>
    </>
  ),

  "cable-equipment": (a, b) => (
    <>
      <line x1={300} y1={24} x2={300} y2={296} stroke={MUTED} strokeWidth={1.2} strokeDasharray="5 6" />
      <Txt x={150} y={40} size={18} font="d" spacing={1} fill={b}>
        CABLE: A BOX PER TV
      </Txt>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Tv x={36 + i * 82} y={70} w={70} h={44} />
          <CableBox x={33 + i * 82} y={136} color={b} />
        </g>
      ))}
      <Txt x={150} y={206} size={14} opacity={0.85}>
        Often rented from the provider
      </Txt>
      <Txt x={150} y={228} size={14} opacity={0.85}>
        and returned when you leave
      </Txt>

      <Txt x={450} y={40} size={18} font="d" spacing={1} fill={a}>
        IPTV: ONE LOGIN
      </Txt>
      <Tv x={322} y={70} w={70} h={44}>
        <Play cx={357} cy={92} r={9} fill={a} />
      </Tv>
      <Phone x={410} y={64} w={30} h={56} />
      <Laptop x={466} y={72} w={76} h={42} />
      <g>
        <circle cx={450} cy={160} r={18} fill="none" stroke={a} strokeWidth={5} />
        <rect x={466} y={156} width={50} height={8} rx={4} fill={a} />
        <rect x={500} y={164} width={8} height={12} rx={2} fill={a} />
      </g>
      <Txt x={450} y={206} size={14} opacity={0.85}>
        Use devices you already own;
      </Txt>
      <Txt x={450} y={228} size={14} opacity={0.85}>
        pay for screens playing at once
      </Txt>
    </>
  ),

  "cable-switch-timeline": (a, b) => {
    const steps = [
      "Test speed at the TV",
      "Try IPTV, keep cable",
      "Check contract dates",
      "Cancel cable TV",
      "Return rented boxes",
    ];
    return (
      <>
        <Txt x={300} y={40} size={20} font="d" spacing={1}>
          SWITCHING WITHOUT A GAP
        </Txt>
        <line x1={90} y1={160} x2={510} y2={160} stroke={MUTED} strokeWidth={4} strokeLinecap="round" />
        {steps.map((s, i) => {
          const x = 90 + i * 105;
          const up = i % 2 === 0;
          return (
            <g key={s}>
              <Num cx={x} cy={160} n={i + 1} fill={i === 1 ? a : i === 4 ? b : W} r={17} />
              <line x1={x} y1={up ? 141 : 179} x2={x} y2={up ? 112 : 208} stroke={MUTED} strokeWidth={2} />
              <Card x={x - 75} y={up ? 70 : 210} w={150} h={44} r={10} stroke={i === 1 ? a : W} fill={SCREEN} />
              <Txt x={x} y={up ? 97 : 237} size={13}>
                {s}
              </Txt>
            </g>
          );
        })}
        <Txt x={300} y={292} size={13} opacity={0.75}>
          Keep your internet plan: IPTV runs over it
        </Txt>
      </>
    );
  },

  /* ---------- EPG ---------- */
  "epg-anatomy": (a, b) => {
    const rows: [number, number, string][][] = [
      [[0, 80, "g"], [84, 120, "a"], [208, 60, "g"]],
      [[0, 140, "g"], [144, 124, "g"]],
      [[0, 60, "b"], [64, 96, "g"], [164, 104, "g"]],
    ];
    const fill = (k: string) => (k === "a" ? a : k === "b" ? b : "#3A3A3A");
    return (
      <>
        <Card x={24} y={40} w={360} h={170} />
        {[0, 1, 2, 3].map((i) => (
          <Txt key={i} x={108 + i * 70} y={62} size={12} anchor="start" opacity={0.75}>
            {`${8 + i}:00`}
          </Txt>
        ))}
        {rows.map((row, r) => (
          <g key={r}>
            <rect x={38} y={76 + r * 40} width={56} height={32} rx={6} fill={SCREEN} stroke={MUTED} strokeWidth={1.2} />
            <Txt x={66} y={97 + r * 40} size={12} opacity={0.8}>
              {`CH ${r + 1}`}
            </Txt>
            {row.map(([x, w, k]) => (
              <rect key={x} x={100 + x} y={76 + r * 40} width={w} height={32} rx={6} fill={fill(k)} opacity={k === "g" ? 1 : 0.9} />
            ))}
          </g>
        ))}
        <line x1={236} y1={66} x2={236} y2={202} stroke={W} strokeWidth={2.5} />
        <circle cx={236} cy={66} r={4} fill={W} />
        <Card x={24} y={226} w={360} h={74} fill={SCREEN} stroke={a} />
        <rect x={40} y={242} width={150} height={10} rx={5} fill={W} />
        <rect x={40} y={260} width={90} height={7} rx={3.5} fill={a} />
        <rect x={40} y={276} width={300} height={6} rx={3} fill={MUTED} />

        {[
          { t: "Time slots", y: 62, tx: 380, ty: 58, c: W },
          { t: "Now line", y: 110, tx: 244, ty: 100, c: W },
          { t: "Channel list", y: 150, tx: 96, ty: 140, c: W },
          { t: "Program details", y: 262, tx: 388, ty: 262, c: a },
        ].map((n) => (
          <g key={n.t}>
            <Arrow x1={432} y1={n.y} x2={n.tx} y2={n.ty} color={MUTED} width={2} />
            <Txt x={440} y={n.y + 5} size={16} anchor="start" fill={n.c}>
              {n.t}
            </Txt>
          </g>
        ))}
      </>
    );
  },

  "epg-flow": (a, b) => (
    <>
      <Txt x={110} y={36} size={16} fill={a}>
        GUIDE DATA (XMLTV)
      </Txt>
      <Card x={20} y={50} w={180} h={120} fill={SCREEN} />
      {['<channel id="ch1">', '<programme', '  channel="ch1"', '  start="20:00">'].map((l, i) => (
        <text key={l} x={32} y={78 + i * 22} fill={i === 0 || i === 2 ? a : W} fontSize={12.5} style={MONO}>
          {l}
        </text>
      ))}

      <Txt x={490} y={36} size={16} fill={b}>
        YOUR PLAYLIST (M3U)
      </Txt>
      <Card x={400} y={50} w={180} h={120} fill={SCREEN} />
      {["#EXTINF:-1", '  tvg-id="ch1"', "  ,Channel 1", "http://…"].map((l, i) => (
        <text key={l} x={412} y={78 + i * 22} fill={i === 1 ? b : W} fontSize={12.5} style={MONO}>
          {l}
        </text>
      ))}

      <Arrow x1={204} y1={110} x2={244} y2={140} color={a} />
      <Arrow x1={396} y1={110} x2={356} y2={140} color={b} />
      <Card x={230} y={132} w={140} h={56} r={14} stroke={W} />
      <Txt x={300} y={156} size={14}>
        PLAYER MATCHES
      </Txt>
      <Txt x={300} y={176} size={14}>
        THE CHANNEL IDS
      </Txt>
      <Arrow x1={300} y1={192} x2={300} y2={222} color={W} />
      <Tv x={222} y={226} w={156} h={66}>
        {[0, 1].map((r) => (
          <g key={r}>
            <rect x={236} y={240 + r * 20} width={26} height={14} rx={3} fill={SCREEN} stroke={MUTED} strokeWidth={1} />
            <rect x={266} y={240 + r * 20} width={r ? 50 : 80} height={14} rx={3} fill={r ? b : a} />
            <rect x={r ? 320 : 350} y={240 + r * 20} width={r ? 44 : 14} height={14} rx={3} fill="#3A3A3A" />
          </g>
        ))}
      </Tv>
      <Txt x={110} y={210} size={13} opacity={0.8}>
        Xtream Codes logins usually
      </Txt>
      <Txt x={110} y={230} size={13} opacity={0.8}>
        load this automatically
      </Txt>
      <Txt x={490} y={210} size={13} opacity={0.8}>
        No matching ID means
      </Txt>
      <Txt x={490} y={230} size={13} opacity={0.8}>
        no guide for that channel
      </Txt>
    </>
  ),

  "epg-time-shift": (a, b) => {
    const guide = (x: number, offset: number, ok: boolean) => (
      <g>
        <Card x={x} y={56} w={250} h={130} stroke={ok ? a : "#FF4A27"} />
        {[0, 1, 2].map((i) => (
          <Txt key={i} x={x + 60 + i * 64} y={80} size={12} anchor="start" opacity={0.7}>
            {`${7 + i}:00`}
          </Txt>
        ))}
        <rect x={x + 14} y={94} width={36} height={30} rx={5} fill={SCREEN} />
        <rect x={x + 56 + offset} y={94} width={110} height={30} rx={5} fill={ok ? a : "#FF4A27"} opacity={0.9} />
        <rect x={x + 14} y={134} width={36} height={30} rx={5} fill={SCREEN} />
        <rect x={x + 56 + offset} y={134} width={70} height={30} rx={5} fill="#3A3A3A" />
        <line x1={x + 120} y1={86} x2={x + 120} y2={176} stroke={W} strokeWidth={2.5} />
      </g>
    );
    return (
      <>
        <Txt x={149} y={40} size={16} fill="#FF4A27">
          GUIDE ONE HOUR OFF
        </Txt>
        {guide(24, 64, false)}
        <Txt x={449} y={40} size={16} fill={a}>
          AFTER THE FIX
        </Txt>
        {guide(326, 0, true)}
        <Arrow x1={280} y1={122} x2={320} y2={122} color={MUTED} />

        <Card x={24} y={210} w={260} h={84} fill={SCREEN} stroke={MUTED} sw={1.5} />
        <Num cx={54} cy={252} n={1} fill={b} r={15} />
        <Txt x={80} y={246} size={15} anchor="start">
          Check the device's
        </Txt>
        <Txt x={80} y={266} size={15} anchor="start">
          time zone first
        </Txt>

        <Card x={316} y={210} w={260} h={84} fill={SCREEN} stroke={a} sw={1.5} />
        <Num cx={346} cy={252} n={2} fill={a} r={15} />
        <Txt x={372} y={246} size={15} anchor="start">
          Then the player's EPG
        </Txt>
        <Txt x={372} y={266} size={15} anchor="start">
          time shift (e.g. −1 h)
        </Txt>
      </>
    );
  },

  /* ---------- Home Wi-Fi ---------- */
  "wifi-placement": (a, b) => {
    const house = (x: number, good: boolean) => {
      const rx = good ? x + 125 : x + 30;
      const ry = good ? 150 : 236;
      const color = good ? a : "#FF4A27";
      return (
        <g>
          <rect x={x} y={56} width={250} height={200} rx={10} fill={PANEL} stroke={W} strokeWidth={2.5} />
          <line x1={x + 125} y1={56} x2={x + 125} y2={140} stroke={MUTED} strokeWidth={3} />
          <line x1={x} y1={170} x2={x + 90} y2={170} stroke={MUTED} strokeWidth={3} />
          <clipPath id={`house-${good ? "g" : "b"}`}>
            <rect x={x} y={56} width={250} height={200} rx={10} />
          </clipPath>
          <circle cx={rx} cy={ry} r={good ? 128 : 112} fill={color} opacity={0.18} clipPath={`url(#house-${good ? "g" : "b"})`} />
          <circle cx={rx} cy={ry} r={good ? 72 : 62} fill={color} opacity={0.22} clipPath={`url(#house-${good ? "g" : "b"})`} />
          <rect x={rx - 14} y={ry - 8} width={28} height={14} rx={4} fill={color} />
          <rect x={x + 186} y={80} width={46} height={30} rx={4} fill={SCREEN} stroke={W} strokeWidth={2} />
          <Txt x={x + 209} y={128} size={12} opacity={0.8}>
            TV
          </Txt>
          {!good && <rect x={x + 8} y={222} width={56} height={30} rx={4} fill="none" stroke={MUTED} strokeWidth={2} strokeDasharray="4 3" />}
        </g>
      );
    };
    return (
      <>
        <Txt x={149} y={40} size={17} fill="#FF4A27">
          ROUTER IN A CORNER CABINET
        </Txt>
        {house(24, false)}
        <Txt x={451} y={40} size={17} fill={a}>
          CENTRAL, RAISED, IN THE OPEN
        </Txt>
        {house(326, true)}
        <Txt x={300} y={292} size={13} opacity={0.75}>
          Walls, floors, metal and cabinets weaken Wi-Fi on its way to the TV
        </Txt>
      </>
    );
  },

  "wifi-bands": (a, b) => {
    const bands = [
      { name: "2.4 GHZ", range: 0.95, speed: 0.35, crowd: 0.9, note: "Reaches far, often crowded" },
      { name: "5 GHZ", range: 0.65, speed: 0.75, crowd: 0.5, note: "Best all-round for TV" },
      { name: "6 GHZ", range: 0.4, speed: 0.95, crowd: 0.2, note: "Wi-Fi 6E/7 devices only" },
    ];
    const bar = (x: number, y: number, v: number, c: string, label: string) => (
      <g>
        <Txt x={x} y={y + 12} size={12} anchor="start" opacity={0.75}>
          {label}
        </Txt>
        <rect x={x + 72} y={y} width={80} height={14} rx={7} fill={SCREEN} />
        <rect x={x + 72} y={y} width={80 * v} height={14} rx={7} fill={c} />
      </g>
    );
    return (
      <>
        {bands.map((bd, i) => {
          const x = 24 + i * 190;
          const color = i === 1 ? a : i === 0 ? b : W;
          return (
            <g key={bd.name}>
              <Card x={x} y={30} w={172} h={262} stroke={i === 1 ? a : W} />
              <Txt x={x + 86} y={72} size={26} font="d" spacing={1} fill={color}>
                {bd.name}
              </Txt>
              {[0, 1, 2].map((k) => (
                <path
                  key={k}
                  d={`M ${x + 86 - (14 + k * 14) * bd.range * 1.4} ${126 - k * 6} A ${(14 + k * 14) * bd.range * 1.6} ${(14 + k * 14) * bd.range * 1.6} 0 0 1 ${x + 86 + (14 + k * 14) * bd.range * 1.4} ${126 - k * 6}`}
                  fill="none"
                  stroke={color}
                  strokeWidth={4}
                  strokeLinecap="round"
                  opacity={1 - k * 0.25}
                />
              ))}
              <circle cx={x + 86} cy={134} r={5} fill={color} />
              {bar(x + 10, 162, bd.range, color, "RANGE")}
              {bar(x + 10, 188, bd.speed, color, "SPEED")}
              {bar(x + 10, 214, bd.crowd, "#FF4A27", "CROWDING")}
              <Txt x={x + 86} y={266} size={13} opacity={0.9}>
                {bd.note}
              </Txt>
            </g>
          );
        })}
      </>
    );
  },

  "wifi-options": (a, b) => {
    const opts = [
      { t: "ETHERNET", s1: "Most stable option", s2: "for a TV or box" },
      { t: "MESH WI-FI", s1: "Extra nodes spread", s2: "a strong signal" },
      { t: "POWERLINE", s1: "Uses your power", s2: "wiring; results vary" },
      { t: "EXTENDER", s1: "Simple and cheap;", s2: "often slower than mesh" },
    ];
    return (
      <>
        {opts.map((o, i) => {
          const x = 22 + i * 146;
          const color = i === 0 ? a : i === 1 ? b : W;
          return (
            <g key={o.t}>
              <Card x={x} y={34} w={128} h={256} stroke={i === 0 ? a : W} />
              {i === 0 && (
                <g>
                  <rect x={x + 44} y={70} width={40} height={34} rx={5} fill={SCREEN} stroke={a} strokeWidth={2.5} />
                  {[0, 1, 2, 3].map((k) => (
                    <rect key={k} x={x + 50 + k * 8} y={78} width={4} height={10} fill={a} />
                  ))}
                  <path d={`M ${x + 64} 104 v 20 q 0 12 -14 12 h -14`} stroke={a} strokeWidth={4} fill="none" />
                </g>
              )}
              {i === 1 && (
                <g>
                  {[[x + 34, 120], [x + 94, 120], [x + 64, 76]].map(([cx, cy], k) => (
                    <g key={k}>
                      <circle cx={cx} cy={cy} r={14} fill={PANEL} stroke={b} strokeWidth={3} />
                      <circle cx={cx} cy={cy} r={4} fill={b} />
                    </g>
                  ))}
                  <path d={`M ${x + 46} 112 L ${x + 56} 88 M ${x + 82} 112 L ${x + 72} 88 M ${x + 48} 120 L ${x + 80} 120`} stroke={b} strokeWidth={2} strokeDasharray="4 4" />
                </g>
              )}
              {i === 2 && (
                <g>
                  {[0, 1].map((k) => (
                    <g key={k}>
                      <rect x={x + 24 + k * 54} y={80} width={28} height={40} rx={6} fill={PANEL} stroke={W} strokeWidth={2.2} />
                      <circle cx={x + 38 + k * 54} cy={92} r={3} fill={a} />
                    </g>
                  ))}
                  <path d={`M ${x + 52} 108 C ${x + 64} 130, ${x + 66} 130, ${x + 78} 108`} stroke={MUTED} strokeWidth={3} fill="none" strokeDasharray="5 4" />
                </g>
              )}
              {i === 3 && (
                <g>
                  <rect x={x + 44} y={80} width={40} height={44} rx={8} fill={PANEL} stroke={W} strokeWidth={2.2} />
                  {[16, 26].map((r) => (
                    <path key={r} d={`M ${x + 64 - r * 0.8} ${78 - r * 0.3} A ${r} ${r} 0 0 1 ${x + 64 + r * 0.8} ${78 - r * 0.3}`} fill="none" stroke={W} strokeWidth={3} opacity={0.7} />
                  ))}
                </g>
              )}
              <Txt x={x + 64} y={178} size={17} font="d" spacing={1} fill={color}>
                {o.t}
              </Txt>
              <Txt x={x + 64} y={210} size={12.5} opacity={0.85}>
                {o.s1}
              </Txt>
              <Txt x={x + 64} y={228} size={12.5} opacity={0.85}>
                {o.s2}
              </Txt>
              {i === 0 && (
                <g>
                  <rect x={x + 24} y={252} width={80} height={24} rx={12} fill={a} />
                  <Txt x={x + 64} y={269} size={12} fill="#101010">
                    BEST FOR TV
                  </Txt>
                </g>
              )}
            </g>
          );
        })}
      </>
    );
  },
};

