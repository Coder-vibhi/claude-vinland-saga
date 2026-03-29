import { motion } from 'framer-motion';

const footerLinks = {
  Explore: ['Saga', 'Story', 'Warriors', 'Battle'],
  Experience: ['Scenes', 'Timeline', 'Characters', 'Video'],
  Connect: ['Contact', 'Discord', 'Newsletter'],
};

export default function Footer() {
  return (
    <footer className="relative bg-viking-950 overflow-hidden">
      {/* Top gold accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-8 h-8 border border-gold-500/40 rotate-45" />
                  <span className="absolute inset-0 flex items-center justify-center text-gold-500 font-cinzel font-bold text-xs">
                    V
                  </span>
                </div>
                <span className="font-cinzel text-base font-semibold tracking-[0.2em] text-viking-200 uppercase">
                  Vinland
                </span>
              </div>

              <p className="mt-5 text-sm text-viking-500 leading-relaxed max-w-xs">
                An immersive experience inspired by the Viking age. Crafted with
                passion for storytelling and modern web artistry.
              </p>

              {/* Social */}
              <div className="mt-6 flex items-center gap-3">
                {['X', 'D', 'G', 'R'].map((letter) => (
                  <a
                    key={letter}
                    href="#"
                    className="w-8 h-8 border border-viking-800 flex items-center justify-center text-viking-500 hover:text-gold-500 hover:border-gold-500/30 text-[10px] font-medium tracking-wider transition-all duration-500"
                  >
                    {letter}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
            >
              <h4 className="text-[10px] font-semibold tracking-[0.3em] uppercase text-gold-500/70">
                {category}
              </h4>
              <ul className="mt-5 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-viking-500 hover:text-viking-300 transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-viking-800/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-viking-600">
            © {new Date().getFullYear()} Vinland. A fictional experience. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-viking-700">Built with</span>
            <span className="text-gold-500 text-xs">♦</span>
            <span className="text-[11px] text-viking-700">React, Three.js & GSAP</span>
          </div>
        </div>
      </div>

      {/* Background watermark */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none">
        <span className="font-cinzel text-[12rem] sm:text-[18rem] font-bold text-viking-900/[0.03] leading-none tracking-widest">
          VINLAND
        </span>
      </div>
    </footer>
  );
}
