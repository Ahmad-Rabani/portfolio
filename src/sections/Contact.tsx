import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { playClickSound, playSuccessSound } from '../utils/sounds';
import {
  RiMailLine,
  RiLinkedinBoxLine,
  RiGithubLine,
  RiArrowRightUpLine,
  RiCheckLine,
  RiSendPlane2Line,
  RiTimeLine,
  RiMapPinLine,
  RiBriefcaseLine,
  RiSparkling2Fill,
} from 'react-icons/ri';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = { name: '', email: '', subject: '', message: '' };

const INTENT_CHIPS = [
  { label: 'Full-time role', subject: 'Full-time opportunity' },
  { label: 'Freelance project', subject: 'Freelance project' },
  { label: 'Collaboration', subject: 'Collaboration inquiry' },
  { label: 'Just saying hi', subject: 'Hello!' },
];

const TRUST = [
  { icon: <RiTimeLine size={14} />, label: 'Replies in 24h' },
  { icon: <RiMapPinLine size={14} />, label: 'PKT · Remote-friendly' },
  { icon: <RiBriefcaseLine size={14} />, label: 'Open to roles' },
];

const CONTACT_LINKS = [
  {
    label: 'Email',
    value: 'ahmadalirabani07@gmail.com',
    href: 'mailto:ahmadalirabani07@gmail.com',
    icon: <RiMailLine size={18} />,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/ahmad-ali-rabani',
    href: 'https://www.linkedin.com/in/ahmad-ali-rabani-879a12256/',
    icon: <RiLinkedinBoxLine size={18} />,
  },
  {
    label: 'GitHub',
    value: 'github.com/Ahmad-Rabani',
    href: 'https://github.com/Ahmad-Rabani',
    icon: <RiGithubLine size={18} />,
  },
];

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeIntent, setActiveIntent] = useState<string | null>(null);

  useEffect(() => {
    emailjs.init('sYSu9gyu92sxADt1-');
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(null);
    if (e.target.name === 'subject') setActiveIntent(null);
  };

  const pickIntent = (chip: (typeof INTENT_CHIPS)[number]) => {
    playClickSound(0.08);
    setActiveIntent(chip.label);
    setForm((prev) => ({ ...prev, subject: chip.subject }));
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      playClickSound(0.1);
      return;
    }

    playClickSound();
    setLoading(true);
    setError(null);

    try {
      await emailjs.send('service_rtcyc6b', 'template_g3wuuds', {
        from_name: form.name,
        from_email: form.email,
        subject: form.subject || 'Portfolio Contact',
        message: form.message,
        to_email: 'ahmadalirabani07@gmail.com',
      });

      playSuccessSound();
      setSubmitted(true);
      setForm(INITIAL_FORM);
      setActiveIntent(null);
    } catch (err) {
      setError('Failed to send message. Please try again or email me directly.');
      console.error('EmailJS error:', err);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full font-body text-sm bg-[var(--color-bg)]/90 border border-[var(--color-border)] rounded-xl px-4 py-3.5 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20 focus:bg-[var(--color-bg)] transition-all duration-200';

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(232,164,53,0.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(245,199,106,0.1),transparent_48%)]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, var(--color-text) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
        <motion.div
          className="absolute top-[18%] left-[8%] w-80 h-80 rounded-full bg-[var(--color-accent)]/16 blur-3xl"
          animate={{ scale: [1, 1.14, 1], opacity: [0.28, 0.5, 0.28] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[12%] right-[6%] w-96 h-96 rounded-full bg-[var(--color-accent-light)]/14 blur-3xl"
          animate={{ x: [0, -22, 0], opacity: [0.22, 0.42, 0.22] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="label-text">Get In Touch</span>
          <div className="flex justify-center my-3">
            <div className="divider-line" />
          </div>
          <h2 className="section-heading mb-4">
            Let's build something{' '}
            <span className="relative inline-block font-display italic text-[var(--color-accent)]">
              amazing together
              <motion.span
                className="absolute -bottom-1 left-0 right-0 h-[0.12em] rounded-full bg-[var(--color-accent)]/40"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'center' }}
              />
            </span>
          </h2>
          <p className="body-text max-w-xl mx-auto text-sm sm:text-base mb-6">
            Project idea, open role, or a quick hello — drop a note and I'll get back to you soon.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {TRUST.map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/70 backdrop-blur-sm px-3.5 py-1.5 text-[11px] font-body font-medium text-[var(--color-text-muted)]"
              >
                <span className="text-[var(--color-accent)]">{item.icon}</span>
                {item.label}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-5 lg:gap-7 items-stretch">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-surface)]/85 backdrop-blur-sm shadow-[0_24px_60px_rgba(0,0,0,0.06)] p-6 sm:p-8"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/[0.09] via-transparent to-[var(--color-accent-light)]/[0.04] pointer-events-none" />
            <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/50 to-transparent" />
            <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-[var(--color-accent)]/10 blur-3xl pointer-events-none" />

            <div className="relative">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0.6 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className="relative mb-6"
                    >
                      <span className="absolute inset-0 rounded-full bg-[var(--color-accent)]/25 blur-xl scale-150" />
                      <div className="relative w-[4.5rem] h-[4.5rem] rounded-full bg-[var(--color-accent)] text-charcoal-900 flex items-center justify-center shadow-[0_16px_40px_rgba(232,164,53,0.4)]">
                        <RiCheckLine size={34} />
                      </div>
                      <motion.span
                        className="absolute -top-1 -right-1 text-[var(--color-accent)]"
                        animate={{ rotate: [0, 12, -8, 0], scale: [1, 1.15, 1] }}
                        transition={{ duration: 2.4, repeat: Infinity }}
                      >
                        <RiSparkling2Fill size={18} />
                      </motion.span>
                    </motion.div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-text)] mb-2">
                      Message on its way
                    </h3>
                    <p className="body-text text-sm max-w-sm">
                      Thanks for reaching out — I'll reply within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setSubmitted(false);
                        setForm(INITIAL_FORM);
                      }}
                      className="mt-7 inline-flex items-center gap-2 text-sm font-body font-semibold text-[var(--color-accent)] hover:gap-3 transition-all"
                    >
                      Send another message
                      <RiArrowRightUpLine size={15} />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <div>
                        <div className="inline-flex items-center gap-2 mb-2">
                          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--color-accent)]/15 text-[10px] font-body font-bold text-[var(--color-accent)]">
                            01
                          </span>
                          <span className="text-[10px] font-body font-semibold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                            Contact form
                          </span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--color-text)]">
                          Send a message
                        </h3>
                        <p className="mt-1 text-sm font-body text-[var(--color-text-muted)]">
                          Pick an intent or write freely — either works.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {INTENT_CHIPS.map((chip) => {
                        const active = activeIntent === chip.label;
                        return (
                          <button
                            key={chip.label}
                            type="button"
                            onClick={() => pickIntent(chip)}
                            className={`rounded-full border px-3.5 py-1.5 text-[11px] font-body font-semibold tracking-wide transition-all duration-200 ${
                              active
                                ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-charcoal-900 shadow-[0_8px_20px_rgba(232,164,53,0.28)]'
                                : 'border-[var(--color-border)] bg-[var(--color-bg)]/70 text-[var(--color-text-muted)] hover:border-[var(--color-accent)]/45 hover:text-[var(--color-text)]'
                            }`}
                          >
                            {chip.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-body font-semibold text-[var(--color-text-muted)] mb-1.5 uppercase tracking-[0.14em]">
                          Name *
                        </label>
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-body font-semibold text-[var(--color-text-muted)] mb-1.5 uppercase tracking-[0.14em]">
                          Email *
                        </label>
                        <input
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="hello@company.com"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-body font-semibold text-[var(--color-text-muted)] mb-1.5 uppercase tracking-[0.14em]">
                        Subject
                      </label>
                      <input
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Project opportunity / Question / Hello"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-[10px] font-body font-semibold text-[var(--color-text-muted)] uppercase tracking-[0.14em]">
                          Message *
                        </label>
                        <span className="text-[10px] font-body text-[var(--color-text-muted)] tabular-nums">
                          {form.message.length}/800
                        </span>
                      </div>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        maxLength={800}
                        placeholder="Tell me about the role, project, timeline, and how I can help..."
                        rows={5}
                        className={`${inputClass} resize-none min-h-[140px]`}
                      />
                    </div>

                    {error && (
                      <div className="p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl">
                        <p className="text-sm font-body text-red-500">{error}</p>
                      </div>
                    )}

                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleSubmit}
                      disabled={loading || !form.name || !form.email || !form.message}
                      className="group btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed mt-1 shadow-[0_16px_36px_rgba(232,164,53,0.32)]"
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-charcoal-900/30 border-t-charcoal-900 rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <RiSendPlane2Line
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </>
                      )}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Unified side rail */}
          <motion.aside
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-surface)]/85 backdrop-blur-sm shadow-[0_24px_60px_rgba(0,0,0,0.05)] flex flex-col"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-accent)]/[0.12] via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/45 to-transparent" />

            <div className="relative p-5 sm:p-6 border-b border-[var(--color-border)]/80">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] animate-ping opacity-55" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" />
                </span>
                <span className="text-[11px] font-body font-semibold text-[var(--color-text)] uppercase tracking-[0.16em]">
                  Available now
                </span>
              </div>
              <p className="text-sm font-body text-[var(--color-text-muted)] leading-relaxed">
                Open to full-time roles and selective freelance work. Prefer a clear brief — I'll
                reply with next steps.
              </p>
            </div>

            <div className="relative flex-1 p-3 sm:p-4 space-y-1.5">
              <p className="px-2 pt-1 pb-2 text-[10px] font-body font-semibold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                Reach me directly
              </p>
              {CONTACT_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 + i * 0.06, duration: 0.4 }}
                  whileHover={{ x: 3 }}
                  onClick={() => playClickSound()}
                  className="group flex items-center gap-3.5 rounded-2xl px-3 py-3.5 hover:bg-[var(--color-bg)]/80 border border-transparent hover:border-[var(--color-border)] transition-colors duration-250"
                >
                  <div className="w-10 h-10 rounded-xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] shrink-0 group-hover:bg-[var(--color-accent)] group-hover:text-charcoal-900 group-hover:border-[var(--color-accent)] transition-colors">
                    {link.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-body font-semibold text-[var(--color-text-muted)] uppercase tracking-[0.14em] mb-0.5">
                      {link.label}
                    </p>
                    <p className="text-sm font-body font-medium text-[var(--color-text)] truncate">
                      {link.value}
                    </p>
                  </div>
                  <RiArrowRightUpLine
                    size={15}
                    className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors shrink-0"
                  />
                </motion.a>
              ))}
            </div>

            <div className="relative mt-auto m-3 sm:m-4 overflow-hidden rounded-2xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/[0.08] p-5">
              <motion.div
                className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-[var(--color-accent)]/20 blur-2xl"
                animate={{ opacity: [0.3, 0.55, 0.3] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
              <div className="relative font-display text-4xl text-[var(--color-accent)]/40 leading-none select-none mb-2">
                "
              </div>
              <p className="relative font-display italic text-[14px] sm:text-[15px] text-[var(--color-text)]/80 leading-relaxed">
                Good design is about making things that are useful, beautiful, and right.
              </p>
              <p className="relative font-body text-[11px] text-[var(--color-text-muted)] mt-3 font-medium">
                — A mindset I live by
              </p>
            </div>
          </motion.aside>
        </div>

        {/* Soft email strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-[1.4rem] border border-[var(--color-border)] bg-[var(--color-surface)]/60 backdrop-blur-sm px-5 sm:px-7 py-4"
        >
          <div className="text-center sm:text-left">
            <p className="font-display text-base sm:text-lg font-bold text-[var(--color-text)]">
              Prefer email instead?
            </p>
            <p className="text-sm font-body text-[var(--color-text-muted)] mt-0.5">
              Skip the form — write me directly and I'll reply from there.
            </p>
          </div>
          <a
            href="mailto:ahmadalirabani07@gmail.com"
            onClick={() => playClickSound()}
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)]/35 bg-[var(--color-accent)]/10 px-5 py-2.5 text-sm font-body font-semibold text-[var(--color-text)] hover:bg-[var(--color-accent)] hover:text-charcoal-900 hover:border-[var(--color-accent)] transition-colors"
          >
            <RiMailLine size={16} className="text-[var(--color-accent)] group-hover:text-charcoal-900 transition-colors" />
            ahmadalirabani07@gmail.com
            <RiArrowRightUpLine size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
