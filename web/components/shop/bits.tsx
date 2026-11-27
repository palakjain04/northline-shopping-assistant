import Link from "next/link";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatINR, formatINRShort } from "@/lib/format";
import { swatchFor } from "@/lib/catalog";
import { BRAND } from "@/lib/brand";

/** Northline mountain-line mark (original artwork). */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 28" aria-hidden className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 25 L14 7 L21 17 L27 10 L38 25" stroke="currentColor" strokeWidth="3.2" />
      <path d="M2 25 H38" stroke="currentColor" strokeWidth="3.2" opacity="0.45" />
    </svg>
  );
}

/**
 * Text wordmark for the brand in lib/brand.ts. "Demo" stays visible next to it.
 * tone: "light" = on dark backgrounds, "dark" = on white.
 */
export function Logo({
  className,
  size = "md",
  label = true,
  tone = "light",
}: {
  className?: string;
  /** kept for compatibility with the RE version; ignored */
  variant?: "red" | "white";
  size?: "sm" | "md" | "lg";
  label?: boolean;
  tone?: "light" | "dark";
}) {
  const text = size === "sm" ? "text-[22px]" : size === "lg" ? "text-[40px]" : "text-[26px] md:text-[32px]";
  const mark = size === "sm" ? "h-4" : size === "lg" ? "h-8" : "h-5 md:h-6";
  return (
    <Link href="/" aria-label={`${BRAND.fullName} (demo), home`} className={cn("group inline-flex items-center gap-3", className)}>
      <span className="inline-flex items-center gap-2">
        <BrandMark className={cn("w-auto text-re-red", mark)} />
        <span className={cn("font-display leading-none tracking-[0.06em]", text, tone === "light" ? "text-white" : "text-ink")}>
          {BRAND.name.toUpperCase()}
        </span>
      </span>
      {label && (
        <span className={cn("t-eyebrow hidden border-l pl-3 leading-tight sm:inline", tone === "light" ? "border-white/25 text-white/70" : "border-black/20 text-mute")}>
          {BRAND.descriptor}
          <br />
          <span className="text-gold">Demo</span>
        </span>
      )}
    </Link>
  );
}

export function Price({ price, mrp, size = "md", short = false }: { price: number; mrp: number; size?: "sm" | "md" | "lg"; short?: boolean }) {
  const fmt = short ? formatINRShort : formatINR;
  const off = mrp > price ? Math.round(((mrp - price) * 100) / mrp) : 0;
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      {off > 0 && (
        <span className={cn("t-mrp", size === "sm" && "text-[14px]")}>
          <span className="sr-only">Was </span>
          {fmt(mrp)}
        </span>
      )}
      <span className={cn("t-price", size === "sm" && "text-[18px]", size === "lg" && "text-[34px]", off > 0 && size !== "lg" && "text-ink")}>
        {off > 0 && <span className="sr-only">Now </span>}
        {fmt(price)}
      </span>
      {off > 0 && size !== "sm" && <span className="font-condensed text-[15px] font-semibold text-sale-red">{off}% off</span>}
    </div>
  );
}

export function Stars({ rating, count, className }: { rating: number; count?: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1 text-[13px]", className)}>
      <span className="sr-only">Rated {rating} out of 5</span>
      <span aria-hidden className="flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className="size-3.5"
            strokeWidth={1.5}
            fill={rating >= i - 0.5 ? "currentColor" : "none"}
          />
        ))}
      </span>
      <span aria-hidden className="font-medium">{rating.toFixed(1)}</span>
      {count != null && <span className="text-mute">({count})</span>}
    </div>
  );
}

export function SwatchDot({ color, size = 10, round = false, className }: { color: string; size?: number; round?: boolean; className?: string }) {
  const bg = swatchFor(color);
  return (
    <span
      title={color}
      className={cn("inline-block shrink-0 border border-black/15", round && "rounded-full", className)}
      style={{ width: size, height: size, background: bg }}
    />
  );
}

export function SwatchRow({ colors, max = 3, round = false, size = 10 }: { colors: string[]; max?: number; round?: boolean; size?: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-label={`Colours: ${colors.join(", ")}`}>
      {colors.slice(0, max).map((c) => (
        <SwatchDot key={c} color={c} round={round} size={size} />
      ))}
      {colors.length > max && <span className="text-[11px] text-mute">+{colors.length - max}</span>}
    </div>
  );
}

export function DemoNote({ className }: { className?: string }) {
  return <p className={cn("text-[12px] text-mute", className)}>Demo - not a live store. All products and prices are fictional.</p>;
}
