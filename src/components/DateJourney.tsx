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
    <section className="espresso-surface relative border-y border-[#3d362e] bg-[#29251f] py-22 text-[#f8f3eb] md:py-28 overflow-x-clip">
      {/* Subtle warm ambient espresso glow */}
      <div
        aria-hidden="true"
        className="candle-glow pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(211,162,140,0.16)_0%,rgba(41,37,31,0)_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <Reveal variant="fade-up" className="mx-auto max-w-2xl text-center">
          <CafeSteamMark tone="light" className="mx-auto mb-5" />
          <p className="text-xs font-semibold tracking-[0.24em] text-[#d3a28c] uppercase mb-3">
            THE EXPERIENCE
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.95rem)] font-medium leading-[1.18] text-[#faf8f4]">
            Your mulakat, <em className="italic text-[#d3a28c]">unhurried.</em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#c9bfb2] md:text-base">
            Every table follows a quiet rhythm designed around unhurried conversation and fresh pours.
          </p>
        </Reveal>

        <Reveal variant="fade-in" className="relative mt-16">
          {/* Animated horizontal drawing connector line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[22px] left-12 right-12 hidden h-px bg-[#4a4138] md:block"
          >
            <div className="timeline-line-draw h-full w-full bg-gradient-to-r from-[#d3a28c]/40 via-[#d3a28c] to-[#A66E58]" />
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
            {JOURNEY_STEPS.map((item, index) => (
              <Reveal key={item.step} variant="fade-up" delay={index * 120}>
                <div className="group relative flex flex-col items-start text-left md:items-center md:text-center">
                  <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d3a28c]/70 bg-[#29251f] font-serif text-sm font-medium text-[#d3a28c] tabular-nums transition-all duration-300 group-hover:border-[#d3a28c] group-hover:bg-[#d3a28c] group-hover:text-[#29251f] group-hover:scale-110">
                    {item.step}
                  </span>
                  <h3 className="mt-6 font-serif text-xl font-medium text-[#faf8f4] transition-colors duration-200 group-hover:text-[#d3a28c]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#c1b8ad]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
