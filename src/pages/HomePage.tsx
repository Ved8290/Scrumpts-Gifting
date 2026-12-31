import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import {
  ArrowRight,
  Award,
  Briefcase,
  Gift,
  Heart,
  MessageCircle,
  Palette,
  Sparkles,
} from 'lucide-react';
import { api } from '../services/api';
import type { Category, Product } from '../utils/types';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { ProductCard } from '../components/products/ProductCard';
import { EnquiryModal } from '../components/products/EnquiryModal';

const occasions = [
  {
    title: 'Baby Announcements',
    desc: 'Personalised boxes celebrating the arrival of a baby boy, baby girl, or twins.',
    to: '/products?category=baby-boy-announcement',
  },
  {
    title: 'Baby Showers',
    desc: 'Soft pastel hampers crafted as thoughtful keepsakes for parents-to-be and guests.',
    to: '/products?category=baby-shower-hampers',
  },
  {
    title: 'Weddings & Return Gifts',
    desc: 'Elegant invitation boxes and celebratory favours customised to your wedding theme.',
    to: '/event-gifting',
  },
  {
    title: 'Birthdays & Personal Parties',
    desc: 'Playful and sophisticated curated boxes tailored for milestone celebrations.',
    to: '/event-gifting',
  },
  {
    title: 'Festivals & Seasonal Gifting',
    desc: 'Dry fruits, artisanal chocolates, and gourmet treats packed for festive sharing.',
    to: '/customised-gifts',
  },
];

const pillars = [
  {
    icon: Award,
    title: 'Premium Quality',
    desc: 'Every hamper is 100% eggless and alcohol-free, filled with carefully selected chocolates, nuts, and gourmet treats.',
  },
  {
    icon: Palette,
    title: 'Creative Presentation',
    desc: 'From rigid magnetic keepsake boxes to custom artwork and satin ribbons, presentation is our signature.',
  },
  {
    icon: Heart,
    title: 'Personalised Solutions',
    desc: 'Customised greeting cards, names, themes, and curated combinations designed around your celebration.',
  },
  {
    icon: Briefcase,
    title: 'Corporate Gifting Expertise',
    desc: 'Dedicated bulk gifting support (MOQ 10 boxes) with custom branding for clients, teams, and corporate events.',
  },
];

const steps = [
  { num: '01', title: 'Explore', desc: 'Browse our curated hampers across baby announcements, baby showers, dry fruits, and chocolates.' },
  { num: '02', title: 'Select', desc: 'Choose your preferred hamper box, treats combination, and quantity (bulk MOQ: 10 boxes).' },
  { num: '03', title: 'Personalise', desc: 'Share your names, custom greeting card message, theme palette, or company branding.' },
  { num: '04', title: 'Deliver', desc: 'Confirm with 50% advance payment; we carefully craft, pack, and dispatch to your location.' },
];

