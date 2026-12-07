import React, { useState } from 'react';
import { Camera, Upload, Check, Eye, EyeOff, Image as ImageIcon, Sparkles } from 'lucide-react';
import { mockCategories } from '../../data/mockData';
import type { PhotoMetadata } from '../../types';

export const PhotoUploadPage: React.FC = () => {
  const [, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['1']);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Képfeltöltéskor a rendszer által kinyert EXIF metaadatok állapota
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
    }, 1200);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Fejléc */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200 dark:border-white/[0.08] text-xs text-neutral-700 dark:text-neutral-300 font-medium mb-3 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
          <span>Automatikus EXIF kinyerés és adatvédelem</span>
        </div>
        <h1 className="text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
          Új fotó feltöltése
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm mt-1 max-w-2xl">
          Töltsd fel alkotásaidat tömörítés nélkül. A rendszer kiolvassa a kamera és objektív paramétereit, te pedig képenként eldöntheted, mit publikálsz.
        </p>
      </div>

      {uploadSuccess && (
        <div className="mb-8 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 flex items-center justify-between animate-fade-in shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center font-bold">✓</div>
            <div>
              <div className="font-semibold text-xs sm:text-sm text-neutral-900 dark:text-white">A fotó sikeresen feltöltve a portfóliódba!</div>
              <div className="text-[11px] text-neutral-600 dark:text-neutral-400">Az adminisztrátori ellenőrzést követően azonnal megjelenik a felfedezőben.</div>
            </div>
          </div>
          <button
            onClick={() => {
              setSelectedFile(null);
              setPreviewUrl(null);
              setTitle('');
              setDescription('');
              setUploadSuccess(false);
            }}
            className="text-xs px-3.5 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-xs"
          >
            Újabb kép
          </button>
        </div>
      )}

      <form onSubmit={handleUpload} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Bal oszlop: Képválasztó Dropzone & Előnézet */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border-2 border-dashed border-neutral-300 dark:border-white/[0.12] hover:border-neutral-400 dark:hover:border-white/[0.3] transition-colors p-6 text-center bg-white dark:bg-white/[0.02] flex flex-col items-center justify-center min-h-[360px] relative overflow-hidden group shadow-xs">
            {previewUrl ? (
              <div className="relative w-full h-full flex flex-col items-center">
                <img
                  src={previewUrl}
                  alt="Előnézet"
                  className="rounded-lg max-h-[300px] w-auto object-contain shadow-md"
                />
                <label className="mt-4 inline-flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 font-semibold hover:underline cursor-pointer">
                  <ImageIcon className="w-3.5 h-3.5" />
                  Másik fotó kiválasztása
                  <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                </label>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center justify-center p-6 w-full h-full">
                <div className="w-14 h-14 rounded-xl bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200 dark:border-white/[0.1] text-neutral-800 dark:text-white flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-xs">
                  <Upload className="w-6 h-6" />
                </div>
                <div className="text-sm font-semibold text-neutral-900 dark:text-white">Húzd ide a fotót, vagy tallózz</div>
                <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1">Nagyfelbontású JPG, PNG, WEBP (Max. 50MB)</div>
                <div className="mt-4 px-4 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-black text-xs font-bold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-sm">
                  Fájl kiválasztása
                </div>
                <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              </label>
            )}
          </div>

          {/* Kategóriák választó */}
          <div className="p-6 rounded-xl bg-white dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.07] shadow-xs">
            <label className="block text-xs font-bold text-neutral-900 dark:text-white uppercase tracking-wider mb-3">
              Kategóriák hozzárendelése
            </label>
            <div className="flex flex-wrap gap-2">
              {mockCategories.map((c) => {
                const active = selectedCategories.includes(c.id);
                return (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => toggleCategory(c.id)}
                    className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                      active
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold border-neutral-900 dark:border-white shadow-xs'
                        : 'bg-neutral-50 dark:bg-white/[0.04] text-neutral-700 dark:text-neutral-400 border-neutral-200 dark:border-white/[0.08] hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/[0.08]'
                    }`}
                  >
                    {c.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Jobb oszlop: Képadatok és EXIF Láthatóság beállítások */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-xl bg-white dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.07] space-y-4 shadow-xs">
            <h2 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider">Fotó adatai</h2>
            
            <div>
              <label className="block text-xs text-neutral-700 dark:text-neutral-400 mb-1.5 font-medium">Fotó címe</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="pl. Aranyóra a Balaton partján"
                className="w-full bg-neutral-50 dark:bg-white/[0.05] border border-neutral-300 dark:border-white/[0.1] rounded-lg px-4 py-2.5 text-neutral-900 dark:text-white focus:outline-none focus:border-rose-500 text-xs sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs text-neutral-700 dark:text-neutral-400 mb-1.5 font-medium">Leírás & Háttértörténet</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Pár mondat a felvétel helyszínéről, koncepciójáról vagy a felhasznált fényekről..."
                className="w-full bg-neutral-50 dark:bg-white/[0.05] border border-neutral-300 dark:border-white/[0.1] rounded-lg px-4 py-2.5 text-neutral-900 dark:text-white focus:outline-none focus:border-rose-500 text-xs sm:text-sm"
              />
            </div>
          </div>

          {/* EXIF Panel & Láthatósági kapcsolók */}
          <div className="p-6 rounded-xl bg-white dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.07] shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-bold text-neutral-900 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                  <Camera className="w-4 h-4 text-rose-500 dark:text-rose-400" />
                  Kiolvasott EXIF Paraméterek
                </h2>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                  Koppints a szem ikonra, ha egy értéket el szeretnél rejteni a nyilvánosság elől.
                </p>
              </div>
              <span className="text-[10px] px-2.5 py-1 rounded-md bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 font-semibold">
                Auto-EXIF
              </span>
            </div>

            <div className="space-y-3 pt-2">
              {/* Kamera váz */}
              <div className="p-3.5 rounded-lg bg-neutral-50 dark:bg-white/[0.04] border border-neutral-200 dark:border-white/[0.06] flex items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="text-[10px] text-neutral-500 dark:text-neutral-400">Kamera váz</div>
                  <input
                    type="text"
                    value={metadata.cameraModel}
                    onChange={(e) => setMetadata({ ...metadata, cameraModel: e.target.value })}
                    className="bg-transparent text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white w-full focus:outline-none mt-0.5"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setMetadata({ ...metadata, showCamera: !metadata.showCamera })}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    metadata.showCamera
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-xs'
                      : 'bg-neutral-200 dark:bg-white/[0.06] text-neutral-600 dark:text-neutral-400 border border-neutral-300 dark:border-white/[0.08]'
                  }`}
                >
                  {metadata.showCamera ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  {metadata.showCamera ? 'Látható' : 'Rejtve'}
                </button>
              </div>

              {/* Objektív */}
              <div className="p-3.5 rounded-lg bg-neutral-50 dark:bg-white/[0.04] border border-neutral-200 dark:border-white/[0.06] flex items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="text-[10px] text-neutral-500 dark:text-neutral-400">Objektív típusa</div>
                  <input
                    type="text"
                    value={metadata.lensModel}
                    onChange={(e) => setMetadata({ ...metadata, lensModel: e.target.value })}
                    className="bg-transparent text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white w-full focus:outline-none mt-0.5"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setMetadata({ ...metadata, showLens: !metadata.showLens })}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    metadata.showLens
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-xs'
                      : 'bg-neutral-200 dark:bg-white/[0.06] text-neutral-600 dark:text-neutral-400 border border-neutral-300 dark:border-white/[0.08]'
                  }`}
                >
                  {metadata.showLens ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  {metadata.showLens ? 'Látható' : 'Rejtve'}
                </button>
              </div>

              {/* Rekesz & Záridő rács */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.04] border border-neutral-200 dark:border-white/[0.06] flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-neutral-500 dark:text-neutral-400">Rekeszérték</div>
                    <input
                      type="text"
                      value={metadata.aperture}
                      onChange={(e) => setMetadata({ ...metadata, aperture: e.target.value })}
                      className="bg-transparent text-xs font-mono font-bold text-rose-600 dark:text-rose-400 w-24 focus:outline-none mt-0.5"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setMetadata({ ...metadata, showAperture: !metadata.showAperture })}
                    className={`p-1.5 rounded-md text-xs transition-colors ${
                      metadata.showAperture 
                        ? 'text-neutral-900 bg-neutral-200 dark:text-white dark:bg-white/[0.12]' 
                        : 'text-neutral-400 bg-neutral-100 dark:text-neutral-500 dark:bg-white/[0.04]'
                    }`}
                  >
                    {metadata.showAperture ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.04] border border-neutral-200 dark:border-white/[0.06] flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-neutral-500 dark:text-neutral-400">Záridő</div>
                    <input
                      type="text"
                      value={metadata.shutterSpeed}
                      onChange={(e) => setMetadata({ ...metadata, shutterSpeed: e.target.value })}
                      className="bg-transparent text-xs font-mono font-bold text-rose-600 dark:text-rose-400 w-24 focus:outline-none mt-0.5"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setMetadata({ ...metadata, showShutterSpeed: !metadata.showShutterSpeed })}
                    className={`p-1.5 rounded-md text-xs transition-colors ${
                      metadata.showShutterSpeed 
                        ? 'text-neutral-900 bg-neutral-200 dark:text-white dark:bg-white/[0.12]' 
                        : 'text-neutral-400 bg-neutral-100 dark:text-neutral-500 dark:bg-white/[0.04]'
                    }`}
                  >
                    {metadata.showShutterSpeed ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.04] border border-neutral-200 dark:border-white/[0.06] flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-neutral-500 dark:text-neutral-400">ISO Érzékenység</div>
                    <input
                      type="number"
                      value={metadata.iso}
                      onChange={(e) => setMetadata({ ...metadata, iso: Number(e.target.value) })}
                      className="bg-transparent text-xs font-mono font-bold text-neutral-900 dark:text-neutral-200 w-24 focus:outline-none mt-0.5"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setMetadata({ ...metadata, showIso: !metadata.showIso })}
                    className={`p-1.5 rounded-md text-xs transition-colors ${
                      metadata.showIso 
                        ? 'text-neutral-900 bg-neutral-200 dark:text-white dark:bg-white/[0.12]' 
                        : 'text-neutral-400 bg-neutral-100 dark:text-neutral-500 dark:bg-white/[0.04]'
                    }`}
                  >
                    {metadata.showIso ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.04] border border-neutral-200 dark:border-white/[0.06] flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-neutral-500 dark:text-neutral-400">Gyújtótávolság</div>
                    <input
                      type="text"
                      value={metadata.focalLength}
                      onChange={(e) => setMetadata({ ...metadata, focalLength: e.target.value })}
                      className="bg-transparent text-xs font-medium text-neutral-900 dark:text-neutral-200 w-24 focus:outline-none mt-0.5"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setMetadata({ ...metadata, showFocalLength: !metadata.showFocalLength })}
                    className={`p-1.5 rounded-md text-xs transition-colors ${
                      metadata.showFocalLength 
                        ? 'text-neutral-900 bg-neutral-200 dark:text-white dark:bg-white/[0.12]' 
                        : 'text-neutral-400 bg-neutral-100 dark:text-neutral-500 dark:bg-white/[0.04]'
                    }`}
                  >
                    {metadata.showFocalLength ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mentés gomb */}
          <button
            type="submit"
            disabled={isUploading}
            className="w-full py-3 px-6 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-extrabold text-xs flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 transition-all active:scale-98"
          >
            {isUploading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">⏳</span> EXIF elemzés és feltöltés...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 stroke-[3]" /> Fotó közzététele a portfólióban
              </span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
