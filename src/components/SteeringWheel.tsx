import { useEffect, useId, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";

// The hero's signature piece: a steering wheel that actually turns as the
// visitor moves their cursor across the page — the one mechanic that could
// only exist on a car brand's site, the way a live-ticking dial only made
// sense for a watch brand. Every instance on the page reads the same cursor
// position, so they all turn together, as if wired to the same column.
//
// The rotation lives on an inner <motion.g>, not the outer <svg> — callers
// apply their own sizing/hover-scale/positioning classes via `className` on
// the outer element exactly as they would for a plain image, and Framer
// Motion's inline `transform` for the wheel's turn never collides with a
// Tailwind class like `group-hover:scale-105` on that same outer element.
export function SteeringWheel({
  size = 420,
  maxAngle = 55,
  className,
}: {
  size?: number;
  maxAngle?: number;
  className?: string;
}) {
  const uid = useId();
  const prefersReducedMotion = useReducedMotion();
  const steer = useMotionValue(0); // -1 (full left) .. 1 (full right)
  const smoothSteer = useSpring(steer, { stiffness: 110, damping: 18, mass: 0.7 });
  const rotate = useTransform(smoothSteer, [-1, 1], [-maxAngle, maxAngle]);
  const frame = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const relative = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
        steer.set(Math.max(-1, Math.min(1, relative)));
      });
    };
    const handleLeave = () => steer.set(0);

    window.addEventListener("mousemove", handleMove);
    document.documentElement.addEventListener("mouseleave", handleLeave);
    return () => {
      cancelAnimationFrame(frame.current);
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [steer, prefersReducedMotion]);

  const c = 200;
  const outerR = 178;
  const rimThickness = 30;
  const rimMidR = outerR - rimThickness / 2;
  const hubR = 52;

  // Classic 3-spoke layout: one down, two fanning up-left/up-right.
  const spokeAngles = [-90, 30, 150];
  const spokes = spokeAngles.map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return {
      key: deg,
      x1: c + hubR * Math.cos(rad),
      y1: c + hubR * Math.sin(rad),
      x2: c + (rimMidR - 2) * Math.cos(rad),
      y2: c + (rimMidR - 2) * Math.sin(rad),
    };
  });

  return (
    <svg viewBox="0 0 400 400" width={size} height={size} className={className} role="img" aria-label="Mipador Cars">
      <defs>
        <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2E323A" />
          <stop offset="50%" stopColor="#16181C" />
          <stop offset="100%" stopColor="#0C0D10" />
        </linearGradient>
        <linearGradient id={`${uid}-spoke`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C2C2C0" />
          <stop offset="50%" stopColor="#8B8B8B" />
          <stop offset="100%" stopColor="#5B5E63" />
        </linearGradient>
        <radialGradient id={`${uid}-hub`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#22252B" />
          <stop offset="100%" stopColor="#0C0D10" />
        </radialGradient>
      </defs>

      <motion.g style={{ rotate, transformOrigin: `${c}px ${c}px` }}>
        {/* Rim — leather-wrapped ring with stitch lines along both edges */}
        <circle cx={c} cy={c} r={rimMidR} fill="none" stroke={`url(#${uid}-rim)`} strokeWidth={rimThickness} />
        <circle cx={c} cy={c} r={outerR - 3} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={1} strokeDasharray="2 5" />
        <circle cx={c} cy={c} r={outerR - rimThickness + 3} fill="none" stroke="#ffffff" strokeOpacity={0.25} strokeWidth={1} strokeDasharray="2 5" />

        {/* Thumb grip notches at 9 and 3 o'clock */}
        <circle cx={c - rimMidR} cy={c} r={rimThickness / 2 - 4} fill="#0C0D10" opacity={0.5} />
        <circle cx={c + rimMidR} cy={c} r={rimThickness / 2 - 4} fill="#0C0D10" opacity={0.5} />

        {/* Spokes */}
        {spokes.map((s) => (
          <line
            key={s.key}
            x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2}
            stroke={`url(#${uid}-spoke)`}
            strokeWidth={22}
            strokeLinecap="round"
          />
        ))}
        {spokes.map((s) => (
          <line
            key={`hl-${s.key}`}
            x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2}
            stroke="#ffffff"
            strokeOpacity={0.15}
            strokeWidth={3}
            strokeLinecap="round"
          />
        ))}

        {/* Hub badge */}
        <circle cx={c} cy={c} r={hubR} fill={`url(#${uid}-hub)`} stroke="#ffffff" strokeOpacity={0.25} strokeWidth={1.5} />
        <circle cx={c} cy={c} r={hubR - 9} fill="none" stroke="#ffffff" strokeOpacity={0.1} strokeWidth={0.75} />

        <path id={`${uid}-arc`} d={`M ${c - hubR + 16} ${c - 4} A ${hubR - 16} ${hubR - 16} 0 0 1 ${c + hubR - 16} ${c - 4}`} fill="none" />
        <text fontSize={9} fontFamily="var(--font-display)" letterSpacing={2} fill="#ffffff" fillOpacity={0.85}>
          <textPath href={`#${uid}-arc`} startOffset="50%" textAnchor="middle">
            MIPADOR
          </textPath>
        </text>
        <text x={c} y={c + 20} textAnchor="middle" fontSize={8} fontFamily="var(--font-mono)" letterSpacing={2.5} fill="#9AA0AC">
          CARS
        </text>
      </motion.g>
    </svg>
  );
}
