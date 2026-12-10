/**
 * Per-stream planning figures for the IPTV speed calculator.
 * Based on the FCC Broadband Speed Guide (HD 5–8 Mbps, 4K 25 Mbps) and the
 * Netflix Help Center (720p 3, 1080p 5, 4K 15 Mbps). We plan with the FCC
 * figures because live TV is encoded in real time and can need more
 * bandwidth than on-demand video at the same resolution.
 */
export const STREAM_QUALITIES = [
  { id: "hd", label: "HD (720p)", mbps: 5, basis: "FCC HD guideline, lower end (5 Mbps)" },
  { id: "fhd", label: "Full HD (1080p)", mbps: 8, basis: "FCC HD guideline, upper end (8 Mbps)" },
  { id: "uhd", label: "4K Ultra HD", mbps: 25, basis: "FCC 4K guideline (25 Mbps)" },
] as const;

export type StreamQualityId = (typeof STREAM_QUALITIES)[number]["id"];

/** Our own planning margin for other internet use; not an official figure. */
export const HEADROOM_PERCENT = 25;

export const SPEED_SOURCES = [
  { label: "FCC: Broadband Speed Guide", url: "https://www.fcc.gov/consumers/guides/broadband-speed-guide" },
  { label: "Netflix Help Center: Internet connection speed recommendations", url: "https://help.netflix.com/en/node/306" },
];

export function requiredMbps(
  counts: Record<StreamQualityId, number>,
  withHeadroom: boolean
): { streams: number; base: number; total: number } {
  const streams = STREAM_QUALITIES.reduce((n, q) => n + counts[q.id], 0);
  const base = STREAM_QUALITIES.reduce((sum, q) => sum + counts[q.id] * q.mbps, 0);
  const total = withHeadroom ? Math.ceil(base * (1 + HEADROOM_PERCENT / 100)) : base;
  return { streams, base, total };
}
