export function FloatingSaweriaButton() {
  return (
    <a
      href="https://saweria.co/hndragnwn"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Dukung via Saweria"
      className="fixed right-5 top-[104px] z-50 inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-3 text-sm font-semibold text-zinc-900 shadow-lg transition-all hover:scale-105 hover:bg-amber-300 active:scale-95"
    >
      <span className="text-base">☕</span>
      <span className="hidden flex-col items-start sm:flex">
        <span>Traktir Kopi</span>
        <span className="text-[10px] font-medium">via saweria</span>
      </span>
    </a>
  );
}
