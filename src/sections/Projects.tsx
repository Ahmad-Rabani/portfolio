import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RiArrowRightUpLine, RiGithubFill } from 'react-icons/ri';
import { ProjectCard } from '../components/ProjectCard';
import { CaseStudyModal } from '../components/CaseStudyModal';
import type { Project } from '../types';
import { playClickSound } from '../utils/sounds';

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Garage Management System',
    description:
      'A comprehensive multi-module web application designed to streamline garage operations from vehicle intake and inspections through job management, invoicing, and customer communication.',
    problem:
      'Garage operations were fragmented across multiple disconnected systems, leading to inefficiencies in job tracking and customer management.',
    impact:
      'Unified intake → inspection → job → invoice into one workflow used daily by garage staff and customers.',
    tech: ['React', 'TypeScript', 'Ant Design'],
    image: '/project%20images/garage.png',
    liveUrl: 'http://dev1.sianty.com/#/login',
    featured: true,
    category: 'Garage',
    role: 'Frontend developer — core modules & UX flows',
    approach:
      'Designed a vehicle-first search and multi-step wizard so staff could skip irrelevant steps. Built an SVG damage-marking canvas for inspections, then connected invoices and public review feedback through shared APIs and privilege-aware menus.',
    results: [
      'Replaced scattered tools with one multi-module React app for intake, jobs, and invoicing',
      'Debounced vehicle search and conditional wizard steps cut friction during busy shop hours',
      'SVG damage markers gave inspectors precise, shareable records instead of vague notes',
      'Invoice + star-rating feedback loop improved post-service customer follow-up',
    ],
  },
  {
    id: 8,
    title: 'Garage CMS',
    description:
      'A comprehensive content management system for garage operations, enabling administrators to manage services, pricing, inventory, and customer data from a centralized dashboard.',
    problem:
      'Garage managers needed an intuitive admin interface to manage business operations and content efficiently.',
    impact: 'Centralized admin control cut day-to-day management overhead for garage operators.',
    tech: ['React', 'TypeScript', 'Ant Design'],
    image: '/project%20images/CMS.png',
    liveUrl: 'http://dev2.sianty.com',
    featured: true,
    category: 'Garage',
  },
  {
    id: 9,
    title: 'Garage Customer App',
    description:
      'A customer-facing mobile web application for garage services, allowing customers to book appointments, track service status, and manage their vehicle records.',
    problem:
      'Customers needed a convenient way to book services and track their garage work without phone calls.',
    impact: 'Self-service booking and status tracking reduced phone back-and-forth for the shop.',
    tech: ['React', 'TypeScript', 'Ant Design'],
    image: '/project%20images/Customer.png',
    liveUrl: 'http://158.180.46.230:3006/login',
    featured: true,
    category: 'Garage',
  },
  {
    id: 10,
    title: 'Bakery Management System',
    description:
      'A custom bakery commerce platform with a Next.js storefront, admin CMS, and Express API covering catalog, checkout, payments, delivery capacity, and EN/AR i18n.',
    problem:
      'Bakery operations needed a tailored platform for custom orders, delivery capacity, and bilingual shopping without third-party commerce limitations.',
    impact:
      'Shipped an owned storefront + admin + API stack that supports catalog, checkout, payments, and ops in one place.',
    tech: ['Next.js', 'React', 'TypeScript', 'Express'],
    image: '/project%20images/bakery.jpg',
    liveUrl: '#',
    githubUrl: 'https://github.com/Ahmad-Rabani/Bakery',
    featured: true,
    role: 'Frontend & platform UI — storefront and admin experience',
    approach:
      'Replaced a constrained Shopify setup with a monorepo: Next.js storefront for shoppers, Vite admin for operators, and an Express/Mongo API for catalog, capacity, checkout, and payments — with English/Arabic i18n from day one.',
    results: [
      'Full commerce loop: catalog, cart, checkout, and payment gateway hooks',
      'Admin CMS for products, media, and operational controls',
      'Delivery capacity and pricing rules built into the order flow',
      'EN/AR bilingual shopping without bolting i18n on later',
    ],
  },
  {
    id: 2,
    title: 'WMS — Warehouse Management System',
    description:
      'An integrated warehouse management solution providing real-time inventory tracking, order fulfillment automation, and comprehensive reporting capabilities.',
    problem:
      'Manual warehouse operations resulted in inventory discrepancies and delayed order fulfillment.',
    impact: 'Reduced inventory errors by 85% and improved order processing efficiency.',
    tech: ['React', 'TypeScript', 'Ant Design'],
    image: '/project%20images/WMS.png',
    liveUrl: 'https://nc.eutsol.ca/eut/auth/login',
    featured: true,
  },
  {
    id: 13,
    title: 'Mobile Shop ERP & POS',
    description:
      'A full shop operations platform for mobile retailers — POS sales, IMEI-tracked inventory, purchases, trade-ins, parties, and live dashboards.',
    problem:
      'Phone shops juggle sales, stock, and supplier flows across spreadsheets and disconnected tools, which breaks IMEI traceability.',
    impact:
      'One ERP/POS workflow for counters: sell with IMEI confidence, keep stock accurate, and track purchases, returns, and alerts in real time.',
    tech: ['Angular', 'TypeScript', 'Angular Material'],
    image: '/project%20images/mobile-erp.png',
    liveUrl: '#',
    featured: true,
    role: 'Frontend developer — shop ERP UI, POS flows, and inventory screens',
    approach:
      'Built the Angular 18 SPA against a REST ERP backend with permission-aware routes, catalog/inventory modules, purchasing + trade-ins, and a live operations dashboard for shop staff.',
    results: [
      'POS and inventory flows with IMEI-aware stock movement',
      'Purchases, supplier returns, and trade-in handling in one place',
      'Permission-guarded shop screens with in-memory session security',
      'Dashboard visibility for sales, alerts, and recent stock activity',
    ],
  },
  {
    id: 4,
    title: 'Cosmetics Product Website',
    description:
      'A modern e-commerce platform showcasing cosmetics products with browsable catalogs, product details, and seamless shopping experience.',
    problem: 'Cosmetics retailers needed an engaging online presence to showcase products and drive sales.',
    impact: 'Increased product visibility and improved customer engagement with intuitive product browsing.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    image: '/project%20images/cosmetics-website.png',
    liveUrl: 'https://tech-solutions-task-z2xj.vercel.app/#',
    githubUrl: 'https://github.com/Ahmad-Rabani/Tech-solutions-task',
    featured: false,
  },
  {
    id: 11,
    title: 'Dental Stripe Platform',
    description:
      'A Next.js dental systems storefront with Strapi CMS — product catalog, categories, journal, testimonials, and contact flows for precision dental equipment.',
    problem:
      'Dental equipment brands needed a modern product site with editable CMS content instead of a static brochure.',
    impact:
      'Gave the brand a CMS-driven catalog with SEO pages and preview fallbacks when the CMS is offline.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Strapi'],
    image: '/project%20images/dental-stripe.jpg',
    liveUrl: 'https://dentel-stripe.vercel.app',
    githubUrl: 'https://github.com/Ahmad-Rabani/dentel-stripe',
    featured: true,
    category: 'Dental',
    role: 'Frontend developer — Next.js storefront + Strapi content model',
    approach:
      'Built the marketing/storefront in Next.js App Router with Tailwind, then wired Strapi collections for products, categories, journal, and testimonials. Preview content keeps the UI designable when Strapi is not configured yet.',
    results: [
      'Live catalog, category, blog, and contact flows on Vercel',
      'Client-editable content via Strapi instead of hard-coded pages',
      'Graceful empty/error states when the CMS is unreachable',
      'SEO-friendly routes with a calm, product-first visual system',
    ],
  },
  {
    id: 12,
    title: 'Dental Clinic Website',
    description:
      'An interactive dental clinic site with treatment pricing, insurance estimate tools, doctor profiles, smile quiz, and appointment-focused CTAs.',
    problem:
      'Dental clinics needed a conversion-focused site that helps patients explore treatments and estimate costs before booking.',
    impact: 'Built a high-engagement clinic experience with transparent pricing and guided patient journeys.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    image: '/project%20images/dental-clinic.jpg',
    liveUrl: '#',
    githubUrl: 'https://github.com/Ahmad-Rabani/gemini-dentel-site',
    featured: true,
    category: 'Dental',
    role: 'Frontend developer — interactive clinic marketing site',
    approach:
      'Focused the homepage on conversion: treatment pricing, insurance estimate tooling, doctor profiles, and a guided smile quiz that routes visitors toward booking CTAs.',
    results: [
      'Transparent treatment pricing and copay-style estimates',
      'Interactive quiz that personalizes the next step for patients',
      'Doctor profiles and appointment-oriented CTAs throughout',
      'Modern Next.js + Tailwind UI with light/dark theme support',
    ],
  },
  {
    id: 5,
    title: 'Dental Website Landing Page',
    description:
      'A professional landing page for a dental practice featuring services, doctor profiles, appointment booking, and patient testimonials.',
    problem:
      'Dental practices needed a professional online presence to attract patients and communicate services effectively.',
    impact: 'Established online credibility and streamlined patient inquiries through professional design.',
    tech: ['React', 'Tailwind CSS', 'HTML'],
    image: '/project%20images/dental-website.png',
    liveUrl: 'https://doctors-landing-page-qsa7.vercel.app/',
    githubUrl: 'https://github.com/Ahmad-Rabani/Doctors-landing-page',
    featured: false,
    category: 'Dental',
  },
  {
    id: 6,
    title: 'Dynamic Email Template Dashboard',
    description:
      'An interactive dashboard application for creating, previewing, and managing dynamic email templates with real-time rendering capabilities.',
    problem: 'Email marketers needed an easy way to design and preview email templates without coding.',
    impact: 'Simplified email template creation process, reducing design-to-deployment time significantly.',
    tech: ['React', 'JavaScript', 'Bootstrap'],
    image: '/project%20images/email-dashboard.png',
    liveUrl: 'https://dashboardapp-kb5m.vercel.app/',
    githubUrl: 'https://github.com/Ahmad-Rabani/dashboardapp',
    featured: false,
  },
  {
    id: 7,
    title: 'Notes App',
    description:
      'A feature-rich notes and task management application allowing users to create, organize, and manage their notes with categories and priorities.',
    problem: 'Users needed a simple yet powerful tool to organize thoughts, tasks, and notes in one place.',
    impact: 'Improved productivity with easy-to-use note management and task tracking capabilities.',
    tech: ['React', 'JavaScript', 'Local Storage'],
    image: '/project%20images/notes-app.png',
    liveUrl: 'https://todo-react-nine-woad.vercel.app/',
    githubUrl: 'https://github.com/Ahmad-Rabani/Notes-React',
    featured: false,
  },
  {
    id: 3,
    title: 'Weather App',
    description:
      'A real-time weather forecasting application with current conditions, 7-day forecasts, and location-based weather data. Features interactive maps and detailed meteorological information.',
    problem:
      'Users needed a clean, intuitive way to access accurate weather information without cluttered interfaces.',
    impact: 'Provides accurate weather data with intuitive UI, helping users plan their day effectively.',
    tech: ['React', 'API Integration', 'Tailwind CSS'],
    image: '/project%20images/weather-app.png',
    liveUrl: 'https://weather-app-plum-one-90.vercel.app/',
    githubUrl: 'https://github.com/Ahmad-Rabani/weather-app',
    featured: false,
  },
];

