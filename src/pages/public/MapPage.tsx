import React, { useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapContainer, TileLayer, ZoomControl, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  MapPin,
  Star,
  X,
} from 'lucide-react';
import { mockPhotos } from '../../data/mockData';
import type { Photo } from '../../types';
import { getVisibleExifItems } from '../../utils/exif';

type Place = {
  id: string;
  name: string;
  region?: string;
  lat: number;
  lng: number;
  photos: Photo[];
};

const places: Place[] = [];

mockPhotos.forEach((photo) => {
  const location = photo.location;
  if (!location) return;

  const existing = places.find((place) => place.id === location.slug);
  if (existing) {
    existing.photos.push(photo);
    return;
  }

  places.push({
    id: location.slug,
    name: location.name,
    region: location.region,
    lat: location.lat,
    lng: location.lng,
    photos: [photo],
  });
});

const attribution =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> közreműködők';

const createMarkerIcon = (place: Place, active: boolean) =>
  L.divIcon({
    className: 'pm-map-marker-wrapper',
    html: `<div class="pm-map-marker${active ? ' is-active' : ''}">
      <div class="pm-map-marker__card"><img src="${place.photos[0].thumbnailUrl}" alt="" /></div>
      ${place.photos.length > 1 ? `<span class="pm-map-marker__count">${place.photos.length}</span>` : ''}
      <span class="pm-map-marker__tip"></span>
    </div>`,
    iconSize: [80, 84],
    iconAnchor: [40, 76],
  });

const MapFocus: React.FC<{ selected: Place | null }> = ({ selected }) => {
  const map = useMap();

  useEffect(() => {
    const timer = window.setTimeout(() => map.invalidateSize(), 100);
    return () => window.clearTimeout(timer);
  }, [map]);

  useEffect(() => {
    if (selected) {
      map.flyTo([selected.lat, selected.lng], 14, { duration: 0.9 });
      return;
    }

    if (places.length === 0) return;
    const bounds = L.latLngBounds(
      places.map((place) => [place.lat, place.lng] as [number, number])
    );
    map.fitBounds(bounds, { padding: [48, 48], maxZoom: 7 });
  }, [map, selected]);

  return null;
};

const MarkersLayer: React.FC<{
  selected: Place | null;
  onSelect: (place: Place) => void;
}> = ({ selected, onSelect }) => {
  const map = useMap();
  const onSelectRef = useRef(onSelect);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    const clusterGroup = L.markerClusterGroup({
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true,
      spiderfyOnMaxZoom: true,
      maxClusterRadius: 52,
      iconCreateFunction: (cluster) =>
        L.divIcon({
          className: 'pm-map-cluster-wrapper',
          html: `<div class="pm-map-cluster">${cluster.getChildCount()}</div>`,
          iconSize: [40, 40],
          iconAnchor: [20, 20],
        }),
    });

    let selectedMarker: L.Marker | null = null;

    places.forEach((place) => {
      const marker = L.marker([place.lat, place.lng], {
        icon: createMarkerIcon(place, selected?.id === place.id),
        title: `${place.name} – ${place.photos.length} fotó`,
        zIndexOffset: selected?.id === place.id ? 2000 : 0,
      });
      marker.on('click', () => onSelectRef.current(place));

      if (selected?.id === place.id) {
        selectedMarker = marker;
        return;
      }

      clusterGroup.addLayer(marker);
    });

    map.addLayer(clusterGroup);
    if (selectedMarker) map.addLayer(selectedMarker);

    return () => {
      map.removeLayer(clusterGroup);
      if (selectedMarker) map.removeLayer(selectedMarker);
    };
  }, [map, selected]);

  return null;
};

