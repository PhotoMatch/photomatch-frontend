import React, { useState } from 'react';
import { Shield, Check, X, Tag, Plus, Trash2, Eye } from 'lucide-react';
import { mockCategories, mockPhotos } from '../../data/mockData';
import type { Category, Photo } from '../../types';

export const AdminDashboard: React.FC = () => {
  const [photos, setPhotos] = useState<Photo[]>(mockPhotos);
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  const handleApprove = (photoId: string) => {
    setPhotos(photos.map((p) => (p.id === photoId ? { ...p, status: 'APPROVED' } : p)));
  };

  const handleReject = (photoId: string) => {
    setPhotos(photos.map((p) => (p.id === photoId ? { ...p, status: 'REJECTED' } : p)));
  };

  const addCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const newCategory: Category = {
      id: Date.now().toString(),
      name: newCatName.trim(),
      slug: newCatName.toLowerCase().replace(/\s+/g, '-'),
      description: newCatDesc.trim(),
    };
    setCategories([...categories, newCategory]);
    setNewCatName('');
    setNewCatDesc('');
  };

  const removeCategory = (id: string) => {
    setCategories(categories.filter((c) => c.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Fejléc */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200 dark:border-white/[0.08] text-xs text-neutral-700 dark:text-neutral-300 font-medium mb-3 shadow-xs">
          <Shield className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
          <span>Rendszerfelügyelet & Moderáció</span>
        </div>
        <h1 className="text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
          Adminisztrátori Panel
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm mt-1">
          Képek moderációja, kategóriák karbantartása és rendszerfelügyelet.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Bal oldal: Képek Moderációja */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Eye className="w-4 h-4 text-rose-500 dark:text-rose-400" />
              Feltöltött képek felülvizsgálata ({photos.length})
            </h2>
          </div>

          <div className="space-y-4">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="p-5 rounded-xl bg-white dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.07] hover:border-neutral-300 dark:hover:border-white/[0.12] transition-all flex flex-col sm:flex-row items-center gap-5 shadow-xs"
              >
                <img
                  src={photo.thumbnailUrl}
                  alt={photo.title}
                  className="w-full sm:w-36 h-28 object-cover rounded-lg"
                />

                <div className="flex-1 space-y-1.5 w-full">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-neutral-900 dark:text-white text-sm">{photo.title}</h3>
                    <span
                      className={`text-[10px] px-2.5 py-0.5 rounded-md font-bold ${
                        photo.status === 'APPROVED'
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30'
                          : photo.status === 'REJECTED'
                          ? 'bg-rose-500/15 text-rose-700 dark:text-rose-400 border border-rose-500/30'
                          : 'bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      {photo.status === 'APPROVED' ? 'Jóváhagyva' : photo.status === 'REJECTED' ? 'Elutasítva' : 'Függőben'}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-1">{photo.description || 'Nincs leírás'}</p>

                  <div className="text-[11px] text-neutral-500 dark:text-neutral-400 flex items-center gap-2.5 pt-1">
                    <span>Fotós: <strong className="text-neutral-800 dark:text-neutral-200">{photo.photographer?.name}</strong></span>
                    <span>•</span>
                    <span className="font-mono text-rose-600 dark:text-rose-400">
                      {photo.metadata?.cameraModel} ({photo.metadata?.aperture})
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col gap-2 shrink-0 w-full sm:w-auto">
                  <button
                    onClick={() => handleApprove(photo.id)}
                    className="flex-1 sm:flex-none px-3.5 py-1.5 rounded-lg bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" /> Jóváhagyás
                  </button>
                  <button
                    onClick={() => handleReject(photo.id)}
                    className="flex-1 sm:flex-none px-3.5 py-1.5 rounded-lg bg-neutral-100 dark:bg-white/[0.06] hover:bg-neutral-200 dark:hover:bg-white/[0.1] text-rose-600 dark:text-rose-400 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors border border-neutral-200 dark:border-transparent"
                  >
                    <X className="w-3.5 h-3.5" /> Elutasítás
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Jobb oldal: Kategóriák kezelése */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-xl bg-white dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.07] shadow-xs">
            <h2 className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-2">
              <Tag className="w-4 h-4 text-rose-500 dark:text-rose-400" />
              Kategóriák kezelése
            </h2>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-6">
              Rendszerezd a munkákat tematikus kategóriák szerint.
            </p>

            {/* Új kategória form */}
            <form onSubmit={addCategory} className="space-y-3 mb-6 pb-6 border-b border-neutral-200 dark:border-white/[0.08]">
              <div>
                <label className="block text-[11px] text-neutral-700 dark:text-neutral-400 mb-1 font-medium">Kategória neve</label>
                <input
                  type="text"
                  required
                  placeholder="pl. Divat & Editorial"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="w-full bg-neutral-50 dark:bg-white/[0.05] border border-neutral-300 dark:border-white/[0.1] rounded-lg px-3.5 py-2 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-neutral-700 dark:text-neutral-400 mb-1 font-medium">Rövid leírás</label>
                <input
                  type="text"
                  placeholder="pl. Ruhakollekciók és magazinok"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  className="w-full bg-neutral-50 dark:bg-white/[0.05] border border-neutral-300 dark:border-white/[0.1] rounded-lg px-3.5 py-2 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" /> Új kategória hozzáadása
              </button>
            </form>

            {/* Kategóriák listája */}
            <div className="space-y-2">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.03] border border-neutral-200 dark:border-white/[0.05] text-xs"
                >
                  <div>
                    <div className="font-semibold text-neutral-900 dark:text-white">{cat.name}</div>
                    <div className="text-[10px] text-neutral-400 dark:text-neutral-500">{cat.slug}</div>
                  </div>
                  <button
                    onClick={() => removeCategory(cat.id)}
                    className="text-neutral-400 hover:text-rose-500 transition-colors p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
