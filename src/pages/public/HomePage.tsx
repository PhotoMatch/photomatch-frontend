import React, { useState } from 'react';
import { mockCategories, mockPhotos } from '../../data/mockData';
import type { Photo } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { 
  Camera, Search, Heart, Bookmark, Share2, 
  Grid, Columns, X, Send, Check, Sparkles, MapPin
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'masonry' | 'grid'>('masonry');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [showInquiryModal, setShowInquiryModal] = useState<boolean>(false);
  const [inquirySent, setInquirySent] = useState<boolean>(false);
  
  // Interaktív funkciók: Lájk és Mentés állapotok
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
      showToast('Hozzáadva a kedvencekhez ❤️');
    }
  };

  const toggleSave = (e: React.MouseEvent, photoId: string) => {
    e.stopPropagation();
    const isSaved = !savedPhotoIds[photoId];
    setSavedPhotoIds((prev) => ({ ...prev, [photoId]: isSaved }));
    showToast(isSaved ? 'Elmentve a gyűjteményedbe 📌' : 'Eltávolítva a mentésekből');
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
      showToast('Fotó hivatkozása vágólapra másolva! 📋');
    }
  };

  // Keresési és kategória szerinti szűrés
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
      (p.metadata?.cameraModel && p.metadata.cameraModel.toLowerCase().includes(query)) ||
      (p.metadata?.lensModel && p.metadata.lensModel.toLowerCase().includes(query)) ||
      p.categories.some((c) => c.name.toLowerCase().includes(query)) ||
      (p.tags && p.tags.some((t) => t.toLowerCase().includes(query)));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pb-16">
      {/* Toast értesítő */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-lg bg-neutral-900/90 text-white dark:bg-neutral-800/95 text-xs font-semibold backdrop-blur-md shadow-xl border border-neutral-700/50 dark:border-white/[0.1] transition-all animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* Hero / Felfedező szekció - Az intro/szlogen blokk csak kijelentkezett állapotban látszik */}
      <section
        className={`relative px-4 sm:px-6 lg:px-8 border-b border-neutral-200 dark:border-white/[0.06] bg-gradient-to-b from-neutral-100/70 via-transparent to-transparent dark:from-[#12131b]/60 dark:to-transparent ${
          !user ? 'pt-10 pb-8' : 'pt-6 pb-6'
        }`}
      >
        <div className="max-w-4xl mx-auto text-center">
          {!user && (
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200 dark:border-white/[0.1] text-neutral-700 dark:text-neutral-300 text-xs font-medium mb-5 backdrop-blur-md shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
                <span>Valódi EXIF adatokkal hitelesített fotós portfóliók</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-tight">
                Keresd a fényt, <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-500 dark:from-white dark:via-neutral-200 dark:to-neutral-400 bg-clip-text text-transparent">
                  találd meg a látásmódodat.
                </span>
              </h1>

              <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed">
                Böngéssz valódi fényképezőgép-beállítások, stílusok és fotósok között kompromisszummentes minőségben.
              </p>
            </div>
          )}

          {/* Keresősáv - Modern lekerekített téglalap */}
          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-400 group-focus-within:text-rose-500 transition-colors">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Keress fotók, stílusok, kamerák (Sony, Canon, Leica) vagy fotósok között..."
              className="w-full pl-11 pr-10 py-3 rounded-xl bg-white dark:bg-white/[0.07] hover:bg-neutral-50/80 dark:hover:bg-white/[0.1] focus:bg-white dark:focus:bg-neutral-900 border border-neutral-300 dark:border-white/[0.1] focus:border-rose-500 dark:focus:border-rose-500/70 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 text-sm focus:outline-none transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-neutral-400 hover:text-neutral-700 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Kategória Választó Sáv - Enyhén lekerekített gombok */}
          <div className="mt-6 flex items-center justify-center flex-wrap gap-2 text-xs font-medium">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-3.5 py-1.5 rounded-lg transition-all duration-200 ${
                selectedCategory === null
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-sm'
                  : 'bg-white dark:bg-white/[0.06] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/[0.12] hover:text-neutral-900 dark:hover:text-white border border-neutral-200 dark:border-transparent'
              }`}
            >
              Összes kép ({mockPhotos.length})
            </button>
            {mockCategories.map((cat) => {
              const count = mockPhotos.filter((p) => p.categories.some((c) => c.slug === cat.slug)).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-3.5 py-1.5 rounded-lg transition-all duration-200 ${
                    selectedCategory === cat.slug
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-sm'
                      : 'bg-white dark:bg-white/[0.06] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/[0.12] hover:text-neutral-900 dark:hover:text-white border border-neutral-200 dark:border-transparent'
                  }`}
                >
                  {cat.name}
                  {count > 0 && <span className="ml-1.5 opacity-60 text-[10px]">({count})</span>}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Galéria vezérlősáv: Találatok száma + Nézetváltó */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex items-center justify-between py-2 text-xs text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-2">
            <span>
              Megjelenítve: <strong className="text-neutral-900 dark:text-white font-semibold">{filteredPhotos.length}</strong> fotó
            </span>
            {searchQuery && (
              <span className="text-neutral-400 dark:text-neutral-500">
                • Keresés: <span className="text-rose-500 dark:text-rose-400 font-medium">"{searchQuery}"</span>
              </span>
            )}
          </div>

          {/* Nézetváltó gombok - Enyhén lekerekített szegmentált vezérlő */}
          <div className="flex items-center gap-1 bg-neutral-200/60 dark:bg-white/[0.05] p-1 rounded-lg border border-neutral-200 dark:border-white/[0.08]">
            <button
              onClick={() => setViewMode('masonry')}
              title="Dinamikus Oszlopok nézet"
              className={`p-1.5 rounded-md transition-all flex items-center gap-1.5 px-2.5 ${
                viewMode === 'masonry'
                  ? 'bg-white text-neutral-900 dark:bg-white dark:text-black font-semibold shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[11px]">Pinterest</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              title="Négyzetrács nézet"
              className={`p-1.5 rounded-md transition-all flex items-center gap-1.5 px-2.5 ${
                viewMode === 'grid'
                  ? 'bg-white text-neutral-900 dark:bg-white dark:text-black font-semibold shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[11px]">Instagram</span>
            </button>
          </div>
        </div>

        {/* Üres találati állapot */}
        {filteredPhotos.length === 0 && (
          <div className="py-20 text-center">
            <div className="w-14 h-14 rounded-xl bg-neutral-100 dark:bg-white/[0.05] border border-neutral-200 dark:border-white/[0.08] flex items-center justify-center mx-auto mb-4 text-neutral-400">
              <Camera className="w-7 h-7 opacity-50" />
            </div>
            <h3 className="text-base font-semibold text-neutral-900 dark:text-white">Nincs találat a megadott feltételekre</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 max-w-sm mx-auto">
              Próbálj más kategóriát választani, vagy töröld a keresési szűrőt.
            </p>
            <button
              onClick={() => { setSelectedCategory(null); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-black text-xs font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-sm"
            >
              Minden kép megjelenítése
            </button>
          </div>
        )}

        {/* 1. NÉZET: PINTEREST DYNAMICS MASONRY */}
        {viewMode === 'masonry' && filteredPhotos.length > 0 && (
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-5 mt-4 space-y-5">
            {filteredPhotos.map((photo) => {
              const isLiked = likedPhotoIds[photo.id];
              const isSaved = savedPhotoIds[photo.id];
              const likesCount = (photo.likesCount || 100) + (isLiked ? 1 : 0);

              return (
                <div
                  key={photo.id}
                  onClick={() => setSelectedPhoto(photo)}
                  className="break-inside-avoid pin-card group relative rounded-xl overflow-hidden bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-white/[0.07] cursor-pointer shadow-xs hover:shadow-lg dark:hover:shadow-2xl hover:border-neutral-300 dark:hover:border-white/[0.15] transition-all"
                >
                  {/* Főkép természetes aránnyal */}
                  <div className="relative overflow-hidden bg-neutral-100 dark:bg-neutral-950">
                    <img
                      src={photo.thumbnailUrl}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Pinterest Hover Réteg (Átmenet & Akciógombok) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5">
                      {/* Felső sáv: Kategória címke & Pinterest "Mentés" gomb */}
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-white border border-white/10">
                          {photo.categories[0]?.name || 'Fotó'}
                        </span>

                        <button
                          onClick={(e) => toggleSave(e, photo.id)}
                          title="Mentés a gyűjteménybe"
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow-lg ${
                            isSaved
                              ? 'bg-rose-600 text-white'
                              : 'bg-white text-black hover:bg-neutral-200'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
                          {isSaved ? 'Mentve' : 'Mentés'}
                        </button>
                      </div>

                      {/* Alsó sáv a képen: Fotós adat & EXIF chip & Like */}
                      <div className="flex items-center justify-between pt-2">
                        <div className="text-white text-left">
                          <div className="text-xs font-semibold leading-snug drop-shadow-md">
                            {photo.title}
                          </div>
                          {photo.metadata?.cameraModel && (
                            <div className="text-[10px] text-neutral-300 flex items-center gap-1 mt-0.5 opacity-90">
                              <Camera className="w-3 h-3 text-amber-400" />
                              <span>{photo.metadata.cameraModel}</span>
                            </div>
                          )}
                        </div>

                        <button
                          onClick={(e) => toggleLike(e, photo.id)}
                          className={`p-2 rounded-lg backdrop-blur-md border border-white/10 transition-transform active:scale-125 ${
                            isLiked
                              ? 'bg-rose-500 text-white'
                              : 'bg-black/50 text-white hover:bg-black/70'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${isLiked ? 'fill-white' : ''}`} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Kártya alatti szerzői és lájk sor */}
                  <div className="p-3 flex items-center justify-between text-xs bg-white dark:bg-transparent">
                    <div className="flex items-center gap-2 min-w-0">
                      {/* Avatar */}
                      <div className="p-[1px] rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 shrink-0">
                        {photo.photographer?.avatarUrl ? (
                          <img
                            src={photo.photographer.avatarUrl}
                            alt={photo.photographer.name}
                            className="w-5 h-5 rounded-full object-cover border border-white dark:border-[#0c0d12]"
                          />
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-neutral-300 dark:bg-neutral-800" />
                        )}
                      </div>
                      <span className="font-medium text-neutral-700 dark:text-neutral-300 truncate text-[11px] hover:text-neutral-950 dark:hover:text-white transition-colors">
                        {photo.photographer?.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400 text-[11px] shrink-0">
                      {photo.metadata?.aperture && (
                        <span className="font-mono text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-white/[0.04] px-1.5 py-0.5 rounded text-[10px]">
                          {photo.metadata.aperture}
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-[11px]">
                        <Heart className={`w-3 h-3 ${isLiked ? 'text-rose-500 fill-rose-500' : 'text-neutral-400 dark:text-neutral-500'}`} />
                        {likesCount}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 2. NÉZET: INSTAGRAM 1:1 SQUARE GRID */}
        {viewMode === 'grid' && filteredPhotos.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mt-4">
            {filteredPhotos.map((photo) => {
              const isLiked = likedPhotoIds[photo.id];
              const likesCount = (photo.likesCount || 100) + (isLiked ? 1 : 0);

              return (
                <div
                  key={photo.id}
                  onClick={() => setSelectedPhoto(photo)}
                  className="group relative aspect-square rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/[0.07] cursor-pointer shadow-xs"
                >
                  <img
                    src={photo.thumbnailUrl}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Hover overlay statisztikákkal */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-3 text-white p-3 text-center">
                    <div className="text-xs font-semibold line-clamp-1">{photo.title}</div>
                    
                    <div className="flex items-center gap-4 text-xs font-bold">
                      <span className="flex items-center gap-1.5">
                        <Heart className="w-4 h-4 fill-white" />
                        {likesCount}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Camera className="w-4 h-4" />
                        {photo.metadata?.aperture || 'EXIF'}
                      </span>
                    </div>

                    <div className="text-[10px] text-neutral-300 flex items-center gap-1">
                      <span>{photo.photographer?.name}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Részletes Képnéző Modál (Lightbox + EXIF Inspector) */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-xl animate-fade-in">
          <div className="relative bg-white dark:bg-[#101116] border border-neutral-200 dark:border-white/[0.1] rounded-2xl overflow-hidden max-w-5xl w-full max-h-[92vh] flex flex-col lg:flex-row shadow-2xl">
            
            {/* Bezárás gomb */}
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-30 p-2 rounded-lg bg-black/60 hover:bg-black/85 text-white backdrop-blur-md border border-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Bal oldal: Fénykép teljes méretben */}
            <div 
              onDoubleClick={handleDoubleClickPhoto}
              className="lg:w-3/5 bg-neutral-950 flex items-center justify-center p-3 relative select-none cursor-pointer overflow-hidden group"
              title="Dupla kattintással kedvelheted a képet"
            >
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                className="max-h-[55vh] lg:max-h-[85vh] w-auto max-w-full object-contain rounded-lg"
              />

              {/* Double-click Love Animation */}
              {showHeartPop && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <Heart className="w-24 h-24 text-rose-500 fill-rose-500 animate-heart-pop drop-shadow-2xl" />
                </div>
              )}

              <div className="absolute bottom-4 left-4 hidden sm:flex items-center gap-2 text-[10px] text-neutral-400 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 opacity-60 group-hover:opacity-100 transition-opacity">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>Dupla kattintás a kedveléshez</span>
              </div>
            </div>

            {/* Jobb oldal: Profilfejléc + Leírás + EXIF kártya + Ajánlatkérés */}
            <div className="lg:w-2/5 flex flex-col justify-between overflow-y-auto bg-neutral-50 dark:bg-[#121319] border-t lg:border-t-0 lg:border-l border-neutral-200 dark:border-white/[0.08]">
              
              {/* Fejléc: Fotós profilja & Ajánlatkérés gomb */}
              <div className="p-5 border-b border-neutral-200 dark:border-white/[0.07] flex items-center justify-between">
                {selectedPhoto.photographer && (
                  <div className="flex items-center gap-3">
                    <div className="p-[2px] rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600">
                      <img
                        src={selectedPhoto.photographer.avatarUrl}
                        alt={selectedPhoto.photographer.name}
                        className="w-10 h-10 rounded-full object-cover border-2 border-white dark:border-[#121319]"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-bold text-neutral-900 dark:text-white">{selectedPhoto.photographer.name}</span>
                        <span className="text-[10px] text-rose-500 dark:text-rose-400 font-semibold">• Pro</span>
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-neutral-400" />
                        <span>{selectedPhoto.photographer.location}</span>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setShowInquiryModal(true)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-all shadow-xs"
                >
                  Ajánlatkérés
                </button>
              </div>

              {/* Középső tartalom: Kép leírás, kategóriák, EXIF panel */}
              <div className="p-5 space-y-5 overflow-y-auto">
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    {selectedPhoto.categories.map((c) => (
                      <span key={c.id} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-neutral-200 dark:bg-white/[0.08] text-neutral-800 dark:text-neutral-300">
                        {c.name}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-xl font-bold text-neutral-900 dark:text-white tracking-tight">{selectedPhoto.title}</h2>
                  {selectedPhoto.description && (
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-2 leading-relaxed">
                      {selectedPhoto.description}
                    </p>
                  )}

                  {/* Hashtag chippek */}
                  {selectedPhoto.tags && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {selectedPhoto.tags.map((tag, i) => (
                        <span key={i} className="text-[11px] text-rose-600 dark:text-rose-400 font-medium hover:underline cursor-pointer">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* EXIF Technikai Adatok Panel */}
                {selectedPhoto.metadata && (
                  <div className="p-4 rounded-xl bg-white dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.07] shadow-xs">
                    <div className="text-xs font-bold text-neutral-900 dark:text-white flex items-center gap-1.5 mb-3 uppercase tracking-wider">
                      <Camera className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
                      <span>Hiteles EXIF Paraméterek</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      {selectedPhoto.metadata.showCamera && (
                        <div className="p-2.5 rounded-lg bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/[0.04]">
                          <div className="text-[10px] text-neutral-500 dark:text-neutral-400">Váz / Kamera</div>
                          <div className="font-semibold text-neutral-900 dark:text-neutral-100 truncate mt-0.5">
                            {selectedPhoto.metadata.cameraModel || '–'}
                          </div>
                        </div>
                      )}

                      {selectedPhoto.metadata.showLens && (
                        <div className="p-2.5 rounded-lg bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/[0.04]">
                          <div className="text-[10px] text-neutral-500 dark:text-neutral-400">Objektív</div>
                          <div className="font-semibold text-neutral-900 dark:text-neutral-100 truncate mt-0.5">
                            {selectedPhoto.metadata.lensModel || '–'}
                          </div>
                        </div>
                      )}

                      {selectedPhoto.metadata.showAperture && (
                        <div className="p-2.5 rounded-lg bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/[0.04]">
                          <div className="text-[10px] text-neutral-500 dark:text-neutral-400">Rekesz</div>
                          <div className="font-mono font-bold text-rose-600 dark:text-rose-400 mt-0.5">
                            {selectedPhoto.metadata.aperture || '–'}
                          </div>
                        </div>
                      )}

                      {selectedPhoto.metadata.showShutterSpeed && (
                        <div className="p-2.5 rounded-lg bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/[0.04]">
                          <div className="text-[10px] text-neutral-500 dark:text-neutral-400">Záridő</div>
                          <div className="font-mono font-bold text-rose-600 dark:text-rose-400 mt-0.5">
                            {selectedPhoto.metadata.shutterSpeed || '–'}
                          </div>
                        </div>
                      )}

                      {selectedPhoto.metadata.showIso && (
                        <div className="p-2.5 rounded-lg bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/[0.04]">
                          <div className="text-[10px] text-neutral-500 dark:text-neutral-400">ISO érzékenység</div>
                          <div className="font-mono font-bold text-neutral-800 dark:text-neutral-200 mt-0.5">
                            {selectedPhoto.metadata.iso || '–'}
                          </div>
                        </div>
                      )}

                      {selectedPhoto.metadata.showFocalLength && (
                        <div className="p-2.5 rounded-lg bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/[0.04]">
                          <div className="text-[10px] text-neutral-500 dark:text-neutral-400">Gyújtótávolság</div>
                          <div className="font-mono font-medium text-neutral-800 dark:text-neutral-200 mt-0.5">
                            {selectedPhoto.metadata.focalLength || '–'}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Alsó sáv: Akciók (Szív, Mentés, Megosztás) + Gomb */}
              <div className="p-5 border-t border-neutral-200 dark:border-white/[0.07] bg-white dark:bg-[#0e0f14]">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => toggleLike(e, selectedPhoto.id)}
                      className="flex items-center gap-1.5 text-xs text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          likedPhotoIds[selectedPhoto.id] ? 'text-rose-500 fill-rose-500' : 'text-neutral-400'
                        }`}
                      />
                      <span className="font-semibold">
                        {(selectedPhoto.likesCount || 100) + (likedPhotoIds[selectedPhoto.id] ? 1 : 0)}
                      </span>
                    </button>

                    <button
                      onClick={() => handleShare(selectedPhoto)}
                      className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors p-1"
                      title="Megosztás"
                    >
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>

                  <button
                    onClick={(e) => toggleSave(e, selectedPhoto.id)}
                    className="flex items-center gap-1 text-xs text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                  >
                    <Bookmark
                      className={`w-5 h-5 ${
                        savedPhotoIds[selectedPhoto.id] ? 'text-neutral-900 dark:text-white fill-current' : ''
                      }`}
                    />
                    <span>{savedPhotoIds[selectedPhoto.id] ? 'Mentve' : 'Mentés'}</span>
                  </button>
                </div>

                <button
                  onClick={() => setShowInquiryModal(true)}
                  className="w-full py-2.5 px-4 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all active:scale-98"
                >
                  <Send className="w-4 h-4" />
                  Közvetlen árajánlatkérés a fotóstól
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Ajánlatkérő Modál Form */}
      {showInquiryModal && selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-white dark:bg-[#12131a] border border-neutral-200 dark:border-white/[0.1] rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button
              onClick={() => {
                setShowInquiryModal(false);
                setInquirySent(false);
              }}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/[0.08]"
            >
              <X className="w-5 h-5" />
            </button>

            {inquirySent ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">Ajánlatkérés elküldve!</h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-6 leading-relaxed">
                  <strong className="text-neutral-900 dark:text-white">{selectedPhoto.photographer?.name}</strong> megkapta az értesítést a megkeresésedről. Hamarosan válaszol a megadott elérhetőségen!
                </p>
                <button
                  onClick={() => {
                    setShowInquiryModal(false);
                    setInquirySent(false);
                  }}
                  className="px-5 py-2.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-black text-xs font-bold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-sm"
                >
                  Rendben, bezárás
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  {selectedPhoto.photographer?.avatarUrl && (
                    <img
                      src={selectedPhoto.photographer.avatarUrl}
                      alt={selectedPhoto.photographer.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                      Ajánlatkérés: {selectedPhoto.photographer?.name}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Részletek megadása a pontos árajánlathoz
                    </p>
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setInquirySent(true);
                  }}
                  className="space-y-4 text-xs"
                >
                  <div>
                    <label className="block text-neutral-700 dark:text-neutral-400 mb-1 font-medium">Esemény jellege</label>
                    <select className="w-full bg-neutral-50 dark:bg-white/[0.05] border border-neutral-300 dark:border-white/[0.1] rounded-lg px-3.5 py-2.5 text-neutral-900 dark:text-white focus:outline-none focus:border-rose-500">
                      <option className="bg-white dark:bg-neutral-900">Esküvői fotózás (kreatív + szertartás)</option>
                      <option className="bg-white dark:bg-neutral-900">Portré & Modellfotózás</option>
                      <option className="bg-white dark:bg-neutral-900">Céges rendezvény / Konferencia</option>
                      <option className="bg-white dark:bg-neutral-900">Jármű & Autós fotózás</option>
                      <option className="bg-white dark:bg-neutral-900">Ingatlan & Építészeti fotózás</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-neutral-700 dark:text-neutral-400 mb-1 font-medium">Dátum</label>
                      <input
                        type="date"
                        required
                        className="w-full bg-neutral-50 dark:bg-white/[0.05] border border-neutral-300 dark:border-white/[0.1] rounded-lg px-3.5 py-2.5 text-neutral-900 dark:text-white focus:outline-none focus:border-rose-500"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-700 dark:text-neutral-400 mb-1 font-medium">Helyszín</label>
                      <input
                        type="text"
                        placeholder="pl. Budapest, Tihany"
                        required
                        className="w-full bg-neutral-50 dark:bg-white/[0.05] border border-neutral-300 dark:border-white/[0.1] rounded-lg px-3.5 py-2.5 text-neutral-900 dark:text-white focus:outline-none focus:border-rose-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-neutral-700 dark:text-neutral-400 mb-1 font-medium">Megjegyzés, elképzelések</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Írd meg röviden a létszámot, az időtartamot vagy a stílusbeli preferenciákat..."
                      className="w-full bg-neutral-50 dark:bg-white/[0.05] border border-neutral-300 dark:border-white/[0.1] rounded-lg px-3.5 py-2.5 text-neutral-900 dark:text-white focus:outline-none focus:border-rose-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs transition-all shadow-sm mt-2"
                  >
                    Ajánlatkérés elküldése a fotósnak
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
