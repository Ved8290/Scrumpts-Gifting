import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_LOCATION,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

const schema = z.object({
  customerName: z.string().min(2, 'Please enter your name'),
  phone: z.string().min(8, 'Valid phone number required'),
  quantity: z.coerce.number().int().min(1),
  eventType: z.string().optional(),
  deliveryLocation: z.string().optional(),
  message: z.string().min(5, 'Please share a brief message'),
});

type FormValues = z.infer<typeof schema>;

export const ContactPage: React.FC = () => {
  const [waLink, setWaLink] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { quantity: 10 },
  });

  const onSubmit = (values: FormValues) => {
    const lines = [
      'Hello Scrumpts Gifting, I have a gifting enquiry:',
      '',
      `*Name:* ${values.customerName}`,
      `*Phone:* ${values.phone}`,
      `*Approx. Quantity:* ${values.quantity} boxes`,
      values.eventType ? `*Occasion:* ${values.eventType}` : '',
      values.deliveryLocation ? `*Delivery City:* ${values.deliveryLocation}` : '',
      `*Message:* ${values.message}`,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    setWaLink(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    reset({ quantity: 10 });
  };

  return (
    <div className="bg-ivory py-16 sm:py-20">
      <div className="luxury-container grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="section-eyebrow">Get In Touch</p>
          <h1 className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl">
            Let&apos;s Curate Something Memorable.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-darkbrown/80">
            Reach out directly on WhatsApp for custom quotations, sample box requests, bulk orders
            (MOQ 10 boxes), or corporate gifting proposals.
          </p>

          <div className="mt-8 space-y-4 rounded-2xl border border-beige bg-champagne/55 p-6 text-sm">
            <a
              href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`}
              className="flex items-start gap-3 text-darkbrown hover:text-burgundy"
            >
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-darkbrown hover:text-burgundy"
            >
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
              <span>WhatsApp Quick Enquiry</span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-darkbrown hover:text-burgundy"
            >
              <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
            <div className="flex items-start gap-3 text-darkbrown">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
              <span>{BUSINESS_LOCATION}</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-beige bg-ivory p-7 shadow-luxury sm:p-9 lg:col-span-3">
          {waLink ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#25D366]" />
              <h2 className="mt-3 font-serif text-2xl text-burgundy">Opening WhatsApp</h2>
              <p className="mt-2 text-sm text-darkbrown/80">
                Your message is ready to send directly to Scrumpts Gifting on WhatsApp.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !bg-[#25D366] hover:!bg-[#1FB858]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Open WhatsApp Again
                </a>
                <button type="button" onClick={() => setWaLink('')} className="btn-secondary">
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <h2 className="font-serif text-2xl font-medium text-burgundy">
                Send an Enquiry on WhatsApp
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium">Full Name *</label>
                  <input {...register('customerName')} className="luxury-input" />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-red-600">{errors.customerName.message}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium">Phone / WhatsApp *</label>
                  <input {...register('phone')} className="luxury-input" />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                  )}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium">Approx. Quantity *</label>
                  <input {...register('quantity')} type="number" min={1} className="luxury-input" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium">Occasion / Event</label>
                  <input {...register('eventType')} className="luxury-input" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium">Delivery City</label>
                  <input {...register('deliveryLocation')} className="luxury-input" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Message *</label>
                <textarea {...register('message')} rows={4} className="luxury-input" />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
                )}
              </div>
              <button
                type="submit"
                className="btn-primary w-full !bg-[#25D366] hover:!bg-[#1FB858]"
              >
                <MessageCircle className="h-4 w-4" />
                Continue on WhatsApp
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
