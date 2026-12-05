type Props = { className?: string; tone?: "night" | "ivory" };

/**
 * Monogramme « JFD » : capitales Cormorant Garamond vectorisées (indépendantes des polices),
 * le F ligaturé au D, la boucle du J sous le F, double filet or et losange sur fond bleu nuit.
 * Le fichier src/app/icon.svg en est la déclinaison favicon.
 */
export const MONOGRAM_PATH =
  "M39.32 37.5Q39.46 37.5 39.46 37.84Q39.46 38.17 39.32 38.17Q37.67 38.17 36.84 38.51Q36 38.84 35.73 39.68Q35.46 40.52 35.46 42.15V73.65Q35.46 79.3 32.75 82.71Q30.04 86.11 24.9 86.11Q22.92 86.11 21.75 85.38Q20.58 84.65 20.58 83.43Q20.58 82.55 21.13 81.9Q21.67 81.25 22.78 81.25Q23.91 81.25 24.5 81.81Q25.09 82.36 25.46 83.11Q25.84 83.86 26.26 84.43Q26.69 85 27.48 85Q29.18 85 30.07 82.85Q30.95 80.69 30.95 75.69V42.04Q30.95 40.41 30.57 39.6Q30.18 38.79 29.07 38.48Q27.95 38.17 25.69 38.17Q25.58 38.17 25.58 37.84Q25.58 37.5 25.69 37.5Q27.36 37.5 29.23 37.58Q31.1 37.67 33.14 37.67Q35 37.67 36.55 37.58Q38.09 37.5 39.32 37.5ZM40.22 72.5Q40.08 72.5 40.08 72.16Q40.08 71.83 40.22 71.83Q42.25 71.83 43.25 71.55Q44.25 71.27 44.59 70.43Q44.93 69.59 44.93 67.96V42.04Q44.93 40.41 44.6 39.6Q44.28 38.79 43.31 38.48Q42.35 38.17 40.4 38.17Q40.26 38.17 40.26 37.84Q40.26 37.5 40.4 37.5H63.28Q63.81 37.5 63.81 38L63.92 45.08Q63.92 45.23 63.63 45.25Q63.33 45.28 63.28 45.11Q62.88 42.02 61.09 40.42Q59.3 38.82 56.38 38.82H53.5Q51.08 38.82 50.22 39.51Q49.36 40.21 49.36 42.09V67.74Q49.36 69.42 49.82 70.29Q50.29 71.16 51.7 71.49Q53.11 71.83 55.91 71.83Q56.05 71.83 56.05 72.16Q56.05 72.5 55.91 72.5Q54.06 72.5 51.91 72.44Q49.76 72.39 47.07 72.39Q45.18 72.39 43.4 72.44Q41.62 72.5 40.22 72.5ZM60.45 60.29Q60.45 57.9 59.01 56.75Q57.56 55.6 54.38 55.6H47.25V54.31H54.53Q57.62 54.31 59.01 53.29Q60.39 52.27 60.39 50.25Q60.39 50.13 60.73 50.13Q61.07 50.13 61.07 50.25Q61.07 52 61.04 52.95Q61.01 53.91 61.01 54.97Q61.01 56.28 61.07 57.55Q61.12 58.81 61.12 60.29Q61.12 60.43 60.79 60.43Q60.45 60.43 60.45 60.29ZM80.57 72.72Q78.9 72.72 76.43 72.56Q73.96 72.39 71.88 72.39Q69.98 72.39 68.23 72.44Q66.48 72.5 65.07 72.5Q64.96 72.5 64.96 72.16Q64.96 71.83 65.07 71.83Q67.02 71.83 68.02 71.55Q69.02 71.27 69.35 70.43Q69.69 69.59 69.69 67.96V42.04Q69.69 40.41 69.36 39.6Q69.02 38.79 68.06 38.48Q67.09 38.17 65.16 38.17Q65.02 38.17 65.02 37.84Q65.02 37.5 65.16 37.5Q66.55 37.5 68.27 37.58Q69.98 37.67 71.89 37.67Q73.79 37.67 76 37.53Q78.21 37.39 79.79 37.39Q85.71 37.39 90.11 39.63Q94.52 41.87 96.97 45.73Q99.42 49.6 99.42 54.41Q99.42 58.61 97.93 62Q96.45 65.39 93.83 67.77Q91.21 70.15 87.79 71.44Q84.38 72.72 80.57 72.72ZM80.01 71.74Q84.2 71.74 87.42 69.89Q90.63 68.04 92.48 64.43Q94.32 60.82 94.32 55.64Q94.32 50.79 92.6 46.88Q90.89 42.97 87.76 40.66Q84.63 38.34 80.32 38.34Q76.97 38.34 75.54 39Q74.12 39.66 74.12 42.15V67.35Q74.12 69.6 75.24 70.67Q76.35 71.74 80.01 71.74Z";

export function Monogram({ className = "h-10 w-10", tone = "night" }: Props) {
  // Sur fond nuit (pied de page), le cadre reste visible ; sur fond ivoire, le carré nuit fait écusson.
  const bg = tone === "ivory" ? "var(--color-night-soft)" : "var(--color-night)";
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="jfd-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D2BC8A" />
          <stop offset="0.55" stopColor="#B39A65" />
          <stop offset="1" stopColor="#8F7748" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill={bg} />
      <rect x="4.5" y="4.5" width="111" height="111" fill="none" stroke="#B39A65" strokeWidth="1.6" />
      <rect x="9" y="9" width="102" height="102" fill="none" stroke="#B39A65" strokeOpacity="0.8" strokeWidth="0.7" />
      <path transform="translate(0 -3.5)" fill="url(#jfd-gold)" d={MONOGRAM_PATH} />
      <path d="M49 92.5h8.4M62.6 92.5H71" stroke="#B39A65" strokeWidth="0.8" />
      <path d="M60 90.2l2.3 2.3-2.3 2.3-2.3-2.3z" fill="#B39A65" />
    </svg>
  );
}

export function Wordmark({ tone = "night" }: { tone?: "night" | "ivory" }) {
  return (
    <span className="flex items-center gap-3 sm:gap-3.5">
      <Monogram className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" tone={tone} />
      <span className={`font-serif text-[1rem] leading-none tracking-[-0.01em] min-[400px]:text-[1.08rem] sm:text-[1.35rem] ${tone === "night" ? "text-night" : "text-ivory"}`}>
        <span className="hidden sm:inline">Joseph Fifamè </span>
        <span className="max-[374px]:hidden sm:hidden">Joseph </span>
        <span className="tracking-[0.04em]">DJOGBENOU</span>
      </span>
    </span>
  );
}
