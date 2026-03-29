import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const characters = [
  {
    name: 'Thorfinn',
    title: 'The Wanderer',
    trait: 'Seeking a land without war',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80',
    quote: '"A true warrior needs no blade."',
    stats: { strength: 70, wisdom: 95, honor: 100 },
  },
  {
    name: 'Askeladd',
    title: 'The Strategist',
    trait: 'Master of deception and war',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    quote: '"The greatest victories are won without a sword."',
    stats: { strength: 80, wisdom: 100, honor: 40 },
  },
  {
    name: 'Thorkell',
    title: 'The Tall',
    trait: 'Lives only for the thrill of battle',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80',
    quote: '"Show me a fight worth dying for!"',
    stats: { strength: 100, wisdom: 50, honor: 60 },
  },
  {
    name: 'Canute',
    title: 'The King',
    trait: 'From timid prince to ruthless ruler',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80',
    quote: '"I will create paradise on this earth."',
    stats: { strength: 40, wisdom: 90, honor: 70 },
  },
];

function StatBar({ label, value, delay }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[9px] tracking-[0.2em] uppercase text-viking-500 w-14">
        {label}
      </span>
      <div className="flex-1 h-px bg-viking-800 relative overflow-hidden">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: value / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay, ease: [0.25, 1, 0.5, 1] }}
          className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-gold-500/80 to-gold-500/20 origin-left"
        />
      </div>
      <span className="text-[10px] text-gold-500 font-medium w-6 text-right">{value}</span>
    </div>
  );
}

function CharacterCard({ character, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.25, 1, 0.5, 1] }}
      className="group relative"
    >
      <div className="relative overflow-hidden bg-viking-900/50 border border-viking-800/50 hover:border-gold-500/20 transition-all duration-700">
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <motion.img
            src={character.image}
            alt={character.name}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-viking-950 via-viking-950/30 to-transparent" />
          
          {/* Quote — appears on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <p className="text-xs text-center text-viking-200/80 italic px-6 max-w-[200px]">
              {character.quote}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Title tag */}
          <span className="text-[9px] tracking-[0.3em] uppercase text-gold-500/70">
            {character.title}
          </span>

          {/* Name */}
          <h3 className="mt-2 font-cinzel text-xl font-bold text-white group-hover:text-gold-400 transition-colors duration-500">
            {character.name}
          </h3>

          {/* Trait */}
          <p className="mt-2 text-xs text-viking-500 leading-relaxed">
            {character.trait}
          </p>

          {/* Stats */}
          <div className="mt-5 space-y-2.5">
            <StatBar label="STR" value={character.stats.strength} delay={0.2 + index * 0.1} />
            <StatBar label="WIS" value={character.stats.wisdom} delay={0.3 + index * 0.1} />
            <StatBar label="HNR" value={character.stats.honor} delay={0.4 + index * 0.1} />
          </div>
        </div>

        {/* Gold accent line at bottom */}
        <div className="absolute bottom-0 left-0 w-full h-px bg-transparent group-hover:bg-gradient-to-r group-hover:from-transparent group-hover:via-gold-500/50 group-hover:to-transparent transition-all duration-700" />
      </div>
    </motion.div>
  );
}

export default function CharacterCards() {
  return (
    <section id="characters" className="relative py-32 sm:py-40 bg-viking-950 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/4 -left-40 w-80 h-80 bg-ocean-700/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[10px] tracking-[0.5em] uppercase text-gold-500/80 font-medium">
            Warriors
          </span>
          <h2 className="mt-4 font-cinzel text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Legends of the North
          </h2>
          <p className="mt-4 text-sm text-viking-500 max-w-lg mx-auto">
            Every saga is shaped by those who dare to defy fate. These are the warriors whose names echo through the ages.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {characters.map((character, i) => (
            <CharacterCard key={character.name} character={character} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
