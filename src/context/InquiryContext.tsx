import React, { createContext, useContext, useEffect, useState } from 'react';
import { mockInquiries } from '../data/mockData';
import type { Inquiry, InquiryStatus } from '../types';

interface InquiryContextType {
  inquiries: Inquiry[];
  addInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => Inquiry;
  updateStatus: (id: string, status: InquiryStatus) => void;
}

const STORAGE_KEY = 'photomatch_inquiries';

const loadInitialInquiries = (): Inquiry[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed as Inquiry[];
      }
    }
  } catch {
    // Hibás vagy hiányzó mentés esetén a mintaadatokra esünk vissza.
  }
  return mockInquiries;
};

const InquiryContext = createContext<InquiryContextType | undefined>(undefined);

export const InquiryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [inquiries, setInquiries] = useState<Inquiry[]>(loadInitialInquiries);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiries));
  }, [inquiries]);

  const addInquiry = (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => {
    const newInquiry: Inquiry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };
    setInquiries((prev) => [newInquiry, ...prev]);
    return newInquiry;
  };

  const updateStatus = (id: string, status: InquiryStatus) => {
    setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
  };

  return (
    <InquiryContext.Provider value={{ inquiries, addInquiry, updateStatus }}>
      {children}
    </InquiryContext.Provider>
  );
};

export const useInquiries = () => {
  const context = useContext(InquiryContext);
  if (!context) {
    throw new Error('useInquiries must be used within an InquiryProvider');
  }
  return context;
};
