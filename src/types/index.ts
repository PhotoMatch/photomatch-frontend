export type UserRole = 'CLIENT' | 'COMPANY' | 'PHOTOGRAPHER';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  location?: string;
  companyName?: string;
  createdAt: string;
}

export interface PhotographerProfile extends User {
  bio?: string;
  tagline?: string;
  availability?: string;
  specialties?: string[];
  cameras?: string[];
  lenses?: string[];
  rating?: number;
  reviewCount?: number;
  coverStyle?: 'studio' | 'sunset' | 'emerald' | 'minimal';
  accentColor?: 'rose' | 'amber' | 'emerald' | 'slate';
}

export interface PhotoMetadata {
  id?: string;
  cameraModel?: string;
  lensModel?: string;
  focalLength?: string;
  aperture?: string;
  shutterSpeed?: string;
  iso?: number;
  // Láthatósági beállítások (a fotós képenként szabályozhatja)
  showCamera?: boolean;
  showLens?: boolean;
  showFocalLength?: boolean;
  showAperture?: boolean;
  showShutterSpeed?: boolean;
  showIso?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface PhotoLocation {
  slug: string;
  name: string;
  region?: string;
  lat: number;
  lng: number;
}

export interface Photo {
  id: string;
  title: string;
  description?: string;
  location?: PhotoLocation;
  imageUrl: string;
  thumbnailUrl: string;
  photographerId: string;
  photographer?: PhotographerProfile;
  categories: Category[];
  metadata?: PhotoMetadata;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
  aspectRatio?: 'portrait' | 'landscape' | 'square' | 'tall';
  likesCount?: number;
  tags?: string[];
  isFeatured?: boolean;
}

export type InquiryStatus = 'PENDING' | 'ACCEPTED' | 'DECLINED' | 'COMPLETED';

export interface Inquiry {
  id: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  photographerId: string;
  photographerName?: string;
  eventType: string;
  eventDate: string;
  location: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}
