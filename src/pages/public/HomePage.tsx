import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockCategories, mockPhotos } from '../../data/mockData';
import type { Photo } from '../../types';
import { useAuth } from '../../context/AuthContext';
import {
  Camera,
  Search,
  Heart,
  Bookmark,
  Share2,
  Grid,
  Columns,
  X,
  Send,
  Check,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'masonry' | 'grid'>('masonry');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [showInquiryModal, setShowInquiryModal] = useState<boolean>(false);
  const [inquirySent, setInquirySent] = useState<boolean>(false);

  const [likedPhotoIds, setLikedPhotoIds] = useState<Record<string, boolean>>({});
  const [savedPhotoIds, setSavedPhotoIds] = useState<Record<string, boolean>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showHeartPop, setShowHeartPop] = useState<boolean>(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const toggleLike = (e: React.MouseEvent, photoId: string) => {
    e.stopPropagation();
    const isLiked = !likedPhotoIds[photoId];
    setLikedPhotoIds((prev) => ({ ...prev, [photoId]: isLiked }));
    if (isLiked) {
      showToast('Hozzáadva a kedvencekhez');
    }
  };

  const toggleSave = (e: React.MouseEvent, photoId: string) => {
    e.stopPropagation();
    const isSaved = !savedPhotoIds[photoId];
    setSavedPhotoIds((prev) => ({ ...prev, [photoId]: isSaved }));
    showToast(isSaved ? 'Elmentve a gyűjteményedbe' : 'Eltávolítva a mentésekből');
  };

  const handleDoubleClickPhoto = () => {
    if (!selectedPhoto) return;
    const isLiked = !likedPhotoIds[selectedPhoto.id];
    setLikedPhotoIds((prev) => ({ ...prev, [selectedPhoto.id]: isLiked }));
    setShowHeartPop(true);
    setTimeout(() => setShowHeartPop(false), 800);
  };

  const handleShare = (photo: Photo) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin + '?photo=' + photo.id);
      showToast('A fotó hivatkozása a vágólapra került');
    }
  };

  const filteredPhotos = mockPhotos.filter((p) => {
    const matchesCategory = selectedCategory
      ? p.categories.some((c) => c.slug === selectedCategory)
      : true;

    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesCategory;

    const matchesSearch =
      p.title.toLowerCase().includes(query) ||
      (p.description && p.description.toLowerCase().includes(query)) ||
      (p.photographer?.name && p.photographer.name.toLowerCase().includes(query)) ||
      (p.photographer?.location && p.photographer.location.toLowerCase().includes(query)) ||
      (p.location?.name && p.location.name.toLowerCase().includes(query)) ||
      (p.location?.region && p.location.region.toLowerCase().includes(query)) ||
      (p.metadata?.cameraModel && p.metadata.cameraModel.toLowerCase().includes(query)) ||
      (p.metadata?.lensModel && p.metadata.lensModel.toLowerCase().includes(query)) ||
      p.categories.some((c) => c.name.toLowerCase().includes(query)) ||
      (p.tags && p.tags.some((t) => t.toLowerCase().includes(query)));

    return matchesCategory && matchesSearch;
  });

  const exifFields = selectedPhoto?.metadata
    ? [
        { show: selectedPhoto.metadata.showCamera, label: 'Kamera', value: selectedPhoto.metadata.cameraModel },
        { show: selectedPhoto.metadata.showLens, label: 'Objektív', value: selectedPhoto.metadata.lensModel },
        { show: selectedPhoto.metadata.showFocalLength, label: 'Gyújtótáv', value: selectedPhoto.metadata.focalLength },
        { show: selectedPhoto.metadata.showAperture, label: 'Rekesz', value: selectedPhoto.metadata.aperture },
        { show: selectedPhoto.metadata.showShutterSpeed, label: 'Záridő', value: selectedPhoto.metadata.shutterSpeed },
        {
          show: selectedPhoto.metadata.showIso,
          label: 'ISO',
          value: selectedPhoto.metadata.iso?.toString(),
        },
      ].filter((field) => field.show && field.value)
    : [];

  return (
    <div>
      {toastMessage && (
        <div className="animate-fade-in fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-md bg-ink px-4 py-2 text-[11px] font-medium text-paper shadow-lg">
          {toastMessage}
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {!user && (
          <section className="grid gap-8 border-b border-line py-14 lg:grid-cols-12 lg:items-end lg:py-20">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                Fotós portfóliók
              </p>
              <h1 className="mt-4 font-display text-4xl leading-[1.04] text-ink sm:text-6xl">
                Keresd a fényt,
                <br />
                találd meg a látásmódodat.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                Válogatott fotósok, valódi felvételek és az elkészítésük részletei. Böngéssz
                szabadon, majd kérj ajánlatot közvetlenül a fotóstól.
              </p>
            </div>
          </section>
        )}

        <section className={user ? 'pb-6 pt-8' : 'py-6'}>
          <div className="flex items-center gap-3 border-b border-line pb-3">
            <Search className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.75} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Fotók, fotósok, kamerák vagy helyszínek"
              aria-label="Keresés"
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/70"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-muted transition-colors hover:text-ink"
                aria-label="Keresés törlése"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            )}
          </div>

          <div className="no-scrollbar mt-4 flex items-center gap-5 overflow-x-auto text-xs">
            <button
              type="button"
              onClick={() => setSelectedCategory(null)}
              className={`relative shrink-0 pb-1 transition-colors ${
                selectedCategory === null
                  ? 'font-medium text-ink'
                  : 'text-muted hover:text-ink'
              }`}
            >
              Mind
              {selectedCategory === null && (
                <span className="absolute inset-x-0 -bottom-px h-px bg-ink" />
              )}
            </button>
            {mockCategories.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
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
        </section>

        <div className="flex items-center justify-between border-b border-line py-3 text-[11px] text-muted">
          <span>
            {filteredPhotos.length} fotó
            {searchQuery && (
              <>
                {' '}
                · <span className="text-ink">„{searchQuery}”</span>
              </>
            )}
          </span>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setViewMode('masonry')}
              title="Mozaik nézet"
              aria-label="Mozaik nézet"
              className={`rounded p-1.5 transition-colors ${
                viewMode === 'masonry' ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              <Columns className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              title="Négyzetrács nézet"
              aria-label="Négyzetrács nézet"
              className={`rounded p-1.5 transition-colors ${
                viewMode === 'grid' ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              <Grid className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {filteredPhotos.length === 0 && (
          <div className="py-24 text-center">
            <Camera className="mx-auto h-6 w-6 text-muted" strokeWidth={1.25} />
            <p className="mt-4 text-sm font-medium text-ink">Nincs találat</p>
            <p className="mt-1 text-xs text-muted">Próbálj más kifejezést vagy kategóriát.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory(null);
                setSearchQuery('');
              }}
              className="mt-5 text-xs text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
            >
              Szűrők törlése
            </button>
          </div>
        )}

        {viewMode === 'masonry' && filteredPhotos.length > 0 && (
          <div className="mt-5 columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
            {filteredPhotos.map((photo) => {
              const isLiked = likedPhotoIds[photo.id];
              const isSaved = savedPhotoIds[photo.id];
              const likesCount = (photo.likesCount || 100) + (isLiked ? 1 : 0);

              return (
                <article
                  key={photo.id}
                  onClick={() => setSelectedPhoto(photo)}
                  className="pin-card group mb-5 cursor-pointer break-inside-avoid"
                >
                  <div className="relative overflow-hidden rounded-sm bg-surface">
                    <img
                      src={photo.thumbnailUrl}
                      alt={photo.title}
                      loading="lazy"
                      className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />

                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20" />
                      <button
                        type="button"
                        onClick={(e) => toggleSave(e, photo.id)}
                        title="Mentés"
                        aria-label="Fotó mentése"
                        className={`pointer-events-auto absolute right-2.5 top-2.5 rounded-full p-2 backdrop-blur-sm transition-colors ${
                          isSaved
                            ? 'bg-white text-black'
                            : 'bg-black/35 text-white hover:bg-black/55'
                        }`}
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`}
                          strokeWidth={1.75}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => toggleLike(e, photo.id)}
                        title="Kedvelés"
                        aria-label="Fotó kedvelése"
                        className={`pointer-events-auto absolute bottom-2.5 right-2.5 rounded-full p-2 backdrop-blur-sm transition-colors ${
                          isLiked
                            ? 'bg-white text-black'
                            : 'bg-black/35 text-white hover:bg-black/55'
                        }`}
                      >
                        <Heart
                          className={`h-3.5 w-3.5 ${isLiked ? 'fill-current' : ''}`}
                          strokeWidth={1.75}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-xs font-medium text-ink">{photo.title}</h3>
                      <p className="mt-0.5 truncate text-[11px] text-muted">
                        {photo.photographer?.name}
                        {photo.metadata?.cameraModel ? ` · ${photo.metadata.cameraModel}` : ''}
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
                    <span className="flex shrink-0 items-center gap-1 pt-0.5 text-[11px] text-muted">
                      <Heart
                        className={`h-3 w-3 ${isLiked ? 'fill-ink text-ink' : ''}`}
                        strokeWidth={1.75}
                      />
                      {likesCount}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {viewMode === 'grid' && filteredPhotos.length > 0 && (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {filteredPhotos.map((photo) => (
              <article key={photo.id} className="group">
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  className="relative block aspect-square w-full overflow-hidden rounded-sm bg-surface text-left"
                >
                  <img
                    src={photo.thumbnailUrl}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <span className="absolute inset-x-3 bottom-3 line-clamp-2 translate-y-1 text-[11px] font-medium text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                    {photo.title}
                  </span>
                </button>

                <div className="mt-1.5 min-w-0">
                  <h3 className="truncate text-[11px] font-medium text-ink">{photo.title}</h3>
                  {photo.location && (
                    <Link
                      to={`/map?photo=${photo.id}`}
                      className="mt-0.5 inline-flex max-w-full items-center gap-1 text-[11px] text-muted transition-colors hover:text-ink"
                    >
                      <MapPin className="h-3 w-3 shrink-0" strokeWidth={1.75} />
                      <span className="truncate">{photo.location.name}</span>
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-0 backdrop-blur-sm sm:p-6">
          <div className="relative flex max-h-full w-full max-w-6xl flex-col overflow-y-auto bg-surface sm:max-h-[90vh] sm:rounded-md lg:flex-row">
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              className="absolute right-3 top-3 z-30 rounded-full bg-black/45 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
              aria-label="Bezárás"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <div
              onDoubleClick={handleDoubleClickPhoto}
              className="relative flex min-h-[42vh] items-center justify-center bg-[#0a0a0a] p-4 select-none lg:w-3/5"
              title="Dupla kattintással kedvelheted"
            >
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                className="max-h-[55vh] w-auto max-w-full object-contain lg:max-h-[86vh]"
              />
              {showHeartPop && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <Heart className="animate-heart-pop h-20 w-20 fill-white text-white" />
                </div>
              )}
            </div>

            <div className="flex w-full flex-col lg:w-2/5">
              <div className="flex-1 space-y-6 p-6 lg:overflow-y-auto">
                {selectedPhoto.photographer && (
                  <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <img
                        src={selectedPhoto.photographer.avatarUrl}
                        alt={selectedPhoto.photographer.name}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-ink">
                          {selectedPhoto.photographer.name}
                        </p>
                        <p className="flex items-center gap-1 text-[11px] text-muted">
                          <MapPin className="h-3 w-3" strokeWidth={1.75} />
                          <span className="truncate">{selectedPhoto.photographer.location}</span>
                        </p>
                      </div>
                    </div>
                    <Link
                      to="/profile"
                      className="flex shrink-0 items-center gap-1 text-[11px] text-muted transition-colors hover:text-ink"
                    >
                      Profil
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                    </Link>
                  </div>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] uppercase tracking-[0.12em] text-muted">
                    {selectedPhoto.categories.map((c, index) => (
                      <React.Fragment key={c.id}>
                        {index > 0 && <span>·</span>}
                        <span>{c.name}</span>
                      </React.Fragment>
                    ))}
                    <span>·</span>
                    <span>{selectedPhoto.createdAt}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl leading-tight text-ink sm:text-3xl">
                    {selectedPhoto.title}
                  </h2>
                  {selectedPhoto.description && (
                    <p className="mt-3 text-xs leading-relaxed text-muted">
                      {selectedPhoto.description}
                    </p>
                  )}
                  {selectedPhoto.tags && (
                    <div className="mt-3 flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] text-muted">
                      {selectedPhoto.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                </div>

                {selectedPhoto.location && (
                  <Link
                    to={`/map?photo=${selectedPhoto.id}`}
                    className="flex items-center justify-between gap-3 border-y border-line py-3 text-xs text-ink transition-colors hover:text-muted"
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-muted" strokeWidth={1.75} />
                      <span className="truncate">{selectedPhoto.location.name}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1 text-[10px] uppercase tracking-[0.12em] text-muted">
                      Térképen
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                    </span>
                  </Link>
                )}

                {exifFields.length > 0 && (
                  <div>
                    <h3 className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                      <Camera className="h-3 w-3" strokeWidth={1.75} />
                      EXIF
                    </h3>
                    <dl className="mt-2 grid grid-cols-2 gap-x-4">
                      {exifFields.map((field) => (
                        <div key={field.label} className="border-t border-line py-2">
                          <dt className="text-[10px] text-muted">{field.label}</dt>
                          <dd className="mt-0.5 truncate font-mono text-[11px] text-ink">
                            {field.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>

              <div className="border-t border-line p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={(e) => toggleLike(e, selectedPhoto.id)}
                      className="flex items-center gap-1.5 text-xs text-ink"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          likedPhotoIds[selectedPhoto.id] ? 'fill-current' : ''
                        }`}
                        strokeWidth={1.75}
                      />
                      <span>
                        {(selectedPhoto.likesCount || 100) +
                          (likedPhotoIds[selectedPhoto.id] ? 1 : 0)}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleShare(selectedPhoto)}
                      className="text-muted transition-colors hover:text-ink"
                      aria-label="Megosztás"
                    >
                      <Share2 className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => toggleSave(e, selectedPhoto.id)}
                    className="flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-ink"
                  >
                    <Bookmark
                      className={`h-4 w-4 ${
                        savedPhotoIds[selectedPhoto.id] ? 'fill-current' : ''
                      }`}
                      strokeWidth={1.75}
                    />
                    {savedPhotoIds[selectedPhoto.id] ? 'Mentve' : 'Mentés'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowInquiryModal(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-ink px-4 py-2.5 text-xs font-medium text-paper transition-opacity hover:opacity-85"
                >
                  <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Ajánlatkérés
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showInquiryModal && selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-md border border-line bg-surface p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                setShowInquiryModal(false);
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
                  <span className="text-ink">{selectedPhoto.photographer?.name}</span> hamarosan
                  válaszol a megadott elérhetőségen.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowInquiryModal(false);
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
                  <h3 className="mt-1 font-display text-xl text-ink">
                    {selectedPhoto.photographer?.name}
                  </h3>
                  <p className="mt-1 text-[11px] text-muted">{selectedPhoto.title}</p>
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
                    className="w-full rounded-sm bg-ink px-4 py-2.5 text-xs font-medium text-paper transition-opacity hover:opacity-85"
                  >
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
