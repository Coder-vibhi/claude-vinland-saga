import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Saga', href: '#scenes' },
  { name: 'Story', href: '#story' },
  { name: 'Warriors', href: '#characters' },
  { name: 'Battle', href: '#battle' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 1.5, ease: [0.25, 1, 0.5, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        scrolled
          ? 'bg-viking-950/80 backdrop-blur-xl border-b border-gold-500/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-10 h-10 border border-gold-500/40 rotate-45 group-hover:rotate-[135deg] transition-transform duration-700" />
            <span className="absolute inset-0 flex items-center justify-center text-gold-500 font-cinzel font-bold text-sm">
              V
            </span>
          </div>
          <span className="font-cinzel text-lg font-semibold tracking-[0.2em] text-viking-200 group-hover:text-gold-500 transition-colors duration-500 uppercase">
            Vinland
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.8 + i * 0.1 }}
              className="relative text-xs font-medium tracking-[0.25em] uppercase text-viking-400 hover:text-gold-500 transition-colors duration-500 group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold-500 group-hover:w-full transition-all duration-500" />
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.a
          href="#cta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2.2 }}
          className="hidden md:block px-5 py-2 text-xs font-medium tracking-[0.2em] uppercase text-gold-500 border border-gold-500/30 hover:bg-gold-500/10 hover:border-gold-500/60 transition-all duration-500"
        >
          Begin Journey
        </motion.a>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-px bg-gold-500"
          />
          <motion.span
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-px bg-gold-500"
          />
          <motion.span
            animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-px bg-gold-500"
          />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="md:hidden overflow-hidden bg-viking-950/95 backdrop-blur-xl border-t border-gold-500/10"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-medium tracking-[0.25em] uppercase text-viking-400 hover:text-gold-500 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#cta"
                onClick={() => setIsOpen(false)}
                className="mt-2 px-5 py-3 text-xs font-medium tracking-[0.2em] uppercase text-gold-500 border border-gold-500/30 text-center hover:bg-gold-500/10 transition-all"
              >
                Begin Journey
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
