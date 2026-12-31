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
    <div aria-hidden="true" className="bg-[#fbf8f3] px-3 py-4 md:px-6 md:py-5">
      <div className="cafe-marquee luxury-dark-ring mx-auto max-w-7xl overflow-hidden rounded-full border border-[#3e332a] bg-gradient-to-r from-[#1b1612] via-[#261e18] to-[#1b1612] py-3.5 text-[#f2eae0]">
        <div className="cafe-marquee-track">
          {items.map((phrase, index) => (
            <span
              key={`${phrase}-${index}`}
              className="inline-flex items-center gap-7 px-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#e8ded1] whitespace-nowrap shrink-0"
            >
              <span
                className={
                  index % 2 === 1
                    ? 'font-serif italic normal-case tracking-normal text-[16px] text-[#d6a481]'
                    : ''
                }
              >
                {phrase}
              </span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d6a481]/80" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
