import { CAFE_INFO } from '../data/cafeData';

interface MobileQuickBarProps {
  onOpenBooking: () => void;
}

export function MobileQuickBar({ onOpenBooking }: MobileQuickBarProps) {
  return (
    <div
      role="navigation"
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#e5ddd1] bg-[#faf8f4]/96 backdrop-blur-sm md:hidden"
    >
      <div className="grid grid-cols-3 divide-x divide-[#e5ddd1] h-14">
        <a
          href="#menu"
          className="flex min-h-[44px] items-center justify-center text-xs font-semibold text-[#29251f] transition-colors hover:text-[#A66E58] whitespace-nowrap"
        >
          Menu
        </a>
        <a
          href={CAFE_INFO.phoneHref}
          className="flex min-h-[44px] items-center justify-center text-xs font-semibold text-[#29251f] transition-colors hover:text-[#A66E58] whitespace-nowrap"
        >
          Call
        </a>
        <button
          type="button"
          onClick={onOpenBooking}
          className="flex min-h-[44px] items-center justify-center bg-[#A66E58] text-xs font-semibold text-[#faf8f4] transition-colors hover:bg-[#80513f] whitespace-nowrap cursor-pointer"
        >
          Book Table
        </button>
      </div>
    </div>
  );
}
