import { motion } from 'framer-motion';
import { RiBriefcaseLine, RiCodeSSlashLine, RiSpeedLine } from 'react-icons/ri';

const PILLARS = [
  {
    value: '3+',
    label: 'Years of Experience',
    description: 'Building production-grade web apps across startups and agencies.',
    icon: RiBriefcaseLine,
  },
  {
    value: 'React & TS',
    label: 'Core Specialist',
    description: 'Deep expertise in the React ecosystem — hooks, state, and performance patterns.',
    icon: RiCodeSSlashLine,
  },
  {
    value: 'UX',
    label: 'Performance & UX',
    description: 'Obsessed with load times, accessibility, and delightful micro-interactions.',
    icon: RiSpeedLine,
  },
];

export const Summary: React.FC = () => {
  return (
    <section id="summary" className="section-padding relative overflow-hidden">
      {/* Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,164,53,0.09),transparent_60%)]" />
        <motion.div
          className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[28rem] h-56 rounded-full bg-[var(--color-accent)]/12 blur-3xl"
          animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 1.08, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 72%)',
          }}
        />
      </div>

      <div className="section-container relative">
        <div className="text-center mb-12 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-text">What I Bring</span>
            <div className="flex justify-center mt-3 mb-4">
              <div className="divider-line" />
            </div>
            <h2 className="section-heading">
              Professional{' '}
              <span className="relative inline-block font-display italic font-normal text-[var(--color-text-muted)]">
                at a glance
                <motion.span
                  className="absolute -bottom-1 left-0 right-0 h-[0.12em] rounded-full bg-[var(--color-accent)]/35"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'center' }}
                />
              </span>
            </h2>
            <p className="body-text mt-4 max-w-xl mx-auto">
              A quick snapshot of how I show up on product teams — experience, stack depth, and craft.
            </p>
          </motion.div>
        </div>

        {/* One composition strip */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-surface)]/70 backdrop-blur-sm overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.06)]"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/[0.06] via-transparent to-transparent pointer-events-none" />

          <div className="relative grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-border)]">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ backgroundColor: 'rgba(232,164,53,0.05)' }}
                  className="group relative px-6 sm:px-8 py-8 sm:py-10 transition-colors"
                >
                  <div className="flex items-center justify-between mb-6">
                    <motion.div
                      whileHover={{ scale: 1.06, rotate: -4 }}
                      className="w-11 h-11 rounded-xl bg-[var(--color-accent)]/12 border border-[var(--color-accent)]/20 flex items-center justify-center text-[var(--color-accent)]"
                    >
                      <Icon size={22} />
                    </motion.div>
                    <span className="font-display text-5xl font-bold text-[var(--color-accent)]/[0.12] leading-none select-none group-hover:text-[var(--color-accent)]/25 transition-colors">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="font-display text-3xl sm:text-[2rem] font-bold text-[var(--color-text)] leading-none mb-2 tracking-tight">
                    {pillar.value}
                  </div>

                  <div className="font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)] mb-3">
                    {pillar.label}
                  </div>

                  <p className="font-body text-sm text-[var(--color-text-muted)] leading-relaxed max-w-[18rem]">
                    {pillar.description}
                  </p>

                  <motion.div
                    className="mt-6 h-px w-10 bg-[var(--color-accent)]/50 origin-left"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.45 }}
                  />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
