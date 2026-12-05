"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageIcon, Play, X } from "lucide-react";

export type GalleryView = {
  id: string;
  album: string;
  caption: string;
  date: string | null;
  type: "image" | "video";
  src: string | null;
  video: string | null;
  credit: string | null;
};

type Labels = { all: string; open: string; close: string; prev: string; next: string; counter: string; placeholder: string; credit: string };

export function GalleryGrid({ items, labels }: { items: GalleryView[]; labels: Labels }) {
  const albums = useMemo(() => Array.from(new Set(items.map((i) => i.album))), [items]);
  const [album, setAlbum] = useState<string | null>(null);
  const shown = album ? items.filter((i) => i.album === album) : items;
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const open = (i: number, el: HTMLElement) => {
    opener.current = el;
    setIndex(i);
  };
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) {
      d.close();
      opener.current?.focus();
    }
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index !== null ? shown[index] : null;

  return (
    <>
      {albums.length > 1 && (
        <div className="-mx-1 flex gap-1 overflow-x-auto pb-2" role="group">
          {[null, ...albums].map((a) => (
            <button
              key={a ?? "all"}
              type="button"
              aria-pressed={a === album}
              onClick={() => setAlbum(a)}
              className={`shrink-0 px-4 py-2.5 text-sm transition-colors ${a === album ? "bg-night text-ivory" : "text-muted hover:text-night"}`}
            >
              {a ?? labels.all}
            </button>
          ))}
        </div>
      )}

      <ul className="mt-8 columns-1 md:mt-12 gap-4 sm:columns-2 lg:columns-3">
        {shown.map((g, i) => (
          <li key={g.id} className="mb-4 break-inside-avoid">
            <figure>
              <button
                type="button"
                onClick={(e) => open(i, e.currentTarget)}
                className="group relative block w-full overflow-hidden bg-ivory-deep text-left"
                aria-label={`${labels.open} : ${g.caption}`}
              >
                {g.src ? (
                  <Image src={g.src} alt={g.caption} width={800} height={1000} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-editorial)] group-hover:scale-[1.03]" />
                ) : (
                  <span
                    className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 p-6 text-center"
                    style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent 0 14px, rgba(179,154,101,.10) 14px 15px)" }}
                  >
                    <ImageIcon className="h-6 w-6 text-gold-ink" strokeWidth={1.25} aria-hidden="true" />
                    <span className="eyebrow">{labels.placeholder}</span>
                  </span>
                )}
                {g.type === "video" && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-night/80 text-ivory">
                      <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                    </span>
                  </span>
                )}
              </button>
              <figcaption className="mt-3 flex flex-col gap-1 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <span className="font-serif text-[1.1rem] leading-snug text-night">{g.caption}</span>
                {g.date ? <span className="shrink-0 text-xs text-muted">{g.date}</span> : null}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={close}
        onClick={(e) => e.target === dialog.current && close()}
        aria-label={current?.caption}
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink/95 p-0 text-ivory backdrop:bg-ink/90"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-4 text-sm text-ivory/80">
              <span>{labels.counter.replace("{current}", String((index ?? 0) + 1)).replace("{total}", String(shown.length))}</span>
              <button type="button" onClick={close} className="inline-flex h-11 w-11 items-center justify-center" aria-label={labels.close} autoFocus>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
              {current.type === "video" && current.video ? (
                <iframe src={current.video} title={current.caption} className="aspect-video w-full max-w-5xl" allow="fullscreen; picture-in-picture" loading="lazy" />
              ) : current.src ? (
                <div className="relative h-full w-full">
                  <Image src={current.src} alt={current.caption} fill sizes="100vw" className="object-contain" />
                </div>
              ) : (
                <p className="eyebrow !text-gold">{labels.placeholder}</p>
              )}
              {shown.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label={labels.prev} className="absolute left-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center text-ivory/80 hover:text-ivory md:left-6">
                    <ChevronLeft className="h-7 w-7" strokeWidth={1.25} />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label={labels.next} className="absolute right-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center text-ivory/80 hover:text-ivory md:right-6">
                    <ChevronRight className="h-7 w-7" strokeWidth={1.25} />
                  </button>
                </>
              )}
            </div>
            <div className="px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 text-center">
              <p className="font-serif text-xl">{current.caption}</p>
              <p className="mt-1 text-xs text-ivory/60">
                {[current.album, current.date, current.credit ? `${labels.credit} : ${current.credit}` : null].filter(Boolean).join(" · ")}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
