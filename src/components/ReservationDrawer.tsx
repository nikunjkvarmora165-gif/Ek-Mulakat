import { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { DATE_EXPERIENCES, Reservation, formatINR } from '../data/cafeData';
import { BookingForm } from './BookingForm';

interface ReservationDrawerProps {
  open: boolean;
  onClose: () => void;
  selectedExperienceId: string;
  onExperienceChange: (id: string) => void;
  pairedItemIds: string[];
  onRemovePairedItem: (id: string) => void;
  reservations: Reservation[];
  onCreateReservation: (reservation: Reservation) => void;
  onCancelReservation: (id: string) => void;
}

export function ReservationDrawer({
  open,
  onClose,
  selectedExperienceId,
  onExperienceChange,
  pairedItemIds,
  onRemovePairedItem,
  reservations,
  onCreateReservation,
  onCancelReservation,
}: ReservationDrawerProps) {
  const [tab, setTab] = useState<'new' | 'saved'>('new');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setTab('new');
    }
  }, [open, selectedExperienceId]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-drawer-title"
    >
      <div
        className="absolute inset-0 bg-[#29251f]/45 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-xl flex-col bg-[#faf8f4] border-l border-[#e5ddd1] shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between border-b border-[#e5ddd1] px-6 py-5 md:px-8">
          <div>
            <p className="text-xs font-medium text-[#a66e58] mb-1">
              Ek Mulakat · Rajkot
            </p>
            <h2
              id="reservation-drawer-title"
              className="font-serif text-2xl font-medium text-[#29251f]"
            >
              Reserve your table
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation panel"
            className="inline-flex h-10 w-10 items-center justify-center text-[#433d35] transition-colors hover:text-[#a66e58] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-6 border-b border-[#e5ddd1] px-6 md:px-8">
          <button
            type="button"
            onClick={() => setTab('new')}
            className={`py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'new'
                ? 'border-[#a66e58] text-[#29251f]'
                : 'border-transparent text-[#6e675f] hover:text-[#29251f]'
            }`}
          >
            New reservation
          </button>
          <button
            type="button"
            onClick={() => setTab('saved')}
            className={`py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              tab === 'saved'
                ? 'border-[#a66e58] text-[#29251f]'
                : 'border-transparent text-[#6e675f] hover:text-[#29251f]'
            }`}
          >
            Saved bookings ({reservations.length})
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8">
          {tab === 'new' ? (
            <BookingForm
              idPrefix="drawer-booking"
              selectedExperienceId={selectedExperienceId}
              onExperienceChange={onExperienceChange}
              pairedItemIds={pairedItemIds}
              onRemovePairedItem={onRemovePairedItem}
              onCreateReservation={onCreateReservation}
            />
          ) : reservations.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-serif text-xl text-[#29251f] mb-2">
                No saved bookings yet
              </p>
              <p className="text-sm text-[#6e675f] mb-6 max-w-xs mx-auto">
                Reserve a table or curated date experience and your confirmation details will appear here.
              </p>
              <button
                type="button"
                onClick={() => setTab('new')}
                className="inline-flex min-h-[44px] items-center justify-center bg-[#a66e58] px-6 py-2.5 text-sm font-medium text-[#faf8f4] hover:bg-[#80513f] transition-colors cursor-pointer"
              >
                Book a Table
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#e5ddd1]">
              {reservations.map((booking) => {
                const exp = DATE_EXPERIENCES.find(
                  (item) => item.id === booking.experienceId
                );
                return (
                  <li key={booking.id} className="py-5 first:pt-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-[#a66e58] tabular-nums">
                          {booking.reference} · {booking.date} · {booking.time}
                        </p>
                        <h3 className="font-serif text-xl text-[#29251f] mt-1">
                          {exp ? exp.title : 'Table Reservation'}
                        </h3>
                        <p className="text-sm text-[#5f5850] mt-1">
                          {booking.name} · {booking.guests}{' '}
                          {booking.guests === 1 ? 'guest' : 'guests'} ·{' '}
                          {booking.seating}
                        </p>
                        {booking.pairedItems.length > 0 && (
                          <p className="text-xs text-[#6e675f] mt-1.5">
                            Menu notes: {booking.pairedItems.join(', ')}
                          </p>
                        )}
                        {exp && exp.price > 0 && (
                          <p className="text-xs font-medium text-[#29251f] mt-1.5 tabular-nums">
                            Package: {formatINR(exp.price)}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onCancelReservation(booking.id)}
                        aria-label={`Cancel reservation ${booking.reference}`}
                        className="inline-flex h-9 w-9 items-center justify-center text-[#6e675f] hover:text-[#9b3a2b] transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
