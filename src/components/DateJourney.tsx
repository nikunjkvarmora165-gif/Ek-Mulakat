import { CafeSteamMark } from './CafeSteamMark';
import { Reveal } from './Reveal';

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Arrive to calm warmth',
    description:
      'Step away from city noise into soft music, sheer-curtained light, and your table already prepared.',
  },
  {
    step: '02',
    title: 'Freshly poured coffee',
    description:
      'Start slowly with signature cold coffee, rose cardamom latte, or chilled mocktails brewed to order.',
  },
  {
    step: '03',
    title: 'Plates made for sharing',
    description:
      'Gather over blistered sourdough pizzas, creamy pink sauce penne, and warm pull-apart garlic bread.',
  },
  {
    step: '04',
    title: 'A sweet unhurried finish',
    description:
      'End the evening with fudgy brownie, berry cheesecake, and moments you will want to remember.',
  },
] as const;

export function DateJourney() {
  return (
    <section className="bg-[#fbf8f3] px-3 py-6 md:px-6 md:py-10">
      <div className="espresso-surface luxury-dark-ring relative mx-auto max-w-[1380px] overflow-hidden rounded-[36px] border border-[#44372d] bg-[#1b1612] py-20 text-[#f8f3eb] md:rounded-[52px] md:py-26">
        {/* Subtle warm ambient candlelight glow */}
        <div
          aria-hidden="true"
          className="candle-glow pointer-events-none absolute left-1/2 top-0 h-[400px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(214,164,129,0.22)_0%,rgba(27,22,18,0)_70%)]"
        />

        <div className="relative mx-auto max-w-6xl px-6 md:px-12">
          <Reveal variant="fade-up" className="mx-auto max-w-2xl text-center">
            <CafeSteamMark tone="light" className="mx-auto mb-5" />
            <p className="text-xs font-semibold tracking-[0.26em] text-[#e0b08d] uppercase mb-3">
              THE EXPERIENCE
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.95rem)] font-medium leading-[1.18] text-[#fbf8f3]">
              Your mulakat, <em className="italic text-[#e0b08d]">unhurried.</em>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#d9ccc0] md:text-base">
              Every table follows a quiet rhythm designed around unhurried conversation and fresh pours.
            </p>
          </Reveal>

          <Reveal variant="fade-in" className="relative mt-16">
            {/* Animated horizontal drawing connector line aligned right through circle centers */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[48px] left-[12%] right-[12%] hidden h-px bg-[#4e4035] md:block"
            >
              <div className="timeline-line-draw h-full w-full bg-gradient-to-r from-[#d6a481]/45 via-[#e0b08d] to-[#9a5a42]" />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-7">
              {JOURNEY_STEPS.map((item, index) => (
                <Reveal key={item.step} variant="fade-up" delay={index * 120}>
                  <div className="group relative flex h-full flex-col items-start rounded-[28px] border border-[#4a3d32] bg-[#2a221c] p-6 text-left shadow-[0_18px_36px_-24px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d6a481]/75 hover:bg-[#332922] md:items-center md:text-center">
                    <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#e0b08d]/85 bg-[#1b1612] font-serif text-sm font-medium text-[#e0b08d] tabular-nums transition-all duration-300 group-hover:border-[#e0b08d] group-hover:bg-[#e0b08d] group-hover:text-[#1b1612] group-hover:scale-110">
                      {item.step}
                    </span>
                    <h3 className="mt-5 font-serif text-xl font-medium text-[#fbf8f3] transition-colors duration-200 group-hover:text-[#e0b08d]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#d2c5b7]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
