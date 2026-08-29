import type { SVGProps } from "react";

// Compact steering-wheel mark for tight spaces (navbar, footer, favicon).
// See WheelMark for the wide watermark variant of the same idea.
export function WheelIcon(props: SVGProps<SVGSVGElement>) {
  const cx = 20;
  const cy = 20;
  const r = 17;
  const hubR = 4;

  const spokeAngles = [90, 210, 330];
  const spokes = spokeAngles.map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x1: cx + hubR * Math.cos(rad),
      y1: cy + hubR * Math.sin(rad),
      x2: cx + r * Math.cos(rad),
      y2: cy + r * Math.sin(rad),
      key: deg,
    };
  });

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="presentation"
      {...props}
    >
      <circle cx={cx} cy={cy} r={r} stroke="currentColor" strokeWidth={1.75} />
      {spokes.map(({ x1, y1, x2, y2, key }) => (
        <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" />
      ))}
      <circle cx={cx} cy={cy} r={hubR} stroke="currentColor" strokeWidth={1.75} />
    </svg>
  );
}
