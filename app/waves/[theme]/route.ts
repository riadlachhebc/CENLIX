import { buildWaveMeshSvg, WAVE_THEMES, WaveTheme } from "@/lib/waveMesh";

// Prerendered at build time: /waves/purple, /waves/dark, ...
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(WAVE_THEMES).map((theme) => ({ theme }));
}

export function GET(_request: Request, { params }: { params: { theme: string } }) {
  return new Response(buildWaveMeshSvg(params.theme as WaveTheme), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
