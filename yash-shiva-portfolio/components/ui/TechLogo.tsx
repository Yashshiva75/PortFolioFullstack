import type { Tech } from "@/lib/tech";

/** Monochrome by default; pass `color` to show the brand colour. */
export default function TechLogo({ t, size = 18, color = false }: { t: Tech; size?: number; color?: boolean }) {
  const fill = color ? t.hex : "currentColor";
  if (!t.path) {
    return (
      <span
        className="grid place-items-center rounded-[3px] border border-current font-mono font-semibold leading-none"
        style={{ width: size, height: size, fontSize: size * (t.badge!.length > 3 ? 0.27 : 0.34), color: color ? t.hex : undefined }}
        aria-label={t.name}
      >
        {t.badge}
      </span>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} role="img" aria-label={t.name}>
      <path d={t.path} />
    </svg>
  );
}
