import { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import {
  DATE_EXPERIENCES,
  Reservation,
  buildWhatsAppCancellationUrl,
  formatINR,
} from '../data/cafeData';
import { BookingForm } from './BookingForm';

interface ReservationDrawerProps {
  open: boolean;
  onClose: () => void;
  selectedExperienceId: string;
  onExperienceChange: (id: string) => void;
  selectedAddOnIds: string[];
  onToggleAddOn: (id: string) => void;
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
  selectedAddOnIds,
  onToggleAddOn,
  pairedItemIds,
  onRemovePairedItem,
  reservations,
  onCreateReservation,
  onCancelReservation,
}: ReservationDrawerProps) {
  const [tab, setTab] = useState<'new' | 'saved'>('new');
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);
  const [cancelledNotice, setCancelledNotice] = useState<{
    reference: string;
    whatsappUrl: string;
  } | null>(null);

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
      setConfirmCancelId(null);
      setCancelledNotice(null);
    }
  }, [open, selectedExperienceId]);

  const handleConfirmCancel = (booking: Reservation) => {
    const whatsappUrl = buildWhatsAppCancellationUrl(booking);
    setCancelledNotice({ reference: booking.reference, whatsappUrl });
    setConfirmCancelId(null);
    onCancelReservation(booking.id);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-drawer-title"
    >
      <div
        className="backdrop-fade-in absolute inset-0 bg-[#1b1612]/60 backdrop-blur-[4px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="drawer-panel-in relative z-10 flex h-full w-full max-w-xl flex-col bg-[#fbf8f3] border-l border-[#dfd1bf] shadow-2xl overflow-hidden md:my-3 md:mr-3 md:h-[calc(100%-24px)] md:rounded-[36px]">
        <div className="flex items-start justify-between border-b border-[#e5d8c8] px-6 py-5 md:px-8">
          <div>
            <p className="text-xs font-medium text-[#9a5a42] mb-1">
              Mulakate · Rajkot
            </p>
            <h2
              id="reservation-drawer-title"
              className="font-serif text-2xl font-medium text-[#1b1612]"
            >
              Reserve your table
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation panel"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f2eae0] text-[#3a3028] transition-colors hover:bg-[#e7dac9] hover:text-[#9a5a42] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-6 border-b border-[#e2d7c8] px-6 md:px-8">
          <button
            type="button"
            onClick={() => setTab('new')}
            className={`py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'new'
                ? 'border-[#9f6249] text-[#211c17]'
                : 'border-transparent text-[#6d645b] hover:text-[#211c17]'
            }`}
          >
            New reservation
          </button>
          <button
            type="button"
            onClick={() => setTab('saved')}
            className={`py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              tab === 'saved'
                ? 'border-[#9f6249] text-[#211c17]'
                : 'border-transparent text-[#6d645b] hover:text-[#211c17]'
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
              selectedAddOnIds={selectedAddOnIds}
              onToggleAddOn={onToggleAddOn}
              pairedItemIds={pairedItemIds}
              onRemovePairedItem={onRemovePairedItem}
              onCreateReservation={onCreateReservation}
            />
          ) : (
            <div className="space-y-5">
              {cancelledNotice && (
                <div className="rounded-2xl border border-[#d8cbb9] bg-[#f2ece2] p-4 text-sm text-[#211c17]">
                  <p className="font-medium tabular-nums">
                    Cancellation opened for {cancelledNotice.reference}.
                  </p>
                  <p className="mt-1 text-xs text-[#595148]">
                    Please press <strong>Send</strong> in WhatsApp so the café
                    receives your cancellation request.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={cancelledNotice.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#9f6249] hover:text-[#7b4935] underline underline-offset-2"
                    >
                      Open WhatsApp again ↗
                    </a>
                    <button
                      type="button"
                      onClick={() => setCancelledNotice(null)}
                      className="text-xs text-[#6d645b] hover:text-[#211c17] cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              )}

              {reservations.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="font-serif text-xl text-[#211c17] mb-2">
                    No saved bookings yet
                  </p>
                  <p className="text-sm text-[#6d645b] mb-6 max-w-xs mx-auto">
                    Reserve a table or curated date experience and your confirmation details will appear here.
                  </p>
                  <button
                    type="button"
                    onClick={() => setTab('new')}
                    className="btn-sheen inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#9f6249] px-7 py-2.5 text-sm font-medium text-[#faf7f2] hover:bg-[#7b4935] transition-colors cursor-pointer"
                  >
                    Book a Table
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#e2d7c8]">
                  {reservations.map((booking) => {
                    const exp = DATE_EXPERIENCES.find(
                      (item) => item.id === booking.experienceId
                    );
                    const isConfirming = confirmCancelId === booking.id;
                    const cancelUrl = buildWhatsAppCancellationUrl(booking);

                    return (
                      <li key={booking.id} className="py-5 first:pt-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-xs font-medium text-[#9f6249] tabular-nums">
                              {booking.reference} · {booking.date} · {booking.time}
                            </p>
                            <h3 className="font-serif text-xl text-[#211c17] mt-1">
                              {exp ? exp.title : 'Table Reservation'}
                            </h3>
                            <p className="text-sm text-[#595148] mt-1">
                              {booking.name} · {booking.guests}{' '}
                              {booking.guests === 1 ? 'guest' : 'guests'} ·{' '}
                              {booking.seating}
                            </p>
                            {booking.pairedItems.length > 0 && (
                              <p className="text-xs text-[#6d645b] mt-1.5">
                                Menu notes: {booking.pairedItems.join(', ')}
                              </p>
                            )}
                            {booking.addOns && booking.addOns.length > 0 && (
                              <p className="text-xs text-[#6d645b] mt-1">
                                Add-ons: {booking.addOns.join(', ')}
                              </p>
                            )}
                            {booking.totalEstimate && booking.totalEstimate > 0 ? (
                              <p className="text-xs font-medium text-[#211c17] mt-1.5 tabular-nums">
                                Estimated total: {formatINR(booking.totalEstimate)}
                              </p>
                            ) : (
                              exp &&
                              exp.price > 0 && (
                                <p className="text-xs font-medium text-[#211c17] mt-1.5 tabular-nums">
                                  Package: {formatINR(exp.price)}
                                </p>
                              )
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setConfirmCancelId(isConfirming ? null : booking.id)
                            }
                            aria-label={`Cancel reservation ${booking.reference}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6d645b] hover:bg-[#f2ece2] hover:text-[#9b3a2b] transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {isConfirming && (
                          <div className="mt-4 rounded-2xl border border-[#d8cbb9] bg-[#f2ece2] p-4 text-xs text-[#211c17]">
                            <p className="font-medium">
                              Cancel booking {booking.reference}?
                            </p>
                            <p className="mt-1 text-[#595148]">
                              This will open WhatsApp with your cancellation message.
                              Please press <strong>Send</strong> so the café gets it.
                            </p>
                            <div className="mt-3 flex flex-wrap items-center gap-3">
                              <a
                                href={cancelUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => handleConfirmCancel(booking)}
                                className="inline-flex min-h-[36px] items-center justify-center rounded-full bg-[#9f6249] px-4 py-2 text-xs font-medium text-[#faf7f2] hover:bg-[#7b4935] transition-colors"
                              >
                                Cancel &amp; Send on WhatsApp ↗
                              </a>
                              <button
                                type="button"
                                onClick={() => setConfirmCancelId(null)}
                                className="inline-flex min-h-[36px] items-center justify-center rounded-full border border-[#d8cbb9] bg-[#faf7f2] px-4 py-2 text-xs font-medium text-[#3f362e] hover:border-[#9f6249] cursor-pointer"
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
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
