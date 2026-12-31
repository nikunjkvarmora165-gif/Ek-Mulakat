import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, Check, Plus, Trash2 } from 'lucide-react';
import { AmbienceGallery } from './components/AmbienceGallery';
import { AmbientCursorGlow } from './components/AmbientCursorGlow';
import { AnimatedCounter } from './components/AnimatedCounter';
import { BookingForm } from './components/BookingForm';
import { CafeMarquee } from './components/CafeMarquee';
import { CafeStamp } from './components/CafeStamp';
import { CafeSteamMark } from './components/CafeSteamMark';
import { DateJourney } from './components/DateJourney';
import { MobileQuickBar } from './components/MobileQuickBar';
import { Navbar } from './components/Navbar';
import { ReservationDrawer } from './components/ReservationDrawer';
import { Reveal } from './components/Reveal';
import { SafeImage } from './components/SafeImage';
import { SunlitAtmosphere } from './components/SunlitAtmosphere';
import { TiltCard } from './components/TiltCard';
import {
  CAFE_IMAGES,
  CAFE_INFO,
  DATE_EXPERIENCES,
  HOSPITALITY_HIGHLIGHTS,
  MENU_CATEGORY_CARDS,
  MENU_ITEMS,
  MenuCategory,
  Reservation,
  STORY_PILLARS,
  buildWhatsAppCancellationUrl,
  formatINR,
} from './data/cafeData';
import { useParallaxOffset } from './hooks/useCafeMotion';

const STORAGE_KEY = 'ek_mulakat_reservations_v1';

const MENU_TABS: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'All items' },
  { id: 'coffee', label: 'Coffee & Beverages' },
  { id: 'pizza', label: 'Pizza & Snacks' },
  { id: 'pasta', label: 'Pasta & Italian' },
  { id: 'desserts', label: 'Desserts & Cakes' },
  { id: 'mocktails', label: 'Mocktails & Shakes' },
];

const CURATED_PACKAGES = DATE_EXPERIENCES.filter((exp) => exp.price > 0);

const CAFE_HIGHLIGHT_STATS = [
  { target: 100, suffix: '%', label: 'Pure vegetarian kitchen' },
  { target: 5, suffix: '', label: 'Curated café menus' },
  { target: 3, suffix: '', label: 'Planned date experiences' },
  { target: 7, suffix: ' Days', label: 'Open 11 AM – 11:30 PM' },
] as const;

type DateMood = 'golden' | 'candlelight';

const DATE_MOOD_DETAILS: Record<
  DateMood,
  {
    label: string;
    caption: string;
    timeSlot: string;
    pairing: string;
    imageFilter: string;
    glowClass: string;
  }
> = {
  golden: {
    label: 'Golden Hour',
    caption: 'Warm sunlit window seating with sheer linen light and calm acoustics.',
    timeSlot: 'Best between 4:00 PM – 6:00 PM',
    pairing: 'Pair with Rose Cardamom Latte & Berry Cheesecake',
    imageFilter: 'brightness-[1.06] saturate-[1.04] contrast-[0.99]',
    glowClass:
      'bg-[radial-gradient(circle,rgba(232,202,168,0.46)_0%,rgba(240,235,227,0)_70%)]',
  },
  candlelight: {
    label: 'Candlelight Dusk',
    caption: 'Intimate corner table lit by brass tapers, fresh roses, and soft melodies.',
    timeSlot: 'Best between 7:00 PM – 10:00 PM',
    pairing: 'Pair with Pink Sauce Penne & Classic Cold Coffee',
    imageFilter: 'brightness-[0.88] saturate-[1.08] contrast-[1.06] sepia-[0.08]',
    glowClass:
      'bg-[radial-gradient(circle,rgba(192,118,86,0.44)_0%,rgba(240,235,227,0)_70%)]',
  },
};

const CANDLE_SPARKS = [
  { top: '18%', left: '12%', size: 6, delay: '0s', duration: '7.5s' },
  { top: '32%', left: '26%', size: 5, delay: '-2.1s', duration: '8.4s' },
  { top: '54%', left: '16%', size: 7, delay: '-4.2s', duration: '7.8s' },
  { top: '24%', left: '78%', size: 5, delay: '-1.5s', duration: '9s' },
  { top: '62%', left: '84%', size: 6, delay: '-3.6s', duration: '8.2s' },
  { top: '42%', left: '46%', size: 4, delay: '-5s', duration: '6.9s' },
] as const;