const FILTERS = [
  { id: 'All', label: 'All' },
  { id: 'Featured', label: 'Featured' },
  { id: 'Garage', label: 'Garage' },
  { id: 'Dental', label: 'Dental' },
  { id: 'React', label: 'React' },
  { id: 'Ant Design', label: 'Ant' },
  { id: 'Tailwind CSS', label: 'Tailwind' },
] as const;
type Filter = (typeof FILTERS)[number]['id'];

export const Projects: React.FC = () => {
  const [active, setActive] = useState<Filter>('All');
  const [caseStudy, setCaseStudy] = useState<Project | null>(null);

  const filtered = PROJECTS.filter((p) => {
    if (active === 'All') return true;
    if (active === 'Featured') return p.featured;
    if (active === 'Garage' || active === 'Dental') return p.category === active;
    return p.tech.some((t) => t === active);
  });

  return (
    <section id="projects" className="section-padding pb-14 sm:pb-16 relative overflow-hidden bg-[var(--color-surface)]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(232,164,53,0.10),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(245,199,106,0.07),transparent_50%)]" />
        <motion.div
          className="absolute top-[12%] right-[8%] w-72 h-72 rounded-full bg-[var(--color-accent)]/12 blur-3xl"
          animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse at center, black 15%, transparent 72%)',
          }}
        />
      </div>

      <div className="section-container relative">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <span className="label-text">My Work</span>
            <div className="divider-line my-3" />
            <h2 className="section-heading">
              Selected{' '}
              <span className="relative inline-block font-display italic font-normal text-[var(--color-text-muted)]">
                projects
                <motion.span
                  className="absolute -bottom-1 left-0 right-0 h-[0.12em] rounded-full bg-[var(--color-accent)]/40"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left' }}
                />
              </span>
            </h2>
            <p className="body-text text-sm mt-4">
              Case studies on featured work — problem, approach, and results, not just a screenshot.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/80 px-3.5 py-1.5 text-[11px] font-body text-[var(--color-text-muted)] shadow-sm shrink-0"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] animate-ping opacity-50" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
            </span>
            <span className="font-semibold text-[var(--color-accent)]">{filtered.length}</span>
            {active === 'All' ? 'projects' : `in ${active}`}
          </motion.div>
        </div>

        {/* Full-width filter rail — scrolls on small screens, no awkward wrap */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="relative mb-10"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 z-10 bg-gradient-to-r from-[var(--color-surface)] to-transparent sm:hidden" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 z-10 bg-gradient-to-l from-[var(--color-surface)] to-transparent sm:hidden" />

          <div className="overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-1 px-1">
            <div
              role="tablist"
              aria-label="Filter projects"
              className="inline-flex min-w-full sm:min-w-0 sm:flex sm:flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/75 backdrop-blur-md shadow-[0_14px_36px_rgba(0,0,0,0.045)]"
            >
              {FILTERS.map(({ id, label }) => {
                const isActive = active === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      playClickSound();
                      setActive(id);
                    }}
                    className={`relative shrink-0 px-3.5 sm:px-4 py-2 rounded-full text-xs font-body font-semibold tracking-wide transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                      isActive
                        ? 'text-charcoal-900'
                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-pill"
                        className="absolute inset-0 rounded-full bg-[var(--color-accent)] shadow-[0_8px_22px_rgba(232,164,53,0.32)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => {
              const useFeatured =
                i === 0 &&
                project.featured &&
                (active === 'All' || active === 'Featured') &&
                Boolean(project.approach || project.results?.length);

              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  featuredLayout={useFeatured}
                  onOpenCaseStudy={setCaseStudy}
                />
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center body-text py-16"
          >
            No projects match this filter yet.
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/70 px-5 py-4 backdrop-blur-sm"
        >
          <div>
            <p className="font-body text-sm font-semibold text-[var(--color-text)]">Want to see more?</p>
            <p className="font-body text-sm text-[var(--color-text-muted)] mt-0.5">
              Experiments, older builds, and WIP live on GitHub.
            </p>
          </div>
          <a
            href="https://github.com/Ahmad-Rabani"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClickSound()}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-body font-semibold text-[var(--color-text)] hover:border-[var(--color-accent)]/40 hover:text-[var(--color-accent)] transition-colors"
          >
            <RiGithubFill size={16} />
            View on GitHub
            <RiArrowRightUpLine size={15} />
          </a>
        </motion.div>
      </div>

      <CaseStudyModal project={caseStudy} onClose={() => setCaseStudy(null)} />
    </section>
  );
};
