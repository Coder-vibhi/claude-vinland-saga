import { motion, AnimatePresence } from 'framer-motion';

export default function CinematicTransition({ isActive, onComplete }) {
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          className="fixed inset-0 z-[100] pointer-events-none"
          initial="enter"
          animate="center"
          exit="exit"
          onAnimationComplete={onComplete}
        >
          {/* Top blade */}
          <motion.div
            className="absolute top-0 left-0 w-full bg-viking-950"
            variants={{
              enter: { height: '0%' },
              center: { height: '50%', transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
              exit: { height: '0%', transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1], delay: 0.1 } },
            }}
          />
          {/* Bottom blade */}
          <motion.div
            className="absolute bottom-0 left-0 w-full bg-viking-950"
            variants={{
              enter: { height: '0%' },
              center: { height: '50%', transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
              exit: { height: '0%', transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1], delay: 0.1 } },
            }}
          />
          {/* Gold line */}
          <motion.div
            className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2"
            style={{ background: 'linear-gradient(90deg, transparent, #c8a84e, transparent)' }}
            variants={{
              enter: { scaleX: 0, opacity: 0 },
              center: { scaleX: 1, opacity: 1, transition: { duration: 0.4, delay: 0.3 } },
              exit: { scaleX: 0, opacity: 0, transition: { duration: 0.3 } },
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
