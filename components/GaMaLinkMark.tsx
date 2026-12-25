/**
 * The GaMa Link icon (the navy and orange interlocking "link" with a speech
 * tail), from Red's "GaMa Link Logo" design in Canva, on a transparent
 * background. Square; size it with a height and width class (`h-8 w-8`).
 */
export default function GaMaLinkMark({
  className = "h-8 w-8",
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small static PNG; the optimiser adds nothing
    <img
      src="/brand/gama-link-mark.png"
      width={287}
      height={287}
      alt={title ?? ""}
      aria-hidden={title ? undefined : true}
      decoding="async"
      className={`object-contain ${className}`}
    />
  );
}
