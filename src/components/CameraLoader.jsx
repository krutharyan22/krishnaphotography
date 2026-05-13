import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera } from "lucide-react";

const CameraLoader = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isFlashActive, setIsFlashActive] = useState(false);

  useEffect(() => {
    const sequence = async () => {
      await new Promise((r) => setTimeout(r, 1000));
      
      setIsFlashActive(true);
      setTimeout(() => setIsFlashActive(false), 150);
      
      await new Promise((r) => setTimeout(r, 400));
      setIsVisible(false);
      setTimeout(onComplete, 800);
    };

    sequence();
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-primary"
        >
          {/* Main Flash */}
          <AnimatePresence>
            {isFlashActive && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.1 }}
                className="fixed inset-0 z-[2001] bg-white"
              />
            )}
          </AnimatePresence>

          {/* Camera Icon */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ 
              scale: isFlashActive ? 1.1 : 1, 
              opacity: 1 
              // Removed x and y to keep it centered
            }}
            transition={{ 
              scale: { type: "spring", stiffness: 300, damping: 15 },
              opacity: { duration: 0.5 }
            }}
            className="relative"
          >
            <div className="p-8 rounded-full border border-white/10 bg-secondary shadow-2xl">
                <Camera size={64} strokeWidth={1} className="text-accent" />
            </div>
            
            {/* Shutter sound simulation (Visual) */}
            <motion.div 
               animate={isFlashActive ? { scale: [1, 2, 1], opacity: [0, 0.8, 0] } : {}}
               className="absolute inset-0 rounded-full border-4 border-accent"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CameraLoader;

