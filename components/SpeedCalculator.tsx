"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { Minus, Plus, Gauge, ArrowRight } from "lucide-react";
import {
  STREAM_QUALITIES,
  HEADROOM_PERCENT,
  StreamQualityId,
  requiredMbps,
} from "@/lib/speedFigures";
import { getSubscriptionPrice, ConnectionCount } from "@/lib/pricingData";

const MAX_PER_QUALITY = 6;
const MAX_CONNECTIONS = 4;

export default function SpeedCalculator() {
  const [counts, setCounts] = useState<Record<StreamQualityId, number>>({
    hd: 0,
    fhd: 2,
    uhd: 0,
  });
  const [headroom, setHeadroom] = useState(true);
  const [measured, setMeasured] = useState("");
  const measuredId = useId();
  const headroomId = useId();

  const { streams, base, total } = requiredMbps(counts, headroom);
  const measuredMbps = parseFloat(measured);
  const hasMeasured = measured.trim() !== "" && Number.isFinite(measuredMbps) && measuredMbps >= 0;

  const change = (id: StreamQualityId, delta: number) =>
    setCounts((c) => ({ ...c, [id]: Math.min(MAX_PER_QUALITY, Math.max(0, c[id] + delta)) }));

  const connections = Math.min(Math.max(streams, 1), MAX_CONNECTIONS) as ConnectionCount;
  const monthPrice = getSubscriptionPrice(3, connections);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Inputs */}
      <div className="lg:col-span-7 rounded-4xl bg-white border border-brand-black/5 shadow-card p-6 sm:p-8">
        <h2 className="font-display uppercase text-2xl sm:text-3xl text-brand-black">
          SCREENS PLAYING AT THE SAME TIME
        </h2>
        <p className="mt-2 text-sm text-brand-gray font-sans">
          Count only the screens likely to be watching at the same moment, at the quality you'll use.
        </p>

        <ul className="mt-6 divide-y divide-brand-black/5">
          {STREAM_QUALITIES.map((q) => (
            <li key={q.id} className="flex items-center justify-between gap-4 py-4">
              <div>
                <span className="block font-condensed font-bold uppercase tracking-wider text-brand-black">
                  {q.label}
                </span>
                <span className="block text-xs text-brand-gray font-sans">
                  {q.mbps} Mbps per stream
                </span>
              </div>
              <div className="flex items-center gap-3" role="group" aria-label={`${q.label} screens`}>
                <button
                  type="button"
                  onClick={() => change(q.id, -1)}
                  disabled={counts[q.id] === 0}
                  aria-label={`One fewer ${q.label} screen`}
                  className="w-10 h-10 rounded-full bg-brand-bg text-brand-black flex items-center justify-center hover:bg-brand-lightGray disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Minus aria-hidden="true" className="w-4 h-4" />
                </button>
                <output
                  aria-live="polite"
                  className="w-8 text-center font-mono font-bold text-lg text-brand-black"
                >
                  {counts[q.id]}
                </output>
                <button
                  type="button"
                  onClick={() => change(q.id, 1)}
                  disabled={counts[q.id] === MAX_PER_QUALITY}
                  aria-label={`One more ${q.label} screen`}
                  className="w-10 h-10 rounded-full bg-brand-black text-white flex items-center justify-center hover:bg-brand-orange-dark disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Plus aria-hidden="true" className="w-4 h-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 pt-4 border-t border-brand-black/5 space-y-5">
          <label htmlFor={headroomId} className="flex items-start gap-3 cursor-pointer">
            <input
              id={headroomId}
              type="checkbox"
              checked={headroom}
              onChange={(e) => setHeadroom(e.target.checked)}
              className="mt-1 w-4 h-4 accent-[#C2340F]"
            />
            <span className="text-sm font-sans text-brand-black">
              Add {HEADROOM_PERCENT}% for other internet use
              <span className="block text-xs text-brand-gray">
                Video calls, gaming and downloads share the same connection. This margin is our rule of thumb, not an official figure.
              </span>
            </span>
          </label>

          <div>
            <label
              htmlFor={measuredId}
              className="block text-sm font-sans font-semibold text-brand-black"
            >
              Your measured download speed (optional)
            </label>
            <div className="mt-2 flex items-center gap-2">
              <input
                id={measuredId}
                type="number"
                inputMode="decimal"
                min={0}
                value={measured}
                onChange={(e) => setMeasured(e.target.value)}
                placeholder="e.g. 120"
                className="w-36 rounded-xl border border-brand-black/15 bg-brand-bg px-3 py-2 font-mono text-brand-black focus:outline-none focus:ring-2 focus:ring-brand-orange-dark"
              />
              <span className="text-sm text-brand-gray">Mbps</span>
            </div>
            <p className="mt-1 text-xs text-brand-gray">
              Test on the device you watch on, at the time you usually watch.
            </p>
          </div>
        </div>
      </div>

      {/* Result */}
      <div
        className="lg:col-span-5 rounded-4xl bg-[#101010] text-white p-6 sm:p-8 flex flex-col"
        aria-live="polite"
      >
        <span className="inline-flex items-center gap-2 text-xs font-condensed font-bold tracking-wider uppercase text-brand-green">
          <Gauge aria-hidden="true" className="w-4 h-4" />
          RECOMMENDED MINIMUM
        </span>
        <p className="mt-3 font-display text-6xl sm:text-7xl leading-none">
          {total}
          <span className="text-2xl sm:text-3xl text-white/70"> Mbps</span>
        </p>
        <p className="mt-3 text-sm text-white/70 font-sans">
          {streams === 0
            ? "Add at least one screen to see a result."
            : `${streams} ${streams === 1 ? "stream" : "streams"} need about ${base} Mbps${
                headroom ? `, plus a ${HEADROOM_PERCENT}% margin` : ""
              }.`}
        </p>

        {hasMeasured && streams > 0 && (
          <p
            className={`mt-4 rounded-2xl px-4 py-3 text-sm font-sans ${
              measuredMbps >= total
                ? "bg-brand-green/15 text-brand-green"
                : "bg-white/10 text-white"
            }`}
          >
            {measuredMbps >= total
              ? `Your ${measuredMbps} Mbps should be enough for this setup.`
              : `Your ${measuredMbps} Mbps is below the recommended ${total} Mbps. Try fewer screens, a lower quality, or a wired connection.`}
          </p>
        )}

        <div className="mt-auto pt-6 border-t border-white/10">
          {streams > MAX_CONNECTIONS ? (
            <p className="text-sm text-white/80 font-sans">
              CENLIX plans include up to {MAX_CONNECTIONS} simultaneous connections, so {streams} screens can't all play at once on one plan.
            </p>
          ) : streams > 0 ? (
            <p className="text-sm text-white/80 font-sans">
              You&apos;ll need <strong className="text-white">{connections} {connections === 1 ? "connection" : "connections"}</strong>
              {monthPrice.isAvailable && <> (from {monthPrice.priceFormatted} for 3 months)</>}.
            </p>
          ) : null}
          <Link
            href="/pricing#price-grid"
            className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-full font-condensed font-bold tracking-wider text-sm text-white gradient-orange-cta hover:brightness-110"
          >
            <span>SEE PRICES BY CONNECTIONS</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
