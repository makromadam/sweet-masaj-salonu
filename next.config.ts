import type { NextConfig } from "next";

/**
 * Indexed old URL redirect inventory (FAZ 1).
 *
 * These paths were indexed under the previous website. We send permanent (308)
 * redirects so existing equity/links are not lost to a 404. We do NOT blindly
 * redirect every old URL to "/": massage/hamam service pages point at the
 * services anchor that exists today (#hizmetler), and pages whose dedicated
 * section does not exist yet (about, contact, and the unverified /g7-masaji/)
 * point at the homepage root.
 *
 * `skipTrailingSlashRedirect` is enabled so Next.js does NOT first 308 the
 * trailing-slash form to the slash-less form (which would create a redirect
 * chain or, worse, dead-end at a 404). We instead match both forms explicitly
 * so every indexed URL resolves to its destination in a single hop, and truly
 * unknown URLs keep returning a real 404.
 *
 * FAZ 2: once the richer one-page sections exist, re-point these to the
 * specific anchors documented in LOCAL_SEO_LAUNCH_CHECKLIST.md, e.g.
 *   /hakkimizda/         -> /#hakkimizda
 *   /iletisim/           -> /#iletisim
 *   /antistres-masaji/   -> /#masaj-hizmetleri
 *   /g7-masaji/          -> /#hamam   (only after the old page intent is verified)
 */
const oldUrlRedirects: { source: string; destination: string }[] = [
  { source: "/hakkimizda", destination: "/" },
  { source: "/iletisim", destination: "/" },
  { source: "/antistres-masaji", destination: "/#hizmetler" },
  { source: "/aromaterapi-masaji", destination: "/#hizmetler" },
  { source: "/spor-masaji", destination: "/#hizmetler" },
  { source: "/el-ayak-masaji", destination: "/#hizmetler" },
  { source: "/bolgesel-masajlar", destination: "/#hizmetler" },
  { source: "/g7-masaji", destination: "/" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Take full control of trailing-slash handling so old-URL redirects are
  // single-hop and unknown URLs 404 instead of being normalized to a 308.
  skipTrailingSlashRedirect: true,
  async redirects() {
    // Match both the trailing-slash form (how the old URLs were indexed) and
    // the slash-less form, each mapping directly to its destination.
    return oldUrlRedirects.flatMap(({ source, destination }) => [
      { source: `${source}/`, destination, permanent: true },
      { source, destination, permanent: true },
    ]);
  },
};

export default nextConfig;
