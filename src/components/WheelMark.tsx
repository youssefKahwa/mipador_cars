import type { SVGProps } from "react";

// The brand mark — a steering wheel sitting on the horizon line, ticked
// like a highway marker strip. Reused as a faint watermark across
// quiet/blank moments (empty states, 404, manifesto) so the identity
// shows up beyond the wordmark.
export function WheelMark(props: SVGProps<SVGSVGElement>) {
  const cx = 300;
  const cy = 100;
  const outerR = 58;
  const hubR = 16;

  const spokeAngles = [90, 210, 330];
  const spokes = spokeAngles.map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x1: cx + hubR * Math.cos(rad),
      y1: cy + hubR * Math.sin(rad),
      x2: cx + outerR * Math.cos(rad),
      y2: cy + outerR * Math.sin(rad),
      key: deg,
    };
  });

  const railTicks = [40, 80, 120, 160, 200, 240, 340, 380, 420, 460, 500, 540].map((x) => ({
    x,
    key: x,
  }));

  return (
    <svg
      viewBox="0 0 600 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="presentation"
      {...props}
    >
      {/* Horizon / road line */}
      <line x1={0} y1={cy} x2={600} y2={cy} stroke="currentColor" strokeWidth={1} opacity={0.6} />
      {railTicks.map(({ x, key }) => (
        <line key={key} x1={x} y1={cy - 5} x2={x} y2={cy + 5} stroke="currentColor" strokeWidth={1} opacity={0.5} />
      ))}

      {/* Wheel rim */}
      <circle cx={cx} cy={cy} r={outerR} stroke="currentColor" strokeWidth={1.25} />
      <circle cx={cx} cy={cy} r={hubR} stroke="currentColor" strokeWidth={1} opacity={0.6} />

      {/* Spokes */}
      {spokes.map(({ x1, y1, x2, y2, key }) => (
        <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth={2} />
      ))}
    </svg>
  );
}
