import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, MapPin, Check, X, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useInquiries } from '../../context/InquiryContext';
import type { InquiryStatus } from '../../types';

const receivedStatusMeta: Record<InquiryStatus, { label: string; dot: string }> = {
  PENDING: { label: 'Új megkeresés', dot: 'bg-amber-500' },
  ACCEPTED: { label: 'Elfogadva', dot: 'bg-emerald-500' },
  DECLINED: { label: 'Elutasítva', dot: 'bg-rose-500' },
  COMPLETED: { label: 'Lezárva', dot: 'bg-neutral-400' },
};

const sentStatusMeta: Record<InquiryStatus, { label: string; dot: string }> = {
  PENDING: { label: 'Válaszra vár', dot: 'bg-amber-500' },
  ACCEPTED: { label: 'Elfogadva', dot: 'bg-emerald-500' },
  DECLINED: { label: 'Elutasítva', dot: 'bg-rose-500' },
  COMPLETED: { label: 'Lezárva', dot: 'bg-neutral-400' },
};

type InquiryDirection = 'received' | 'sent';

export const InquiriesPage: React.FC = () => {
  const { user, role } = useAuth();
  const { inquiries, updateStatus } = useInquiries();
  const location = useLocation();
  const isPhotographer = role === 'PHOTOGRAPHER';

  const [directionChoice, setDirectionChoice] = useState<{
    pathname: string;
    value: InquiryDirection;
  } | null>(null);
  const [activeFilter, setActiveFilter] = useState<'ALL' | InquiryStatus>('ALL');

  const defaultDirection: InquiryDirection =
    !isPhotographer || location.pathname === '/inquiries' ? 'sent' : 'received';
  const effectiveDirection: InquiryDirection =
    isPhotographer && directionChoice?.pathname === location.pathname
      ? directionChoice.value
      : defaultDirection;
  const showReceivedView = effectiveDirection === 'received';

  const clientId = user?.id ?? 'guest';
  const scopedInquiries = showReceivedView
    ? inquiries.filter((inquiry) => inquiry.photographerId === user?.id)
    : inquiries.filter((inquiry) => inquiry.clientId === clientId);

  const filteredInquiries =
    activeFilter === 'ALL'
      ? scopedInquiries
      : scopedInquiries.filter((inquiry) => inquiry.status === activeFilter);

  const statusMeta = showReceivedView ? receivedStatusMeta : sentStatusMeta;

  const filters: { key: 'ALL' | InquiryStatus; label: string }[] = showReceivedView
    ? [
        { key: 'ALL', label: 'Összes' },
        { key: 'PENDING', label: 'Függőben' },
        { key: 'ACCEPTED', label: 'Elfogadva' },
      ]
    : [
        { key: 'ALL', label: 'Összes' },
        { key: 'PENDING', label: 'Válaszra vár' },
        { key: 'ACCEPTED', label: 'Elfogadva' },
        { key: 'DECLINED', label: 'Elutasítva' },
        { key: 'COMPLETED', label: 'Lezárva' },
      ];

  const receivedCount = inquiries.filter((inquiry) => inquiry.photographerId === user?.id).length;
  const sentCount = inquiries.filter((inquiry) => inquiry.clientId === clientId).length;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <header className="border-b border-line pb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
              {showReceivedView ? 'Megkeresések' : 'Ajánlataim'}
            </p>
            <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
              {showReceivedView ? 'Ajánlatkérések' : 'Kiküldött ajánlataid'}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {showReceivedView
                ? 'Ügyfelektől érkező fotózási megkeresések és időpont-egyeztetések.'
                : 'Az általad küldött fotózási megkeresések, azok időpontja és állapota.'}
            </p>
          </div>

          {isPhotographer && (
            <div className="inline-flex self-start rounded-sm border border-line bg-surface p-0.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  setDirectionChoice({ pathname: location.pathname, value: 'received' });
                  setActiveFilter('ALL');
                }}
                className={`rounded-[2px] px-3 py-1.5 transition-colors ${
                  showReceivedView ? 'bg-ink font-medium text-paper' : 'text-muted hover:text-ink'
                }`}
              >
                Beérkezett ({receivedCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  setDirectionChoice({ pathname: location.pathname, value: 'sent' });
                  setActiveFilter('ALL');
                }}
                className={`rounded-[2px] px-3 py-1.5 transition-colors ${
                  !showReceivedView ? 'bg-ink font-medium text-paper' : 'text-muted hover:text-ink'
                }`}
              >
                Kiküldött ({sentCount})
              </button>
            </div>
          )}
        </div>
      </header>

      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-b border-line text-xs">
        {filters.map((filter) => {
          const active = activeFilter === filter.key;
          const count =
            filter.key === 'ALL'
              ? scopedInquiries.length
              : scopedInquiries.filter((inquiry) => inquiry.status === filter.key).length;
          return (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActiveFilter(filter.key)}
              className={`relative pb-2.5 transition-colors ${
                active ? 'font-medium text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {filter.label} ({count})
              {active && <span className="absolute inset-x-0 -bottom-px h-px bg-ink" />}
            </button>
          );
        })}
      </div>

      <div>
        {filteredInquiries.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-xs text-muted">
              {showReceivedView
                ? 'Nincs megkeresés ebben az állapotban.'
                : 'Nincs kiküldött ajánlatkérés ebben az állapotban.'}
            </p>
            {!showReceivedView && activeFilter === 'ALL' && (
              <Link
                to="/"
                className="mt-4 inline-flex items-center gap-1.5 text-xs text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
              >
                Fotósok felfedezése
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            )}
          </div>
        )}

        {filteredInquiries.map((inquiry) => {
          const status = statusMeta[inquiry.status];
          const personName = showReceivedView
            ? inquiry.clientName
            : (inquiry.photographerName ?? 'Fotós');
          return (
            <article key={inquiry.id} className="border-b border-line py-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h2 className="text-sm font-medium text-ink">{inquiry.eventType}</h2>
                    <span className="flex items-center gap-1.5 text-[10px] text-muted">
                      <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                      {status.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted">
                    <span className="flex items-center gap-1.5">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-surface text-[9px] font-medium text-ink">
                        {personName.charAt(0)}
                      </span>
                      {!showReceivedView && <span>Fotós:</span>}
                      {personName}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" strokeWidth={1.75} />
                      {inquiry.eventDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" strokeWidth={1.75} />
                      {inquiry.location}
                    </span>
                  </div>

                  <p className="max-w-2xl text-xs leading-relaxed text-ink/70">
                    „{inquiry.message}”
                  </p>
                </div>

                {showReceivedView && (
                  <div className="flex shrink-0 items-center gap-2 self-start">
                    {inquiry.status === 'PENDING' && (
                      <>
                        <button
                          type="button"
                          onClick={() => updateStatus(inquiry.id, 'ACCEPTED')}
                          className="inline-flex items-center gap-1.5 rounded-sm bg-ink px-3 py-1.5 text-[11px] font-medium text-paper transition-opacity hover:opacity-85"
                        >
                          <Check className="h-3 w-3" strokeWidth={2} />
                          Elfogadás
                        </button>
                        <button
                          type="button"
                          onClick={() => updateStatus(inquiry.id, 'DECLINED')}
                          className="inline-flex items-center gap-1.5 rounded-sm border border-line px-3 py-1.5 text-[11px] text-muted transition-colors hover:border-line-strong hover:text-ink"
                        >
                          <X className="h-3 w-3" strokeWidth={1.75} />
                          Elutasítás
                        </button>
                      </>
                    )}

                    {inquiry.status === 'ACCEPTED' && (
                      <button
                        type="button"
                        onClick={() => updateStatus(inquiry.id, 'COMPLETED')}
                        className="rounded-sm border border-line px-3 py-1.5 text-[11px] text-ink transition-colors hover:border-line-strong"
                      >
                        Lezárás
                      </button>
                    )}

                    {inquiry.status === 'DECLINED' && (
                      <button
                        type="button"
                        onClick={() => updateStatus(inquiry.id, 'PENDING')}
                        className="text-[11px] text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                      >
                        Visszaállítás
                      </button>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
