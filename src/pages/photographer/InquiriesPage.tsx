import React, { useState } from 'react';
import { Calendar, MapPin, Check, X, Clock, Sparkles } from 'lucide-react';
import { mockInquiries } from '../../data/mockData';
import type { Inquiry, InquiryStatus } from '../../types';

export const InquiriesPage: React.FC = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>(mockInquiries);
  const [activeFilter, setActiveFilter] = useState<'ALL' | InquiryStatus>('ALL');

  const updateStatus = (id: string, newStatus: InquiryStatus) => {
    setInquiries(
      inquiries.map((inq) => (inq.id === id ? { ...inq, status: newStatus } : inq))
    );
  };

  const filteredInquiries = activeFilter === 'ALL'
    ? inquiries
    : inquiries.filter((inq) => inq.status === activeFilter);

  const getStatusBadge = (status: InquiryStatus) => {
    switch (status) {
      case 'PENDING':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-medium">
            <Clock className="w-3 h-3" /> Új megkeresés
          </span>
        );
      case 'ACCEPTED':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-medium">
            <Check className="w-3 h-3" /> Elfogadva
          </span>
        );
      case 'DECLINED':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-md bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 font-medium">
            <X className="w-3 h-3" /> Elutasítva
          </span>
        );
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-md bg-neutral-200 dark:bg-white/[0.08] text-neutral-700 dark:text-neutral-300 font-medium">
            Lezárva
          </span>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Fejléc */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200 dark:border-white/[0.08] text-xs text-neutral-700 dark:text-neutral-300 font-medium mb-3 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
          <span>Közvetlen megkeresések a portfóliódról</span>
        </div>
        <h1 className="text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
          Beérkező Ajánlatkérések
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm mt-1">
          Kezeld az ügyfelektől érkező fotózási megkereséseket és időpont egyeztetéseket.
        </p>
      </div>

      {/* Szűrőfülek */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto no-scrollbar pb-1 text-xs">
        <button
          onClick={() => setActiveFilter('ALL')}
          className={`px-3.5 py-1.5 rounded-lg transition-all ${
            activeFilter === 'ALL'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-xs'
              : 'bg-neutral-100 dark:bg-white/[0.05] text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-neutral-200 dark:border-transparent'
          }`}
        >
          Összes ({inquiries.length})
        </button>
        <button
          onClick={() => setActiveFilter('PENDING')}
          className={`px-3.5 py-1.5 rounded-lg transition-all ${
            activeFilter === 'PENDING'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-xs'
              : 'bg-neutral-100 dark:bg-white/[0.05] text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-neutral-200 dark:border-transparent'
          }`}
        >
          Függőben ({inquiries.filter((i) => i.status === 'PENDING').length})
        </button>
        <button
          onClick={() => setActiveFilter('ACCEPTED')}
          className={`px-3.5 py-1.5 rounded-lg transition-all ${
            activeFilter === 'ACCEPTED'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-xs'
              : 'bg-neutral-100 dark:bg-white/[0.05] text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-neutral-200 dark:border-transparent'
          }`}
        >
          Elfogadva
        </button>
      </div>

      {/* Üzenet kártyák listája */}
      <div className="space-y-4">
        {filteredInquiries.map((inquiry) => (
          <div
            key={inquiry.id}
            className="p-6 rounded-xl bg-white dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.07] hover:border-neutral-300 dark:hover:border-white/[0.15] transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs"
          >
            <div className="space-y-3 flex-1">
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <span className="text-base font-bold text-neutral-900 dark:text-white">{inquiry.eventType}</span>
                {getStatusBadge(inquiry.status)}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                <span className="flex items-center gap-1.5 font-medium text-neutral-800 dark:text-neutral-200">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-rose-500 to-amber-400 flex items-center justify-center text-white text-[10px] font-bold">
                    {inquiry.clientName.charAt(0)}
                  </div>
                  {inquiry.clientName}
                </span>
                <span className="text-neutral-300 dark:text-neutral-600">•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500" />
                  {inquiry.eventDate}
                </span>
                <span className="text-neutral-300 dark:text-neutral-600">•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500" />
                  {inquiry.location}
                </span>
              </div>

              <p className="text-xs text-neutral-700 dark:text-neutral-300 bg-neutral-50 dark:bg-white/[0.02] p-3.5 rounded-lg border border-neutral-200 dark:border-white/[0.05] leading-relaxed">
                "{inquiry.message}"
              </p>
            </div>

            {/* Kezelőgombok */}
            <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
              {inquiry.status === 'PENDING' && (
                <>
                  <button
                    onClick={() => updateStatus(inquiry.id, 'ACCEPTED')}
                    className="px-3.5 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-black font-bold text-xs flex items-center gap-1.5 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-xs"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" /> Elfogadás
                  </button>
                  <button
                    onClick={() => updateStatus(inquiry.id, 'DECLINED')}
                    className="px-3.5 py-1.5 rounded-lg bg-neutral-100 dark:bg-white/[0.06] hover:bg-neutral-200 dark:hover:bg-white/[0.1] text-neutral-700 dark:text-neutral-300 text-xs flex items-center gap-1.5 transition-colors border border-neutral-200 dark:border-transparent"
                  >
                    <X className="w-3.5 h-3.5" /> Elutasítás
                  </button>
                </>
              )}

              {inquiry.status === 'ACCEPTED' && (
                <button
                  onClick={() => updateStatus(inquiry.id, 'COMPLETED')}
                  className="px-3.5 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-900 dark:bg-white/[0.08] dark:hover:bg-white/[0.12] dark:text-white font-semibold text-xs transition-colors border border-neutral-200 dark:border-transparent"
                >
                  Munka lezárása
                </button>
              )}

              {inquiry.status === 'DECLINED' && (
                <button
                  onClick={() => updateStatus(inquiry.id, 'PENDING')}
                  className="px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-white/[0.06] text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white text-xs border border-neutral-200 dark:border-transparent"
                >
                  Visszaállítás
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