export const MapPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const photoParam = searchParams.get('photo');
  const placeParam = searchParams.get('place');

  const photoPlace = photoParam
    ? (places.find((place) => place.photos.some((photo) => photo.id === photoParam)) ?? null)
    : null;
  const paramPlace = placeParam
    ? (places.find((place) => place.id === placeParam) ?? null)
    : null;
  const selectedPlace = photoPlace ?? paramPlace;
  const activePhoto = selectedPlace
    ? (selectedPlace.photos.find((photo) => photo.id === photoParam) ?? selectedPlace.photos[0])
    : null;
  const selectedIndex = selectedPlace
    ? places.findIndex((place) => place.id === selectedPlace.id)
    : -1;

  const selectPlace = (place: Place, photo?: Photo) => {
    const nextPhoto = photo ?? place.photos[0];
    if (!nextPhoto) return;

    setSearchParams({ place: place.id, photo: nextPhoto.id }, { replace: true });
  };

  const selectPhoto = (photo: Photo) => {
    if (!selectedPlace) return;
    setSearchParams({ place: selectedPlace.id, photo: photo.id }, { replace: true });
  };

  const goToOffset = (offset: number) => {
    if (selectedIndex < 0) {
      const first = places[0];
      if (first) selectPlace(first);
      return;
    }

    const next = places[(selectedIndex + offset + places.length) % places.length];
    if (next) selectPlace(next);
  };

  const resetSelection = () => {
    setSearchParams({}, { replace: true });
  };

  const tileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

  const exifItems = activePhoto ? getVisibleExifItems(activePhoto) : [];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <header className="flex flex-col gap-4 border-b border-line py-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
            <MapPin className="h-3 w-3" strokeWidth={1.75} />
            Térkép
          </p>
          <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Helyszínek</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            Böngéssz a fotók helyszínei között. Kattints egy jelölőre a fotó, a helyszín és a
            fotós adatainak megnyitásához.
          </p>
        </div>
        <p className="shrink-0 whitespace-nowrap text-[11px] text-muted">
          {places.length} helyszín · {mockPhotos.length} fotó
        </p>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div
            role="region"
            aria-label="Fotók helyszínei a térképen"
            className="map-shell relative isolate z-0 h-[54vh] min-h-[420px] overflow-hidden rounded-sm border border-line bg-surface lg:h-[640px]"
          >
            <MapContainer
              center={[47.35, 19.2]}
              zoom={7}
              scrollWheelZoom
              zoomControl={false}
              className="h-full w-full"
            >
              <TileLayer
                url={tileUrl}
                attribution={attribution}
                maxZoom={19}
              />
              <ZoomControl position="topright" />
              <MapFocus selected={selectedPlace} />
              <MarkersLayer selected={selectedPlace} onSelect={selectPlace} />
            </MapContainer>

            <button
              type="button"
              onClick={resetSelection}
              className="absolute left-3 top-3 z-[900] inline-flex items-center gap-1.5 rounded-sm border border-line bg-paper/95 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-ink backdrop-blur-sm transition-colors hover:border-line-strong"
            >
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              Összes helyszín
            </button>
          </div>
          <p className="mt-2 text-[10px] leading-relaxed text-muted lg:hidden">
            Koppints egy jelölőre a fotó, a helyszín és a fotós adatainak megnyitásához.
          </p>
        </div>

        <aside className="lg:col-span-4">
          <div className="overflow-hidden rounded-sm border border-line bg-surface">
            {selectedPlace && activePhoto ? (
              <>
                <div className="border-b border-line p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                        Kiválasztott helyszín
                      </p>
                      <h2 className="mt-1 font-display text-2xl leading-tight text-ink">
                        {selectedPlace.name}
                      </h2>
                      <p className="mt-1 text-[11px] text-muted">
                        {selectedPlace.region ? `${selectedPlace.region} · ` : ''}
                        {selectedPlace.photos.length} fotó
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-muted">
                        {selectedPlace.lat.toFixed(4)}, {selectedPlace.lng.toFixed(4)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={resetSelection}
                      className="shrink-0 text-muted transition-colors hover:text-ink"
                      aria-label="Kiválasztás törlése"
                    >
                      <X className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>

                <div className="p-4">
                  <div className="overflow-hidden rounded-sm bg-paper">
                    <img
                      src={activePhoto.thumbnailUrl}
                      alt={activePhoto.title}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] uppercase tracking-[0.12em] text-muted">
                    {activePhoto.categories.map((category, index) => (
                      <React.Fragment key={category.id}>
                        {index > 0 && <span>·</span>}
                        <span>{category.name}</span>
                      </React.Fragment>
                    ))}
                    <span>·</span>
                    <span>{activePhoto.createdAt}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-xl leading-tight text-ink">
                    {activePhoto.title}
                  </h3>
                  {activePhoto.description && (
                    <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
                      {activePhoto.description}
                    </p>
                  )}
                  {exifItems.length > 0 && (
                    <p className="mt-2 truncate font-mono text-[10px] text-muted">
                      {exifItems.join(' · ')}
                    </p>
                  )}
                </div>

                {selectedPlace.photos.length > 1 && (
                  <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-t border-line p-4">
                    {selectedPlace.photos.map((photo) => (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => selectPhoto(photo)}
                        title={photo.title}
                        className={`shrink-0 overflow-hidden rounded-sm border transition-all ${
                          activePhoto.id === photo.id
                            ? 'border-ink opacity-100'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={photo.thumbnailUrl}
                          alt={photo.title}
                          className="h-14 w-14 object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                {activePhoto.photographer && (
                  <div className="border-t border-line p-4">
                    <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                      Fotós
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <img
                        src={activePhoto.photographer.avatarUrl}
                        alt={activePhoto.photographer.name}
                        className="h-9 w-9 shrink-0 rounded-full object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-ink">
                          {activePhoto.photographer.name}
                        </p>
                        <p className="truncate text-[11px] text-muted">
                          {activePhoto.photographer.tagline ??
                            activePhoto.photographer.location}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-[10px] text-muted">
                          <Star className="h-2.5 w-2.5" strokeWidth={1.75} />
                          {activePhoto.photographer.rating} (
                          {activePhoto.photographer.reviewCount} értékelés)
                        </p>
                      </div>
                    </div>
                    <Link
                      to="/profile"
                      className="mt-3 flex items-center justify-between border-t border-line pt-3 text-[11px] text-ink transition-colors hover:text-muted"
                    >
                      Profil megnyitása
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" strokeWidth={1.75} />
                    </Link>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 border-t border-line px-4 py-3">
                  <button
                    type="button"
                    onClick={() => goToOffset(-1)}
                    className="inline-flex items-center gap-1 text-[11px] text-muted transition-colors hover:text-ink"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Előző
                  </button>
                  <span className="font-mono text-[10px] text-muted">
                    {selectedIndex + 1} / {places.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => goToOffset(1)}
                    className="inline-flex items-center gap-1 text-[11px] text-muted transition-colors hover:text-ink"
                  >
                    Következő
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </>
            ) : (
              <div className="p-4 sm:p-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                  Helyszínek
                </p>
                <h2 className="mt-1 font-display text-2xl text-ink">Válassz egy pontot</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Kattints a térkép jelölőire, vagy böngéssz a helyszínek listája alapján.
                </p>

                <ul className="mt-4 max-h-[440px] divide-y divide-line overflow-y-auto border-y border-line">
                  {places.map((place) => (
                    <li key={place.id}>
                      <button
                        type="button"
                        onClick={() => selectPlace(place)}
                        className="group flex w-full items-center gap-3 py-2.5 text-left"
                      >
                        <img
                          src={place.photos[0].thumbnailUrl}
                          alt=""
                          loading="lazy"
                          className="h-10 w-10 shrink-0 rounded-sm object-cover"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-medium text-ink">
                            {place.name}
                          </span>
                          <span className="mt-0.5 block text-[10px] text-muted">
                            {place.region ? `${place.region} · ` : ''}
                            {place.photos.length} fotó
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-muted transition-colors group-hover:text-ink"
                          strokeWidth={1.75}
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <p className="mt-3 text-[10px] leading-relaxed text-muted">
            Húzd a térképet a mozgatáshoz, görgess vagy használd a +/− gombokat a
            nagyításhoz. A helyszínek között az Előző / Következő gombokkal is
            böngészhetsz.
          </p>
        </aside>
      </div>
    </div>
  );
};
