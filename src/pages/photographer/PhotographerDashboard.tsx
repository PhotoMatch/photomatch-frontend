import React, { useState } from 'react';
import {
  Camera,
  Plus,
  Trash2,
  Star,
  MapPin,
  BadgeCheck,
  Sliders,
  Eye,
  EyeOff,
  X,
  Calendar,
  Send,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { mockPhotographers, mockPhotos } from '../../data/mockData';
import type { Photo, PhotoMetadata } from '../../types';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ExifMasterToggle } from '../../components/common/ExifMasterToggle';
import { areAllExifVisible, getVisibleExifItems, setAllExifVisible } from '../../utils/exif';

type GalleryLayout = 'editorial' | 'masonry' | 'cards';
type ExifDisplayMode = 'always' | 'hover' | 'modal';

const labelClass = 'block text-[10px] font-medium uppercase tracking-[0.14em] text-muted';
const inputClass =
  'w-full border-b border-line bg-transparent py-2 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-ink';

export const PhotographerDashboard: React.FC = () => {
  const { role } = useAuth();
  const isPhotographer = role === 'PHOTOGRAPHER';
  const basePhotographer = mockPhotographers[0];
  const ownerPhotos = mockPhotos.filter((p) => p.photographerId === basePhotographer.id);

  const [isCustomizing, setIsCustomizing] = useState(false);
  const [galleryLayout, setGalleryLayout] = useState<GalleryLayout>('masonry');
  const [exifDisplay, setExifDisplay] = useState<ExifDisplayMode>('always');

  const [tagline, setTagline] = useState(
    basePhotographer.tagline || 'Természetes fények, időtlen esküvői és editorial portrék'
  );
  const [location, setLocation] = useState(basePhotographer.location || 'Budapest & Pest megye');
  const [availability, setAvailability] = useState(
    basePhotographer.availability || 'Elérhető 2026 / 2027-es foglalásokra'
  );
  const [bio, setBio] = useState(basePhotographer.bio || '');
  const [specialties, setSpecialties] = useState<string[]>(
    basePhotographer.specialties || ['Esküvői riport', 'Portré', 'Editorial']
  );
  const [newSpecialty, setNewSpecialty] = useState('');

  const [cameras, setCameras] = useState<string[]>(basePhotographer.cameras || []);
  const [lenses, setLenses] = useState<string[]>(basePhotographer.lenses || []);
  const [newCamera, setNewCamera] = useState('');
  const [newLens, setNewLens] = useState('');

  const [photos, setPhotos] = useState<Photo[]>(ownerPhotos);
  const [coverPhotoId, setCoverPhotoId] = useState<string>(() => {
    const initialCover = ownerPhotos.find((p) => p.isFeatured) ?? ownerPhotos[0];
    return initialCover?.id ?? '';
  });
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  const coverPhoto = photos.find((p) => p.id === coverPhotoId) ?? photos[0];
  const featuredPhotos = photos.filter((p) => p.isFeatured);
  const filteredGalleryPhotos = selectedCategoryFilter
    ? photos.filter((p) => p.categories.some((c) => c.slug === selectedCategoryFilter))
    : photos;

  const uniqueCategories = Array.from(
    new Map(photos.flatMap((p) => p.categories).map((c) => [c.slug, c])).values()
  );

  const selectedPhotoAllExifVisible = selectedPhoto
    ? areAllExifVisible(selectedPhoto.metadata)
    : false;

  const toggleFeatured = (photoId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setPhotos((prev) =>
      prev.map((p) => (p.id === photoId ? { ...p, isFeatured: !p.isFeatured } : p))
    );
    if (selectedPhoto?.id === photoId) {
      setSelectedPhoto((prev) => (prev ? { ...prev, isFeatured: !prev.isFeatured } : null));
    }
  };

  const togglePhotoExifField = (
    photoId: string,
    field: keyof Pick<
      PhotoMetadata,
      'showCamera' | 'showLens' | 'showAperture' | 'showShutterSpeed' | 'showIso' | 'showFocalLength'
    >
  ) => {
    setPhotos((prev) =>
      prev.map((p) => {
        if (p.id !== photoId || !p.metadata) return p;
        return {
          ...p,
          metadata: {
            ...p.metadata,
            [field]: !p.metadata[field],
          },
        };
      })
    );
    if (selectedPhoto?.id === photoId && selectedPhoto.metadata) {
      setSelectedPhoto({
        ...selectedPhoto,
        metadata: {
          ...selectedPhoto.metadata,
          [field]: !selectedPhoto.metadata[field],
        },
      });
    }
  };

  const toggleAllPhotoExif = (photoId: string) => {
    const photo = photos.find((item) => item.id === photoId);
    if (!photo?.metadata) return;

    const nextVisible = !areAllExifVisible(photo.metadata);
    setPhotos((prev) =>
      prev.map((item) =>
        item.id === photoId && item.metadata
          ? { ...item, metadata: setAllExifVisible(item.metadata, nextVisible) }
          : item
      )
    );

    if (selectedPhoto?.id === photoId && selectedPhoto.metadata) {
      setSelectedPhoto({
        ...selectedPhoto,
        metadata: setAllExifVisible(selectedPhoto.metadata, nextVisible),
      });
    }
  };

  const addSpecialty = () => {
    const trimmed = newSpecialty.trim();
    if (trimmed && !specialties.includes(trimmed)) {
      setSpecialties([...specialties, trimmed]);
      setNewSpecialty('');
    }
  };

  const addCamera = () => {
    const trimmed = newCamera.trim();
    if (trimmed && !cameras.includes(trimmed)) {
      setCameras([...cameras, trimmed]);
      setNewCamera('');
    }
  };

  const addLens = () => {
    const trimmed = newLens.trim();
    if (trimmed && !lenses.includes(trimmed)) {
      setLenses([...lenses, trimmed]);
      setNewLens('');
    }
  };

  const getExifItems = (photo: Photo, compact = false) =>
    getVisibleExifItems(photo, compact);

  const renderExifStrip = (photo: Photo, compact = false) => {
    const items = getExifItems(photo, compact);
    if (items.length === 0) return null;

    return (
      <p className="mt-1.5 truncate font-mono text-[10px] text-muted">{items.join(' · ')}</p>
    );
  };

  const galleryGridClass =
    galleryLayout === 'masonry'
      ? 'columns-1 gap-5 sm:columns-2 lg:columns-3'
      : galleryLayout === 'cards'
        ? 'grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2'
        : 'grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div>
      <section className="border-b border-line">
        <div className="relative h-56 w-full overflow-hidden bg-neutral-900 sm:h-72 lg:h-80">
          {coverPhoto && (
            <img
              src={coverPhoto.imageUrl}
              alt=""
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25" />

          <div className="absolute inset-x-0 top-0 mx-auto flex max-w-5xl items-start justify-between px-4 pt-4 sm:px-6 sm:pt-6">
            <span className="rounded-sm border border-white/25 bg-black/25 px-2.5 py-1 text-[10px] font-medium text-white/90 backdrop-blur-sm">
              {availability}
            </span>
            {isPhotographer && (
              <button
                type="button"
                onClick={() => setIsCustomizing((prev) => !prev)}
                className="rounded-sm border border-white/30 bg-black/25 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-black/50"
              >
                {isCustomizing ? 'Szerkesztés bezárása' : 'Szerkesztés'}
              </button>
            )}
          </div>
        </div>

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col gap-5 pb-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <img
                src={basePhotographer.avatarUrl}
                alt={basePhotographer.name}
                className="relative z-10 -mt-10 h-24 w-24 shrink-0 rounded-full border-4 border-paper object-cover sm:-mt-14 sm:h-28 sm:w-28"
              />
              <div className="pb-1 sm:pt-5">
                <div className="flex items-center gap-2">
                  <h1 className="font-display text-3xl leading-none text-ink sm:text-4xl">
                    {basePhotographer.name}
                  </h1>
                  <BadgeCheck
                    className="h-4 w-4 text-muted"
                    strokeWidth={1.75}
                    aria-label="Hitelesített fotós"
                  />
                </div>
                <p className="mt-2 text-sm text-muted">{tagline}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" strokeWidth={1.75} />
                    {location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3" strokeWidth={1.75} />
                    {basePhotographer.rating} ({basePhotographer.reviewCount} értékelés)
                  </span>
                  <span>{photos.length} munka</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pb-1 sm:pt-5">
              {isPhotographer ? (
                <>
                  <Link
                    to="/photographer/upload"
                    className="inline-flex items-center gap-1.5 rounded-sm bg-ink px-3.5 py-2 text-xs font-medium text-paper transition-opacity hover:opacity-85"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                    Feltöltés
                  </Link>
                  <Link
                    to="/photographer/inquiries"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-line px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-line-strong"
                  >
                    Ajánlatok
                  </Link>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setInquiryOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-ink px-3.5 py-2 text-xs font-medium text-paper transition-opacity hover:opacity-85"
                >
                  Ajánlatkérés
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-10 border-t border-line py-8 lg:grid-cols-12">
            <div className="space-y-7 lg:col-span-7">
              <div>
                <h2 className={labelClass}>Bemutatkozás</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/75">{bio}</p>
              </div>
              <div>
                <h2 className={labelClass}>Szakterületek</h2>
                <p className="mt-2 text-sm text-ink/75">{specialties.join(' · ')}</p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <h2 className={labelClass}>Felszerelés</h2>
              <dl className="mt-2 text-xs">
                <div className="border-t border-line py-2.5">
                  <dt className="text-[10px] uppercase tracking-wide text-muted">Vázak</dt>
                  <dd className="mt-1 leading-relaxed text-ink/75">{cameras.join(', ')}</dd>
                </div>
                <div className="border-t border-line py-2.5">
                  <dt className="text-[10px] uppercase tracking-wide text-muted">Objektívek</dt>
                  <dd className="mt-1 leading-relaxed text-ink/75">{lenses.join(', ')}</dd>
                </div>
                <div className="border-y border-line py-2.5">
                  <dt className="text-[10px] uppercase tracking-wide text-muted">Elérhetőség</dt>
                  <dd className="mt-1 text-ink/75">{availability}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {isPhotographer && isCustomizing && (
        <section className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="border-b border-line py-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl text-ink">Portfólió szerkesztése</h2>
                <p className="mt-1 text-xs text-muted">
                  A módosítások azonnal megjelennek a bemutató oldalon.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCustomizing(false)}
                className="text-muted transition-colors hover:text-ink"
                aria-label="Szerkesztés bezárása"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="mt-7 grid gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div>
                  <label className={labelClass}>Szlogen</label>
                  <input
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Helyszín</label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Elérhetőség</label>
                    <input
                      type="text"
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Bemutatkozás</label>
                  <textarea
                    rows={4}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>

              <div className="space-y-7 lg:col-span-5">
                <div>
                  <label className={labelClass}>Borítókép</label>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {photos.map((photo) => (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setCoverPhotoId(photo.id)}
                        className={`relative aspect-square overflow-hidden rounded-sm border transition-all ${
                          coverPhotoId === photo.id
                            ? 'border-ink opacity-100'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                        title={photo.title}
                      >
                        <img
                          src={photo.thumbnailUrl}
                          alt={photo.title}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Galéria elrendezése</label>
                  <div className="mt-2 flex gap-4 text-xs">
                    {(
                      [
                        { key: 'masonry', label: 'Mozaik' },
                        { key: 'editorial', label: 'Szerkesztői' },
                        { key: 'cards', label: 'Kártyák' },
                      ] as const
                    ).map((option) => (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => setGalleryLayout(option.key)}
                        className={`relative pb-1 transition-colors ${
                          galleryLayout === option.key
                            ? 'font-medium text-ink'
                            : 'text-muted hover:text-ink'
                        }`}
                      >
                        {option.label}
                        {galleryLayout === option.key && (
                          <span className="absolute inset-x-0 -bottom-px h-px bg-ink" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Szakterületek</label>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {specialties.map((spec, index) => (
                      <span
                        key={`${spec}-${index}`}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-line px-2 py-1 text-[11px] text-ink"
                      >
                        {spec}
                        <button
                          type="button"
                          onClick={() => setSpecialties(specialties.filter((_, i) => i !== index))}
                          className="text-muted transition-colors hover:text-ink"
                          aria-label={`${spec} eltávolítása`}
                        >
                          <X className="h-3 w-3" strokeWidth={1.75} />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Új szakterület"
                      value={newSpecialty}
                      onChange={(e) => setNewSpecialty(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addSpecialty();
                        }
                      }}
                      className={inputClass}
                    />
                    <button
                      type="button"
                      onClick={addSpecialty}
                      className="shrink-0 text-[11px] font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
                    >
                      Hozzáadás
                    </button>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                  <div>
                    <label className={labelClass}>Kamera vázak</label>
                    <div className="mt-1.5 space-y-1">
                      {cameras.map((camera, index) => (
                        <div
                          key={`${camera}-${index}`}
                          className="flex items-center justify-between gap-2 border-b border-line py-1.5 text-[11px] text-ink"
                        >
                          <span className="truncate">{camera}</span>
                          <button
                            type="button"
                            onClick={() => setCameras(cameras.filter((_, i) => i !== index))}
                            className="text-muted transition-colors hover:text-ink"
                            aria-label={`${camera} eltávolítása`}
                          >
                            <Trash2 className="h-3 w-3" strokeWidth={1.75} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Új váz"
                        value={newCamera}
                        onChange={(e) => setNewCamera(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            addCamera();
                          }
                        }}
                        className={inputClass}
                      />
                      <button
                        type="button"
                        onClick={addCamera}
                        className="shrink-0 text-muted transition-colors hover:text-ink"
                        aria-label="Kamera hozzáadása"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Objektívek</label>
                    <div className="mt-1.5 space-y-1">
                      {lenses.map((lens, index) => (
                        <div
                          key={`${lens}-${index}`}
                          className="flex items-center justify-between gap-2 border-b border-line py-1.5 text-[11px] text-ink"
                        >
                          <span className="truncate">{lens}</span>
                          <button
                            type="button"
                            onClick={() => setLenses(lenses.filter((_, i) => i !== index))}
                            className="text-muted transition-colors hover:text-ink"
                            aria-label={`${lens} eltávolítása`}
                          >
                            <Trash2 className="h-3 w-3" strokeWidth={1.75} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Új objektív"
                        value={newLens}
                        onChange={(e) => setNewLens(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            addLens();
                          }
                        }}
                        className={inputClass}
                      />
                      <button
                        type="button"
                        onClick={addLens}
                        className="shrink-0 text-muted transition-colors hover:text-ink"
                        aria-label="Objektív hozzáadása"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {featuredPhotos.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mt-10 flex items-end justify-between border-b border-line pb-3">
            <h2 className="font-display text-2xl text-ink sm:text-3xl">Kiemelt munkák</h2>
            <span className="text-[11px] text-muted">{featuredPhotos.length} kép</span>
          </div>

          <div className="mt-6 grid gap-x-6 gap-y-9 sm:grid-cols-2">
            {featuredPhotos.map((photo) => (
              <article
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-surface">
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute left-3 top-3 flex items-center gap-1 text-[10px] font-medium text-white/90">
                    <Star className="h-3 w-3" strokeWidth={1.75} />
                    Kiemelt
                  </span>
                  {isPhotographer && isCustomizing && (
                    <button
                      type="button"
                      onClick={(e) => toggleFeatured(photo.id, e)}
                      title="Eltávolítás a kiemeltek közül"
                      className="absolute right-3 top-3 rounded-full bg-white/90 p-1.5 text-black transition-colors hover:bg-white"
                    >
                      <Star className="h-3.5 w-3.5 fill-current" strokeWidth={1.75} />
                    </button>
                  )}
                </div>

                <div className="mt-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-sm font-medium text-ink">{photo.title}</h3>
                      <p className="mt-0.5 text-[11px] text-muted">
                        {photo.categories[0]?.name} · {photo.createdAt}
                      </p>
                      {photo.location && (
                        <Link
                          to={`/map?photo=${photo.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="relative z-10 mt-1 inline-flex max-w-full items-center gap-1 text-[11px] text-muted transition-colors hover:text-ink"
                        >
                          <MapPin className="h-3 w-3 shrink-0" strokeWidth={1.75} />
                          <span className="truncate">{photo.location.name}</span>
                        </Link>
                      )}
                    </div>
                  </div>
                  {exifDisplay !== 'modal' && renderExifStrip(photo, true)}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        <div className="mt-14 border-b border-line pb-3">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl text-ink sm:text-3xl">Munkák</h2>
              <div className="no-scrollbar mt-3 flex gap-5 overflow-x-auto text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedCategoryFilter(null)}
                  className={`relative shrink-0 pb-1 transition-colors ${
                    selectedCategoryFilter === null
                      ? 'font-medium text-ink'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  Mind ({photos.length})
                  {selectedCategoryFilter === null && (
                    <span className="absolute inset-x-0 -bottom-px h-px bg-ink" />
                  )}
                </button>
                {uniqueCategories.map((cat) => {
                  const active = selectedCategoryFilter === cat.slug;
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => setSelectedCategoryFilter(cat.slug)}
                      className={`relative shrink-0 pb-1 transition-colors ${
                        active ? 'font-medium text-ink' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {cat.name}
                      {active && <span className="absolute inset-x-0 -bottom-px h-px bg-ink" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-3 pb-1 text-[10px] uppercase tracking-[0.12em] text-muted">
              <span className="flex items-center gap-1">
                <Camera className="h-3 w-3" strokeWidth={1.75} />
                EXIF
              </span>
              <div className="flex gap-3">
                {(
                  [
                    { key: 'always', label: 'Kártyán' },
                    { key: 'hover', label: 'Hover' },
                    { key: 'modal', label: 'Rejtve' },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setExifDisplay(option.key)}
                    className={`relative pb-1 normal-case tracking-normal transition-colors ${
                      exifDisplay === option.key
                        ? 'font-medium text-ink'
                        : 'hover:text-ink'
                    }`}
                  >
                    {option.label}
                    {exifDisplay === option.key && (
                      <span className="absolute inset-x-0 -bottom-px h-px bg-ink" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={`${galleryGridClass} mt-6`}>
          {filteredGalleryPhotos.map((photo) => (
            <article
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className={`group cursor-pointer ${galleryLayout === 'masonry' ? 'mb-5 break-inside-avoid' : ''}`}
            >
              <div
                className={`relative overflow-hidden rounded-sm bg-surface ${
                  galleryLayout === 'masonry'
                    ? ''
                    : galleryLayout === 'cards'
                      ? 'aspect-[4/3]'
                      : 'aspect-[4/5]'
                }`}
              >
                <img
                  src={photo.thumbnailUrl}
                  alt={photo.title}
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] ${
                    galleryLayout === 'masonry' ? 'h-auto' : 'h-full'
                  }`}
                />

                {exifDisplay === 'hover' && (
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/65 via-black/10 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <p className="text-[11px] font-medium text-white">{photo.title}</p>
                    <p className="mt-0.5 truncate font-mono text-[9px] text-white/75">
                      {getExifItems(photo).join(' · ')}
                    </p>
                  </div>
                )}

                {isPhotographer && isCustomizing && (
                  <button
                    type="button"
                    onClick={(e) => toggleFeatured(photo.id, e)}
                    title={photo.isFeatured ? 'Kiemelés visszavonása' : 'Kijelölés kiemelt munkának'}
                    className={`absolute right-2.5 top-2.5 rounded-full p-1.5 transition-colors ${
                      photo.isFeatured
                        ? 'bg-white text-black'
                        : 'bg-black/35 text-white hover:bg-black/55'
                    }`}
                  >
                    <Star
                      className={`h-3.5 w-3.5 ${photo.isFeatured ? 'fill-current' : ''}`}
                      strokeWidth={1.75}
                    />
                  </button>
                )}
              </div>

              <div className="mt-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-xs font-medium leading-snug text-ink">{photo.title}</h3>
                    <p className="mt-0.5 text-[11px] text-muted">
                      {photo.categories[0]?.name}
                      <span className="mx-1">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" strokeWidth={1.75} />
                        {photo.createdAt}
                      </span>
                    </p>
                    {photo.location && (
                      <Link
                        to={`/map?photo=${photo.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="relative z-10 mt-1 inline-flex max-w-full items-center gap-1 text-[11px] text-muted transition-colors hover:text-ink"
                      >
                        <MapPin className="h-3 w-3 shrink-0" strokeWidth={1.75} />
                        <span className="truncate">{photo.location.name}</span>
                      </Link>
                    )}
                  </div>
                </div>

                {galleryLayout === 'cards' && photo.description && (
                  <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-muted">
                    {photo.description}
                  </p>
                )}

                {exifDisplay === 'always' && renderExifStrip(photo, galleryLayout !== 'cards')}
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-0 backdrop-blur-sm sm:p-6">
          <div className="relative flex max-h-full w-full max-w-5xl flex-col overflow-y-auto bg-surface sm:max-h-[90vh] sm:rounded-md lg:flex-row">
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              className="absolute right-3 top-3 z-30 rounded-full bg-black/45 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
              aria-label="Bezárás"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <div className="flex min-h-[42vh] items-center justify-center bg-[#0a0a0a] p-4 lg:w-3/5">
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                className="max-h-[55vh] w-auto max-w-full object-contain lg:max-h-[86vh]"
              />
            </div>

            <div className="flex w-full flex-col lg:w-2/5">
              <div className="flex-1 space-y-6 p-6 lg:overflow-y-auto">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] uppercase tracking-[0.12em] text-muted">
                    {selectedPhoto.categories.map((category, index) => (
                      <React.Fragment key={category.id}>
                        {index > 0 && <span>·</span>}
                        <span>{category.name}</span>
                      </React.Fragment>
                    ))}
                    <span>·</span>
                    <span>{selectedPhoto.createdAt}</span>
                    {selectedPhoto.isFeatured && (
                      <>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Star className="h-2.5 w-2.5" strokeWidth={1.75} />
                          Kiemelt
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className="mt-2 font-display text-2xl leading-tight text-ink sm:text-3xl">
                    {selectedPhoto.title}
                  </h2>
                  {selectedPhoto.description && (
                    <p className="mt-3 text-xs leading-relaxed text-muted">
                      {selectedPhoto.description}
                    </p>
                  )}
                  {selectedPhoto.location && (
                    <Link
                      to={`/map?photo=${selectedPhoto.id}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-muted transition-colors hover:text-ink"
                    >
                      <MapPin className="h-3 w-3" strokeWidth={1.75} />
                      {selectedPhoto.location.name}
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                    </Link>
                  )}
                </div>

                {selectedPhoto.metadata && (
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                        <Sliders className="h-3 w-3" strokeWidth={1.75} />
                        Technikai adatok
                      </h3>
                      {isPhotographer ? (
                        <ExifMasterToggle
                          allVisible={selectedPhotoAllExifVisible}
                          onToggle={() => toggleAllPhotoExif(selectedPhoto.id)}
                        />
                      ) : (
                        <span className="text-[10px] text-muted">Láthatóság</span>
                      )}
                    </div>

                    <dl className="mt-2">
                      {(
                        [
                          { key: 'showCamera', label: 'Kamera', value: selectedPhoto.metadata.cameraModel },
                          { key: 'showLens', label: 'Objektív', value: selectedPhoto.metadata.lensModel },
                          { key: 'showAperture', label: 'Rekesz', value: selectedPhoto.metadata.aperture },
                          { key: 'showShutterSpeed', label: 'Záridő', value: selectedPhoto.metadata.shutterSpeed },
                          { key: 'showIso', label: 'ISO', value: selectedPhoto.metadata.iso?.toString() },
                          { key: 'showFocalLength', label: 'Gyújtótáv', value: selectedPhoto.metadata.focalLength },
                        ] as const
                      ).map(({ key, label, value }) => {
                        const visible = !!selectedPhoto.metadata?.[key];
                        if (!isPhotographer && !visible) return null;
                        return (
                          <div
                            key={key}
                            className="flex items-center justify-between gap-3 border-b border-line py-2.5"
                          >
                            <div className="min-w-0">
                              <dt className="text-[10px] text-muted">{label}</dt>
                              <dd
                                className={`mt-0.5 truncate font-mono text-[11px] ${
                                  visible ? 'text-ink' : 'text-muted/60'
                                }`}
                              >
                                {value || '–'}
                              </dd>
                            </div>
                            {isPhotographer && (
                              <button
                                type="button"
                                onClick={() => togglePhotoExifField(selectedPhoto.id, key)}
                                title={visible ? 'Elrejtés' : 'Megjelenítés'}
                                className="text-muted transition-colors hover:text-ink"
                              >
                                {visible ? (
                                  <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
                                ) : (
                                  <EyeOff className="h-3.5 w-3.5" strokeWidth={1.75} />
                                )}
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </dl>
                  </div>
                )}
              </div>

              <div className="border-t border-line p-5">
                {isPhotographer ? (
                  <button
                    type="button"
                    onClick={() => toggleFeatured(selectedPhoto.id)}
                    className={`flex w-full items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-xs font-medium transition-colors ${
                      selectedPhoto.isFeatured
                        ? 'border border-line text-ink hover:border-line-strong'
                        : 'bg-ink text-paper hover:opacity-85'
                    }`}
                  >
                    <Star
                      className={`h-3.5 w-3.5 ${selectedPhoto.isFeatured ? 'fill-current' : ''}`}
                      strokeWidth={1.75}
                    />
                    {selectedPhoto.isFeatured
                      ? 'Eltávolítás a kiemeltek közül'
                      : 'Kijelölés kiemelt munkának'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setInquiryOpen(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-sm bg-ink px-4 py-2.5 text-xs font-medium text-paper transition-opacity hover:opacity-85"
                  >
                    Ajánlatkérés
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {inquiryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-md border border-line bg-surface p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                setInquiryOpen(false);
                setInquirySent(false);
              }}
              className="absolute right-4 top-4 text-muted transition-colors hover:text-ink"
              aria-label="Bezárás"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>

            {inquirySent ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-line">
                  <Check className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 font-display text-2xl text-ink">Ajánlatkérés elküldve</h3>
                <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-muted">
                  {basePhotographer.name} hamarosan válaszol a megadott elérhetőségen.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInquiryOpen(false);
                    setInquirySent(false);
                  }}
                  className="mt-6 rounded-sm bg-ink px-4 py-2 text-xs font-medium text-paper"
                >
                  Bezárás
                </button>
              </div>
            ) : (
              <>
                <div className="border-b border-line pb-4 pr-6">
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                    Ajánlatkérés
                  </p>
                  <h3 className="mt-1 font-display text-xl text-ink">{basePhotographer.name}</h3>
                  <p className="mt-1 text-[11px] text-muted">{tagline}</p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setInquirySent(true);
                  }}
                  className="mt-5 space-y-4"
                >
                  <div>
                    <label className="mb-1.5 block text-[11px] font-medium text-muted">
                      Esemény jellege
                    </label>
                    <select className="w-full rounded-sm border border-line bg-transparent px-3 py-2 text-xs text-ink outline-none focus:border-ink">
                      <option className="bg-surface">Esküvői fotózás</option>
                      <option className="bg-surface">Portré és modellfotózás</option>
                      <option className="bg-surface">Céges rendezvény</option>
                      <option className="bg-surface">Járműfotózás</option>
                      <option className="bg-surface">Ingatlan és építészet</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-[11px] font-medium text-muted">
                        Dátum
                      </label>
                      <input
                        type="date"
                        required
                        className="w-full rounded-sm border border-line bg-transparent px-3 py-2 text-xs text-ink outline-none focus:border-ink"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] font-medium text-muted">
                        Helyszín
                      </label>
                      <input
                        type="text"
                        placeholder="Budapest"
                        required
                        className="w-full rounded-sm border border-line bg-transparent px-3 py-2 text-xs text-ink outline-none placeholder:text-muted/70 focus:border-ink"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-medium text-muted">
                      Megjegyzés
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Létszám, időtartam, stílus..."
                      className="w-full resize-none rounded-sm border border-line bg-transparent px-3 py-2 text-xs text-ink outline-none placeholder:text-muted/70 focus:border-ink"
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
      )}
    </div>
  );
};
