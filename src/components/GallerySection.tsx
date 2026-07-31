import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Image as ImageIcon, 
  Maximize2, 
  X, 
  Calendar, 
  Sparkles,
  Layers
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/initialData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Media' },
    { id: 'physics', label: 'Physics Sessions' },
    { id: 'math', label: 'Math Derivations' },
    { id: 'experiments', label: 'Lab Demos' },
    { id: 'classroom', label: 'Study Setup' },
    { id: 'celebration', label: 'Board Toppers' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-extrabold uppercase tracking-widest"
          >
            <ImageIcon className="w-3.5 h-3.5 text-blue-600" />
            <span>Interactive Media Gallery</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase">
            Learning in Action <span className="text-blue-500">Across Kathmandu</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Real photos from 1-on-1 tuition sessions, practical optics and chemistry lab demonstrations, handwritten derivations, and topper celebrations.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-[11px] font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 hover:border-sky-500/50 shadow-xl cursor-pointer"
                onClick={() => setActiveLightbox(item)}
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Zoom Overlay Icon */}
                  <div className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-900/80 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100">
                    <Maximize2 className="w-4 h-4 text-sky-400" />
                  </div>

                  {/* Bottom Caption Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-600/80 text-white inline-block">
                      {item.category}
                    </span>
                    <h4 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-300 line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeLightbox && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
              onClick={() => setActiveLightbox(null)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setActiveLightbox(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-200 hover:text-white z-10 cursor-pointer border border-slate-700"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="max-h-[70vh] overflow-hidden bg-slate-950 flex items-center justify-center">
                  <img
                    src={activeLightbox.imageUrl}
                    alt={activeLightbox.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[70vh] w-auto object-contain"
                  />
                </div>

                <div className="p-6 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">{activeLightbox.title}</h3>
                    <span className="text-xs text-sky-400 font-medium flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 inline" />
                      <span>{activeLightbox.date}</span>
                    </span>
                  </div>
                  <p className="text-sm text-slate-300">{activeLightbox.caption}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
