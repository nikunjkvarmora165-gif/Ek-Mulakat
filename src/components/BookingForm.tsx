import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import {
  DATE_ADDONS,
  DATE_EXPERIENCES,
  MENU_ITEMS,
  Reservation,
  SEATING_PREFERENCES,
  TIME_SLOTS,
  buildWhatsAppBookingMessage,
  buildWhatsAppBookingUrl,
  formatBookingDate,
  formatINR,
  getLocalTodayISO,
  isTimeSlotPast,
} from '../data/cafeData';

interface BookingFormProps {
  selectedExperienceId: string;
  onExperienceChange: (id: string) => void;
  selectedAddOnIds: string[];
  onToggleAddOn: (id: string) => void;
  pairedItemIds: string[];
  onRemovePairedItem: (id: string) => void;
  onCreateReservation: (reservation: Reservation) => void;
  idPrefix: string;
}


export function BookingForm({
  selectedExperienceId,
  onExperienceChange,
  selectedAddOnIds,
  onToggleAddOn,
  pairedItemIds,
  onRemovePairedItem,
  onCreateReservation,
  idPrefix,
}: BookingFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getLocalTodayISO);
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('');
  const [seating, setSeating] = useState<string>(SEATING_PREFERENCES[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<Reservation | null>(null);
  const [copied, setCopied] = useState(false);

  const availableTimeSlots = TIME_SLOTS.filter((slot) => !isTimeSlotPast(date, slot));

  useEffect(() => {
    if (time && isTimeSlotPast(date, time)) {
      setTime('');
    }
  }, [date, time]);

  useEffect(() => {
    if (confirmed) {
      setConfirmed(null);
      setCopied(false);
    }
  }, [selectedExperienceId]);

  const activeExperience =
    DATE_EXPERIENCES.find((exp) => exp.id === selectedExperienceId) ??
    DATE_EXPERIENCES[0];

  const selectedAddOns = selectedAddOnIds
    .map((id) => DATE_ADDONS.find((addon) => addon.id === id))
    .filter((addon): addon is NonNullable<typeof addon> => Boolean(addon));

  const addOnsSubtotal = selectedAddOns.reduce((sum, addon) => sum + addon.price, 0);
  const totalEstimate = activeExperience.price + addOnsSubtotal;

  const pairedItems = pairedItemIds
    .map((id) => MENU_ITEMS.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[0-9]{10}$/.test(phone.trim())) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!date || date < getLocalTodayISO()) {
      next.date = 'Please select today or a future date.';
    }
    if (!time) {
      next.time = 'Please select a time slot.';
    } else if (isTimeSlotPast(date, time)) {
      next.time = 'This time slot has already passed. Please choose an upcoming time.';
    }
    const guestNum = Number(guests);
    if (!guests || guestNum < 1 || guestNum > 6) {
      next.guests = 'Please select number of guests.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePhoneChange = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 10);
    setPhone(digits);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const code = Math.floor(1000 + Math.random() * 9000);
    const reservation: Reservation = {
      id: `${Date.now()}-${code}`,
      reference: `ML-${code}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests: Number(guests),
      experienceId: activeExperience.id,
      seating,
      pairedItems: pairedItems.map((item) => item.name),
      addOns: selectedAddOns.map((addon) => `${addon.label} (${formatINR(addon.price)})`),
      totalEstimate: totalEstimate > 0 ? totalEstimate : undefined,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    onCreateReservation(reservation);
    setConfirmed(reservation);
    setCopied(false);
    setName('');
    setPhone('');
    setTime('');
    setGuests('');
    setNotes('');
    setErrors({});
  };

  const handleCopyMessage = async (reservation: Reservation) => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppBookingMessage(reservation));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const fieldClass =
    'w-full bg-[#fffdfa] border border-[#dfd1bf] px-4.5 py-3.5 font-sans text-[14px] text-[#1b1612] placeholder:text-[#8c7f72] rounded-2xl outline-none focus:border-[#9a5a42] focus:ring-3 focus:ring-[#9a5a42]/14 transition-all';
  const labelClass = 'text-[13px] font-semibold text-[#1b1612]';

  if (confirmed) {
    const exp =
      DATE_EXPERIENCES.find((item) => item.id === confirmed.experienceId) ??
      DATE_EXPERIENCES[0];
    const whatsappUrl = buildWhatsAppBookingUrl(confirmed);
    const formattedDate = formatBookingDate(confirmed.date);

    return (
      <div className="receipt-settle rounded-3xl border border-[#dfd4c5] bg-white p-6 md:p-8 text-left shadow-[0_20px_44px_-28px_rgba(33,28,23,0.3)]">
        <div className="flex items-center gap-3 text-[#7b4935] mb-4">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#9f6249] bg-[#f5ebe4]">
            <Check className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <p className="text-sm font-semibold text-[#211c17]">
            Booking ready for WhatsApp ·{' '}
            <span className="tabular-nums">{confirmed.reference}</span>
          </p>
        </div>

        <h3 className="font-serif text-2xl text-[#211c17] mb-2">
          Thank you, {confirmed.name}.
        </h3>
        <p className="text-sm text-[#595148] mb-6">
          Your booking details are saved on this device. Tap below to open
          WhatsApp with your formatted booking message and send it to confirm.
        </p>

        <dl className="divide-y divide-[#e2d7c8] border-y border-[#e2d7c8] text-sm">
          <div className="flex justify-between py-2.5 gap-4">
            <dt className="text-[#6d645b]">Date Package</dt>
            <dd className="text-right font-medium text-[#211c17]">
              {exp.title}
              {exp.price > 0 ? ` — ${formatINR(exp.price)}` : ''}
            </dd>
          </div>
          <div className="flex justify-between py-2.5 gap-4">
            <dt className="text-[#6d645b]">Booking Date</dt>
            <dd className="text-right font-medium text-[#211c17] tabular-nums">
              {formattedDate}
            </dd>
          </div>
          <div className="flex justify-between py-2.5 gap-4">
            <dt className="text-[#6d645b]">Time & Guests</dt>
            <dd className="text-right font-medium text-[#211c17] tabular-nums">
              {confirmed.time} · {confirmed.guests}{' '}
              {confirmed.guests === 1 ? 'Guest' : 'Guests'}
            </dd>
          </div>
          <div className="flex justify-between py-2.5 gap-4">
            <dt className="text-[#6d645b]">Seating Preference</dt>
            <dd className="text-right font-medium text-[#211c17]">
              {confirmed.seating}
            </dd>
          </div>
          {confirmed.addOns && confirmed.addOns.length > 0 && (
            <div className="flex justify-between py-2.5 gap-4">
              <dt className="text-[#6d645b]">Date Add-ons</dt>
              <dd className="text-right text-[#211c17] max-w-[260px]">
                {confirmed.addOns.join(', ')}
              </dd>
            </div>
          )}
          {confirmed.totalEstimate && confirmed.totalEstimate > 0 && (
            <div className="flex justify-between py-2.5 gap-4">
              <dt className="text-[#6d645b]">Estimated Total</dt>
              <dd className="text-right font-semibold text-[#9f6249] tabular-nums">
                {formatINR(confirmed.totalEstimate)} (Pay at café)
              </dd>
            </div>
          )}
          {confirmed.pairedItems.length > 0 && (
            <div className="flex justify-between py-2.5 gap-4">
              <dt className="text-[#6d645b]">Menu Notes</dt>
              <dd className="text-right text-[#211c17]">
                {confirmed.pairedItems.join(', ')}
              </dd>
            </div>
          )}
          {confirmed.notes && (
            <div className="flex justify-between py-2.5 gap-4">
              <dt className="text-[#6d645b]">Special Request</dt>
              <dd className="text-right text-[#211c17] max-w-[260px]">
                {confirmed.notes}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#9f6249] px-7 py-3 text-[15px] font-medium text-white transition-all duration-200 hover:bg-[#7b4935] hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-14px_rgba(123,73,53,0.65)] whitespace-nowrap shrink-0"
          >
            Open WhatsApp &amp; Send ↗
          </a>
          <button
            type="button"
            onClick={() => handleCopyMessage(confirmed)}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#dfd4c5] bg-[#faf7f2] px-5 py-2.5 text-sm font-medium text-[#211c17] transition-colors hover:border-[#9f6249] hover:text-[#9f6249] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#7b4935]" />
                Copied message
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy details
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setConfirmed(null)}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#9f6249] px-5 py-2.5 text-sm font-medium text-[#9f6249] transition-colors hover:bg-[#f5ebe4] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book another table
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid grid-cols-1 sm:grid-cols-2 gap-[20px] max-w-[850px] mx-auto text-left"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor={`${idPrefix}-customerName`} className={labelClass}>
          Your Name *
        </label>
        <input
          id={`${idPrefix}-customerName`}
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Aarav Patel"
          required
          aria-invalid={Boolean(errors.name)}
          className={fieldClass}
        />
        {errors.name && (
          <p className="text-xs text-[#9b3a2b]">{errors.name}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${idPrefix}-customerPhone`} className={labelClass}>
          Phone Number *
        </label>
        <input
          id={`${idPrefix}-customerPhone`}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          value={phone}
          onChange={(e) => handlePhoneChange(e.target.value)}
          placeholder="9876543210"
          pattern="[0-9]{10}"
          maxLength={10}
          required
          aria-invalid={Boolean(errors.phone)}
          className={`${fieldClass} tabular-nums`}
        />
        {errors.phone && (
          <p className="text-xs text-[#9b3a2b]">{errors.phone}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${idPrefix}-bookingDate`} className={labelClass}>
          Booking Date *
        </label>
        <input
          id={`${idPrefix}-bookingDate`}
          type="date"
          min={getLocalTodayISO()}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          aria-invalid={Boolean(errors.date)}
          className={`${fieldClass} tabular-nums`}
        />
        {errors.date && (
          <p className="text-xs text-[#9b3a2b]">{errors.date}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${idPrefix}-bookingTime`} className={labelClass}>
          Time Slot *
        </label>
        <select
          id={`${idPrefix}-bookingTime`}
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
          aria-invalid={Boolean(errors.time)}
          className={`${fieldClass} tabular-nums`}
        >
          <option value="">
            {availableTimeSlots.length === 0
              ? 'No slots left today'
              : 'Select time'}
          </option>
          {availableTimeSlots.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {availableTimeSlots.length === 0 && !errors.time && (
          <p className="text-xs text-[#6d645b]">
            All slots for today have passed. Please choose a future date.
          </p>
        )}
        {errors.time && (
          <p className="text-xs text-[#9b3a2b]">{errors.time}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${idPrefix}-guests`} className={labelClass}>
          Number of Guests *
        </label>
        <select
          id={`${idPrefix}-guests`}
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          required
          aria-invalid={Boolean(errors.guests)}
          className={`${fieldClass} tabular-nums`}
        >
          <option value="">Select guests</option>
          {[1, 2, 3, 4, 5, 6].map((count) => (
            <option key={count} value={String(count)}>
              {count} {count === 1 ? 'Guest' : 'Guests'}
            </option>
          ))}
        </select>
        {errors.guests && (
          <p className="text-xs text-[#9b3a2b]">{errors.guests}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${idPrefix}-datePackage`} className={labelClass}>
          Occasion / Date Package
        </label>
        <select
          id={`${idPrefix}-datePackage`}
          value={selectedExperienceId}
          onChange={(e) => onExperienceChange(e.target.value)}
          className={fieldClass}
        >
          {DATE_EXPERIENCES.map((exp) => (
            <option key={exp.id} value={exp.id}>
              {exp.title}
              {exp.price > 0 ? ` — ${formatINR(exp.price)}` : ''}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor={`${idPrefix}-seating`} className={labelClass}>
          Seating Preference
        </label>
        <select
          id={`${idPrefix}-seating`}
          value={seating}
          onChange={(e) => setSeating(e.target.value)}
          className={fieldClass}
        >
          {SEATING_PREFERENCES.map((pref) => (
            <option key={pref} value={pref}>
              {pref}
            </option>
          ))}
        </select>
      </div>

      {/* Custom Date Builder: Optional Add-ons */}
      <div className="flex flex-col gap-2.5 sm:col-span-2">
        <div className="flex items-baseline justify-between gap-2">
          <span className={labelClass}>Custom Date Add-ons (Optional)</span>
          <span className="text-xs text-[#6d645b]">
            Prepared before your arrival
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {DATE_ADDONS.map((addon) => {
            const checked = selectedAddOnIds.includes(addon.id);
            return (
              <button
                key={addon.id}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => onToggleAddOn(addon.id)}
                className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer active:scale-[0.985] ${
                  checked
                    ? 'border-[#9f6249] bg-[#f5ebe4] shadow-[0_10px_22px_-14px_rgba(159,98,73,0.65)]'
                    : 'border-[#dfd4c5] bg-white hover:border-[#b9a28d] hover:-translate-y-0.5'
                }`}
              >
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-[13px] font-semibold text-[#211c17]">
                    <span
                      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-md border ${
                        checked
                          ? 'border-[#9f6249] bg-[#9f6249] text-white'
                          : 'border-[#c8bcb0] bg-white'
                      }`}
                    >
                      {checked && <Check className="h-3 w-3" strokeWidth={2.5} />}
                    </span>
                    <span className="truncate">{addon.label}</span>
                  </p>
                  <p className="mt-1 pl-6 text-[11px] leading-snug text-[#6d645b]">
                    {addon.description}
                  </p>
                </div>
                <span className="text-xs font-bold text-[#9f6249] tabular-nums whitespace-nowrap shrink-0 pt-0.5">
                  +{formatINR(addon.price)}
                </span>
              </button>
            );
          })}
        </div>

        {totalEstimate > 0 && (
          <div className="receipt-settle mt-1 flex items-center justify-between gap-4 rounded-2xl border border-[#dfd4c5] bg-white px-5 py-3.5 text-sm shadow-sm">
            <div>
              <p className="text-xs text-[#6d645b]">
                {activeExperience.price > 0
                  ? `${activeExperience.title}`
                  : 'Custom add-ons'}
                {selectedAddOns.length > 0 && activeExperience.price > 0
                  ? ` + ${selectedAddOns.length} ${
                      selectedAddOns.length === 1 ? 'add-on' : 'add-ons'
                    }`
                  : ''}
              </p>
              <p className="text-[11px] text-[#776e65]">
                Pay comfortably at the café
              </p>
            </div>
            <p className="font-serif text-xl font-medium text-[#211c17] tabular-nums whitespace-nowrap shrink-0">
              {formatINR(totalEstimate)}
            </p>
          </div>
        )}
      </div>

      {pairedItems.length > 0 && (
        <div className="sm:col-span-2 rounded-2xl border border-[#dfd4c5] bg-white/80 px-4 py-3.5">
          <p className="text-[13px] font-semibold text-[#211c17] mb-2">
            Pre-selected from our menu ({pairedItems.length})
          </p>
          <ul className="space-y-1.5">
            {pairedItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between text-sm text-[#211c17]"
              >
                <span>
                  {item.name} ·{' '}
                  <span className="text-[#6d645b] tabular-nums">
                    {formatINR(item.price)}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => onRemovePairedItem(item.id)}
                  aria-label={`Remove ${item.name} from reservation note`}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#6d645b] transition-colors hover:bg-[#f2ece2] hover:text-[#9f6249] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor={`${idPrefix}-personalNote`} className={labelClass}>
          Personal Note / Special Request
        </label>
        <textarea
          id={`${idPrefix}-personalNote`}
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Birthday surprise, flowers, cake flavour or any special request..."
          className={`${fieldClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="btn-sheen sm:col-span-2 w-full rounded-full px-6 py-4 bg-[#9f6249] text-white border-none text-[15px] font-medium cursor-pointer transition-all duration-200 hover:bg-[#7b4935] hover:-translate-y-0.5 hover:shadow-[0_16px_28px_-14px_rgba(123,73,53,0.72)] active:translate-y-0"
      >
        Confirm Reservation on WhatsApp ↗
      </button>

      <p className="sm:col-span-2 text-[12px] text-[#77716a] text-center leading-relaxed">
        Your WhatsApp will open with your booking details. Please send the
        message to submit your reservation request. Booking is subject to café
        confirmation.
      </p>
    </form>
  );
}
