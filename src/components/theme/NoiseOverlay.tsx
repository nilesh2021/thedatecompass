/**
 * Film-grain texture. Rendered as a small repeating tile (not one full-screen filter)
 * and hidden on phones/tablets, where a fixed blended layer costs scroll performance.
 */
export default function NoiseOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[60] hidden opacity-[0.05] mix-blend-overlay lg:block"
      aria-hidden
      style={{
        backgroundSize: "256px 256px",
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg width='256' height='256' viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    />
  );
}
