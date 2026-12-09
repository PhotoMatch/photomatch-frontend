import type { Photo, PhotoMetadata } from '../types';

export const EXIF_VISIBILITY_KEYS = [
  'showCamera',
  'showLens',
  'showFocalLength',
  'showAperture',
  'showShutterSpeed',
  'showIso',
] as const;

export type ExifVisibilityKey = (typeof EXIF_VISIBILITY_KEYS)[number];

export const getVisibleExifItems = (photo: Photo, compact = false): string[] => {
  const metadata = photo.metadata;
  if (!metadata) return [];

  const items: string[] = [];
  if (metadata.showCamera && metadata.cameraModel) items.push(metadata.cameraModel);
  if (!compact && metadata.showLens && metadata.lensModel) items.push(metadata.lensModel);
  if (metadata.showFocalLength && metadata.focalLength) items.push(metadata.focalLength);
  if (metadata.showAperture && metadata.aperture) items.push(metadata.aperture);
  if (metadata.showShutterSpeed && metadata.shutterSpeed) items.push(metadata.shutterSpeed);
  if (metadata.showIso && metadata.iso) items.push(`ISO ${metadata.iso}`);
  return items;
};

export const countVisibleExif = (metadata?: PhotoMetadata): number =>
  metadata ? EXIF_VISIBILITY_KEYS.filter((key) => !!metadata[key]).length : 0;

export const areAllExifVisible = (metadata?: PhotoMetadata): boolean =>
  countVisibleExif(metadata) === EXIF_VISIBILITY_KEYS.length;

export const setAllExifVisible = (metadata: PhotoMetadata, visible: boolean): PhotoMetadata => {
  const next: PhotoMetadata = { ...metadata };
  EXIF_VISIBILITY_KEYS.forEach((key) => {
    next[key] = visible;
  });
  return next;
};
