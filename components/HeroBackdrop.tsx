/**
 * Hero ambient layer — subtle on mobile, dramatic on desktop.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Siren — desktop only (too heavy on mobile) */}
      <div className="hidden md:block absolute -top-[20%] -right-[20%] w-[80vmax] h-[80vmax] siren animate-siren-spin opacity-50" />
      {/* Pulse halo */}
      <div className="absolute top-0 right-0 w-[60vmax] h-[60vmax] rounded-full bg-khaate-ember/10 blur-3xl animate-siren-pulse" />
      <div className="absolute inset-0 riso" />
      <div className="hidden md:block absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-khaate-ember/20 to-transparent" />
      <div className="absolute -bottom-[15%] -left-[10%] w-[50vmax] h-[50vmax] rounded-full bg-khaate-gold/5 blur-3xl" />
    </div>
  );
}
