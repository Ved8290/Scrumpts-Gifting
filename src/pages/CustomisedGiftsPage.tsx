import React, { useState } from 'react';
import { Palette, Ribbon, ScrollText, Sparkles } from 'lucide-react';
import { EnquiryModal } from '../components/products/EnquiryModal';

const features = [
  {
    icon: ScrollText,
    title: 'Personalised Cards & Themes',
    desc: 'Custom announcement cards, baby names, family messages, or corporate greetings printed cleanly to match your box artwork.',
  },
  {
    icon: Ribbon,
    title: 'Luxury Packaging & Ribbons',
    desc: 'Choose from rigid magnetic boxes, soft boxes, carry bags, and hand-tied satin ribbons in ivory, blush, champagne, or burgundy.',
  },
  {
    icon: Palette,
    title: 'Curated Treat Combinations',
    desc: 'Combine 100% eggless assorted chocolates, roasted almonds and cashews, zesty cranberries, almond pralines, coffee dates, and cookies.',
  },
  {
    icon: Sparkles,
    title: 'Corporate Branding',
    desc: 'Integrate company logos and brand colour accents for client appreciation, employee welcomes, and festive corporate gifting.',
  },
];

export const CustomisedGiftsPage: React.FC = () => {
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <div className="bg-ivory">
      <section className="bg-blush/35 py-16 sm:py-20">
        <div className="luxury-container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="section-eyebrow">Bespoke Studio</p>
            <h1 className="mt-3 font-serif text-3xl font-medium text-burgundy sm:text-5xl">
              Your Vision. Our Creativity.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-darkbrown/80">
              Whether you are welcoming a little one, hosting a celebration, or building a bespoke
              corporate gift box, Scrumpts Gifting tailors every detail around your story.
            </p>
            <button type="button" onClick={() => setEnquiryOpen(true)} className="btn-primary mt-8">
              Start Your Custom Hamper
            </button>
          </div>
          <div className="overflow-hidden rounded-3xl border border-beige shadow-luxury">
            <img
              src="/images/editorial/customised-gifting.png"
              alt="Customised gift packaging essentials"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="luxury-container grid gap-6 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-beige bg-champagne/40 p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ivory text-burgundy shadow-sm">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-medium text-burgundy">{title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-darkbrown/80">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <EnquiryModal product={null} open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  );
};
