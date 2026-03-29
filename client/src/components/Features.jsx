import { motion } from 'framer-motion';

const features = [
  {
    icon: '✦',
    title: 'Elegant Design',
    description: 'Crafted with attention to every detail. Clean interfaces that feel natural and intuitive.',
    gradient: 'from-violet-500 to-indigo-500',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Optimized performance that loads in milliseconds. No waiting, no lag — just speed.',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    icon: '🛡',
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security built in. Your data stays protected at all times.',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: '🎨',
    title: 'Fully Customizable',
    description: 'Tailor every aspect to your brand. Flexible components that adapt to your needs.',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: '📱',
    title: 'Responsive Layout',
    description: 'Looks perfect on every screen — mobile, tablet, and desktop. Truly adaptive.',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: '🔗',
    title: 'Seamless Integration',
    description: 'Connects with the tools you already use. Simple APIs and effortless setup.',
    gradient: 'from-purple-500 to-violet-500',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
};

export default function Features() {
  return (
    <section id="features" className="py-28 bg-white relative">
      {/* Subtle background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-50/60 rounded-full blur-3xl pointer-events-none" />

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
            Features
          </span>
          <h2 className="mt-5 text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Everything you need,{' '}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              nothing you don't
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 leading-relaxed">
            Powerful features wrapped in a simple, elegant experience. Built for
            people who value clarity and craft.
          </p>
        </motion.div>

        {/* Feature cards grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              className="group relative p-8 rounded-2xl bg-white border border-slate-100 hover:border-violet-200/60 shadow-sm hover:shadow-xl hover:shadow-violet-100/50 transition-all duration-500"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <span className="text-2xl">{feature.icon}</span>
              </div>

              {/* Content */}
              <h3 className="mt-6 text-lg font-bold text-slate-800">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover gradient accent */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-50/0 to-indigo-50/0 group-hover:from-violet-50/50 group-hover:to-indigo-50/30 transition-all duration-500 -z-10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
