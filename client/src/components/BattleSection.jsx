import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BattleSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const textRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  useGSAP(() => {
    const chars = textRef.current?.querySelectorAll('.battle-char');
    if (!chars?.length) return;

    gsap.fromTo(
      chars,
      { opacity: 0, y: 60, rotateX: 90 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.8,
        stagger: 0.03,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  const titleText = 'BLOOD & IRON';

  return (
    <section id="battle" ref={sectionRef} className="relative py-10 bg-viking-950">
      <motion.div style={{ scale, opacity }} className="relative mx-4 sm:mx-8 lg:mx-16 overflow-hidden">
        {/* Video / Image container */}
        <div className="relative aspect-video sm:aspect-[21/9] overflow-hidden bg-viking-900">
          {/* Background image (fallback / poster) */}
          <img
            src="https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=1920&q=80"
            alt="Dramatic battlefield sky"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Video overlay */}
          <video
            ref={videoRef}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              isPlaying ? 'opacity-100' : 'opacity-0'
            }`}
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=1920&q=80"
          >
            <source
              src="https://cdn.pixabay.com/video/2020/05/25/40130-424930032_large.mp4"
              type="video/mp4"
            />
          </video>

          {/* Overlay gradients */}
          <div className="absolute inset-0 bg-viking-950/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-viking-950 via-transparent to-viking-950/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-viking-950/60 via-transparent to-viking-950/60" />

          {/* Red battle tint */}
          <div className="absolute inset-0 bg-blood-600/10 mix-blend-multiply" />

          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6">
            {/* Animated title */}
            <div ref={textRef} className="overflow-hidden perspective-[800px]">
              <div className="flex flex-wrap justify-center gap-x-3 sm:gap-x-5">
                {titleText.split('').map((char, i) => (
                  <span
                    key={i}
                    className="battle-char inline-block font-cinzel text-4xl sm:text-6xl lg:text-8xl font-bold text-white"
                    style={{
                      textShadow: '0 0 60px rgba(139, 32, 32, 0.5), 0 0 120px rgba(139, 32, 32, 0.2)',
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </div>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 text-xs sm:text-sm text-viking-300/80 text-center max-w-lg tracking-wide"
            >
              Where steel meets destiny. The clash of warriors echoes across
              frozen shores — a symphony of honor and sacrifice.
            </motion.p>

            {/* Play button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              onClick={() => {
                if (videoRef.current) {
                  if (isPlaying) {
                    videoRef.current.pause();
                  } else {
                    videoRef.current.play();
                  }
                  setIsPlaying(!isPlaying);
                }
              }}
              className="mt-10 group relative"
            >
              {/* Pulse ring */}
              <div className="absolute inset-0 rounded-full border border-gold-500/30 animate-ping" style={{ animationDuration: '2s' }} />
              
              {/* Button */}
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-gold-500/40 flex items-center justify-center bg-viking-950/30 backdrop-blur-sm group-hover:bg-gold-500/10 group-hover:border-gold-500/60 transition-all duration-500">
                {isPlaying ? (
                  <div className="flex gap-1.5">
                    <div className="w-1 h-5 bg-gold-500" />
                    <div className="w-1 h-5 bg-gold-500" />
                  </div>
                ) : (
                  <svg
                    width="20"
                    height="24"
                    viewBox="0 0 20 24"
                    fill="none"
                    className="ml-1"
                  >
                    <path d="M0 0L20 12L0 24V0Z" fill="#c8a84e" />
                  </svg>
                )}
              </div>
            </motion.button>

            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 1 }}
              className="mt-4 text-[10px] tracking-[0.3em] uppercase text-viking-500"
            >
              {isPlaying ? 'Pause Experience' : 'Watch the Battle'}
            </motion.span>
          </div>

          {/* Corner decorations */}
          <div className="absolute top-6 left-6 w-12 h-12 border-l border-t border-gold-500/20" />
          <div className="absolute top-6 right-6 w-12 h-12 border-r border-t border-gold-500/20" />
          <div className="absolute bottom-6 left-6 w-12 h-12 border-l border-b border-gold-500/20" />
          <div className="absolute bottom-6 right-6 w-12 h-12 border-r border-b border-gold-500/20" />
        </div>
      </motion.div>

      {/* Stats bar below video */}
      <div className="max-w-5xl mx-auto mt-16 px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-viking-800/30 pt-10">
          {[
            { value: '300+', label: 'Battles Fought' },
            { value: '50K', label: 'Warriors Strong' },
            { value: '200', label: 'Years of Conquest' },
            { value: '∞', label: 'Legends Born' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="text-center"
            >
              <span className="block font-cinzel text-2xl sm:text-3xl font-bold text-gold-500">
                {stat.value}
              </span>
              <span className="mt-1 block text-[10px] tracking-[0.2em] uppercase text-viking-500">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
