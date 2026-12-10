'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { comboService } from '@/services/api';
import { ComboPackage } from '@/types';
import {
  ArrowRight, Phone, Mail, Clock, Check, Menu, X, ChefHat, Truck, Wallet, FileText,
  BellRing, ClipboardList, Building2, GraduationCap, Briefcase, MessageCircle, Plus,
} from 'lucide-react';
import Loader from '@/components/Loader';
import ThaliShowcase from '@/components/ThaliShowcase';
import ThemeToggle from '@/components/ThemeToggle';
import BrandLogo from '@/components/BrandLogo';
import { SITE } from '@/lib/site';

const EASE = [0.16, 1, 0.3, 1] as const;

const NAV = [
  ['#menu', 'Menu'],
  ['#how-it-works', 'How it works'],
  ['#features', 'Features'],
  ['#faq', 'FAQ'],
] as const;

const DISHES = [
  'Dal tadka', 'Paneer butter masala', 'Jeera rice', 'Hot phulkas', 'Rajma chawal', 'Mix veg sabzi',
  'Aloo gobi', 'Kadhi pakoda', 'Chole', 'Fresh salad', 'Raita', 'Gulab jamun',
];

const STEPS = [
  { n: '01', title: 'Create your account', desc: 'Sign up in under a minute with your name, email and mobile number. Your personal meal dashboard is ready instantly.' },
  { n: '02', title: 'Pick your thali', desc: 'Choose a full or half thali, or any combo from the daily menu, for lunch or dinner. Order for today or plan ahead.' },
  { n: '03', title: 'We cook and deliver', desc: 'Your order is confirmed by the kitchen, cooked fresh the same day and delivered hot within the meal window.' },
  { n: '04', title: 'Pay monthly by UPI', desc: 'Every meal is added to your running balance. Pay any amount by UPI and get an instant PDF invoice.' },
];

const FEATURES = [
  { icon: ChefHat, title: 'Cooked fresh, twice a day', desc: 'Home-style dal, sabzi, rice and phulkas prepared fresh for every lunch and dinner service — never reheated leftovers.' },
  { icon: Truck, title: 'On-time lunch and dinner', desc: `Fixed delivery windows: lunch ${SITE.timings.lunch} and dinner ${SITE.timings.dinner}, ${SITE.timings.days.toLowerCase()}.` },
  { icon: ClipboardList, title: 'Every meal on record', desc: 'A day-by-day consumption log shows exactly which tiffin you received and what it cost. No guesswork at month end.' },
  { icon: Wallet, title: 'Running balance, partial payments', desc: 'See your outstanding balance live. Pay the full amount or part of it — your balance always reflects what you have paid.' },
  { icon: FileText, title: 'Instant PDF invoices', desc: 'Each verified payment generates a downloadable tax invoice with itemised meals — ideal for office reimbursements.' },
  { icon: BellRing, title: 'Reminders and alerts', desc: 'Get menu updates, payment confirmations and gentle month-end reminders by email, WhatsApp and push notifications.' },
];

const AUDIENCES = [
  { icon: Briefcase, title: 'Working professionals', desc: 'Skip cooking after a long day. A balanced, home-style meal arrives at your desk or doorstep on schedule.' },
  { icon: GraduationCap, title: 'Students and PG residents', desc: 'Affordable, filling thalis that taste like home, with half-thali options for lighter appetites.' },
  { icon: Building2, title: 'Offices and teams', desc: 'One kitchen for the whole team. Admins approve requests, track daily consumption and export reports as PDF or CSV.' },
];

