import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_LOCATION,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  buildWhatsAppUrl,
} from '../../utils/whatsapp';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gold/25 bg-[#2F1520] text-ivory/90">
      <div className="luxury-container py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <img
              src="/brand/scrumpts-logo-white.svg"
              alt="Scrumpts Gifting"
              className="h-12 w-auto"
            />
            <p className="font-display text-lg italic text-gold-light">
              Thoughtfully Curated. Beautifully Gifted.
            </p>
            <p className="text-sm leading-relaxed text-ivory/70">
              100% eggless and alcohol-free curated gift hampers for baby announcements, baby
              showers, celebrations, events, and corporate gifting.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-base font-medium text-gold-light">Explore</h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li><Link to="/" className="transition-colors hover:text-gold-light">Home</Link></li>
              <li><Link to="/products" className="transition-colors hover:text-gold-light">Our Collection</Link></li>
              <li><Link to="/corporate-gifting" className="transition-colors hover:text-gold-light">Corporate Gifting</Link></li>
              <li><Link to="/event-gifting" className="transition-colors hover:text-gold-light">Event Gifting</Link></li>
              <li><Link to="/customised-gifts" className="transition-colors hover:text-gold-light">Customised Gifts</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-gold-light">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-base font-medium text-gold-light">Categories</h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li><Link to="/products?category=baby-boy-announcement" className="transition-colors hover:text-gold-light">Baby Boy Announcement</Link></li>
              <li><Link to="/products?category=baby-girl-announcement" className="transition-colors hover:text-gold-light">Baby Girl Announcement</Link></li>
              <li><Link to="/products?category=baby-shower-hampers" className="transition-colors hover:text-gold-light">Baby Shower Hampers</Link></li>
              <li><Link to="/products?category=dry-fruit-hampers" className="transition-colors hover:text-gold-light">Dry Fruit &amp; Nut Hampers</Link></li>
              <li><Link to="/products?category=chocolate-hampers" className="transition-colors hover:text-gold-light">Chocolate Boxes</Link></li>
              <li><Link to="/products?category=pralines-and-treats" className="transition-colors hover:text-gold-light">Pralines, Dates &amp; Treats</Link></li>
            </ul>
          </div>

          <div className="space-y-3 text-sm text-ivory/80">
            <h3 className="mb-4 font-serif text-base font-medium text-gold-light">Connect With Us</h3>
            <a
              href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`}
              className="flex items-start gap-2.5 transition-colors hover:text-gold-light"
            >
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 transition-colors hover:text-gold-light"
            >
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 transition-colors hover:text-gold-light"
            >
              <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{BUSINESS_LOCATION}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Scrumpts Gifting. All rights reserved.</p>
          <p> <a href="https://api.whatsapp.com/send/?phone=918767375114" target="_blank" rel="noopener noreferrer">Design By <b> Ved Mahajan </b> </a></p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-gold-light">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold-light">Terms &amp; Conditions</Link>
            <Link to="/admin" className="hover:text-gold-light">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