function loadSavedReservations(): Reservation[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [pairedItemIds, setPairedItemIds] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedExperienceId, setSelectedExperienceId] = useState<string>('just-coffee');
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>(loadSavedReservations);
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);
  const [dateMood, setDateMood] = useState<DateMood>('candlelight');
  const [cancelledNotice, setCancelledNotice] = useState<{
    reference: string;
    whatsappUrl: string;
  } | null>(null);

  const heroParallax = useParallaxOffset(0.06, 26);
  const storyParallax = useParallaxOffset(0.05, 20);
  const dateParallax = useParallaxOffset(0.05, 22);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts.
    }
  }, [reservations]);

  const filteredMenu = useMemo(() => {
    if (activeCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const currentYear = new Date().getFullYear();

  const togglePairedItem = (id: string) => {
    setPairedItemIds((prev) =>
      prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]
    );
  };

  const removePairedItem = (id: string) => {
    setPairedItemIds((prev) => prev.filter((entry) => entry !== id));
  };

  const handleOpenBooking = (experienceId?: string) => {
    if (experienceId) {
      setSelectedExperienceId(experienceId);
    }
    setDrawerOpen(true);
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]
    );
  };

  const handleCreateReservation = (reservation: Reservation) => {
    setReservations((prev) => [reservation, ...prev]);
    setPairedItemIds([]);
    setSelectedAddOnIds([]);
  };

  const handleCancelReservation = (id: string) => {
    setReservations((prev) => prev.filter((item) => item.id !== id));
    setConfirmCancelId((prev) => (prev === id ? null : prev));
  };

  const handleConfirmInlineCancel = (booking: Reservation) => {
    const whatsappUrl = buildWhatsAppCancellationUrl(booking);
    setCancelledNotice({ reference: booking.reference, whatsappUrl });
    handleCancelReservation(booking.id);
  };

  const handleCategoryCardClick = (category: Exclude<MenuCategory, 'all'>) => {
    setActiveCategory(category);
    const ledger = document.getElementById('menu-ledger');
    if (ledger) {
      ledger.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f4] text-[#29251f] flex flex-col pb-14 md:pb-0">
      <AmbientCursorGlow />
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        savedCount={reservations.length}
      />

      <main className="flex-1">
        {/* Hero Section: Sunlit Boutique Café Arch Composition */}
        <section
          id="home"
          className="relative overflow-x-clip bg-[#faf8f4]"
        >
          {/* Soft golden-hour ambient light wash & drifting sunlit bokeh motes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(211,162,140,0.22)_0%,rgba(250,248,244,0)_70%)]"
          />
          <SunlitAtmosphere />

          <div className="relative mx-auto max-w-6xl px-6 pt-10 pb-14 md:px-10 md:pt-16 md:pb-22">
            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-14">
              <div className="flex flex-col justify-center lg:col-span-5">
                <div className="hero-rise hero-rise-delay-1 mb-5 flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="rule-draw-x inline-block h-px w-8 bg-[#A66E58]"
                  />
                  <p className="text-xs font-semibold tracking-[0.26em] text-[#a66e58] uppercase">
                    WELCOME TO
                  </p>
                </div>

                <h1 className="font-serif text-[clamp(2.55rem,4.6vw,4.1rem)] font-medium leading-[1.14] tracking-tight text-[#29251f]">
                  <span className="line-mask">
                    <span className="line-mask-inner line-mask-delay-1 italic text-[#A66E58]">
                      Mulakāte
                    </span>
                  </span>
                  <span className="line-mask">
                    <span className="line-mask-inner line-mask-delay-2">
                      Where moments
                    </span>
                  </span>
                  <span className="line-mask">
                    <span className="line-mask-inner line-mask-delay-3">
                      become{' '}
                      <em className="italic text-[#A66E58]">memories.</em>
                    </span>
                  </span>
                </h1>

                <p className="hero-rise hero-rise-delay-3 mt-6 max-w-md text-base leading-relaxed text-[#5f5850]">
                  Where Every Meeting Becomes a Beautiful Memory. A little coffee,
                  a little love, and moments worth remembering.
                </p>

                <div className="hero-rise hero-rise-delay-4 mt-9 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#menu"
                    className="btn-sheen inline-flex min-h-[46px] items-center justify-center bg-[#a66e58] px-7 py-3 text-sm font-medium text-[#faf8f4] transition-all duration-200 hover:bg-[#80513f] hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-14px_rgba(128,81,63,0.65)] whitespace-nowrap shrink-0"
                  >
                    Explore Our Menu
                  </a>
                  <button
                    type="button"
                    onClick={() => handleOpenBooking('just-coffee')}
                    className="inline-flex min-h-[46px] items-center justify-center border border-[#a66e58] bg-transparent px-7 py-3 text-sm font-medium text-[#a66e58] transition-all duration-200 hover:bg-[#f4ebe6] hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Reserve a Table
                  </button>
                </div>

                {/* Delicate scroll-down cue */}
                <a
                  href="#about"
                  className="hero-rise hero-rise-delay-4 mt-11 hidden w-fit items-center gap-2.5 text-xs tracking-[0.2em] uppercase text-[#6e675f] transition-colors hover:text-[#A66E58] lg:inline-flex"
                >
                  <span>Scroll to explore</span>
                  <ArrowDown className="scroll-cue h-3.5 w-3.5" />
                </a>
              </div>

              {/* Layered Boutique Café Window Arch with floating inset candlelit vignette */}
              <div ref={heroParallax.ref} className="relative lg:col-span-7">
                <div className="relative mx-auto max-w-xl lg:max-w-none lg:pl-8">
                  {/* Offset linen decorative frame */}
                  <div
                    aria-hidden="true"
                    className="hero-frame-in pointer-events-none absolute -bottom-3 -right-3 top-6 left-6 hidden rounded-t-[260px] border border-[#d8cec0] bg-[#f0ebe3]/70 sm:block lg:left-14"
                  />

                  {/* Subtle warm steam wisps rising softly behind right corner */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 right-8 hidden h-28 w-24 overflow-visible sm:block"
                  >
                    <span className="steam-wisp absolute bottom-0 left-3 h-16 w-4 rounded-full bg-gradient-to-t from-[#faf8f4]/0 via-[#e8ddd0]/55 to-transparent blur-md" />
                    <span className="steam-wisp steam-wisp-delay-1 absolute bottom-2 left-10 h-20 w-5 rounded-full bg-gradient-to-t from-[#faf8f4]/0 via-[#d3a28c]/35 to-transparent blur-lg" />
                    <span className="steam-wisp steam-wisp-delay-2 absolute bottom-1 left-16 h-14 w-3.5 rounded-full bg-gradient-to-t from-[#faf8f4]/0 via-[#e8ddd0]/50 to-transparent blur-md" />
                  </div>

                  {/* Arched café window photography frame */}
                  <div className="relative overflow-hidden rounded-t-[170px] bg-[#f0ebe3] shadow-[0_32px_68px_-34px_rgba(41,37,31,0.42)] md:rounded-t-[260px]">
                    <div
                      style={{
                        transform: `translate3d(0, ${heroParallax.offset}px, 0) scale(1.06)`,
                        transition: 'transform 0.12s ease-out',
                      }}
                    >
                      <div className="ken-burns-slow">
                        <SafeImage
                          src={CAFE_IMAGES.heroInterior}
                          alt="Warm sunlit interior of Mulakāte date café with travertine two-seater table, sheer linen curtains, and ceramic coffee cups"
                          fallbackLabel="Mulakāte Interior"
                          loading="eager"
                          className="hero-image-settle aspect-[4/3] w-full object-cover md:aspect-[5/4]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Floating overlapping inset vignette of two ceramic coffee cups */}
                  <div
                    className="float-inset-slow absolute -bottom-7 right-2 z-20 hidden w-[168px] overflow-hidden border-4 border-[#faf8f4] bg-[#f0ebe3] shadow-[0_22px_40px_-20px_rgba(41,37,31,0.45)] sm:block md:right-6 md:w-[196px]"
                  >
                    <SafeImage
                      src={CAFE_IMAGES.heroCoffeeVignette}
                      alt="Two matching speckled ceramic cappuccino cups on linen napkin at Mulakāte"
                      fallbackLabel="Signature Coffee"
                      loading="eager"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="bg-[#faf8f4] px-3 py-2 text-center">
                      <p className="font-serif text-[13px] italic text-[#29251f]">
                        Poured to order
                      </p>
                    </div>
                  </div>

                  {/* Slowly rotating boutique café editorial seal */}
                  <CafeStamp className="absolute -bottom-6 left-1 z-20 hidden sm:inline-flex lg:left-2" />
                </div>
              </div>
            </div>

            {/* 4-column hospitality detail strip */}
            <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#e5ddd1] pt-7 md:mt-20 md:grid-cols-4 md:gap-8">
              {HOSPITALITY_HIGHLIGHTS.map((item, index) => (
                <Reveal key={item.label} variant="fade-up" delay={index * 70}>
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#6e675f] mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-[#29251f] tabular-nums">
                    {item.value}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Infinite Boutique Café Marquee Ribbon */}
        <CafeMarquee />

        {/* Our Story Section: Magazine Editorial Spread with Layered Café Collage */}
        <section id="about" className="bg-[#f0ebe3] py-22 md:py-28 overflow-x-clip">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
              {/* Asymmetric overlapping two-photo café collage */}
              <div ref={storyParallax.ref} className="relative lg:col-span-6">
                <div className="relative mx-auto max-w-lg pb-10 sm:pb-14 lg:mx-0">
                  <Reveal variant="clip-up">
                    <div className="w-[86%] overflow-hidden border border-[#d8cec0] bg-[#e5ddd1] shadow-[0_26px_54px_-32px_rgba(41,37,31,0.35)] sm:w-[82%]">
                      <div
                        style={{
                          transform: `translate3d(0, ${storyParallax.offset * 0.75}px, 0) scale(1.05)`,
                          transition: 'transform 0.12s ease-out',
                        }}
                      >
                        <SafeImage
                          src={CAFE_IMAGES.storyBaristaPour}
                          alt="Barista pouring silky latte art into a speckled ceramic cup over travertine counter at Mulakāte"
                          fallbackLabel="Small-Batch Coffee"
                          className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                        />
                      </div>
                    </div>
                  </Reveal>

                  <Reveal
                    variant="scale-soft"
                    delay={140}
                    className="absolute bottom-0 right-0 z-10 w-[56%] sm:w-[52%]"
                  >
                    <div className="overflow-hidden border-4 border-[#f0ebe3] bg-[#e5ddd1] shadow-[0_24px_48px_-24px_rgba(41,37,31,0.42)]">
                      <div
                        style={{
                          transform: `translate3d(0, ${-storyParallax.offset * 0.6}px, 0) scale(1.06)`,
                          transition: 'transform 0.12s ease-out',
                        }}
                      >
                        <SafeImage
                          src={CAFE_IMAGES.storyWindowBooth}
                          alt="Quiet sunlit two-seater window booth with warm oak chairs and sheer curtains at Mulakāte"
                          fallbackLabel="Unhurried Seating"
                          className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.06]"
                        />
                      </div>
                    </div>
                  </Reveal>

                  {/* Delicate steaming cup mark floating above corner */}
                  <div
                    aria-hidden="true"
                    className="float-inset-slow absolute -top-6 right-2 z-20 hidden rounded-full border border-[#d8cec0] bg-[#faf8f4] p-2.5 shadow-sm sm:block"
                  >
                    <CafeSteamMark tone="dark" className="h-9 w-10" />
                  </div>
                </div>
              </div>

              {/* Editorial Story Copy & Animated Craft Metrics */}
              <div className="lg:col-span-6">
                <Reveal variant="slide-right">
                  <p className="text-xs font-semibold tracking-[0.22em] text-[#A66E58] uppercase mb-3">
                    OUR STORY
                  </p>
                  <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.16] text-[#29251f]">
                    More than a café,{' '}
                    <em className="italic text-[#a66e58]">it&apos;s a feeling.</em>
                  </h2>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5f5850]">
                    Mulakāte is a place where good food meets beautiful
                    conversations. Whether it is your first date, a special
                    celebration, or a peaceful coffee break, make every meeting
                    memorable.
                  </p>
                </Reveal>

                <Reveal variant="fade-up" delay={120}>
                  <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#d8cec0] pt-8">
                    {CAFE_HIGHLIGHT_STATS.map((stat) => (
                      <div key={stat.label}>
                        <p className="font-serif text-3xl font-medium text-[#29251f] tabular-nums md:text-[34px]">
                          <AnimatedCounter
                            target={stat.target}
                            suffix={stat.suffix}
                          />
                        </p>
                        <p className="mt-1 text-xs text-[#5f5850]">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="mt-18 grid grid-cols-1 gap-9 border-t border-[#d8cec0] pt-12 md:grid-cols-3 md:gap-11">
              {STORY_PILLARS.map((pillar, index) => (
                <Reveal key={pillar.index} variant="fade-up" delay={index * 110}>
                  <div className="group text-left">
                    <div className="mb-3 flex items-center gap-3">
                      <p className="text-xs font-semibold tracking-[0.14em] text-[#a66e58] tabular-nums">
                        {pillar.index}
                      </p>
                      <span
                        aria-hidden="true"
                        className="rule-draw-scroll h-px flex-1 bg-[#cbbca8]"
                      />
                    </div>
                    <h3 className="font-serif text-xl font-medium text-[#29251f] mb-2 transition-colors duration-200 group-hover:text-[#A66E58]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#5f5850]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Animated 4-Step Café Journey Timeline */}
        <DateJourney />

        {/* Menu Section: Zero-Orphan Bento Showcase + Printed Café Tasting Ledger */}
        <section id="menu" className="cafe-paper-grain bg-[#faf8f4] py-20 md:py-28 overflow-x-clip">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <Reveal variant="fade-up" className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#A66E58] uppercase mb-3">
                A TASTE TO REMEMBER
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.18] text-[#29251f]">
                Our Delicious <em className="italic text-[#A66E58]">Menu</em>
              </h2>
              <p className="mt-3 text-base text-[#5f5850]">
                Crafted with love, served with happiness. 100% Pure Vegetarian.
              </p>
            </Reveal>

            {/* 5-card Zero-Orphan Bento Grid (2 wide feature cards + 3 balanced cards) */}
            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
              {MENU_CATEGORY_CARDS.map((card, index) => {
                const isSelected = activeCategory === card.id;
                const isWide = index < 2;
                return (
                  <Reveal
                    key={card.id}
                    variant="scale-soft"
                    delay={index * 75}
                    className={isWide ? 'lg:col-span-3' : 'lg:col-span-2'}
                  >
                    <TiltCard maxTilt={3.8}>
                      <article
                        className={`h-full bg-white border overflow-hidden transition-[box-shadow,border-color] duration-300 hover:shadow-[0_24px_48px_-22px_rgba(41,37,31,0.26)] ${
                          isSelected ? 'border-[#A66E58]' : 'border-[#eae2d6]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleCategoryCardClick(card.id)}
                          className="group flex h-full w-full flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                        >
                          <div
                            className={`relative w-full overflow-hidden bg-[#f0ebe3] ${
                              isWide ? 'h-[260px] md:h-[290px]' : 'h-[225px]'
                            }`}
                          >
                            <SafeImage
                              src={card.image}
                              alt={card.alt}
                              fallbackLabel={card.title}
                              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#29251f]/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                          </div>
                          <div className="flex flex-1 flex-col p-6">
                            <h3
                              className={`font-serif font-medium leading-snug text-[#29251f] transition-colors duration-200 group-hover:text-[#A66E58] ${
                                isWide ? 'text-[24px]' : 'text-[20px]'
                              }`}
                            >
                              {card.title}
                            </h3>
                            <p className="my-2 text-[13px] text-[#77716a]">
                              {card.tagline}
                            </p>
                            <div className="mt-auto flex items-center justify-between pt-3 border-t border-[#f0ebe3]">
                              <span className="text-sm font-bold text-[#A66E58] tabular-nums">
                                Starting {formatINR(card.startingPrice)}
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6e675f] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#A66E58]">
                                Explore
                                <ArrowRight className="h-3.5 w-3.5" />
                              </span>
                            </div>
                          </div>
                        </button>
                      </article>
                    </TiltCard>
                  </Reveal>
                );
              })}
            </div>

            {/* Printed Fine-Café Tasting Menu Ledger */}
            <div
              id="menu-ledger"
              className="mt-16 scroll-mt-24 border border-[#e5ddd1] bg-white p-6 shadow-[0_24px_60px_-40px_rgba(41,37,31,0.22)] md:p-10 lg:p-12"
            >
              <Reveal
                variant="fade-up"
                className="flex flex-col gap-5 border-b border-[#e5ddd1] pb-8 lg:flex-row lg:items-end lg:justify-between"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A66E58] uppercase mb-2">
                    TABLE MENU
                  </p>
                  <h3 className="font-serif text-3xl font-medium text-[#29251f]">
                    Café Selection
                  </h3>
                  <p className="text-sm text-[#6e675f] mt-1.5">
                    Select any dish to attach it as a note for your table booking.
                  </p>
                </div>

                {/* Interactive segmented filter tabs */}
                <div
                  role="tablist"
                  aria-label="Filter menu by category"
                  className="inline-flex flex-wrap items-center gap-1 bg-[#f0ebe3] p-1"
                >
                  {MENU_TABS.map((tab) => {
                    const active = activeCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setActiveCategory(tab.id)}
                        className={`px-3.5 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#faf8f4] text-[#29251f] shadow-sm'
                            : 'text-[#5f5850] hover:text-[#29251f]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </Reveal>

              <div
                key={activeCategory}
                className="mt-6 grid grid-cols-1 gap-x-14 md:grid-cols-2"
              >
                {filteredMenu.map((item, idx) => {
                  const isAdded = pairedItemIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      style={{ animationDelay: `${Math.min(idx * 42, 360)}ms` }}
                      className="menu-ledger-item group flex flex-col justify-between border-b border-[#f0ebe3] py-5 transition-colors duration-200 hover:border-[#d8cec0]"
                    >
                      <div>
                        <div className="flex items-baseline">
                          <h4 className="font-serif text-lg font-medium text-[#29251f] transition-colors duration-200 group-hover:text-[#A66E58] whitespace-normal">
                            {item.name}
                          </h4>
                          <span aria-hidden="true" className="menu-leader-dots" />
                          <p className="font-sans text-sm font-semibold text-[#29251f] tabular-nums whitespace-nowrap shrink-0">
                            {formatINR(item.price)}
                          </p>
                        </div>
                        {item.note && (
                          <p className="mt-0.5 text-[11px] font-medium tracking-[0.06em] text-[#a66e58]">
                            {item.note}
                          </p>
                        )}
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5f5850]">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() => togglePairedItem(item.id)}
                          className={`inline-flex items-center gap-1.5 text-xs font-medium transition-all duration-150 cursor-pointer active:scale-95 ${
                            isAdded
                              ? 'text-[#80513f]'
                              : 'text-[#5f5850] hover:text-[#a66e58]'
                          }`}
                        >
                          {isAdded ? (
                            <span key="added" className="pop-check inline-flex items-center gap-1.5">
                              <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                              Added to table note
                            </span>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                              Add to table note
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {pairedItemIds.length > 0 && (
                <div className="receipt-settle mt-8 flex flex-col gap-4 border border-[#d8cec0] bg-[#f0ebe3] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-[#29251f]">
                    <span className="font-semibold tabular-nums">
                      {pairedItemIds.length}
                    </span>{' '}
                    {pairedItemIds.length === 1 ? 'item' : 'items'} added to your
                    table tasting notes.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleOpenBooking()}
                    className="btn-sheen inline-flex min-h-[42px] items-center justify-center gap-2 bg-[#a66e58] px-5 py-2.5 text-sm font-medium text-[#faf8f4] transition-all duration-200 hover:bg-[#80513f] hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Reserve with these notes
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Date Experiences Section: Candlelit Editorial Showcase */}
        <section
          id="dates"
          className="relative bg-[#f0ebe3] py-20 md:py-28 overflow-x-clip"
        >
          {/* Breathing warm ambient glow reacting to selected mood */}
          <div
            aria-hidden="true"
            className={`candle-glow pointer-events-none absolute top-16 left-[8%] h-[440px] w-[440px] rounded-full transition-colors duration-700 ${DATE_MOOD_DETAILS[dateMood].glowClass}`}
          />

          {/* Subtle drifting candle-spark bokeh when previewing Candlelight Dusk */}
          {dateMood === 'candlelight' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              {CANDLE_SPARKS.map((spark, index) => (
                <span
                  key={index}
                  className="candle-spark absolute rounded-full bg-[#d3a28c] blur-[1px]"
                  style={{
                    top: spark.top,
                    left: spark.left,
                    width: `${spark.size}px`,
                    height: `${spark.size}px`,
                    animationDelay: spark.delay,
                    animationDuration: spark.duration,
                  }}
                />
              ))}
            </div>
          )}

          <div className="relative mx-auto max-w-6xl px-6 md:px-10">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
              <div ref={dateParallax.ref} className="relative lg:col-span-6">
                <Reveal variant="clip-up" className="h-full">
                  <div className="relative h-full w-full overflow-hidden bg-[#e5ddd1] shadow-[0_28px_56px_-32px_rgba(41,37,31,0.42)]">
                    <div
                      className="h-full"
                      style={{
                        transform: `translate3d(0, ${dateParallax.offset}px, 0) scale(1.06)`,
                        transition: 'transform 0.12s ease-out',
                      }}
                    >
                      <SafeImage
                        src={CAFE_IMAGES.dateTable}
                        alt="Intimate candlelit corner table for two at Mulakāte with white roses, brass tapers, and warm evening lighting"
                        fallbackLabel="Candlelight Mulakat"
                        className={`aspect-[4/3] w-full object-cover transition-[filter] duration-700 ease-out lg:h-full ${DATE_MOOD_DETAILS[dateMood].imageFilter}`}
                      />
                    </div>
                  </div>
                </Reveal>

                {/* Overlapping floating florals & taper candle vignette card */}
                <div className="float-inset-slow absolute -bottom-5 -right-3 z-20 hidden w-[166px] overflow-hidden border-4 border-[#f0ebe3] bg-[#faf8f4] shadow-[0_18px_36px_-18px_rgba(41,37,31,0.4)] md:block">
                  <SafeImage
                    src={CAFE_IMAGES.dateFloralTapers}
                    alt="Fresh blush and ivory roses beside glowing beeswax taper candles and handwritten note card"
                    fallbackLabel="Table Styling"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <p className="px-2.5 py-1.5 text-center font-serif text-xs italic text-[#29251f]">
                    Made for two
                  </p>
                </div>
              </div>

              <Reveal
                variant="slide-right"
                delay={100}
                className="flex flex-col justify-center lg:col-span-6"
              >
                <p className="text-xs font-semibold tracking-[0.22em] text-[#A66E58] uppercase mb-3">
                  MAKE IT SPECIAL
                </p>
                <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.16] text-[#29251f]">
                  Your next beautiful{' '}
                  <em className="italic text-[#a66e58]">mulakat.</em>
                </h2>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-[#5f5850]">
                  Celebrate togetherness with a thoughtfully planned café
                  experience. From quiet window booths to candlelit corners with
                  fresh flowers, we prepare every detail before you arrive.
                </p>

                {/* Interactive Date Mood Switcher */}
                <div className="mt-7 max-w-lg border border-[#d8cec0] bg-[#faf8f4] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6e675f]">
                      Preview the mood
                    </span>
                    <div
                      role="tablist"
                      aria-label="Preview café date lighting mood"
                      className="inline-flex bg-[#f0ebe3] p-1"
                    >
                      {(['golden', 'candlelight'] as const).map((mood) => {
                        const active = dateMood === mood;
                        return (
                          <button
                            key={mood}
                            role="tab"
                            type="button"
                            aria-selected={active}
                            onClick={() => setDateMood(mood)}
                            className={`px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                              active
                                ? 'bg-[#faf8f4] text-[#29251f] shadow-sm'
                                : 'text-[#5f5850] hover:text-[#29251f]'
                            }`}
                          >
                            {DATE_MOOD_DETAILS[mood].label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div
                    key={dateMood}
                    className="mood-crossfade mt-3 border-t border-[#e5ddd1] pt-3"
                  >
                    <p className="text-sm leading-relaxed text-[#433d35]">
                      {DATE_MOOD_DETAILS[dateMood].caption}
                    </p>
                    <p className="mt-1.5 text-xs text-[#A66E58] tabular-nums">
                      {DATE_MOOD_DETAILS[dateMood].timeSlot} ·{' '}
                      {DATE_MOOD_DETAILS[dateMood].pairing}
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => handleOpenBooking('candlelight-evening')}
                    className="btn-sheen inline-flex min-h-[46px] items-center justify-center bg-[#a66e58] px-7 py-3 text-sm font-medium text-[#faf8f4] transition-all duration-200 hover:bg-[#80513f] hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-14px_rgba(128,81,63,0.65)] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Plan Your Date
                  </button>
                </div>
              </Reveal>
            </div>

            {/* 3 Curated Date Packages with subtle 3D tilt */}
            <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#d8cec0] pt-12 md:grid-cols-3">
              {CURATED_PACKAGES.map((pkg, index) => {
                const isFeatured = pkg.id === 'candlelight-evening';
                return (
                  <Reveal key={pkg.id} variant="fade-up" delay={index * 100}>
                    <TiltCard maxTilt={4}>
                      <article
                        className={`relative flex h-full flex-col justify-between overflow-hidden p-7 border transition-[box-shadow,border-color,transform] duration-300 hover:shadow-[0_26px_52px_-24px_rgba(41,37,31,0.34)] ${
                          isFeatured
                            ? 'featured-top-shimmer bg-[#29251f] text-[#f8f3eb] border-[#29251f] md:-translate-y-2'
                            : 'bg-[#faf8f4] text-[#29251f] border-[#d8cec0]'
                        }`}
                      >
                      <div>
                        <p
                          className={`text-xs font-medium mb-2 ${
                            isFeatured ? 'text-[#d3a28c]' : 'text-[#6e675f]'
                          }`}
                        >
                          {pkg.duration}
                          {isFeatured ? ' · Most Loved' : ''}
                        </p>
                        <h3
                          className={`font-serif text-2xl font-medium ${
                            isFeatured ? 'text-[#faf8f4]' : 'text-[#29251f]'
                          }`}
                        >
                          {pkg.title}
                        </h3>
                        <p
                          className={`mt-1 text-sm ${
                            isFeatured ? 'text-[#c9bfb2]' : 'text-[#5f5850]'
                          }`}
                        >
                          {pkg.subtitle}
                        </p>

                        <p
                          className={`mt-5 font-serif text-2xl font-medium tabular-nums ${
                            isFeatured ? 'text-[#d3a28c]' : 'text-[#a66e58]'
                          }`}
                        >
                          {formatINR(pkg.price)}
                          <span
                            className={`font-sans text-xs font-normal ${
                              isFeatured ? 'text-[#c1b8ad]' : 'text-[#6e675f]'
                            }`}
                          >
                            {' '}
                            / couple
                          </span>
                        </p>

                        <ul
                          className={`mt-5 space-y-2.5 border-t pt-5 text-sm ${
                            isFeatured
                              ? 'border-[#4a4138] text-[#e5ddd1]'
                              : 'border-[#e5ddd1] text-[#433d35]'
                          }`}
                        >
                          {pkg.includes.map((line) => (
                            <li key={line} className="leading-snug">
                              {line}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenBooking(pkg.id)}
                        className={`btn-sheen mt-7 inline-flex min-h-[44px] w-full items-center justify-center px-4 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                          isFeatured
                            ? 'bg-[#d3a28c] text-[#29251f] hover:bg-[#e1b7a3]'
                            : 'border border-[#a66e58] text-[#a66e58] hover:bg-[#a66e58] hover:text-[#faf8f4]'
                        }`}
                      >
                        Reserve this package
                      </button>
                      </article>
                    </TiltCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Ambience Photo Gallery with Lightbox */}
        <AmbienceGallery />

        {/* Contact & Inline Reservation Section */}
        <section
          id="contact"
          className="bg-[#faf8f4] py-20 md:py-28 overflow-x-clip"
        >
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
              <Reveal variant="slide-left" className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#A66E58] uppercase mb-3">
                  LET&apos;S CONNECT
                </p>
                <h2 className="font-serif text-[clamp(2rem,3.2vw,2.8rem)] font-medium leading-[1.18] text-[#29251f]">
                  We&apos;d love to meet you.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#5f5850]">
                  Planning a special moment or a relaxed evening coffee? Send a
                  table request or reach out directly.
                </p>

                <dl className="mt-8 space-y-5 border-t border-[#e5ddd1] pt-7 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-[#6e675f] mb-1">
                      Call Us
                    </dt>
                    <dd>
                      <a
                        href={CAFE_INFO.phoneHref}
                        className="font-medium text-[#a66e58] transition-colors hover:text-[#80513f] tabular-nums"
                      >
                        {CAFE_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#6e675f] mb-1">
                      Instagram
                    </dt>
                    <dd>
                      <a
                        href={CAFE_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#a66e58] transition-colors hover:text-[#80513f]"
                      >
                        Follow {CAFE_INFO.instagramHandle}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#6e675f] mb-1">
                      Address
                    </dt>
                    <dd className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[#29251f]">
                      <span>{CAFE_INFO.address}</span>
                      <a
                        href={CAFE_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#a66e58] transition-colors hover:text-[#80513f] underline underline-offset-2 whitespace-nowrap"
                      >
                        Get Directions ↗
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#6e675f] mb-1">
                      Opening hours
                    </dt>
                    <dd className="text-[#29251f] tabular-nums">
                      {CAFE_INFO.hours} · {CAFE_INFO.hoursNote}
                    </dd>
                  </div>
                </dl>

                {(reservations.length > 0 || cancelledNotice) && (
                  <div className="mt-8 border-t border-[#e5ddd1] pt-6">
                    {cancelledNotice && (
                      <div className="receipt-settle mb-4 border border-[#d8cec0] bg-[#f0ebe3] px-4 py-3 text-xs text-[#29251f]">
                        <p className="font-medium tabular-nums">
                          Cancellation opened for {cancelledNotice.reference}.
                        </p>
                        <p className="mt-1 text-[#5f5850]">
                          Please press <strong>Send</strong> in WhatsApp so the
                          café receives your cancellation request.
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-3">
                          <a
                            href={cancelledNotice.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#a66e58] hover:text-[#80513f] underline underline-offset-2"
                          >
                            Open WhatsApp again ↗
                          </a>
                          <button
                            type="button"
                            onClick={() => setCancelledNotice(null)}
                            className="text-[#6e675f] hover:text-[#29251f] cursor-pointer"
                          >
                            Dismiss
                          </button>
                        </div>
                      </div>
                    )}

                    {reservations.length > 0 && (
                      <>
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-xs font-medium text-[#29251f] tabular-nums">
                            Your saved bookings ({reservations.length})
                          </p>
                          <button
                            type="button"
                            onClick={() => handleOpenBooking()}
                            className="text-xs font-medium text-[#a66e58] hover:text-[#80513f] cursor-pointer"
                          >
                            Open drawer
                          </button>
                        </div>
                        <ul className="space-y-3">
                          {reservations.slice(0, 2).map((booking) => {
                            const isConfirming = confirmCancelId === booking.id;
                            const cancelUrl = buildWhatsAppCancellationUrl(booking);

                            return (
                              <li
                                key={booking.id}
                                className="border border-[#e5ddd1] bg-[#f0ebe3]/60 px-4 py-3 text-sm transition-colors hover:border-[#d3c4b2]"
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div>
                                    <p className="font-medium text-[#29251f] tabular-nums">
                                      {booking.reference} · {booking.date} at{' '}
                                      {booking.time}
                                    </p>
                                    <p className="text-xs text-[#5f5850] mt-0.5">
                                      {booking.name} · {booking.guests}{' '}
                                      {booking.guests === 1 ? 'guest' : 'guests'}
                                      {booking.totalEstimate &&
                                      booking.totalEstimate > 0
                                        ? ` · ${formatINR(booking.totalEstimate)}`
                                        : ''}
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setConfirmCancelId(
                                        isConfirming ? null : booking.id
                                      )
                                    }
                                    aria-label={`Cancel reservation ${booking.reference}`}
                                    className="inline-flex h-8 w-8 items-center justify-center text-[#6e675f] hover:text-[#9b3a2b] cursor-pointer"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>

                                {isConfirming && (
                                  <div className="receipt-settle mt-3 border-t border-[#d8cec0] pt-3 text-xs text-[#29251f]">
                                    <p className="font-medium">
                                      Cancel booking {booking.reference}?
                                    </p>
                                    <p className="mt-1 text-[#5f5850]">
                                      WhatsApp will open with your cancellation
                                      message. Please press <strong>Send</strong>{' '}
                                      so the café gets it.
                                    </p>
                                    <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                                      <a
                                        href={cancelUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() =>
                                          handleConfirmInlineCancel(booking)
                                        }
                                        className="inline-flex min-h-[34px] items-center justify-center bg-[#a66e58] px-3 py-1.5 font-medium text-[#faf8f4] hover:bg-[#80513f] transition-colors"
                                      >
                                        Cancel &amp; Send on WhatsApp ↗
                                      </a>
                                      <button
                                        type="button"
                                        onClick={() => setConfirmCancelId(null)}
                                        className="inline-flex min-h-[34px] items-center justify-center border border-[#d8cec0] bg-[#faf8f4] px-3 py-1.5 font-medium text-[#433d35] hover:border-[#a66e58] cursor-pointer"
                                      >
                                        Keep booking
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </>
                    )}
                  </div>
                )}
              </Reveal>

              <Reveal
                variant="slide-right"
                delay={100}
                className="relative border border-[#d8cec0] bg-[#f0ebe3] p-6 md:p-9 lg:col-span-7 shadow-[0_26px_54px_-34px_rgba(41,37,31,0.28)]"
              >
                <div className="mb-6 border-b border-[#d8cec0] pb-5 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#A66E58] uppercase mb-1">
                      RESERVATION CARD
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#29251f]">
                      Book a table
                    </h3>
                  </div>
                  <p className="text-xs text-[#6e675f] tabular-nums">
                    Open daily · {CAFE_INFO.hours}
                  </p>
                </div>
                <p className="text-sm text-[#5f5850] mb-6">
                  Send your request on WhatsApp. The café will confirm your
                  table. Pay at the café.
                </p>

                <BookingForm
                  idPrefix="inline-booking"
                  selectedExperienceId={selectedExperienceId}
                  onExperienceChange={setSelectedExperienceId}
                  selectedAddOnIds={selectedAddOnIds}
                  onToggleAddOn={toggleAddOn}
                  pairedItemIds={pairedItemIds}
                  onRemovePairedItem={removePairedItem}
                  onCreateReservation={handleCreateReservation}
                />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* Premium Footer */}
      <footer className="espresso-surface relative bg-[#29251f] text-[#f8f3eb] overflow-x-clip border-t border-[#3d362e]">
        <div
          aria-hidden="true"
          className="featured-top-shimmer pointer-events-none absolute inset-x-0 top-0 h-px"
        />
        <div className="mx-auto max-w-6xl px-6 pt-[75px] pb-[25px] md:px-10">
          <Reveal
            variant="fade-up"
            className="grid grid-cols-1 gap-[35px] pb-[60px] md:grid-cols-[2fr_1fr_1.3fr] md:gap-[60px]"
          >
            <div>
              <h2 className="font-serif text-[38px] font-medium leading-tight text-[#d3a28c] md:text-[48px]">
                Mulakāte<span className="text-white">.</span>
              </h2>
              <p className="-mt-[5px] text-[10px] tracking-[5px] uppercase text-[#f8f3eb]">
                THE DATE CAFÉ
              </p>
              <p className="mt-[25px] max-w-[330px] font-serif text-[17px] italic leading-relaxed text-[#c1b8ad]">
                Some stories begin with a simple hello. Some become memories
                that last forever.
              </p>
            </div>

            <div className="flex flex-col gap-[13px]">
              <h3 className="font-serif text-[21px] font-medium text-[#f8f3eb] mb-2">
                Explore
              </h3>
              <a
                href="#home"
                className="w-fit text-[13px] text-[#c1b8ad] transition-colors hover:text-[#d3a28c]"
              >
                Home
              </a>
              <a
                href="#about"
                className="w-fit text-[13px] text-[#c1b8ad] transition-colors hover:text-[#d3a28c]"
              >
                Our Story
              </a>
              <a
                href="#menu"
                className="w-fit text-[13px] text-[#c1b8ad] transition-colors hover:text-[#d3a28c]"
              >
                Our Menu
              </a>
              <a
                href="#dates"
                className="w-fit text-[13px] text-[#c1b8ad] transition-colors hover:text-[#d3a28c]"
              >
                Date Experiences
              </a>
              <a
                href="#gallery"
                className="w-fit text-[13px] text-[#c1b8ad] transition-colors hover:text-[#d3a28c]"
              >
                Gallery
              </a>
              <a
                href="#contact"
                className="w-fit text-[13px] text-[#c1b8ad] transition-colors hover:text-[#d3a28c]"
              >
                Contact Us
              </a>
            </div>

            <div className="flex flex-col gap-[13px]">
              <h3 className="font-serif text-[21px] font-medium text-[#f8f3eb] mb-2">
                Stay Connected
              </h3>
              <p className="text-[13px] leading-relaxed text-[#c1b8ad]">
                Follow us for coffee, conversations and beautiful moments.
              </p>
              <a
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-[13px] text-[#c1b8ad] transition-colors hover:text-[#d3a28c]"
              >
                Instagram ↗
              </a>
              <div className="mt-2">
                <p className="text-[11px] tracking-[2px] uppercase text-[#c1b8ad] mb-1">
                  Let&apos;s Connect
                </p>
                <a
                  href={CAFE_INFO.phoneHref}
                  className="w-fit text-[13px] font-medium text-[#d3a28c] transition-colors hover:text-[#f8f3eb] tabular-nums"
                >
                  {CAFE_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal
            variant="fade-in"
            delay={120}
            className="border-y border-[#51483e] px-2.5 py-[45px] text-center"
          >
            <p className="text-[10px] tracking-[4px] uppercase text-[#d3a28c]">
              YOUR NEXT MEMORY IS WAITING
            </p>
            <h2 className="mt-[15px] mb-[25px] font-serif text-[clamp(25px,4vw,38px)] font-medium leading-tight text-[#f8f3eb]">
              Let&apos;s make it a beautiful{' '}
              <em className="italic text-[#d3a28c]">mulakat.</em>
            </h2>
            <a
              href="#contact"
              className="btn-sheen inline-block border border-[#d3a28c] px-[25px] py-3 text-[13px] text-[#d3a28c] transition-all duration-200 hover:bg-[#d3a28c] hover:text-[#29251f] hover:-translate-y-0.5"
            >
              Reserve Your Table ↗
            </a>
          </Reveal>

          <div className="flex flex-col items-center justify-between gap-[15px] pt-[25px] text-center text-[12px] text-[#c1b8ad] md:flex-row md:text-left">
            <p className="tabular-nums">
              © {currentYear} Mulakāte – The Date Café.
            </p>
            <a
              href="#home"
              className="text-[#d3a28c] transition-colors hover:text-[#f8f3eb]"
            >
              Back to Top ↑
            </a>
          </div>
        </div>
      </footer>

      <ReservationDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        selectedExperienceId={selectedExperienceId}
        onExperienceChange={setSelectedExperienceId}
        selectedAddOnIds={selectedAddOnIds}
        onToggleAddOn={toggleAddOn}
        pairedItemIds={pairedItemIds}
        onRemovePairedItem={removePairedItem}
        reservations={reservations}
        onCreateReservation={handleCreateReservation}
        onCancelReservation={handleCancelReservation}
      />

      <MobileQuickBar onOpenBooking={() => handleOpenBooking()} />
    </div>
  );
}