const FAQS = [
  {
    q: 'How do I order a tiffin from NetDine?',
    a: 'Create a free account, open “Order Thali / Combo” from your dashboard, choose a full or half thali (or a combo) for lunch or dinner and submit. The kitchen confirms your request and the meal is added to your record.',
  },
  {
    q: 'What are the delivery timings?',
    a: `Lunch is delivered between ${SITE.timings.lunch} and dinner between ${SITE.timings.dinner}, ${SITE.timings.days.toLowerCase()}.`,
  },
  {
    q: 'How does payment work?',
    a: 'Instead of paying for every meal, each tiffin is added to your running balance. Pay by UPI whenever you like, submit the UTR / transaction reference, and once it is verified you receive a PDF invoice.',
  },
  {
    q: 'Can I pay only part of my balance?',
    a: 'Yes. Partial payments are supported — your outstanding balance is reduced by exactly the amount you paid, and the rest stays due.',
  },
  {
    q: 'What is the difference between a full and a half thali?',
    a: 'A full thali is a complete meal for a regular appetite; a half thali is a smaller portion at a lower price. The exact dishes for each package are listed in the menu above.',
  },
  {
    q: 'Can I cancel an order?',
    a: 'Yes. A request that is still pending can be cancelled from your dashboard before the kitchen approves it.',
  },
  {
    q: 'Do you provide invoices for office reimbursement?',
    a: 'Yes. Every verified payment generates an itemised PDF invoice with dates, thali type and amount, which you can download any time from “Payments & Invoices”.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/brand/netdine-logo.png`,
      email: SITE.email,
      telephone: SITE.phone.replace(/\s/g, ''),
      contactPoint: [{ '@type': 'ContactPoint', telephone: SITE.phone.replace(/\s/g, ''), contactType: 'customer service', availableLanguage: ['English', 'Hindi'] }],
    },
    {
      '@type': 'FoodEstablishment',
      '@id': `${SITE.url}/#kitchen`,
      name: `${SITE.name} Tiffin Service`,
      url: SITE.url,
      image: `${SITE.url}/brand/og-image.png`,
      description: SITE.description,
      servesCuisine: ['Indian', 'North Indian', 'Home-style'],
      telephone: SITE.phone.replace(/\s/g, ''),
      email: SITE.email,
      priceRange: '₹',
      paymentAccepted: 'UPI, Cash',
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '12:00', closes: '14:30' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '19:30', closes: '21:30' },
      ],
      parentOrganization: { '@id': `${SITE.url}/#organization` },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] uppercase text-gold-500">{children}</p>;
}

