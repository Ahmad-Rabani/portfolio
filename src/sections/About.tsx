import { motion } from 'framer-motion';
import { RiCheckLine, RiReactjsLine, RiFlashlightLine } from 'react-icons/ri';
import { SiTypescript, SiNextdotjs } from 'react-icons/si';

const HIGHLIGHTS = [
  'Problem-solving mindset — I break complex challenges into clean, manageable solutions',
  'UI/UX attention — Every pixel matters. I care about how things look and feel to users',
  'Clear communication — I keep stakeholders informed and collaborate well across teams',
  'Continuous learner — I adapt quickly to new technologies and changing requirements',
];

const STATS = [
  { val: '3+', label: 'Years' },
  { val: '15+', label: 'Projects' },
  { val: '8+', label: 'Clients' },
];

const STACK = [
  { label: 'React', icon: <RiReactjsLine size={14} /> },
  { label: 'TypeScript', icon: <SiTypescript size={12} /> },
  { label: 'Next.js', icon: <SiNextdotjs size={12} /> },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="section-padding bg-[var(--color-surface)]">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Visual composition */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-[var(--color-border)] shadow-xl">
              {/* Atmosphere */}
              <div className="absolute inset-0 bg-[var(--color-bg)]" />
              <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full bg-[var(--color-accent)]/20 blur-3xl" />
              <div className="absolute -bottom-28 -left-20 w-80 h-80 rounded-full bg-[var(--color-accent-light)]/15 blur-3xl" />
              <div
                className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, var(--color-text) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
              />

              {/* Editor card */}
              <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-8">
                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap gap-2">
                      {STACK.map((item) => (
                        <span
                          key={item.label}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/85 backdrop-blur-sm px-2.5 py-1 text-[10px] font-body font-semibold tracking-wide text-[var(--color-text)] shadow-sm"
                        >
                          <span className="text-[var(--color-accent)]">{item.icon}</span>
                          {item.label}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent)] text-charcoal-900 px-2.5 py-1 text-[10px] font-body font-semibold uppercase tracking-wider shadow-sm">
                      <RiFlashlightLine size={12} />
                      Open to work
                    </span>
                  </div>

                  <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-md shadow-2xl overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-bg)]/60">
                      <span className="text-[10px] font-mono text-[var(--color-text-muted)]">
                        about.ts
                      </span>
                      <span className="ml-auto text-[10px] font-body text-[var(--color-accent)] font-medium">
                        saved
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-xs leading-6 sm:leading-7">
                      <div className="text-[var(--color-text-muted)]">
                        <span className="text-[#569CD6]">const</span>{' '}
                        <span className="text-[var(--color-accent)]">developer</span>{' '}
                        <span className="text-[var(--color-text)]">=</span> {'{'}
                      </div>
                      <div className="pl-4 text-[var(--color-text-muted)]">
                        <span className="text-[#9CDCFE]">name</span>:{' '}
                        <span className="text-[#CE9178]">"Ahmad Ali Rabani"</span>,
                      </div>
                      <div className="pl-4 text-[var(--color-text-muted)]">
                        <span className="text-[#9CDCFE]">role</span>:{' '}
                        <span className="text-[#CE9178]">"Frontend Developer"</span>,
                      </div>
                      <div className="pl-4 text-[var(--color-text-muted)]">
                        <span className="text-[#9CDCFE]">focus</span>:{' '}
                        <span className="text-[#CE9178]">"React · UX · Speed"</span>,
                      </div>
                      <div className="pl-4 text-[var(--color-text-muted)]">
                        <span className="text-[#9CDCFE]">ships</span>:{' '}
                        <span className="text-[#B5CEA8]">true</span>,
                      </div>
                      <div className="text-[var(--color-text-muted)]">
                        {'}'}
                        <motion.span
                          aria-hidden
                          className="inline-block w-[7px] h-[1.05em] ml-0.5 align-[-0.15em] bg-[var(--color-accent)]"
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ duration: 1.1, repeat: Infinity }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2.5 mt-4">
                    {STATS.map(({ val, label }, i) => (
                      <motion.div
                        key={label}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.35 + i * 0.08, duration: 0.45 }}
                        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-sm px-2 py-3 text-center shadow-sm"
                      >
                        <div className="font-display font-bold text-lg sm:text-xl text-[var(--color-accent)]">
                          {val}
                        </div>
                        <div className="font-body text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">
                          {label}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>

          </motion.div>

          {/* Right — Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="label-text">About Me</span>
            <div className="divider-line my-3" />

            <h2 className="section-heading mb-5">
              I turn complex problems{' '}
              <span className="font-display italic font-normal text-[var(--color-text-muted)]">
                into simple
              </span>{' '}
              experiences
            </h2>

            <p className="body-text mb-4">
              Hi, I'm <strong className="text-[var(--color-text)] font-semibold">Ahmad Ali Rabani</strong> — a
              frontend developer who genuinely cares about the people using the products I build. I believe
              the best software is the kind that gets out of the way and just works.
            </p>

            <p className="body-text mb-8">
              With over 3 years of hands-on experience, I specialise in building React-based web applications
              that are fast, accessible, and a pleasure to use. I work closely with designers and product
              teams to bring ideas to life — on time and with quality.
            </p>

            <ul className="space-y-3">
              {HIGHLIGHTS.map((text) => (
                <li key={text} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[var(--color-accent)]/15 flex items-center justify-center mt-0.5 shrink-0">
                    <RiCheckLine size={12} className="text-[var(--color-accent)]" />
                  </div>
                  <span className="font-body text-sm text-[var(--color-text-muted)] leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
