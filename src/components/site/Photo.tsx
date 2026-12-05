import Image from "next/image";
import { Placeholder } from "./Placeholder";

type Props = {
  src: string | null | undefined;
  alt: string;
  label?: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  credit?: string | null;
};

/** Image optimisée (chargement différé par défaut) ou emplacement « photo à fournir ». */
export function Photo({ src, alt, label, sizes, className = "", priority, credit }: Props) {
  return (
    <div className={`relative overflow-hidden bg-ivory-deep ${className}`}>
      {src ? (
        <>
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top transition-transform duration-[1.2s] ease-[var(--ease-editorial)] group-hover:scale-[1.03]" />
          {credit ? <span className="absolute bottom-0 right-0 bg-ink/55 px-2 py-0.5 text-[0.65rem] text-ivory/90">© {credit}</span> : null}
        </>
      ) : (
        <Placeholder label={label} />
      )}
    </div>
  );
}