export default function PublicHomePage() {
  const { user, isAdmin } = useAuth();
  const [combos, setCombos] = useState<ComboPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'ALL' | 'FULL' | 'HALF'>('ALL');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    (async () => {
      try {
        const res = await comboService.getActiveCombos();
        if (res.success && res.data) setCombos(res.data);
      } catch (err) {
        console.error('Failed to load combos', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Render-style scroll reveal: sections rise into place as they enter the viewport.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.rd-reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.setAttribute('data-in', ''));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-in', '');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [loading]);

  const filteredCombos = combos.filter((c) => activeTab === 'ALL' || c.tiffinType === activeTab);
  const portalHref = user ? (isAdmin ? '/admin' : '/user') : '/login';

  return (
    <div className="min-h-screen text-stone-900 overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Navigation */}
      <motion.header
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="sticky top-0 z-50 bg-ink-900/85 backdrop-blur-md border-b border-stone-200"
      >
        <nav aria-label="Main" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" aria-label="NetDine home" className="flex items-center">
            <BrandLogo className="h-9 sm:h-10 w-auto" priority />
          </Link>

          <ul className="hidden md:flex items-center gap-1 text-sm text-stone-500">
            {NAV.map(([h, t]) => (
              <li key={h}>
                <a href={h} className="rd-slide px-3 py-1.5 rounded-sm hover:text-stone-900">{t}</a>
              </li>
            ))}
          </ul>

          <div className="hidden sm:flex items-center gap-2">
            <ThemeToggle />
            {user ? (
              <Link href={portalHref} className="px-4 h-9 bg-gold-500 text-white text-sm flex items-center gap-2">
                <span>Open dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link href="/login" className="px-3 h-9 flex items-center text-sm text-stone-600 hover:text-stone-900">Sign in</Link>
                <Link href="/register" className="px-4 h-9 bg-gold-500 text-white text-sm flex items-center gap-2">
                  <span>Order now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            )}
          </div>

          <ThemeToggle className="sm:hidden ml-auto mr-2" />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 text-stone-700"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-ink-900 px-4 py-3 space-y-1 text-sm animate-in fade-in">
            {NAV.map(([h, t]) => (
              <a key={h} href={h} onClick={() => setMobileMenuOpen(false)} className="block px-2 py-2 text-stone-700">{t}</a>
            ))}
            <Link href={portalHref} className="block px-2 py-2 text-gold-500 font-medium">
              {user ? 'Open dashboard' : 'Sign in / Order now'}
            </Link>
          </div>
        )}
      </motion.header>

      <main>
        {/* Hero */}
        <section aria-labelledby="hero-title" className="relative border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-24 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, ease: EASE }}
              className="lg:col-span-6 space-y-7 text-center lg:text-left"
            >
              <Eyebrow>Daily tiffin service · Lunch &amp; dinner</Eyebrow>
              <h1 id="hero-title" className="font-display text-[44px] leading-[1.02] sm:text-6xl lg:text-7xl text-stone-900">
                Home-style tiffin,
                <br />
                <span className="text-gold-500">delivered every day.</span>
              </h1>
              <p className="text-base sm:text-lg text-stone-500 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                NetDine brings fresh, ghar jaisa khana — dal, sabzi, rice and hot phulkas — to professionals, students
                and offices. Order online, track every meal, and settle your monthly balance by UPI with instant PDF invoices.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <Link href={user ? portalHref : '/register'} className="w-full sm:w-auto px-6 h-11 bg-gold-500 text-white text-sm flex items-center justify-center gap-2">
                  <span>{user ? 'Go to my dashboard' : 'Start your tiffin plan'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="#menu" className="w-full sm:w-auto px-6 h-11 border border-stone-300 hover:border-stone-900 text-sm text-stone-900 flex items-center justify-center rounded-sm transition-colors">
                  View today&apos;s menu
                </a>
              </div>

              <ul className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 pt-2 text-[11px] uppercase text-stone-500">
                {['Full & half thali', 'Pay monthly by UPI', 'PDF invoices'].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-gold-500" /> {t}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
              className="lg:col-span-6 relative"
            >
              <div className="relative w-full h-[340px] sm:h-[460px] lg:h-[520px]">
                <ThaliShowcase />
                <div className="absolute top-6 left-0 sm:left-4 z-30 bg-ink-900 border border-stone-200 px-4 py-3 flex items-center gap-3">
                  <Truck className="w-5 h-5 text-gold-500" />
                  <div>
                    <p className="text-[10px] uppercase text-stone-400">Lunch window</p>
                    <p className="text-sm text-stone-900 font-medium">{SITE.timings.lunch}</p>
                  </div>
                </div>
                <div className="absolute bottom-6 right-0 sm:right-2 z-30 bg-ink-900 border border-stone-200 px-4 py-3 flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gold-500" />
                  <div>
                    <p className="text-[10px] uppercase text-stone-400">Dinner window</p>
                    <p className="text-sm text-stone-900 font-medium">{SITE.timings.dinner}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Marquee band (Render-style drift) */}
        <div aria-hidden className="rd-marquee-wrap overflow-hidden border-b border-stone-200 bg-ink-900 py-4">
          <div className="rd-marquee flex w-max gap-10 whitespace-nowrap text-[12px] uppercase text-stone-500">
            {[...DISHES, ...DISHES].map((d, i) => (
              <span key={i} className="flex items-center gap-10">
                {d}
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
              </span>
            ))}
          </div>
        </div>

        {/* Menu */}
        <section id="menu" aria-labelledby="menu-title" className="rd-reveal py-20 lg:py-28 border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <Eyebrow>Menu &amp; pricing</Eyebrow>
                <h2 id="menu-title" className="font-display text-4xl sm:text-5xl text-stone-900">Thalis and combos for every appetite</h2>
                <p className="text-stone-500">
                  Transparent per-meal pricing. Choose a full thali for a complete meal or a half thali for a lighter one —
                  every package lists exactly what is included.
                </p>
              </div>
              <div role="tablist" aria-label="Filter packages" className="inline-flex border border-stone-200 p-1 self-start lg:self-auto">
                {(['ALL', 'FULL', 'HALF'] as const).map((tab) => (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={activeTab === tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-1.5 text-sm transition-colors ${
                      activeTab === tab ? 'bg-stone-900 text-ink-900' : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    {tab === 'ALL' ? 'All' : tab === 'FULL' ? 'Full thali' : 'Half thali'}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="py-16"><Loader text="Loading today's menu..." /></div>
            ) : filteredCombos.length === 0 ? (
              <p className="text-stone-500 py-10 border border-dashed border-stone-300 text-center">
                Today&apos;s menu is being prepared. Please check back soon or call us at{' '}
                <a href={SITE.phoneHref} className="text-stone-900 underline">{SITE.phone}</a>.
              </p>
            ) : (
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-stone-200">
                <AnimatePresence>
                  {filteredCombos.map((combo) => (
                    <motion.article
                      key={combo.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="group border-r border-b border-stone-200 p-6 sm:p-8 flex flex-col justify-between bg-ink-900 hover:bg-stone-50 transition-colors"
                    >
                      <div className="space-y-5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] uppercase text-stone-500">{combo.tiffinType === 'FULL' ? 'Full thali' : 'Half thali'}</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                        </div>
                        <div>
                          <h3 className="font-display text-2xl text-stone-900">{combo.name}</h3>
                          {combo.description && <p className="text-sm text-stone-500 mt-1.5 leading-relaxed">{combo.description}</p>}
                        </div>
                        <p className="font-display text-5xl text-stone-900">
                          <span className="text-2xl align-top mr-0.5">₹</span>
                          {Number(combo.price).toFixed(0)}
                          <span className="text-sm text-stone-400 ml-1">/ meal</span>
                        </p>
                        {combo.includedItems?.length ? (
                          <ul className="space-y-2 border-t border-stone-200 pt-5">
                            {combo.includedItems.map((dish, idx) => (
                              <li key={idx} className="flex items-center gap-2.5 text-sm text-stone-700">
                                <Check className="w-4 h-4 text-gold-500 shrink-0" />
                                <span>{dish}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                      <Link href={user ? portalHref : '/register'} className="mt-8 w-full h-10 bg-gold-500 text-white text-sm flex items-center justify-between px-4">
                        <span>Order this thali</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" aria-labelledby="how-title" className="rd-reveal py-20 lg:py-28 border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="space-y-3 max-w-2xl">
              <Eyebrow>How it works</Eyebrow>
              <h2 id="how-title" className="font-display text-4xl sm:text-5xl text-stone-900">From sign-up to your first meal in four steps</h2>
            </div>
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-stone-200">
              {STEPS.map((s) => (
                <li key={s.n} className="border-r border-b border-stone-200 p-6 sm:p-8 space-y-4 bg-ink-900">
                  <span className="font-mono text-sm text-gold-500">{s.n}</span>
                  <h3 className="font-display text-xl text-stone-900">{s.title}</h3>
                  <p className="text-sm text-stone-500 leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features */}
        <section id="features" aria-labelledby="features-title" className="rd-reveal py-20 lg:py-28 border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="space-y-3 max-w-2xl">
              <Eyebrow>Why NetDine</Eyebrow>
              <h2 id="features-title" className="font-display text-4xl sm:text-5xl text-stone-900">Good food, with none of the hisaab-kitaab hassle</h2>
              <p className="text-stone-500">
                A tiffin service is only as good as its consistency. NetDine pairs fresh daily cooking with a simple online
                ledger, so you always know what you ate and what you owe.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-stone-200">
              {FEATURES.map((f) => (
                <div key={f.title} className="border-r border-b border-stone-200 p-6 sm:p-8 space-y-3 bg-ink-900 hover:bg-stone-50 transition-colors">
                  <f.icon strokeWidth={1.5} className="w-6 h-6 text-gold-500" />
                  <h3 className="font-display text-lg text-stone-900">{f.title}</h3>
                  <p className="text-sm text-stone-500 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section aria-labelledby="audience-title" className="rd-reveal py-20 lg:py-28 border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <Eyebrow>Who it&apos;s for</Eyebrow>
              <h2 id="audience-title" className="font-display text-4xl text-stone-900">A tiffin service built around your routine</h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-px bg-stone-200 border border-stone-200">
              {AUDIENCES.map((a) => (
                <div key={a.title} className="bg-ink-900 p-6 space-y-3">
                  <a.icon strokeWidth={1.5} className="w-5 h-5 text-stone-900" />
                  <h3 className="font-display text-lg text-stone-900">{a.title}</h3>
                  <p className="text-sm text-stone-500 leading-relaxed">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section aria-label="Food gallery" className="rd-reveal py-16 border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-stone-200 border border-stone-200">
              {[
                ['photo-1546833999-b9f581a1996d', 'Indian thali with dal, sabzi, rice and roti'],
                ['photo-1617692855027-33b14f061079', 'Bowl of home-style dal tadka'],
                ['photo-1626777552726-4a6b54c97e46', 'Fresh paneer curry served for lunch'],
                ['photo-1565557623262-b51c2513a641', 'North Indian curry with rice'],
              ].map(([id, alt]) => (
                <div key={id} className="overflow-hidden bg-ink-900">
                  <img
                    src={`https://images.unsplash.com/${id}?q=80&w=600&auto=format&fit=crop`}
                    className="h-44 sm:h-56 w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                    alt={alt}
                    loading="lazy"
                    width={600}
                    height={400}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="rd-reveal py-20 lg:py-28 border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <Eyebrow>FAQ</Eyebrow>
              <h2 id="faq-title" className="font-display text-4xl text-stone-900">Frequently asked questions</h2>
              <p className="text-sm text-stone-500">
                Still have a question? Call{' '}
                <a href={SITE.phoneHref} className="text-stone-900 underline underline-offset-2">{SITE.phone}</a> or message us on{' '}
                <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-stone-900 underline underline-offset-2">WhatsApp</a>.
              </p>
            </div>
            <dl className="lg:col-span-8 border-t border-stone-200">
              {FAQS.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div key={f.q} className="border-b border-stone-200">
                    <dt>
                      <button
                        onClick={() => setOpenFaq(open ? null : i)}
                        aria-expanded={open}
                        className="w-full flex items-center justify-between gap-6 py-5 text-left text-stone-900 hover:text-gold-500 transition-colors"
                      >
                        <span className="font-medium">{f.q}</span>
                        <Plus className={`w-4 h-4 shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
                      </button>
                    </dt>
                    <dd
                      className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                    >
                      <p className="overflow-hidden text-sm text-stone-500 leading-relaxed pr-10">
                        <span className="block pb-5">{f.a}</span>
                      </p>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </section>

        {/* CTA */}
        <section aria-labelledby="cta-title" className="rd-reveal bg-stone-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-[11px] uppercase text-gold-300">Start today</p>
              <h2 id="cta-title" className="font-display text-4xl sm:text-5xl text-ink-900">Tomorrow&apos;s lunch is one sign-up away.</h2>
              <p className="text-stone-400">Create your free NetDine account, pick a thali and let us handle the cooking.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={user ? portalHref : '/register'}
                className="rd-accent px-6 h-11 bg-gold-500 hover:bg-gold-400 text-white text-sm flex items-center justify-center gap-2 rounded-sm transition-colors"
              >
                <span>{user ? 'Open dashboard' : 'Create free account'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 h-11 border border-stone-600 hover:border-ink-900 text-ink-900 text-sm flex items-center justify-center gap-2 rounded-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp us</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-ink-900 text-stone-500 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <BrandLogo className="h-9 w-auto" />
            <p className="text-sm leading-relaxed max-w-xs">
              Home-style tiffin service with online ordering, a running meal ledger, UPI payments and instant PDF invoices.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 space-y-3">
            <p className="text-[11px] uppercase text-stone-400">Explore</p>
            <ul className="space-y-2">
              {NAV.map(([h, t]) => (
                <li key={h}><a href={h} className="hover:text-stone-900 transition-colors">{t}</a></li>
              ))}
              <li><Link href="/login" className="hover:text-stone-900 transition-colors">Sign in</Link></li>
            </ul>
          </nav>

          <div className="md:col-span-3 space-y-3">
            <p className="text-[11px] uppercase text-stone-400">Delivery timings</p>
            <ul className="space-y-2">
              <li className="flex justify-between gap-4"><span>Lunch</span><span className="text-stone-900">{SITE.timings.lunch}</span></li>
              <li className="flex justify-between gap-4"><span>Dinner</span><span className="text-stone-900">{SITE.timings.dinner}</span></li>
              <li className="flex justify-between gap-4"><span>Days</span><span className="text-stone-900">{SITE.timings.days}</span></li>
            </ul>
          </div>

          <address className="md:col-span-3 space-y-3 not-italic">
            <p className="text-[11px] uppercase text-stone-400">Contact</p>
            <ul className="space-y-2">
              <li>
                <a href={SITE.phoneHref} className="flex items-center gap-2 hover:text-stone-900 transition-colors">
                  <Phone className="w-4 h-4" /> {SITE.phone}
                </a>
              </li>
              <li>
                <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-stone-900 transition-colors">
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-stone-900 transition-colors">
                  <Mail className="w-4 h-4" /> {SITE.email}
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div className="border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs">
            <span>© {new Date().getFullYear()} NetDine. All rights reserved.</span>
            <span className="font-mono uppercase text-[11px]">Fresh · On time · Paperless</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
