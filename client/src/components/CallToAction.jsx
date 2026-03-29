import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CallToAction() {
  const sectionRef = useRef(null);
  const lineLeftRef = useRef(null);
  const lineRightRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  useGSAP(() => {
    [lineLeftRef, lineRightRef].forEach((ref, i) => {
      if (!ref.current) return;
      gsap.fromTo(
        ref.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
          delay: i * 0.2,
        }
      );
    });
  }, []);

  return (
    <section id="cta" ref={sectionRef} className="relative py-40 sm:py-52 overflow-hidden">
      {/* Background image with parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -top-20 -bottom-20">
        <img
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1920&q=80"
          alt="Misty landscape"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-viking-950/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-viking-950 via-transparent to-viking-950" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Decorative lines */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div
            ref={lineLeftRef}
            className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-gold-500/60 origin-right"
          />
          <div className="w-2 h-2 rotate-45 border border-gold-500/50" />
          <div
            ref={lineRightRef}
            className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-gold-500/60 origin-left"
          />
        </div>

        {/* Subtitle */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[10px] tracking-[0.5em] uppercase text-gold-500/80 font-medium"
        >
          The Journey Awaits
        </motion.span>

        {/* Main heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-6 font-cinzel text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tight"
        >
          Will You Answer
          <br />
          <span className="text-gold-500">the Call?</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 text-sm sm:text-base text-viking-400 max-w-xl mx-auto leading-relaxed"
        >
          Step into the saga. Whether you seek adventure, honor, or a new
          beginning — Vinland awaits those brave enough to sail beyond the
          horizon.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group relative px-10 py-4 overflow-hidden"
          >
            {/* Border */}
            <div className="absolute inset-0 border border-gold-500/50 group-hover:border-gold-500 transition-colors duration-500" />
            {/* Fill sweep */}
            <div className="absolute inset-0 bg-gold-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            <span className="relative font-cinzel text-xs tracking-[0.3em] uppercase text-gold-500 group-hover:text-viking-950 transition-colors duration-500 font-semibold">
              Begin Your Saga
            </span>
          </motion.a>

          <motion.a
            href="#scenes"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 text-xs tracking-[0.3em] uppercase text-viking-400 hover:text-gold-500 transition-colors duration-500 font-medium"
          >
            Explore Again →
          </motion.a>
        </motion.div>

        {/* Bottom decorative element */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 flex flex-col items-center"
        >
          <div className="w-px h-16 bg-gradient-to-b from-gold-500/40 to-transparent" />
          <div className="mt-2 w-1.5 h-1.5 rotate-45 bg-gold-500/30" />
        </motion.div>
      </div>
    </section>
  );
}
