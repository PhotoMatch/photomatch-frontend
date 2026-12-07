export type UserRole = 'CLIENT' | 'PHOTOGRAPHER' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
}

export interface PhotographerProfile extends User {
  bio?: string;
  location?: string;
  cameras?: string[];
  lenses?: string[];
  rating?: number;
  reviewCount?: number;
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

export interface Photo {
  id: string;
  title: string;
  description?: string;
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
