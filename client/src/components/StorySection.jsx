import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const storyBlocks = [
  {
    year: '793',
    title: 'The First Raid',
    text: 'The attack on Lindisfarne marked the dawn of the Viking Age. Norse warriors emerged from the mist, striking fear into the hearts of all who witnessed their longships on the horizon.',
    image: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=1200&q=80',
    align: 'left',
  },
  {
    year: '870',
    title: 'The Great Army',
    text: 'A vast fleet descended upon the shores of England. United under a single banner, the Great Heathen Army carved its name into history with iron and blood.',
    image: 'https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?w=1200&q=80',
    align: 'right',
  },
  {
    year: '1000',
    title: 'Vinland Found',
    text: 'Leif Erikson touched the shores of a new world — a land of wild grapes and endless green. They called it Vinland, the beautiful land, a paradise free from the wars of the old world.',
    image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&q=80',
    align: 'left',
  },
];

function StoryBlock({ block, index }) {
  const ref = useRef(null);
  const imageRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  useGSAP(() => {
    gsap.fromTo(
      imageRef.current,
      { scale: 1.3, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          end: 'top 30%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  const isLeft = block.align === 'left';

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
        !isLeft ? 'lg:direction-rtl' : ''
      }`}
    >
      {/* Image */}
      <motion.div
        style={{ y: imageY }}
        className={`relative overflow-hidden aspect-[4/3] ${!isLeft ? 'lg:order-2' : ''}`}
      >
        <div ref={imageRef} className="w-full h-full">
          <img
            src={block.image}
            alt={block.title}
            className="w-full h-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-viking-950/60 to-transparent" />
        </div>
        {/* Year marker */}
        <div className="absolute bottom-6 left-6">
          <span className="font-cinzel text-6xl sm:text-7xl font-bold text-white/10">
            {block.year}
          </span>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY }}
        className={`${!isLeft ? 'lg:order-1 lg:text-right' : ''}`}
      >
        <motion.div
          initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
        >
          {/* Year tag */}
          <div className={`flex items-center gap-4 mb-6 ${!isLeft ? 'justify-end' : ''}`}>
            <div className="h-px w-10 bg-gold-500/40" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-gold-500 font-medium">
              {block.year} AD
            </span>
            {!isLeft && <div className="h-px w-10 bg-gold-500/40 lg:hidden" />}
          </div>

          {/* Title */}
          <h3 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            {block.title}
          </h3>

          {/* Text */}
          <p className="mt-6 text-sm sm:text-base text-viking-400 leading-relaxed max-w-md">
            {block.text}
          </p>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className={`mt-8 h-px w-20 bg-gradient-to-r from-gold-500/60 to-transparent origin-left ${
              !isLeft ? 'lg:origin-right lg:ml-auto lg:bg-gradient-to-l' : ''
            }`}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function StorySection() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: 1,
        },
      }
    );
  }, []);

  return (
    <section id="story" ref={sectionRef} className="relative py-32 sm:py-40 bg-viking-950 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23c8a84e\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}
      />

      {/* Central timeline line */}
      <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-viking-800/30 hidden lg:block">
        <div
          ref={lineRef}
          className="w-full h-full bg-gradient-to-b from-gold-500/40 via-gold-500/20 to-transparent origin-top"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24 sm:mb-32"
        >
          <span className="text-[10px] tracking-[0.5em] uppercase text-gold-500/80 font-medium">
            The Timeline
          </span>
          <h2 className="mt-4 font-cinzel text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Saga of the North
          </h2>
          <p className="mt-4 text-sm text-viking-500 max-w-md mx-auto">
            Three moments that shaped the Viking legacy — from the first raid to the discovery of a new world.
          </p>
        </motion.div>

        {/* Story blocks */}
        <div className="space-y-32 sm:space-y-40">
          {storyBlocks.map((block, i) => (
            <StoryBlock key={block.year} block={block} index={i} />
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-viking-950 to-transparent" />
    </section>
  );
}
