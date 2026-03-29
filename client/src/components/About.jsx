import { motion } from 'framer-motion';

const stats = [
  { value: '10K+', label: 'Happy Users' },
  { value: '99.9%', label: 'Uptime' },
  { value: '50+', label: 'Countries' },
  { value: '24/7', label: 'Support' },
];

export default function About() {
  return (
    <section id="about" className="py-28 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute -right-40 top-20 w-80 h-80 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative">
              {/* Main card */}
              <div className="bg-gradient-to-br from-violet-500 to-indigo-600 rounded-3xl p-10 sm:p-14 shadow-2xl shadow-violet-500/20">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="text-white text-xl">✦</span>
                    </div>
                    <div>
                      <p className="text-white/90 text-sm font-medium">Our Mission</p>
                      <p className="text-white text-lg font-bold">Design with purpose</p>
                    </div>
                  </div>
                  <div className="h-px bg-white/20" />
                  <p className="text-white/80 text-sm leading-relaxed">
                    We believe great design should feel invisible — removing
                    friction, not adding complexity. Every pixel serves a purpose.
                  </p>
                  <div className="flex gap-3">
                    {['Innovation', 'Simplicity', 'Quality'].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-white/15 text-white/90 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating accent card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl border border-slate-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                    <span className="text-emerald-600 text-lg">✓</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Trusted</p>
                    <p className="text-xs text-slate-500">By thousands worldwide</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-violet-100 text-violet-700 text-xs font-semibold uppercase tracking-wider">
              About Us
            </span>
            <h2 className="mt-5 text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              We create digital{' '}
              <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                experiences
              </span>{' '}
              that matter
            </h2>
            <p className="mt-6 text-lg text-slate-500 leading-relaxed">
              Founded with a passion for clean design and meaningful technology,
              we help businesses transform their ideas into beautiful, functional
              digital products.
            </p>
            <p className="mt-4 text-base text-slate-400 leading-relaxed">
              Our approach combines modern aesthetics with rock-solid engineering.
              The result? Products that users love and businesses trust.
            </p>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  className="text-center"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 font-medium">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
