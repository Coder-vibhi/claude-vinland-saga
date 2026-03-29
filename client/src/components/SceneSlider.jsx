import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

const scenes = [
  {
    id: 1,
    title: 'The Departure',
    subtitle: 'Chapter I',
    description: 'From the frozen shores of the North, warriors set sail into the unknown — driven by honor, bound by fate.',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920&q=80',
    color: '#1a3a4a',
    stat: { value: '793 AD', label: 'The Viking Age Begins' },
  },
  {
    id: 2,
    title: 'Storm & Sea',
    subtitle: 'Chapter II',
    description: 'The Atlantic roars with fury. Only the brave dare cross its black waters, where waves tower like mountains.',
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1920&q=80',
    color: '#0f2a3a',
    stat: { value: '3,000 mi', label: 'Across the North Atlantic' },
  },
  {
    id: 3,
    title: 'New World',
    subtitle: 'Chapter III',
    description: 'Beyond the horizon lies a land of green fields and endless forests — Vinland, the promised shore.',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80',
    color: '#1a2a1a',
    stat: { value: '1000 AD', label: 'Discovery of Vinland' },
  },
  {
    id: 4,
    title: 'The Battle',
    subtitle: 'Chapter IV',
    description: 'Steel clashes against steel. In the mist of war, legends are forged and the weak are forgotten.',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=1920&q=80',
    color: '#2a1a1a',
    stat: { value: '∞', label: 'Stories of Valor' },
  },
];

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? '100%' : '-100%',
    scale: 0.9,
    opacity: 0,
  }),
  center: {
    x: 0,
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.9,
      ease: [0.25, 1, 0.5, 1],
    },
  },
  exit: (direction) => ({
    x: direction > 0 ? '-100%' : '100%',
    scale: 0.9,
    opacity: 0,
    transition: {
      duration: 0.9,
      ease: [0.25, 1, 0.5, 1],
    },
  }),
};

const contentVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.25, 1, 0.5, 1] },
  }),
  exit: { opacity: 0, y: -30, transition: { duration: 0.3 } },
};

export default function SceneSlider() {
  const [[current, direction], setCurrent] = useState([0, 0]);
  const [isAnimating, setIsAnimating] = useState(false);
  const progressRef = useRef(null);
  const containerRef = useRef(null);

  const scene = scenes[current];

  const paginate = useCallback(
    (dir) => {
      if (isAnimating) return;
      setIsAnimating(true);
      const next = (current + dir + scenes.length) % scenes.length;
      setCurrent([next, dir]);
    },
    [current, isAnimating]
  );

  // Animate progress bar on scene change
  useEffect(() => {
    if (!progressRef.current) return;
    gsap.fromTo(
      progressRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 6,
        ease: 'none',
        onComplete: () => paginate(1),
      }
    );
    return () => gsap.killTweensOf(progressRef.current);
  }, [current, paginate]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') paginate(1);
      if (e.key === 'ArrowLeft') paginate(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [paginate]);

  return (
    <section id="scenes" ref={containerRef} className="relative h-screen overflow-hidden bg-viking-950">
      {/* Background image with parallax */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={scene.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          onAnimationComplete={() => setIsAnimating(false)}
          className="absolute inset-0"
        >
          <motion.img
            src={scene.image}
            alt={scene.title}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: 'easeOut' }}
            className="w-full h-full object-cover"
          />
          {/* Overlay gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-viking-950/90 via-viking-950/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-viking-950 via-transparent to-viking-950/40" />
        </motion.div>
      </AnimatePresence>

      {/* Content overlay */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div key={scene.id} initial="hidden" animate="visible" exit="exit">
                {/* Chapter label */}
                <motion.span
                  custom={0.1}
                  variants={contentVariants}
                  className="inline-block text-[10px] tracking-[0.4em] uppercase text-gold-500 font-medium mb-4"
                >
                  {scene.subtitle}
                </motion.span>

                {/* Title */}
                <motion.h2
                  custom={0.2}
                  variants={contentVariants}
                  className="font-cinzel text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight"
                >
                  {scene.title}
                </motion.h2>

                {/* Description */}
                <motion.p
                  custom={0.4}
                  variants={contentVariants}
                  className="mt-6 text-sm sm:text-base text-viking-300 leading-relaxed max-w-md"
                >
                  {scene.description}
                </motion.p>

                {/* Stat */}
                <motion.div
                  custom={0.55}
                  variants={contentVariants}
                  className="mt-8 flex items-center gap-4"
                >
                  <div className="h-px w-10 bg-gold-500/40" />
                  <div>
                    <span className="block font-cinzel text-2xl font-bold text-gold-500">
                      {scene.stat.value}
                    </span>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-viking-500">
                      {scene.stat.label}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Right side — Scene indicators */}
      <div className="absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-4">
        {scenes.map((s, i) => (
          <button
            key={s.id}
            onClick={() => {
              if (i !== current && !isAnimating) {
                setIsAnimating(true);
                setCurrent([i, i > current ? 1 : -1]);
              }
            }}
            className="group flex items-center gap-3"
          >
            <span
              className={`text-[10px] tracking-[0.2em] uppercase transition-all duration-500 ${
                i === current ? 'text-gold-500 opacity-100' : 'text-viking-600 opacity-0 group-hover:opacity-100'
              }`}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <div
              className={`transition-all duration-500 ${
                i === current
                  ? 'w-10 h-px bg-gold-500'
                  : 'w-4 h-px bg-viking-600 group-hover:w-6 group-hover:bg-viking-400'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-10 left-0 w-full z-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Arrows */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => paginate(-1)}
              disabled={isAnimating}
              className="w-12 h-12 border border-viking-700/50 flex items-center justify-center text-viking-400 hover:text-gold-500 hover:border-gold-500/30 transition-all duration-500 disabled:opacity-30"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => paginate(1)}
              disabled={isAnimating}
              className="w-12 h-12 border border-viking-700/50 flex items-center justify-center text-viking-400 hover:text-gold-500 hover:border-gold-500/30 transition-all duration-500 disabled:opacity-30"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Counter */}
          <div className="flex items-center gap-3">
            <span className="font-cinzel text-2xl font-bold text-white">
              {String(current + 1).padStart(2, '0')}
            </span>
            <div className="w-12 h-px bg-viking-700 relative overflow-hidden">
              <div
                ref={progressRef}
                className="absolute inset-y-0 left-0 w-full bg-gold-500 origin-left"
              />
            </div>
            <span className="font-cinzel text-sm text-viking-600">
              {String(scenes.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Cinematic letterbox bars */}
      <div className="absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-viking-950 to-transparent z-[5] pointer-events-none" />
    </section>
  );
}
