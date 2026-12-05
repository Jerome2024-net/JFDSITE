import type { CSSProperties, ReactNode } from "react";

type Variant = "up" | "fade" | "mask" | "left";

/**
 * Apparition au défilement, pilotée par public/js/motion.js (IntersectionObserver).
 * Sans JavaScript ou avec « réduire les animations », le contenu reste visible.
 */
export function Reveal({ children, delay = 0, className, variant = "up", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; variant?: Variant; as?: "div" | "li" | "section" }) {
  return (
    <Tag data-reveal={variant} className={className} style={delay ? ({ "--d": `${delay}s` } as CSSProperties) : undefined}>
      {children}
    </Tag>
  );
}