export const HomePage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [featured, setFeatured] = useState<Product[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [apiUnavailable, setApiUnavailable] = useState(false);
  const [enquiryProduct, setEnquiryProduct] = useState<Product | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const heroBgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          api.get('/categories'),
          api.get('/products', { params: { featured: 'true', limit: 8 } }),
        ]);
        setCategories(catRes.data.categories || []);
        setFeatured(prodRes.data.products || []);
      } catch {
        setApiUnavailable(true);
      } finally {
        setLoadingData(false);
      }
    };
    loadHomeData();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroBgRef.current) return;

    const handleScroll = () => {
      const y = window.scrollY;
      gsap.to(heroBgRef.current, {
        y: y * 0.14,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-ivory">
      {/* SECTION 1 – HERO */}
      <section className="relative min-h-[82vh] overflow-hidden bg-champagne">
        <img
          ref={heroBgRef}
          src="/images/hero/hero-luxury-hampers.png"
          alt="Luxury Scrumpts Gifting hampers on warm ivory linen"
          className="absolute inset-0 h-full w-full scale-105 object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ivory/95 via-ivory/82 to-ivory/15" />

        <div className="luxury-container relative z-10 flex min-h-[82vh] items-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-ivory/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-burgundy backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
              Thoughtfully Curated. Beautifully Gifted.
            </span>

            <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.12] text-burgundy sm:text-5xl lg:text-6xl">
              Gifting That Creates Lasting Impressions.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-darkbrown/80 sm:text-lg">
              Thoughtfully curated hampers, beautifully personalised gifts, and unforgettable
              gifting experiences for every occasion.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/products" className="btn-primary">
                Explore Our Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/customised-gifts" className="btn-secondary">
                Create Your Custom Hamper
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 – BRAND INTRODUCTION */}
      <section className="py-20 sm:py-24">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="mx-auto max-w-3xl text-center"
          >
            <img
              src="/brand/scrumpts-logo-icon.svg"
              alt=""
              className="mx-auto mb-5 h-14 w-14 opacity-90"
            />
            <p className="section-eyebrow">Scrumpts Gifting • Navi Mumbai</p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-burgundy sm:text-4xl">
              More Than a Gift. A Beautiful Expression.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-darkbrown/80">
              At Scrumpts Gifting, every box is crafted to feel personal, refined, and memorable.
              From 100% eggless and alcohol-free gourmet assortments to bespoke invitation boxes
              and satin-wrapped keepsakes, we help families, event hosts, and businesses turn
              meaningful milestones into lasting memories.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 – SHOP BY CATEGORY */}
      <section className="bg-champagne/60 py-20 sm:py-24">
        <div className="luxury-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-eyebrow">Curated Collections</p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl">
                Shop by Category
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-burgundy hover:text-gold-dark"
            >
              View Full Catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loadingData ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-72 animate-pulse rounded-2xl bg-beige/60" />
              ))}
            </div>
          ) : categories.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((cat, idx) => (
                <motion.div
                  key={cat._id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                >
                  <Link
                    to={
                      cat.slug === 'corporate-gifting'
                        ? '/corporate-gifting'
                        : cat.slug === 'customised-gift-hampers'
                        ? '/customised-gifts'
                        : `/products?category=${cat.slug}`
                    }
                    className="luxury-card group block h-full"
                  >
                    <div className="aspect-square overflow-hidden bg-beige/40">
                      <img
                        src={cat.image || '/images/products/dry-fruits-nutties-hamper.png'}
                        alt={cat.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif text-lg font-medium text-darkbrown group-hover:text-burgundy">
                        {cat.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-darkbrown/70">
                        {cat.description}
                      </p>
                      {typeof cat.productCount === 'number' && cat.productCount > 0 && (
                        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                          {cat.productCount} hampers
                        </p>
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-beige bg-ivory p-8 text-center">
              <p className="font-serif text-xl text-burgundy">
                Connect MongoDB to load live categories
              </p>
              <p className="mt-2 text-sm text-darkbrown/70">
                {apiUnavailable
                  ? 'The backend API server is not reachable yet. Configure server/.env and run `npm run seed` to populate all verified PDF catalogue categories.'
                  : 'No active categories found in the database yet.'}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4 – FEATURED COLLECTION */}
      <section className="py-20 sm:py-24">
        <div className="luxury-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-eyebrow">Verified Catalogue Picks</p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl">
                Featured Collection
              </h2>
            </div>
            <Link
              to="/products?featured=true"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-burgundy hover:text-gold-dark"
            >
              Browse All Featured
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loadingData ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-96 animate-pulse rounded-2xl bg-champagne" />
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((product, idx) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  index={idx}
                  onEnquire={(p) => {
                    setEnquiryProduct(p);
                    setEnquiryOpen(true);
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-beige bg-champagne/40 p-10 text-center">
              <Gift className="mx-auto h-10 w-10 text-gold" />
              <h3 className="mt-3 font-serif text-2xl text-burgundy">
                Live Catalogue Ready for Database Connection
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm text-darkbrown/75">
                Products are served exclusively from MongoDB (zero hardcoded dummy cards). Run the
                verified seed script against your MongoDB Atlas cluster to display all 76 catalogue
                hampers here immediately.
              </p>
              <Link to="/contact" className="btn-primary mt-6">
                Enquire Directly
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5 – CORPORATE GIFTING */}
      <section className="bg-champagne py-20 sm:py-24">
        <div className="luxury-container grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="overflow-hidden rounded-3xl border border-beige shadow-luxury"
          >
            <img
              src="/images/editorial/corporate-gifting.png"
              alt="Luxury corporate gift hampers with satin ribbons"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <p className="section-eyebrow">Corporate &amp; Bulk Solutions</p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-burgundy sm:text-4xl">
              Make Every Business Relationship More Meaningful.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-darkbrown/80">
              Elevate client appreciation, employee welcomes, festive gifting, and corporate events
              with custom-branded hampers designed to reflect your organisation's standards. Bulk
              orders start at just 10 boxes, with sample boxes available upon request.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-darkbrown/80">
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Branded rigid boxes, custom greeting cards, and satin ribbon palettes
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                100% eggless and alcohol-free gourmet assortments suited for every team
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Tailored quotations for corporate milestones and bulk quantities
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/corporate-gifting" className="btn-primary">
                Request Corporate Proposal
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 6 – GIFTING FOR EVERY OCCASION */}
      <section className="py-20 sm:py-24">
        <div className="luxury-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Celebrations &amp; Milestones</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl">
              Gifting for Every Occasion
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {occasions.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <Link
                  to={item.to}
                  className="flex h-full flex-col justify-between rounded-2xl border border-beige bg-ivory p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-luxury"
                >
                  <div>
                    <p className="font-display text-sm italic text-gold-dark">0{idx + 1}</p>
                    <h3 className="mt-2 font-serif text-lg font-medium text-burgundy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-darkbrown/75">{item.desc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-darkbrown">
                    Explore <ArrowRight className="h-3.5 w-3.5 text-gold-dark" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 – CUSTOMISED GIFTING */}
      <section className="bg-blush/35 py-20 sm:py-24">
        <div className="luxury-container grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="order-2 lg:order-1"
          >
            <p className="section-eyebrow">Bespoke Studio</p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-burgundy sm:text-4xl">
              Your Vision. Our Creativity.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-darkbrown/80">
              Personalise every detail—from custom announcement cards and themed box artwork to
              hand-tied satin ribbons, corporate logos, and curated combinations of chocolates, dry
              fruits, pralines, cookies, and dates.
            </p>
            <div className="mt-8">
              <Link to="/customised-gifts" className="btn-primary">
                Design Your Custom Hamper
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="order-1 overflow-hidden rounded-3xl border border-beige shadow-luxury lg:order-2"
          >
            <img
              src="/images/editorial/customised-gifting.png"
              alt="Customised gift wrapping with satin ribbons and wax-sealed card"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* SECTION 8 – WHY CHOOSE US */}
      <section className="py-20 sm:py-24">
        <div className="luxury-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Our Standards</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl">
              Why Choose Scrumpts Gifting?
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, desc }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="rounded-2xl border border-beige bg-champagne/45 p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ivory text-burgundy">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium text-burgundy">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-darkbrown/75">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 – HOW IT WORKS */}
      <section className="bg-champagne/70 py-20 sm:py-24">
        <div className="luxury-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-eyebrow">Seamless Process</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl">
              How It Works
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="relative rounded-2xl border border-beige bg-ivory p-7 shadow-soft"
              >
                <span className="font-serif text-4xl font-light text-gold/70">{step.num}</span>
                <h3 className="mt-3 font-serif text-xl font-medium text-burgundy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-darkbrown/75">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 – FINAL CTA */}
      <section className="bg-burgundy py-20 text-ivory sm:py-24">
        <div className="luxury-container text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
            Begin Your Gifting Journey
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl font-serif text-3xl font-medium sm:text-4xl lg:text-5xl">
            Let&apos;s Make Your Next Celebration Extraordinary.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base">
            Share your occasion, quantity, and personalisation ideas—our team in Seawoods, Navi
            Mumbai will craft a bespoke quotation for you.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-medium text-burgundy shadow-soft transition-all hover:bg-champagne"
            >
              Start Your Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gold-light/70 px-7 py-3.5 text-sm font-medium text-ivory transition-all hover:bg-gold/20"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <EnquiryModal
        product={enquiryProduct}
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
};
