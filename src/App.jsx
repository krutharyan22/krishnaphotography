import React, { useState, useEffect } from 'react';
import CameraLoader from './components/CameraLoader';
import FilmStrip from './components/FilmStrip';
import AlbumCard from './components/AlbumCard';
import Gallery from './components/Gallery';
import { albums } from './data/albums';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, Twitter, Mail, ArrowRight } from 'lucide-react';

const App = () => {
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedAlbum, setSelectedAlbum] = useState(null);

  // Close gallery on escape key
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.keyCode === 27) setSelectedAlbum(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="bg-primary min-h-screen selection:bg-accent selection:text-primary overflow-x-hidden">
      <AnimatePresence mode="wait">
        {loading && <CameraLoader key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 1.5 }}
        className="relative"
      >
        <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-6 md:px-12 py-6 md:py-8 z-[60] mix-blend-difference">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-white text-xl md:text-2xl font-serif tracking-widest-plus uppercase cursor-pointer"
            onClick={() => { setCurrentPage('home'); setSelectedAlbum(null); }}
          >
            Krishna<span className="text-accent">.</span>
          </motion.div>
          
          <ul className="hidden md:flex gap-12 text-[10px] uppercase tracking-mega font-medium text-white">
            {['home', 'albums', 'portfolio', 'about', 'contact'].map((page) => (
              <li key={page}>
                <button 
                  onClick={() => {
                    setCurrentPage(page);
                    setSelectedAlbum(null);
                  }}
                  className={`hover:text-accent transition-colors relative group ${currentPage === page ? 'text-accent' : 'opacity-60'}`}
                >
                  {page}
                  <span className={`absolute -bottom-1 left-0 w-full h-px bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ${currentPage === page ? 'scale-x-100' : ''}`} />
                </button>
              </li>
            ))}
          </ul>
          
          <button 
            className="md:hidden text-white flex flex-col gap-1.5 items-end group"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
             <motion.div 
                animate={isMenuOpen ? { rotate: 45, y: 7, width: "24px" } : { rotate: 0, y: 0, width: "24px" }}
                className="h-px bg-white" 
             />
             <motion.div 
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-4 h-px bg-white" 
             />
             <motion.div 
                animate={isMenuOpen ? { rotate: -45, y: -7, width: "24px" } : { rotate: 0, y: 0, width: "16px" }}
                className="h-px bg-white" 
             />
          </button>
        </nav>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 z-50 bg-secondary flex flex-col items-center justify-center gap-8 md:hidden"
            >
              {['home', 'albums', 'portfolio', 'about', 'contact'].map((page) => (
                <button 
                  key={page}
                  onClick={() => {
                    setCurrentPage(page);
                    setSelectedAlbum(null);
                    setIsMenuOpen(false);
                  }}
                  className={`text-3xl font-serif lowercase tracking-widest ${currentPage === page ? 'text-accent' : 'text-text-muted'}`}
                >
                  {page}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {selectedAlbum ? (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <Gallery 
                photos={selectedAlbum.photos} 
                onClose={() => setSelectedAlbum(null)} 
              />
            </motion.div>
          ) : (
            <motion.div
              key={currentPage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              {currentPage === 'home' && (
                <div className="w-full">
                  <header className="h-[90vh] md:h-screen w-full relative flex items-center justify-center overflow-hidden bg-secondary">
                      <div className="absolute inset-0 z-0">
                          <motion.img 
                              initial={{ scale: 1.1 }}
                              animate={{ scale: 1 }}
                              transition={{ duration: 10, ease: "linear" }}
                              src="albums/harish-wedding/AVP08083.JPG" 
                              className="w-full h-full object-cover brightness-[0.4]" 
                              alt="Hero" 
                          />
                      </div>
                      <div className="relative z-10 text-center text-white px-4">
                          <motion.div
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.5, duration: 1 }}
                              className="flex items-center justify-center gap-3 md:gap-4 mb-4 md:mb-6"
                          >
                              <div className="h-px w-4 md:w-8 bg-accent" />
                              <p className="text-[8px] md:text-[10px] uppercase tracking-mega md:tracking-ultra">Photography & Storytelling</p>
                              <div className="h-px w-4 md:w-8 bg-accent" />
                          </motion.div>
                          <motion.h1 
                              initial={{ opacity: 0, y: 30 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.8, duration: 1.5 }}
                              className="text-5xl md:text-[10rem] font-serif font-light lowercase leading-tight mb-8"
                          >
                              Timeless <span className="italic">Frames</span>
                          </motion.h1>
                          <motion.button
                             initial={{ opacity: 0 }}
                             animate={{ opacity: 1 }}
                             transition={{ delay: 1.5 }}
                             onClick={() => setCurrentPage('albums')}
                             className="group flex items-center gap-4 mx-auto text-[9px] md:text-[10px] uppercase tracking-mega hover:text-accent transition-colors"
                          >
                            Explore Our Works <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                          </motion.button>
                      </div>
                      
                      <div className="absolute bottom-12 left-12 hidden md:flex items-center gap-6 text-white/30 text-[9px] uppercase tracking-widest">
                         <span className="text-accent">01</span>
                         <div className="w-12 h-px bg-white/10" />
                         <span>Capturing Life</span>
                      </div>
                      
                      <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/20">
                          <div className="w-px h-8 md:h-12 bg-gradient-to-b from-transparent to-white/20" />
                      </div>
                  </header>

                  <section className="py-20 md:py-40 bg-primary">
                      <div className="max-w-5xl mx-auto px-6 md:px-8 mb-24 md:mb-40">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
                              <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1 }}
                              >
                                  <p className="text-accent text-[9px] md:text-[10px] uppercase tracking-mega mb-4 md:mb-6">Our Philosophy</p>
                                  <h2 className="text-3xl md:text-6xl font-serif mb-6 md:mb-10 leading-tight">Preserving the soul of every moment.</h2>
                                  <p className="text-text-muted font-light leading-relaxed text-base md:text-lg mb-8">
                                      A photograph is more than an image; it's a pause button for life. We believe in catching moments that are fleeting yet true, creating timeless imagery that speaks directly to the soul.
                                  </p>
                                  <button className="text-[9px] md:text-[10px] uppercase tracking-widest border-b border-accent pb-2 text-accent">Learn more about us</button>
                              </motion.div>
                              <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1 }}
                                className="relative aspect-[4/5] overflow-hidden"
                              >
                                  <img 
                                    src="albums/singdha/DSC09410.JPG" 
                                    className="w-full h-full object-cover brightness-75"
                                    alt="Philosophy"
                                  />
                              </motion.div>
                          </div>
                      </div>
                      
                      <div className="mb-20">
                           <div className="px-6 md:px-12 flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-10 md:mb-12">
                              <div>
                                   <p className="text-accent text-[9px] md:text-[10px] uppercase tracking-mega mb-2">Portfolio Snippet</p>
                                   <h3 className="text-3xl md:text-4xl font-serif">The Cinematic Reel</h3>
                              </div>
                              <button 
                                onClick={() => setCurrentPage('albums')}
                                className="w-fit text-[9px] md:text-[10px] uppercase tracking-widest-plus border-b border-white/20 pb-1 hover:border-accent transition-colors"
                              >
                                View All Albums
                              </button>
                           </div>
                           <FilmStrip />
                      </div>
                  </section>
                </div>
              )}

              {currentPage === 'albums' && (
                <div className="pt-32 md:pt-40 pb-20 md:pb-32 px-6 md:px-12">
                   <div className="max-w-7xl mx-auto">
                      <div className="mb-16 md:mb-20">
                        <p className="text-accent text-[9px] md:text-[10px] uppercase tracking-ultra mb-4">Our Collections</p>
                        <h2 className="text-5xl md:text-8xl font-serif mb-6 md:mb-8">Visual Archives</h2>
                        <div className="h-px w-16 md:w-20 bg-accent mb-8 md:mb-10" />
                        <p className="text-text-muted max-w-xl text-base md:text-lg font-light italic leading-relaxed">
                           A curated selection of celebrations, emotions, and timeless stories captured through our lens.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                        {albums.map((album) => (
                          <AlbumCard 
                            key={album.id} 
                            album={album} 
                            onClick={() => setSelectedAlbum(album)}
                          />
                        ))}
                      </div>
                   </div>
                </div>
              )}

              {['portfolio', 'about', 'contact'].includes(currentPage) && (
                  <div className="pt-60 pb-32 px-6 md:px-12 min-h-[80vh] flex flex-col justify-center items-center text-center">
                      <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-accent text-[9px] md:text-[10px] uppercase tracking-ultra mb-6"
                      >
                        In Development
                      </motion.p>
                      <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-8xl font-serif mb-10"
                      >
                        {currentPage}
                      </motion.h2>
                      <div className="h-px w-16 md:w-20 bg-accent mb-10" />
                      <p className="text-text-muted max-w-md text-base md:text-lg italic">We are currently curating this collection. Please check back soon for our latest works.</p>
                  </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="py-16 md:py-20 px-6 md:px-12 bg-secondary border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 md:gap-20">
             <div className="max-w-xs">
                <div className="text-white text-xl font-serif tracking-widest-plus uppercase mb-6">Krishna<span className="text-accent">.</span></div>
                <p className="text-text-muted text-sm leading-relaxed mb-8">
                   Capturing the essence of life's most beautiful moments with a cinematic and artistic perspective.
                </p>
                <div className="flex gap-6">
                  <a href="#" className="text-text-muted hover:text-accent transition-colors"><Instagram size={20} /></a>
                  <a href="#" className="text-text-muted hover:text-accent transition-colors"><Twitter size={20} /></a>
                  <a href="#" className="text-text-muted hover:text-accent transition-colors"><Mail size={20} /></a>
                </div>
             </div>
             
             <div className="grid grid-cols-2 gap-12 md:gap-20 w-full md:w-auto">
                <div>
                   <h4 className="text-white text-[9px] md:text-[10px] uppercase tracking-widest mb-6 md:mb-8">Pages</h4>
                   <ul className="flex flex-col gap-3 md:gap-4 text-text-muted text-[9px] md:text-[10px] uppercase tracking-widest">
                      <li><button onClick={() => setCurrentPage('home')} className="hover:text-accent transition-colors">Home</button></li>
                      <li><button onClick={() => setCurrentPage('albums')} className="hover:text-accent transition-colors">Albums</button></li>
                      <li><button onClick={() => setCurrentPage('portfolio')} className="hover:text-accent transition-colors">Portfolio</button></li>
                   </ul>
                </div>
                <div>
                   <h4 className="text-white text-[9px] md:text-[10px] uppercase tracking-widest mb-6 md:mb-8">Business</h4>
                   <ul className="flex flex-col gap-3 md:gap-4 text-text-muted text-[9px] md:text-[10px] uppercase tracking-widest">
                      <li><a href="#" className="hover:text-accent transition-colors">Services</a></li>
                      <li><a href="#" className="hover:text-accent transition-colors">About</a></li>
                      <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
                   </ul>
                </div>
             </div>
          </div>
          
          <div className="max-w-7xl mx-auto mt-16 md:mt-20 pt-8 md:pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[8px] md:text-[9px] uppercase tracking-widest text-text-muted text-center md:text-left">
               &copy; 2024 Krishna Photography. All rights reserved.
            </p>
            <p className="text-[8px] md:text-[9px] uppercase tracking-widest text-text-muted">
               Crafted with <span className="text-accent">passion</span>
            </p>
          </div>
        </footer>
      </motion.div>
    </div>
  );
};

export default App;

