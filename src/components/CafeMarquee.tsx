const MARQUEE_PHRASES = [
  'The Date Café · Rajkot',
  '100% Pure Vegetarian',
  'Small-Batch Roasted Coffee',
  'Candlelight Corners for Two',
  'Wood-Fired Sourdough Pizza',
  'Eggless Artisan Patisserie',
  'Every Meeting Has a Story',
] as const;

export function CafeMarquee() {
  const items = [...MARQUEE_PHRASES, ...MARQUEE_PHRASES];

  return (
    <div
      aria-hidden="true"
      className="cafe-marquee w-full overflow-hidden border-y border-[#3d362e] bg-[#29251f] py-3.5 text-[#f0ebe3]"
    >
      <div className="cafe-marquee-track">
        {items.map((phrase, index) => (
          <span
            key={`${phrase}-${index}`}
            className="inline-flex items-center gap-7 px-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#e5ddd1] whitespace-nowrap shrink-0"
          >
            <span
              className={
                index % 2 === 1
                  ? 'font-serif italic normal-case tracking-normal text-[16px] text-[#d3a28c]'
                  : ''
              }
            >
              {phrase}
            </span>
            <span className="inline-block h-1.5 w-1.5 rotate-45 border border-[#d3a28c]/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
