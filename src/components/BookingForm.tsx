import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import {
  DATE_EXPERIENCES,
  MENU_ITEMS,
  Reservation,
  SEATING_PREFERENCES,
  TIME_SLOTS,
  buildWhatsAppBookingMessage,
  buildWhatsAppBookingUrl,
  formatBookingDate,
  formatINR,
} from '../data/cafeData';

interface BookingFormProps {
  selectedExperienceId: string;
  onExperienceChange: (id: string) => void;
  pairedItemIds: string[];
  onRemovePairedItem: (id: string) => void;
  onCreateReservation: (reservation: Reservation) => void;
  idPrefix: string;
}

function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingForm({
  selectedExperienceId,
  onExperienceChange,
  pairedItemIds,
  onRemovePairedItem,
  onCreateReservation,
  idPrefix,
}: BookingFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getTodayISO);
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('');
  const [seating, setSeating] = useState<string>(SEATING_PREFERENCES[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<Reservation | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (confirmed) {
      setConfirmed(null);
      setCopied(false);
    }
  }, [selectedExperienceId]);

  const activeExperience =
    DATE_EXPERIENCES.find((exp) => exp.id === selectedExperienceId) ??
    DATE_EXPERIENCES[0];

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
    if (!date || date < getTodayISO()) {
      next.date = 'Please select today or a future date.';
    }
    if (!time) {
      next.time = 'Please select a time slot.';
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
      reference: `EM-${code}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests: Number(guests),
      experienceId: activeExperience.id,
      seating,
      pairedItems: pairedItems.map((item) => item.name),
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
    'w-full bg-white border border-[#ded5ca] p-[14px] font-sans text-[14px] text-[#29251f] placeholder:text-[#8c847a] rounded-none outline-none focus:border-[#A66E58] transition-colors';
  const labelClass = 'text-[13px] font-semibold text-[#29251f]';

  if (confirmed) {
    const exp =
      DATE_EXPERIENCES.find((item) => item.id === confirmed.experienceId) ??
      DATE_EXPERIENCES[0];
    const whatsappUrl = buildWhatsAppBookingUrl(confirmed);
    const formattedDate = formatBookingDate(confirmed.date);

    return (
      <div className="border border-[#ded5ca] bg-white p-6 md:p-8 text-left">
        <div className="flex items-center gap-3 text-[#80513f] mb-4">
          <span className="inline-flex h-8 w-8 items-center justify-center border border-[#A66E58] bg-[#f4ebe6]">
            <Check className="h-4 w-4" strokeWidth={2} />
          </span>
          <p className="text-sm font-semibold text-[#29251f]">
            Booking ready for WhatsApp ·{' '}
            <span className="tabular-nums">{confirmed.reference}</span>
          </p>
        </div>

        <h3 className="font-serif text-2xl text-[#29251f] mb-2">
          Thank you, {confirmed.name}.
        </h3>
        <p className="text-sm text-[#5f5850] mb-6">
          Your booking details are saved on this device. Tap below to open
          WhatsApp with your formatted booking message and send it to confirm.
        </p>

        <dl className="divide-y divide-[#e5ddd1] border-y border-[#e5ddd1] text-sm">
          <div className="flex justify-between py-2.5 gap-4">
            <dt className="text-[#6e675f]">Date Package</dt>
            <dd className="text-right font-medium text-[#29251f]">
              {exp.title}
              {exp.price > 0 ? ` — ${formatINR(exp.price)}` : ''}
            </dd>
          </div>
          <div className="flex justify-between py-2.5 gap-4">
            <dt className="text-[#6e675f]">Booking Date</dt>
            <dd className="text-right font-medium text-[#29251f] tabular-nums">
              {formattedDate}
            </dd>
          </div>
          <div className="flex justify-between py-2.5 gap-4">
            <dt className="text-[#6e675f]">Time & Guests</dt>
            <dd className="text-right font-medium text-[#29251f] tabular-nums">
              {confirmed.time} · {confirmed.guests}{' '}
              {confirmed.guests === 1 ? 'Guest' : 'Guests'}
            </dd>
          </div>
          <div className="flex justify-between py-2.5 gap-4">
            <dt className="text-[#6e675f]">Seating Preference</dt>
            <dd className="text-right font-medium text-[#29251f]">
              {confirmed.seating}
            </dd>
          </div>
          {confirmed.pairedItems.length > 0 && (
            <div className="flex justify-between py-2.5 gap-4">
              <dt className="text-[#6e675f]">Menu Notes</dt>
              <dd className="text-right text-[#29251f]">
                {confirmed.pairedItems.join(', ')}
              </dd>
            </div>
          )}
          {confirmed.notes && (
            <div className="flex justify-between py-2.5 gap-4">
              <dt className="text-[#6e675f]">Special Request</dt>
              <dd className="text-right text-[#29251f] max-w-[260px]">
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
            className="inline-flex min-h-[48px] items-center justify-center bg-[#A66E58] px-6 py-3 text-[15px] font-medium text-white transition-colors duration-300 hover:bg-[#80513f] whitespace-nowrap shrink-0"
          >
            Open WhatsApp &amp; Send ↗
          </a>
          <button
            type="button"
            onClick={() => handleCopyMessage(confirmed)}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#ded5ca] bg-[#faf8f4] px-4 py-2.5 text-sm font-medium text-[#29251f] transition-colors hover:border-[#A66E58] hover:text-[#A66E58] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#80513f]" />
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
            className="inline-flex min-h-[48px] items-center justify-center border border-[#A66E58] px-5 py-2.5 text-sm font-medium text-[#A66E58] transition-colors hover:bg-[#f4ebe6] whitespace-nowrap shrink-0 cursor-pointer"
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
          min={getTodayISO()}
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
          <option value="">Select time</option>
          {TIME_SLOTS.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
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

      {pairedItems.length > 0 && (
        <div className="sm:col-span-2 border-y border-[#ded5ca] py-3.5">
          <p className="text-[13px] font-semibold text-[#29251f] mb-2">
            Pre-selected from our menu ({pairedItems.length})
          </p>
          <ul className="space-y-1.5">
            {pairedItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between text-sm text-[#29251f]"
              >
                <span>
                  {item.name} ·{' '}
                  <span className="text-[#6e675f] tabular-nums">
                    {formatINR(item.price)}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => onRemovePairedItem(item.id)}
                  aria-label={`Remove ${item.name} from reservation note`}
                  className="inline-flex h-7 w-7 items-center justify-center text-[#6e675f] hover:text-[#A66E58] cursor-pointer"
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
        className="sm:col-span-2 w-full p-[16px] bg-[#A66E58] text-white border-none text-[15px] font-medium cursor-pointer transition-colors duration-300 hover:bg-[#80513f]"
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
