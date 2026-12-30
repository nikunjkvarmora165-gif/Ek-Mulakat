import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Plus, Trash2 } from 'lucide-react';
import { BookingForm } from './components/BookingForm';
import { Navbar } from './components/Navbar';
import { ReservationDrawer } from './components/ReservationDrawer';
import { SafeImage } from './components/SafeImage';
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
  formatINR,
} from './data/cafeData';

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
  const [selectedExperienceId, setSelectedExperienceId] = useState<string>('first-meeting');
  const [reservations, setReservations] = useState<Reservation[]>(loadSavedReservations);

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

  const handleCreateReservation = (reservation: Reservation) => {
    setReservations((prev) => [reservation, ...prev]);
    setPairedItemIds([]);
  };

  const handleCancelReservation = (id: string) => {
    setReservations((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCategoryCardClick = (category: Exclude<MenuCategory, 'all'>) => {
    setActiveCategory(category);
    const ledger = document.getElementById('menu-ledger');
    if (ledger) {
      ledger.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f4] text-[#29251f] flex flex-col">
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        savedCount={reservations.length}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="mx-auto max-w-6xl px-6 pt-10 pb-14 md:px-10 md:pt-14 md:pb-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#a66e58] uppercase mb-5">
                WELCOME TO
              </p>

              <h1 className="font-serif text-[clamp(2.4rem,4.4vw,3.75rem)] font-medium leading-[1.25] tracking-tight text-[#29251f]">
                <span className="italic text-[#A66E58]">Ek Mulakat</span>
                <br />
                Where moments become{' '}
                <em className="italic text-[#A66E58]">memories.</em>
              </h1>

              <p className="mt-6 max-w-md text-base leading-relaxed text-[#5f5850]">
                Where Every Meeting Becomes a Beautiful Memory. A little coffee,
                a little love, and moments worth remembering.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#menu"
                  className="inline-flex min-h-[44px] items-center justify-center bg-[#a66e58] px-6 py-3 text-sm font-medium text-[#faf8f4] transition-colors duration-150 hover:bg-[#80513f] whitespace-nowrap shrink-0"
                >
                  Explore Our Menu
                </a>
                <button
                  type="button"
                  onClick={() => handleOpenBooking('just-coffee')}
                  className="inline-flex min-h-[44px] items-center justify-center border border-[#a66e58] bg-transparent px-6 py-3 text-sm font-medium text-[#a66e58] transition-colors duration-150 hover:bg-[#f4ebe6] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Reserve a Table
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="h-full w-full overflow-hidden bg-[#f0ebe3]">
                <SafeImage
                  src={CAFE_IMAGES.heroInterior}
                  alt="Warm sunlit interior of Ek Mulakat date café with travertine two-seater table, sheer linen curtains, and ceramic coffee cups"
                  fallbackLabel="Ek Mulakat Interior"
                  loading="eager"
                  className="aspect-[4/3] w-full object-cover lg:h-full"
                />
              </div>
            </div>
          </div>

          {/* 4-column hospitality detail strip */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#e5ddd1] pt-7 md:mt-16 md:grid-cols-4 md:gap-8">
            {HOSPITALITY_HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <p className="text-xs font-medium text-[#6e675f] mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-medium text-[#29251f] tabular-nums">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Story Section */}
        <section id="about" className="bg-[#f0ebe3] py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-medium text-[#a66e58] mb-3">
                Our Story
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.18] text-[#29251f]">
                More than a café,{' '}
                <em className="italic text-[#a66e58]">it&apos;s a feeling.</em>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#5f5850]">
                Ek Mulakat is a place where good food meets beautiful
                conversations. Whether it is your first date, a special
                celebration, or a peaceful coffee break, make every meeting
                memorable.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#d8cec0] pt-10 md:grid-cols-3 md:gap-10">
              {STORY_PILLARS.map((pillar) => (
                <div key={pillar.index} className="text-left">
                  <p className="text-xs font-medium text-[#a66e58] tabular-nums mb-2">
                    {pillar.index}
                  </p>
                  <h3 className="font-serif text-xl font-medium text-[#29251f] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5f5850]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section id="menu" className="bg-[#faf8f4] py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#A66E58] uppercase mb-3">
                A TASTE TO REMEMBER
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.18] text-[#29251f]">
                Our Delicious Menu
              </h2>
              <p className="mt-3 text-base text-[#5f5850]">
                Crafted with love, served with happiness. 100% Pure Vegetarian.
              </p>
            </div>

            {/* 5-card Menu Grid */}
            <div className="mt-12 grid grid-cols-1 gap-[30px] md:grid-cols-3">
              {MENU_CATEGORY_CARDS.map((card) => {
                const isSelected = activeCategory === card.id;
                return (
                  <article
                    key={card.id}
                    className={`bg-white border overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-1.5 ${
                      isSelected ? 'border-[#A66E58]' : 'border-[#eae2d6]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleCategoryCardClick(card.id)}
                      className="flex h-full w-full flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                    >
                      <div className="h-[230px] w-full overflow-hidden bg-[#f0ebe3]">
                        <SafeImage
                          src={card.image}
                          alt={card.alt}
                          fallbackLabel={card.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="font-serif text-[20px] font-medium leading-snug text-[#29251f]">
                          {card.title}
                        </h3>
                        <p className="my-2 text-[13px] text-[#77716a]">
                          {card.tagline}
                        </p>
                        <span className="mt-auto text-sm font-bold text-[#A66E58] tabular-nums">
                          Starting {formatINR(card.startingPrice)}
                        </span>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Interactive Menu Ledger */}
            <div id="menu-ledger" className="mt-16 scroll-mt-24 border-t border-[#e5ddd1] pt-12">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#29251f]">
                    Café Selection
                  </h3>
                  <p className="text-sm text-[#6e675f] mt-1">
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
                        className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
              </div>

              <div className="mt-8 grid grid-cols-1 gap-x-12 md:grid-cols-2">
                {filteredMenu.map((item) => {
                  const isAdded = pairedItemIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between border-b border-[#e5ddd1] py-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h4 className="font-serif text-lg font-medium text-[#29251f]">
                              {item.name}
                            </h4>
                            {item.note && (
                              <span className="text-xs text-[#a66e58]">
                                · {item.note}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-[#5f5850]">
                            {item.description}
                          </p>
                        </div>

                        <p className="font-sans text-sm font-semibold text-[#29251f] tabular-nums whitespace-nowrap shrink-0 pt-0.5">
                          {formatINR(item.price)}
                        </p>
                      </div>

                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() => togglePairedItem(item.id)}
                          className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
                            isAdded
                              ? 'text-[#80513f]'
                              : 'text-[#5f5850] hover:text-[#a66e58]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" strokeWidth={2} />
                              Added to table note
                            </>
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
                <div className="mt-8 flex flex-col gap-4 border border-[#d8cec0] bg-[#f0ebe3] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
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
                    className="inline-flex min-h-[40px] items-center justify-center gap-2 bg-[#a66e58] px-5 py-2.5 text-sm font-medium text-[#faf8f4] transition-colors hover:bg-[#80513f] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Reserve with these notes
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Date Experiences Section */}
        <section id="dates" className="bg-[#f0ebe3] py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="h-full w-full overflow-hidden bg-[#e5ddd1]">
                  <SafeImage
                    src={CAFE_IMAGES.dateTable}
                    alt="Intimate candlelit corner table for two at Ek Mulakat with white roses, brass tapers, and warm evening lighting"
                    fallbackLabel="Candlelight Mulakat"
                    className="aspect-[4/3] w-full object-cover lg:h-full"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-medium text-[#a66e58] mb-3">
                  Make it special
                </p>
                <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.18] text-[#29251f]">
                  Your next beautiful{' '}
                  <em className="italic text-[#a66e58]">mulakat.</em>
                </h2>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-[#5f5850]">
                  Celebrate togetherness with a thoughtfully planned café
                  experience. From quiet window booths to candlelit corners with
                  fresh flowers, we prepare every detail before you arrive.
                </p>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => handleOpenBooking('candlelight-evening')}
                    className="inline-flex min-h-[44px] items-center justify-center bg-[#a66e58] px-6 py-3 text-sm font-medium text-[#faf8f4] transition-colors duration-150 hover:bg-[#80513f] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Plan Your Date
                  </button>
                </div>
              </div>
            </div>

            {/* 3 Curated Date Packages */}
            <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#d8cec0] pt-12 md:grid-cols-3">
              {CURATED_PACKAGES.map((pkg) => (
                <article
                  key={pkg.id}
                  className="flex flex-col justify-between border border-[#d8cec0] bg-[#faf8f4] p-7"
                >
                  <div>
                    <p className="text-xs font-medium text-[#6e675f] mb-2">
                      {pkg.duration}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#29251f]">
                      {pkg.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#5f5850]">{pkg.subtitle}</p>

                    <p className="mt-5 font-serif text-2xl font-medium text-[#a66e58] tabular-nums">
                      {formatINR(pkg.price)}
                      <span className="font-sans text-xs font-normal text-[#6e675f]">
                        {' '}
                        / couple
                      </span>
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#e5ddd1] pt-5 text-sm text-[#433d35]">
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
                    className="mt-7 inline-flex min-h-[44px] w-full items-center justify-center border border-[#a66e58] px-4 py-2.5 text-sm font-medium text-[#a66e58] transition-colors duration-150 hover:bg-[#a66e58] hover:text-[#faf8f4] cursor-pointer"
                  >
                    Reserve this package
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Inline Reservation Section */}
        <section id="contact" className="bg-[#faf8f4] py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-[#a66e58] mb-3">
                  Let&apos;s connect
                </p>
                <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.18] text-[#29251f]">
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
                    <dd className="text-[#29251f]">{CAFE_INFO.address}</dd>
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

                {reservations.length > 0 && (
                  <div className="mt-8 border-t border-[#e5ddd1] pt-6">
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
                      {reservations.slice(0, 2).map((booking) => (
                        <li
                          key={booking.id}
                          className="flex items-start justify-between gap-3 border border-[#e5ddd1] bg-[#f0ebe3]/60 px-4 py-3 text-sm"
                        >
                          <div>
                            <p className="font-medium text-[#29251f] tabular-nums">
                              {booking.reference} · {booking.date} at {booking.time}
                            </p>
                            <p className="text-xs text-[#5f5850] mt-0.5">
                              {booking.name} · {booking.guests}{' '}
                              {booking.guests === 1 ? 'guest' : 'guests'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCancelReservation(booking.id)}
                            aria-label={`Cancel reservation ${booking.reference}`}
                            className="inline-flex h-8 w-8 items-center justify-center text-[#6e675f] hover:text-[#9b3a2b] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="border border-[#e5ddd1] bg-[#f0ebe3] p-6 md:p-9 lg:col-span-7">
                <h3 className="font-serif text-2xl font-medium text-[#29251f] mb-1">
                  Book a table
                </h3>
                <p className="text-sm text-[#5f5850] mb-6">
                  Instant confirmation on this device — pay comfortably at the café.
                </p>

                <BookingForm
                  idPrefix="inline-booking"
                  selectedExperienceId={selectedExperienceId}
                  onExperienceChange={setSelectedExperienceId}
                  pairedItemIds={pairedItemIds}
                  onRemovePairedItem={removePairedItem}
                  onCreateReservation={handleCreateReservation}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Premium Footer */}
      <footer className="bg-[#29251f] text-[#f8f3eb]">
        <div className="mx-auto max-w-6xl px-6 pt-[75px] pb-[25px] md:px-10">
          <div className="grid grid-cols-1 gap-[35px] pb-[60px] md:grid-cols-[2fr_1fr_1.3fr] md:gap-[60px]">
            <div>
              <h2 className="font-serif text-[38px] font-medium leading-tight text-[#d3a28c] md:text-[48px]">
                Ek Mulakat<span className="text-white">.</span>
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
          </div>

          <div className="border-y border-[#51483e] px-2.5 py-[45px] text-center">
            <p className="text-[10px] tracking-[4px] uppercase text-[#d3a28c]">
              YOUR NEXT MEMORY IS WAITING
            </p>
            <h2 className="mt-[15px] mb-[25px] font-serif text-[clamp(25px,4vw,38px)] font-medium leading-tight text-[#f8f3eb]">
              Let&apos;s make it a beautiful{' '}
              <em className="italic text-[#d3a28c]">mulakat.</em>
            </h2>
            <a
              href="#contact"
              className="inline-block border border-[#d3a28c] px-[25px] py-3 text-[13px] text-[#d3a28c] transition-colors duration-150 hover:bg-[#d3a28c] hover:text-[#29251f]"
            >
              Reserve Your Table ↗
            </a>
          </div>

          <div className="flex flex-col items-center justify-between gap-[15px] pt-[25px] text-center text-[12px] text-[#c1b8ad] md:flex-row md:text-left">
            <p className="tabular-nums">
              © {currentYear} Ek Mulakat – The Date Café.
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
        pairedItemIds={pairedItemIds}
        onRemovePairedItem={removePairedItem}
        reservations={reservations}
        onCreateReservation={handleCreateReservation}
        onCancelReservation={handleCancelReservation}
      />
    </div>
  );
}
