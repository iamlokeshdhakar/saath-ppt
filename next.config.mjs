const always = [
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "same-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
/** The presentations' own page sets a stricter policy itself, in app/show/[school]/route.ts. */
const pages = [{ key: "Content-Security-Policy", value: "base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'" }, { key: "X-Frame-Options", value: "DENY" }];
const nextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  experimental: { agentUpgrade: false },
  headers: async () => [{ source: "/:path*", headers: always }, { source: "/((?!show/).*)", headers: pages }],
};
export default nextConfig;
