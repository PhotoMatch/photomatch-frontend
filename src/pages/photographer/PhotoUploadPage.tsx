import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Upload, Check, Eye, EyeOff, Image as ImageIcon, MapPin } from 'lucide-react';
import { mockCategories, mockPhotos } from '../../data/mockData';
import type { PhotoLocation, PhotoMetadata } from '../../types';
import { ExifMasterToggle } from '../../components/common/ExifMasterToggle';
import {
  areAllExifVisible,
  countVisibleExif,
  EXIF_VISIBILITY_KEYS,
  setAllExifVisible,
} from '../../utils/exif';

const labelClass = 'block text-[10px] font-medium uppercase tracking-[0.14em] text-muted';
const inputClass =
  'w-full border-b border-line bg-transparent py-2 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-ink';

const knownLocations = Array.from(
  new Map(
    mockPhotos
      .map((photo) => photo.location)
      .filter((location): location is PhotoLocation => Boolean(location))
      .map((location) => [location.slug, location])
  ).values()
);

export const PhotoUploadPage: React.FC = () => {
  const [, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [locationName, setLocationName] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['1']);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const [metadata, setMetadata] = useState<PhotoMetadata>({
    cameraModel: 'Sony A7 IV',
    lensModel: 'Sony FE 85mm F1.4 GM',
    focalLength: '85 mm',
    aperture: 'f/1.8',
    shutterSpeed: '1/1250s',
    iso: 100,
    showCamera: true,
    showLens: true,
    showFocalLength: true,
    showAperture: true,
    showShutterSpeed: true,
    showIso: true,
  });

  const allExifVisible = areAllExifVisible(metadata);
  const visibleExifCount = countVisibleExif(metadata);

  const trimmedLocation = locationName.trim();
  const matchedLocation = knownLocations.find(
    (location) => location.name.toLowerCase() === trimmedLocation.toLowerCase()
  );

  const toggleAllExif = () => {
    setMetadata((prev) => setAllExifVisible(prev, !areAllExifVisible(prev)));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setUploadSuccess(false);

      if (!title) {
        setTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
    }
  };

  const toggleCategory = (catId: string) => {
    if (selectedCategories.includes(catId)) {
      setSelectedCategories(selectedCategories.filter((id) => id !== catId));
    } else {
      setSelectedCategories([...selectedCategories, catId]);
    }
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setUploadSuccess(true);
    }, 900);
  };

  const renderExifRow = (
    label: string,
    value: string | number | undefined,
    onChange: (value: string) => void,
    visible: boolean,
    onToggle: () => void,
    type: 'text' | 'number' = 'text'
  ) => (
    <div className="flex items-center justify-between gap-4 border-b border-line py-3">
      <div className="min-w-0 flex-1">
        <p className="text-[10px] text-muted">{label}</p>
        <input
          type={type}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          className="mt-1 w-full bg-transparent font-mono text-[11px] text-ink outline-none"
        />
      </div>
      <button
        type="button"
        onClick={onToggle}
        title={visible ? 'Elrejtés a nyilvánosság elől' : 'Megjelenítés'}
        className={`flex shrink-0 items-center gap-1.5 text-[10px] transition-colors ${
          visible ? 'text-ink' : 'text-muted'
        }`}
      >
        {visible ? (
          <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
        ) : (
          <EyeOff className="h-3.5 w-3.5" strokeWidth={1.75} />
        )}
        {visible ? 'Látható' : 'Rejtve'}
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <header className="border-b border-line pb-6">
        <p className={labelClass}>Feltöltés</p>
        <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Új munka</h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
          Töltsd fel a fotót, add meg az adatait, majd döntsd el, mely EXIF-paraméterek
          legyenek nyilvánosak.
        </p>
      </header>

      {uploadSuccess && (
        <div className="mt-6 flex flex-col gap-3 rounded-sm border border-line bg-surface p-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line">
              <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-medium text-ink">A fotó feltöltve a portfóliódba.</p>
              <p className="mt-0.5 text-[11px] text-muted">
                {trimmedLocation ? `${trimmedLocation} · ` : ''}A jóváhagyást követően
                megjelenik a felfedezőben is.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedFile(null);
              setPreviewUrl(null);
              setTitle('');
              setDescription('');
              setLocationName('');
              setUploadSuccess(false);
            }}
            className="shrink-0 rounded-sm border border-line px-3 py-1.5 text-[11px] font-medium text-ink transition-colors hover:border-line-strong"
          >
            Újabb kép
          </button>
        </div>
      )}

      <form onSubmit={handleUpload} className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-5">
          <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-sm border border-dashed border-line bg-surface/60 p-6 text-center">
            {previewUrl ? (
              <div className="flex w-full flex-col items-center">
                <img
                  src={previewUrl}
                  alt="Előnézet"
                  className="max-h-72 w-auto rounded-sm object-contain"
                />
                <label className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                  <ImageIcon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Másik fotó
                  <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                </label>
              </div>
            ) : (
              <label className="flex w-full cursor-pointer flex-col items-center justify-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted">
                  <Upload className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <span className="mt-4 text-sm font-medium text-ink">Válassz egy fotót</span>
                <span className="mt-1 text-[11px] text-muted">JPG, PNG vagy WEBP · max. 50 MB</span>
                <span className="mt-4 rounded-sm bg-ink px-3.5 py-2 text-[11px] font-medium text-paper">
                  Tallózás
                </span>
                <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              </label>
            )}
          </div>

          <div>
            <h2 className={labelClass}>Kategóriák</h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {mockCategories.map((category) => {
                const active = selectedCategories.includes(category.id);
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => toggleCategory(category.id)}
                    className={`rounded-sm border px-2.5 py-1 text-[11px] transition-colors ${
                      active
                        ? 'border-ink bg-ink font-medium text-paper'
                        : 'border-line text-muted hover:border-line-strong hover:text-ink'
                    }`}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-9 lg:col-span-7">
          <section className="space-y-5">
            <h2 className={labelClass}>Fotó adatai</h2>

            <div>
              <label className="mb-1 block text-[11px] text-muted">Cím</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Aranyóra a Balaton partján"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] text-muted">Leírás</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Helyszín, koncepció, felhasznált fények..."
                className={`${inputClass} resize-none`}
              />
            </div>

            <div>
              <label htmlFor="photo-location" className="mb-1 block text-[11px] text-muted">
                Helyszín
              </label>
              <div className="relative">
                <MapPin
                  className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                  strokeWidth={1.75}
                />
                <input
                  id="photo-location"
                  type="text"
                  value={locationName}
                  onChange={(e) => setLocationName(e.target.value)}
                  placeholder="pl. Tagore sétány, Balatonfüred"
                  list="photo-location-suggestions"
                  autoComplete="off"
                  className={`${inputClass} pl-5`}
                />
                <datalist id="photo-location-suggestions">
                  {knownLocations.map((location) => (
                    <option key={location.slug} value={location.name}>
                      {location.region}
                    </option>
                  ))}
                </datalist>
              </div>
              {matchedLocation ? (
                <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-[10px] text-muted">
                  <span>{matchedLocation.region}</span>
                  <span>·</span>
                  <span className="font-mono">
                    {matchedLocation.lat.toFixed(4)}, {matchedLocation.lng.toFixed(4)}
                  </span>
                  <span>·</span>
                  <Link
                    to={`/map?place=${matchedLocation.slug}`}
                    className="underline decoration-line-strong underline-offset-2 transition-colors hover:text-ink"
                  >
                    Térképen
                  </Link>
                </p>
              ) : (
                <p className="mt-1.5 text-[10px] leading-relaxed text-muted">
                  Írd be a fotó pontos helyszínét, vagy válassz korábbi helyszínt a
                  javaslatokból.
                </p>
              )}
            </div>
          </section>

          <section>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-2">
              <h2 className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                <Camera className="h-3 w-3" strokeWidth={1.75} />
                EXIF adatok
              </h2>
              <ExifMasterToggle allVisible={allExifVisible} onToggle={toggleAllExif} />
            </div>
            <div className="flex items-center justify-between py-1.5 text-[10px] text-muted">
              <span>Automatikusan kiolvasva</span>
              <span>
                {visibleExifCount} / {EXIF_VISIBILITY_KEYS.length} látható
              </span>
            </div>

            <div>
              {renderExifRow(
                'Kamera váz',
                metadata.cameraModel,
                (value) => setMetadata({ ...metadata, cameraModel: value }),
                !!metadata.showCamera,
                () => setMetadata({ ...metadata, showCamera: !metadata.showCamera })
              )}
              {renderExifRow(
                'Objektív',
                metadata.lensModel,
                (value) => setMetadata({ ...metadata, lensModel: value }),
                !!metadata.showLens,
                () => setMetadata({ ...metadata, showLens: !metadata.showLens })
              )}
              {renderExifRow(
                'Gyújtótávolság',
                metadata.focalLength,
                (value) => setMetadata({ ...metadata, focalLength: value }),
                !!metadata.showFocalLength,
                () => setMetadata({ ...metadata, showFocalLength: !metadata.showFocalLength })
              )}
              {renderExifRow(
                'Rekesz',
                metadata.aperture,
                (value) => setMetadata({ ...metadata, aperture: value }),
                !!metadata.showAperture,
                () => setMetadata({ ...metadata, showAperture: !metadata.showAperture })
              )}
              {renderExifRow(
                'Záridő',
                metadata.shutterSpeed,
                (value) => setMetadata({ ...metadata, shutterSpeed: value }),
                !!metadata.showShutterSpeed,
                () => setMetadata({ ...metadata, showShutterSpeed: !metadata.showShutterSpeed })
              )}
              {renderExifRow(
                'ISO',
                metadata.iso,
                (value) => setMetadata({ ...metadata, iso: Number(value) }),
                !!metadata.showIso,
                () => setMetadata({ ...metadata, showIso: !metadata.showIso }),
                'number'
              )}
            </div>
          </section>

          <button
            type="submit"
            disabled={isUploading}
            className="w-full rounded-sm bg-ink px-6 py-3 text-xs font-medium text-paper transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {isUploading ? 'Feltöltés...' : 'Közzététel a portfólióban'}
          </button>
        </div>
      </form>
    </div>
  );
};
