import React, { useState } from 'react';
import { 
  Camera, Plus, Trash2, Eye, MessageSquare, Star, 
  MapPin, CheckCircle2, Sliders, Layers, Sparkles 
} from 'lucide-react';
import { mockPhotographers, mockPhotos } from '../../data/mockData';
import { Link } from 'react-router-dom';

export const PhotographerDashboard: React.FC = () => {
  const photographer = mockPhotographers[0]; // Kovács Péter
  const [cameras, setCameras] = useState<string[]>(photographer.cameras || []);
  const [lenses, setLenses] = useState<string[]>(photographer.lenses || []);
  const [newCamera, setNewCamera] = useState('');
  const [newLens, setNewLens] = useState('');
  const [activeTab, setActiveTab] = useState<'photos' | 'gear' | 'insights'>('photos');

  const photographerPhotos = mockPhotos.filter((p) => p.photographerId === photographer.id);

  const addCamera = () => {
    if (newCamera.trim()) {
      setCameras([...cameras, newCamera.trim()]);
      setNewCamera('');
    }
  };

  const removeCamera = (index: number) => {
    setCameras(cameras.filter((_, i) => i !== index));
  };

  const addLens = () => {
    if (newLens.trim()) {
      setLenses([...lenses, newLens.trim()]);
      setNewLens('');
    }
  };

  const removeLens = (index: number) => {
    setLenses(lenses.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Profil Fejléc */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 pb-10 border-b border-neutral-200 dark:border-white/[0.08]">
        
        {/* Nagyobb profilkép story szivárvány kerettel */}
        <div className="relative shrink-0">
          <div className="w-28 h-28 sm:w-32 sm:h-32 p-[3px] rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 shadow-lg">
            <img
              src={photographer.avatarUrl}
              alt={photographer.name}
              className="w-full h-full rounded-full object-cover border-4 border-white dark:border-[#0c0d12]"
            />
          </div>
          <div className="absolute bottom-1 right-1 p-1.5 rounded-full bg-white dark:bg-neutral-900 text-black dark:text-white shadow-md border border-neutral-200 dark:border-white/10" title="Hitelesített fotós">
            <CheckCircle2 className="w-4 h-4 text-rose-500 fill-rose-500" />
          </div>
        </div>

        {/* Profil adatok & Statisztikák */}
        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h1 className="text-2xl font-extrabold text-neutral-900 dark:text-white tracking-tight">{photographer.name}</h1>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                  Pro Fotós
                </span>
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 flex items-center justify-center sm:justify-start gap-1">
                <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                <span>{photographer.location}</span>
                <span className="text-neutral-400 dark:text-neutral-600">•</span>
                <span>{photographer.email}</span>
              </div>
            </div>

            {/* Felső Akciógombok - Enyhén lekerekített modern gombok */}
            <div className="flex items-center justify-center gap-2">
              <Link
                to="/photographer/upload"
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                Új fotó feltöltése
              </Link>
              <Link
                to="/photographer/inquiries"
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-neutral-100 hover:bg-neutral-200 text-neutral-800 border border-neutral-200 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/[0.12] dark:border-transparent transition-colors"
              >
                Ajánlatok
              </Link>
            </div>
          </div>

          {/* Metrikák sor */}
          <div className="flex items-center justify-center sm:justify-start gap-6 sm:gap-8 my-5 text-xs">
            <div>
              <span className="font-extrabold text-neutral-900 dark:text-white text-sm">{photographerPhotos.length}</span>{' '}
              <span className="text-neutral-500 dark:text-neutral-400">fotó</span>
            </div>
            <div>
              <span className="font-extrabold text-neutral-900 dark:text-white text-sm">★ {photographer.rating}</span>{' '}
              <span className="text-neutral-500 dark:text-neutral-400">({photographer.reviewCount} vélemény)</span>
            </div>
            <div>
              <span className="font-extrabold text-neutral-900 dark:text-white text-sm">1,842</span>{' '}
              <span className="text-neutral-500 dark:text-neutral-400">megtekintés</span>
            </div>
            <div>
              <span className="font-extrabold text-neutral-900 dark:text-white text-sm">{cameras.length + lenses.length}</span>{' '}
              <span className="text-neutral-500 dark:text-neutral-400">felszerelés</span>
            </div>
          </div>

          <p className="text-xs text-neutral-600 dark:text-neutral-300 max-w-xl leading-relaxed">
            {photographer.bio}
          </p>
        </div>
      </div>

      {/* Profil Fülek */}
      <div className="flex items-center justify-center gap-8 border-b border-neutral-200 dark:border-white/[0.08] text-xs font-semibold tracking-wider uppercase text-neutral-500 dark:text-neutral-400">
        <button
          onClick={() => setActiveTab('photos')}
          className={`py-4 flex items-center gap-2 transition-all relative ${
            activeTab === 'photos'
              ? 'text-neutral-900 dark:text-white border-b-2 border-neutral-900 dark:border-white -mb-[1px]'
              : 'hover:text-neutral-900 dark:hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          Portfólió fotók ({photographerPhotos.length})
        </button>

        <button
          onClick={() => setActiveTab('gear')}
          className={`py-4 flex items-center gap-2 transition-all relative ${
            activeTab === 'gear'
              ? 'text-neutral-900 dark:text-white border-b-2 border-neutral-900 dark:border-white -mb-[1px]'
              : 'hover:text-neutral-900 dark:hover:text-white'
          }`}
        >
          <Sliders className="w-4 h-4" />
          Felszerelés ({cameras.length + lenses.length})
        </button>

        <button
          onClick={() => setActiveTab('insights')}
          className={`py-4 flex items-center gap-2 transition-all relative ${
            activeTab === 'insights'
              ? 'text-neutral-900 dark:text-white border-b-2 border-neutral-900 dark:border-white -mb-[1px]'
              : 'hover:text-neutral-900 dark:hover:text-white'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Statisztika
        </button>
      </div>

      {/* FÜL TARTALMAK */}
      
      {/* 1. Portfólió fotók */}
      {activeTab === 'photos' && (
        <div className="pt-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {photographerPhotos.map((photo) => (
              <div
                key={photo.id}
                className="group relative aspect-square rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/[0.08] cursor-pointer shadow-xs"
              >
                <img
                  src={photo.thumbnailUrl}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div className="absolute top-2.5 right-2.5">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/90 text-white dark:text-black backdrop-blur-md shadow-xs">
                    {photo.status === 'APPROVED' ? 'Jóváhagyva' : 'Moderálás alatt'}
                  </span>
                </div>

                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4 text-white">
                  <div className="font-semibold text-xs leading-snug">{photo.title}</div>
                  <div className="text-[10px] text-neutral-300 font-mono mt-1">
                    {photo.metadata?.aperture} • {photo.metadata?.shutterSpeed} • ISO {photo.metadata?.iso}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Felszereléskezelő */}
      {activeTab === 'gear' && (
        <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Kamera vázak */}
          <div className="p-6 rounded-xl bg-white dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.07] shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                <Camera className="w-4 h-4 text-rose-500 dark:text-rose-400" />
                Kamera vázak ({cameras.length})
              </h3>
            </div>

            <div className="space-y-2 mb-4">
              {cameras.map((cam, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.04] border border-neutral-200 dark:border-white/[0.05] text-xs"
                >
                  <span className="text-neutral-800 dark:text-neutral-200 font-medium">{cam}</span>
                  <button
                    onClick={() => removeCamera(idx)}
                    className="text-neutral-400 hover:text-rose-500 transition-colors p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Új váz hozzáadása..."
                value={newCamera}
                onChange={(e) => setNewCamera(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addCamera()}
                className="flex-1 bg-neutral-50 dark:bg-white/[0.05] border border-neutral-300 dark:border-white/[0.1] rounded-lg px-3.5 py-2 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-rose-500"
              />
              <button
                onClick={addCamera}
                className="px-3.5 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-black text-xs font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-xs"
              >
                Hozzáadás
              </button>
            </div>
          </div>

          {/* Objektívek */}
          <div className="p-6 rounded-xl bg-white dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.07] shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-rose-500 dark:text-rose-400" />
                Objektívek ({lenses.length})
              </h3>
            </div>

            <div className="space-y-2 mb-4">
              {lenses.map((lens, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.04] border border-neutral-200 dark:border-white/[0.05] text-xs"
                >
                  <span className="text-neutral-800 dark:text-neutral-200 font-medium">{lens}</span>
                  <button
                    onClick={() => removeLens(idx)}
                    className="text-neutral-400 hover:text-rose-500 transition-colors p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Új objektív hozzáadása..."
                value={newLens}
                onChange={(e) => setNewLens(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addLens()}
                className="flex-1 bg-neutral-50 dark:bg-white/[0.05] border border-neutral-300 dark:border-white/[0.1] rounded-lg px-3.5 py-2 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-rose-500"
              />
              <button
                onClick={addLens}
                className="px-3.5 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-black text-xs font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-xs"
              >
                Hozzáadás
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Statisztikák */}
      {activeTab === 'insights' && (
        <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="p-6 rounded-xl bg-white dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.07] shadow-xs">
            <div className="text-neutral-500 dark:text-neutral-400 text-xs flex items-center gap-2">
              <Eye className="w-4 h-4 text-rose-500 dark:text-rose-400" />
              Megtekintések az elmúlt 30 napban
            </div>
            <div className="text-3xl font-extrabold text-neutral-900 dark:text-white mt-3">1,842</div>
            <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 font-medium">↑ +14.2% az előző időszakhoz képest</div>
          </div>

          <div className="p-6 rounded-xl bg-white dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.07] shadow-xs">
            <div className="text-neutral-500 dark:text-neutral-400 text-xs flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-amber-500 dark:text-amber-400" />
              Beérkezett árajánlatkérések
            </div>
            <div className="text-3xl font-extrabold text-neutral-900 dark:text-white mt-3">3 db</div>
            <div className="text-xs text-amber-600 dark:text-amber-400 mt-1 font-medium">Átlagos válaszidő: 2 óra</div>
          </div>

          <div className="p-6 rounded-xl bg-white dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.07] shadow-xs">
            <div className="text-neutral-500 dark:text-neutral-400 text-xs flex items-center gap-2">
              <Star className="w-4 h-4 text-purple-500 dark:text-purple-400" />
              Megrendelői Elégedettség
            </div>
            <div className="text-3xl font-extrabold text-neutral-900 dark:text-white mt-3">{photographer.rating} ★</div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 font-medium">{photographer.reviewCount} valós vélemény alapján</div>
          </div>
        </div>
      )}

    </div>
  );
};
