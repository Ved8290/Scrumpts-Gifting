import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift, Heart, PartyPopper, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const events = [
  {
    icon: Sparkles,
    title: 'Baby Announcements',
    desc: 'Customised boxes celebrating baby boys, baby girls, and twins with personalised announcement cards.',
    cta: '/products?category=baby-boy-announcement',
  },
  {
    icon: Heart,
    title: 'Baby Showers & Godh Bharai',
    desc: 'Soft pastel hampers filled with 100% eggless chocolates, almond nutties, pralines, and keepsake cards.',
    cta: '/products?category=baby-shower-hampers',
  },
  {
    icon: Gift,
    title: 'Weddings & Return Gifts',
    desc: 'Elegant invitation boxes and bespoke guest favours styled around your wedding palette.',
    cta: '/contact',
  },
  {
    icon: PartyPopper,
    title: 'Birthdays & Celebrations',
    desc: 'Thoughtful curated hampers and themed boxes tailored for milestone birthdays and family gatherings.',
    cta: '/contact',
  },
];

export const EventGiftingPage: React.FC = () => (
  <div className="bg-ivory py-16 sm:py-20">
    <div className="luxury-container">
      <div className="mx-auto max-w-3xl text-center">
        <p className="section-eyebrow">Celebrations &amp; Return Favours</p>
        <h1 className="mt-3 font-serif text-3xl font-medium text-burgundy sm:text-5xl">
          Event Gifting, Beautifully Curated.
        </h1>
        <p className="mt-4 text-base text-darkbrown/80">
          Every family milestone deserves a keepsake your guests remember. From intimate baby
          showers to grand wedding celebrations, we design and assemble bulk event hampers (MOQ 10
          boxes) with seamless coordination.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {events.map(({ icon: Icon, title, desc, cta }) => (
          <div key={title} className="luxury-card flex flex-col justify-between p-8">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-champagne text-burgundy">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-medium text-burgundy">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-darkbrown/80">{desc}</p>
            </div>
            <Link
              to={cta}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-burgundy hover:text-gold-dark"
            >
              Explore Options <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-3xl border border-beige bg-champagne p-10 text-center">
        <h2 className="font-serif text-2xl font-medium text-burgundy sm:text-3xl">
          Planning an upcoming celebration?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-darkbrown/80">
          Share your event date, theme, and guest count—we will prepare a curated hamper proposal.
        </p>
        <a
          href={buildWhatsAppUrl('Hello Scrumpts Gifting, I would like to enquire about event gifting.')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-6"
        >
          Chat on WhatsApp
        </a>
      </div>
    </div>
  </div>
);
