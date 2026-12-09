import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Send, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useInquiries } from '../../context/InquiryContext';

const getTodayIso = () => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

interface InquiryModalProps {
  photographerId: string;
  photographerName: string;
  subtitle?: string;
  onClose: () => void;
}

const fieldClass =
  'w-full rounded-sm border border-line bg-transparent px-3 py-2 text-xs text-ink outline-none focus:border-ink';

export const InquiryModal: React.FC<InquiryModalProps> = ({
  photographerId,
  photographerName,
  subtitle,
  onClose,
}) => {
  const { user } = useAuth();
  const { addInquiry } = useInquiries();
  const [sent, setSent] = useState(false);
  const [eventDate, setEventDate] = useState('');
  const [dateError, setDateError] = useState<string | null>(null);

  const today = getTodayIso();

  const handleDateChange = (value: string) => {
    setEventDate(value);
    if (value && value < today) {
      setDateError('A foglalás dátuma nem lehet korábbi a mai napnál.');
    } else {
      setDateError(null);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!eventDate || eventDate < today) {
      setDateError('A foglalás dátuma nem lehet korábbi a mai napnál.');
      return;
    }

    const data = new FormData(event.currentTarget);
    addInquiry({
      clientId: user?.id ?? 'guest',
      clientName: user?.name ?? 'Vendég látogató',
      clientEmail: user?.email ?? 'vendeg@photomatch.hu',
      photographerId,
      photographerName,
      eventType: String(data.get('eventType') ?? 'Fotózás'),
      eventDate,
      location: String(data.get('location') ?? ''),
      message: String(data.get('message') ?? ''),
    });
    setSent(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-md border border-line bg-surface p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-muted transition-colors hover:text-ink"
          aria-label="Bezárás"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        {sent ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-line">
              <Check className="h-4 w-4" strokeWidth={1.75} />
            </div>
            <h3 className="mt-5 font-display text-2xl text-ink">Ajánlatkérés elküldve</h3>
            <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-muted">
              <span className="text-ink">{photographerName}</span> hamarosan válaszol a megadott
              elérhetőségen.
            </p>
            <div className="mt-6 flex flex-col items-center gap-3">
              <Link
                to="/inquiries"
                onClick={onClose}
                className="text-[11px] text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
              >
                Kiküldött ajánlataid megtekintése
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="rounded-sm bg-ink px-4 py-2 text-xs font-medium text-paper"
              >
                Bezárás
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="border-b border-line pb-4 pr-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                Ajánlatkérés
              </p>
              <h3 className="mt-1 font-display text-xl text-ink">{photographerName}</h3>
              {subtitle && <p className="mt-1 text-[11px] text-muted">{subtitle}</p>}
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-[11px] font-medium text-muted">
                  Esemény jellege
                </label>
                <select name="eventType" className={fieldClass} defaultValue="Esküvői fotózás">
                  <option className="bg-surface">Esküvői fotózás</option>
                  <option className="bg-surface">Portré és modellfotózás</option>
                  <option className="bg-surface">Céges rendezvény</option>
                  <option className="bg-surface">Járműfotózás</option>
                  <option className="bg-surface">Ingatlan és építészet</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="inquiry-date"
                    className="mb-1.5 block text-[11px] font-medium text-muted"
                  >
                    Dátum
                  </label>
                  <input
                    id="inquiry-date"
                    name="eventDate"
                    type="date"
                    required
                    min={today}
                    value={eventDate}
                    onChange={(e) => handleDateChange(e.target.value)}
                    aria-invalid={dateError ? true : undefined}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry-location"
                    className="mb-1.5 block text-[11px] font-medium text-muted"
                  >
                    Helyszín
                  </label>
                  <input
                    id="inquiry-location"
                    name="location"
                    type="text"
                    placeholder="Budapest"
                    required
                    className={fieldClass}
                  />
                </div>
              </div>

              {dateError ? (
                <p role="alert" className="text-[10px] leading-relaxed text-rose-500">
                  {dateError}
                </p>
              ) : (
                <p className="text-[10px] leading-relaxed text-muted">
                  A foglalás dátuma csak mai vagy későbbi nap lehet.
                </p>
              )}

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="mb-1.5 block text-[11px] font-medium text-muted"
                >
                  Megjegyzés
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows={3}
                  required
                  placeholder="Létszám, időtartam, stílus..."
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-ink px-4 py-2.5 text-xs font-medium text-paper transition-opacity hover:opacity-85"
              >
                <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
                Ajánlatkérés elküldése
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
