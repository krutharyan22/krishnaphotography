import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const images = [
  "/albums/singdha/DSC00414.JPG",
  "/albums/harish-wedding/AVP08083.JPG",
  "/albums/harish-haldi/GK404208.JPG",
  "/albums/harish-engagement/AVP00030.JPG",
  "/albums/singdha/DSC09410.JPG",
  "/albums/harish-wedding/AVP09125.JPG",
];

const FilmStrip = () => {
  const containerRef = useRef(null);
  
  // Page scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Transform scroll progress to horizontal movement
  // Moves from 0% to -30% (or more depending on length)
  const xRaw = useTransform(scrollYProgress, [0, 1], ["10%", "-50%"]);
  const x = useSpring(xRaw, { stiffness: 50, damping: 20 });

  return (
    <div ref={containerRef} className="w-full overflow-hidden py-10 md:py-16 bg-secondary select-none border-y border-white/5 cursor-grab active:cursor-grabbing">
      <div className="relative overflow-hidden">
        {/* Film Top Edge */}
        <div className="absolute top-0 left-0 w-full h-6 md:h-8 flex gap-3 md:gap-4 px-2 items-center z-10 bg-primary/40 backdrop-blur-sm">
            {Array.from({ length: 50 }).map((_, i) => (
                <div key={i} className="min-w-[15px] md:min-w-[20px] h-3 md:h-4 bg-white/5 rounded-sm border border-white/10" />
            ))}
        </div>

        {/* Film Strip Content */}
        <div className="flex bg-primary">
          <motion.div 
            style={{ x }}
            drag="x"
            dragConstraints={{ left: -1500, right: 500 }}
            className="flex gap-4 md:gap-8 py-10 md:py-14"
          >
            {[...images, ...images, ...images].map((src, i) => (
              <div key={i} className="min-w-[260px] md:min-w-[500px] aspect-[16/10] bg-secondary overflow-hidden relative group border border-white/5">
                <img 
                  src={src} 
                  alt={`Film frame ${i}`} 
                  className="w-full h-full object-cover grayscale opacity-60 transition-all duration-1000 group-hover:grayscale-0 group-hover:opacity-100 md:group-hover:scale-110" 
                  draggable="false"
                />
                <div className="absolute inset-0 bg-accent/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute top-2 left-2 md:top-4 md:left-4 text-[6px] md:text-[8px] tracking-widest text-white/20 uppercase font-mono">
                  KRP-400 / {i % 36 + 1}A
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Film Bottom Edge */}
        <div className="absolute bottom-0 left-0 w-full h-6 md:h-8 flex gap-3 md:gap-4 px-2 items-center z-10 bg-primary/40 backdrop-blur-sm">
            {Array.from({ length: 50 }).map((_, i) => (
                <div key={i} className="min-w-[15px] md:min-w-[20px] h-3 md:h-4 bg-white/5 rounded-sm border border-white/10" />
            ))}
        </div>
      </div>
    </div>
  );
};

export default FilmStrip;


