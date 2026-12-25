/**
 * GaMa Link mark (proposed): six nodes, one for each of M5 to M10, on a ring,
 * each joined to an orange centre point, on a navy tile. It echoes the
 * integration diagram it sits in and uses the GaMatech navy and orange.
 *
 * Inline SVG, so it stays sharp at any size. Size it by height
 * (`h-8 w-8`); it is square.
 */

/** Six node centres on a ring of radius 13 around (24, 24), clockwise from the top. */
const NODES = Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 3) * i - Math.PI / 2;
  return { x: 24 + 13 * Math.cos(a), y: 24 + 13 * Math.sin(a) };
});

const RING = NODES.map((n) => `${n.x.toFixed(2)},${n.y.toFixed(2)}`).join(" ");

export default function GaMaLinkMark({
  className = "h-8 w-8",
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect width="48" height="48" rx="12" fill="#0a1a3e" />
      {/* Ring: the systems linked to each other */}
      <polygon points={RING} fill="none" stroke="#95aedd" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Spokes: each system linked through GaMa Link */}
      {NODES.map((n, i) => (
        <line key={i} x1="24" y1="24" x2={n.x} y2={n.y} stroke="#fd7b36" strokeWidth="1.8" strokeLinecap="round" />
      ))}
      {NODES.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r="3.4" fill="#ffffff" />
      ))}
      <circle cx="24" cy="24" r="5.6" fill="#e7580a" />
      <circle cx="24" cy="24" r="2.2" fill="#ffffff" />
    </svg>
  );
}
