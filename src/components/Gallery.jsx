import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = ({ photos, onClose }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const nextPhoto = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <div className="min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-32">
        <div className="flex justify-between items-center mb-10 md:mb-16">
          <button 
            onClick={onClose}
            className="flex items-center gap-2 md:gap-4 text-[9px] md:text-[10px] uppercase tracking-widest-plus text-text-muted hover:text-white transition-colors"
          >
            <ChevronLeft size={14} /> Back to Albums
          </button>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-8 space-y-4 md:space-y-8">
          {photos.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="relative group cursor-zoom-in overflow-hidden bg-secondary rounded-sm"
              onClick={() => setSelectedIndex(index)}
            >
              <img 
                src={src} 
                alt={`Photo ${index}`} 
                className="w-full h-auto object-cover transition-transform duration-700 md:group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/98 flex items-center justify-center p-4"
            onClick={() => setSelectedIndex(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors z-10"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={24} className="md:w-8 md:h-8" />
            </button>

            <button 
              className="absolute left-4 md:left-8 text-white/40 hover:text-white transition-colors"
              onClick={prevPhoto}
            >
              <ChevronLeft size={32} className="md:w-12 md:h-12" />
            </button>

            <motion.img
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              src={photos[selectedIndex]}
              alt="Full view"
              className="max-w-full max-h-[80vh] md:max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <button 
              className="absolute right-4 md:right-8 text-white/40 hover:text-white transition-colors"
              onClick={nextPhoto}
            >
              <ChevronRight size={32} className="md:w-12 md:h-12" />
            </button>

            <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 text-[9px] md:text-[10px] uppercase tracking-widest text-white/40">
              {selectedIndex + 1} / {photos.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>

  );
};

export default Gallery;
