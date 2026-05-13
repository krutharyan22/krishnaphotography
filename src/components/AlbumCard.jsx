import React from 'react';
import { motion } from 'framer-motion';

const AlbumCard = ({ album, onClick }) => {
  return (
    <motion.div 
      onClick={onClick}
      className="group cursor-pointer relative aspect-[3/4] overflow-hidden bg-secondary"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <motion.img 
        src={album.cover} 
        alt={album.title}
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-[0.7] group-hover:brightness-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
      
      <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-[10px] uppercase tracking-widest-plus text-accent mb-2">{album.photos.length} Photos</p>
        <h3 className="text-2xl font-serif text-white mb-2">{album.title}</h3>
        <p className="text-sm text-text-muted opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-2">
          {album.description}
        </p>
      </div>

      <div className="absolute top-8 right-8 overflow-hidden">
        <div className="w-px h-12 bg-white/40 -translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
      </div>
    </motion.div>
  );
};

export default AlbumCard;
