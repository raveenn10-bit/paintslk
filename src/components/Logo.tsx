/** Harsh Apex Projects wordmark: a paint-drop "A" mark in brand colours plus the name. */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden>
        <defs>
          <linearGradient id="hap-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e4007c" />
            <stop offset=".35" stopColor="#f39200" />
            <stop offset=".65" stopColor="#3aaa35" />
            <stop offset="1" stopColor="#0097d7" />
          </linearGradient>
        </defs>
        <path d="M20 2 C20 2 6 18 6 26 a14 14 0 0 0 28 0 C34 18 20 2 20 2Z" fill="url(#hap-g)" />
        <path d="M13.5 31 L20 14 L26.5 31 M16 25.5 h8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="leading-none">
        <span className={`block text-[17px] font-black tracking-[-0.03em] ${light ? "text-white" : "text-ink"}`}>Harsh Apex</span>
        <span className={`mt-0.5 block text-[9.5px] font-bold uppercase tracking-[0.32em] ${light ? "text-white/75" : "text-mute"}`}>Projects</span>
      </span>
    </span>
  );
}
