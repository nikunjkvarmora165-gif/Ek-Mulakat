import { CAFE_INFO } from '../data/cafeData';

interface MobileQuickBarProps {
  onOpenBooking: () => void;
}

export function MobileQuickBar({ onOpenBooking }: MobileQuickBarProps) {
  return (
    <div
      role="navigation"
      aria-label="Quick actions"
      className="fixed inset-x-4 bottom-3.5 z-30 rounded-full border border-[#dfd1bf] bg-[#fbf8f3]/95 p-1.5 shadow-[0_18px_42px_-14px_rgba(27,22,18,0.38)] backdrop-blur-xl md:hidden"
    >
      <div className="grid grid-cols-3 gap-1 h-11">
        <a
          href="#menu"
          className="flex min-h-[44px] items-center justify-center rounded-full text-xs font-semibold text-[#1b1612] transition-colors hover:bg-[#f2eae0] hover:text-[#9a5a42] whitespace-nowrap"
        >
          Menu
        </a>
        <a
          href={CAFE_INFO.phoneHref}
          className="flex min-h-[44px] items-center justify-center rounded-full text-xs font-semibold text-[#1b1612] transition-colors hover:bg-[#f2eae0] hover:text-[#9a5a42] whitespace-nowrap"
        >
          Call
        </a>
        <button
          type="button"
          onClick={onOpenBooking}
          className="flex min-h-[44px] items-center justify-center rounded-full bg-[#9a5a42] text-xs font-semibold text-[#fbf8f3] transition-colors hover:bg-[#74402d] whitespace-nowrap cursor-pointer"
        >
          Book Table
        </button>
      </div>
    </div>
  );
}
