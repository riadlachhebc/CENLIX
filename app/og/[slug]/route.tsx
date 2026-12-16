import { ImageResponse } from "next/og";
import { blogPosts } from "@/lib/blogData";
import { SITE_HOST } from "@/lib/seo";
import { ACCENT, SECOND } from "@/components/figureKit";

/**
 * 1200×630 share image for each article, served at /og/<slug> and used as the
 * article's og:image, twitter:image and Article schema image.
 *
 * Edge runtime: the Node build of next/og fails on Windows (it builds a file
 * path from a URL with path.join). On the edge, ImageResponse sends
 * "Cache-Control: public, immutable, no-transform, max-age=31536000", so each
 * image is drawn once per deployment and then served from cache.
 */
export const runtime = "edge";

const antonFont = fetch(new URL("../../../assets/og-fonts/Anton-Regular.ttf", import.meta.url)).then((r) =>
  r.arrayBuffer()
);
const markImage = fetch(new URL("../../../assets/brand/cenlix-mark-og.png", import.meta.url))
  .then((r) => r.arrayBuffer())
  .then((buf) => {
    const bytes = new Uint8Array(buf);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return `data:image/png;base64,${btoa(bin)}`;
  });
const barlowFont = fetch(new URL("../../../assets/og-fonts/BarlowCondensed-Bold.ttf", import.meta.url)).then((r) =>
  r.arrayBuffer()
);

export async function GET(_request: Request, { params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return new Response("Not found", { status: 404 });

  const [anton, barlow, mark] = await Promise.all([antonFont, barlowFont, markImage]);

  const a = ACCENT[post.theme];
  const b = SECOND[post.theme];
  const titleSize = post.title.length > 60 ? 64 : post.title.length > 40 ? 76 : 88;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#121212",
          backgroundImage: `radial-gradient(circle at 88% 12%, ${a}55 0%, transparent 45%), radial-gradient(circle at 8% 100%, ${b}33 0%, transparent 45%)`,
          color: "#F5F5F2",
          fontFamily: "Barlow",
        }}
      >
        {/* Top row: wordmark and category */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the browser */}
            <img src={mark} width={56} height={56} alt="" />
            <div style={{ fontFamily: "Anton", fontSize: 44, letterSpacing: 2 }}>CENLIX</div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 24px",
              borderRadius: 999,
              background: a,
              color: "#101010",
              fontSize: 26,
              letterSpacing: 2,
            }}
          >
            {post.category}
          </div>
        </div>

        {/* Title: one item per word, so hyphenated words such as WI-FI never split */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontFamily: "Anton",
            fontSize: titleSize,
            lineHeight: 1.05,
            letterSpacing: 1,
            maxWidth: 1000,
          }}
        >
          {post.title.split(" ").map((word, i) => (
            <span key={i} style={{ marginRight: titleSize * 0.26 }}>
              {word}
            </span>
          ))}
        </div>

        {/* Bottom row: domain and accent bars */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 30, letterSpacing: 2, color: "rgba(245,245,242,0.7)" }}>
            {`${SITE_HOST.toUpperCase()} · IPTV GUIDES`}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ width: 90, height: 12, borderRadius: 6, background: "#FF4A27" }} />
            <div style={{ width: 54, height: 12, borderRadius: 6, background: a }} />
            <div style={{ width: 30, height: 12, borderRadius: 6, background: b }} />
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Anton", data: anton, weight: 400, style: "normal" },
        { name: "Barlow", data: barlow, weight: 700, style: "normal" },
      ],
    }
  );
}
