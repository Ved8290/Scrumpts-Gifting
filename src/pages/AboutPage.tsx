import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Heart, Sparkles } from 'lucide-react';
import { BUSINESS_LOCATION } from '../utils/whatsapp';

export const AboutPage: React.FC = () => (
  <div className="bg-ivory py-16 sm:py-20">
    <div className="luxury-container">
      <div className="mx-auto max-w-3xl text-center">
        <img
          src="/brand/scrumpts-monogram.png"
          alt="Scrumpts Gifting Monogram"
          className="mx-auto mb-6 h-24 w-24 rounded-full border border-gold/40 object-cover shadow-soft"
        />
        <p className="section-eyebrow">Our Brand Story</p>
        <h1 className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-5xl">
          More Than a Gift. A Beautiful Expression.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-darkbrown/80">
          Based in {BUSINESS_LOCATION}, Scrumpts Gifting creates luxury curated gift hampers for
          families, event organisers, and corporate partners. Every hamper reflects our core
          promise: <em>Thoughtfully Curated. Beautifully Gifted.</em>
        </p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-beige bg-champagne/45 p-8">
          <Award className="h-6 w-6 text-burgundy" />
          <h2 className="mt-4 font-serif text-xl font-medium text-burgundy">
            100% Eggless &amp; Alcohol-Free
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-darkbrown/75">
            Every edible assortment in our catalogue is prepared to be 100% eggless and
            alcohol-free—suited for welcoming every guest and family member.
          </p>
        </div>
        <div className="rounded-2xl border border-beige bg-champagne/45 p-8">
          <Sparkles className="h-6 w-6 text-burgundy" />
          <h2 className="mt-4 font-serif text-xl font-medium text-burgundy">
            Thoughtful Presentation
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-darkbrown/75">
            Rigid magnetic boxes, soft pastel themes, carry bags, satin ribbons, and custom
            announcement cards crafted with close attention to detail.
          </p>
        </div>
        <div className="rounded-2xl border border-beige bg-champagne/45 p-8">
          <Heart className="h-6 w-6 text-burgundy" />
          <h2 className="mt-4 font-serif text-xl font-medium text-burgundy">
            Built for Every Milestone
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-darkbrown/75">
            From baby boy and baby girl announcements to baby showers, weddings, festive gifting,
            and corporate bulk orders (MOQ 10 boxes).
          </p>
        </div>
      </div>

      <div className="mt-14 text-center">
        <Link to="/products" className="btn-primary">
          Explore Our Collection
        </Link>
      </div>
    </div>
  </div>
);
