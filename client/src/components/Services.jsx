import { motion } from 'framer-motion';

const services = [
  {
    icon: '🎯',
    title: 'Brand Strategy',
    description: 'Define your brand identity with a clear, compelling strategy that resonates with your audience.',
    features: ['Market Research', 'Brand Positioning', 'Visual Identity'],
    gradient: 'from-violet-500 to-indigo-600',
    bg: 'from-violet-50 to-indigo-50',
  },
  {
    icon: '💻',
    title: 'Web Development',
    description: 'Modern, fast, and responsive websites built with cutting-edge technologies.',
    features: ['React & Next.js', 'Performance Optimized', 'SEO Friendly'],
    gradient: 'from-cyan-500 to-blue-600',
    bg: 'from-cyan-50 to-blue-50',
    featured: true,
  },
  {
    icon: '📈',
    title: 'Growth Marketing',
    description: 'Data-driven marketing strategies that scale your business and drive real results.',
    features: ['Analytics & Insights', 'Campaign Management', 'Conversion Optimization'],
    gradient: 'from-amber-500 to-orange-600',
    bg: 'from-amber-50 to-orange-50',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 bg-slate-50 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-40 -left-40 w-80 h-80 bg-violet-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 -right-40 w-80 h-80 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-violet-100 text-violet-700 text-xs font-semibold uppercase tracking-wider">
            Services
          </span>
          <h2 className="mt-5 text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Solutions that{' '}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              elevate
            </span>{' '}
            your business
          </h2>
          <p className="mt-4 text-lg text-slate-500 leading-relaxed">
            From concept to launch, we offer end-to-end services tailored to
            help your brand stand out.
          </p>
        </motion.div>

        {/* Service cards */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative group rounded-3xl p-8 sm:p-10 transition-all duration-500 ${
                service.featured
                  ? 'bg-gradient-to-br from-violet-500 to-indigo-600 shadow-2xl shadow-violet-500/20 lg:scale-105'
                  : 'bg-white border border-slate-100 hover:border-violet-200/60 shadow-sm hover:shadow-xl hover:shadow-violet-100/50'
              }`}
            >
              {/* Popular badge */}
              {service.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 rounded-full bg-white text-violet-600 text-xs font-bold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Icon */}
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${
                  service.featured
                    ? 'bg-white/20'
                    : `bg-gradient-to-br ${service.bg}`
                }`}
              >
                <span className="text-3xl">{service.icon}</span>
              </div>

              {/* Content */}
              <h3
                className={`mt-6 text-xl font-bold ${
                  service.featured ? 'text-white' : 'text-slate-800'
                }`}
              >
                {service.title}
              </h3>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  service.featured ? 'text-white/80' : 'text-slate-500'
                }`}
              >
                {service.description}
              </p>

              {/* Feature list */}
              <ul className="mt-6 space-y-3">
                {service.features.map((feat) => (
                  <li
                    key={feat}
                    className={`flex items-center gap-3 text-sm ${
                      service.featured ? 'text-white/90' : 'text-slate-600'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                        service.featured
                          ? 'bg-white/20 text-white'
                          : 'bg-violet-100 text-violet-600'
                      }`}
                    >
                      ✓
                    </span>
                    {feat}
                  </li>
                ))}
              </ul>

              {/* CTA button */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`mt-8 block text-center py-3.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  service.featured
                    ? 'bg-white text-violet-600 hover:shadow-lg'
                    : 'bg-gradient-to-r from-violet-500 to-indigo-600 text-white hover:shadow-lg hover:shadow-violet-500/25'
                }`}
              >
                Get Started
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
