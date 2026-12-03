import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  bagCount: number;
  bagTotal: number;
  onOpenBag: () => void;
}

export function Header({ bagCount, bagTotal, onOpenBag }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE2DF] bg-[#F6F7F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[#111A1D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D6E6E]"
        >
          Fluid Motion TV
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#526065]"
        >
          <a
            href="#catalog"
            className="hover:text-[#111A1D] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#0D6E6E]"
          >
            Catalog
          </a>
          <a
            href="#harmonic-tiers"
            className="hover:text-[#111A1D] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#0D6E6E]"
          >
            Harmonic Tiers
          </a>
          <a
            href="#audio-deck"
            className="hover:text-[#111A1D] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#0D6E6E]"
          >
            Audio Deck
          </a>
          <a
            href="#sovereign-matrix"
            className="hover:text-[#111A1D] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#0D6E6E]"
          >
            3x3 Matrix
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0D6E6E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#095252] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">
              Bag ({bagCount}){bagTotal > 0 ? ` · $${bagTotal.toLocaleString()}` : ''}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
