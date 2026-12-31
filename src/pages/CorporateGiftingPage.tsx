import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Building2, CheckCircle2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const schema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  contactPerson: z.string().min(2, 'Contact person is required'),
  phone: z.string().min(8, 'Valid phone number is required'),
  quantity: z.coerce.number().int().min(10, 'Bulk order MOQ is 10 boxes'),
  budgetPerHamper: z.string().optional(),
  productCategory: z.string().optional(),
  eventOccasion: z.string().optional(),
  eventDate: z.string().optional(),
  deliveryCity: z.string().min(2, 'Delivery city is required'),
  logoRequired: z.boolean().optional(),
  brandingRequirements: z.string().optional(),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export const CorporateGiftingPage: React.FC = () => {
  const [waLink, setWaLink] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { quantity: 50, logoRequired: false },
  });

  const onSubmit = (values: FormValues) => {
    const lines = [
      'Hello Scrumpts Gifting, I would like to request a *Corporate Gifting Proposal*:',
      '',
      `*Company:* ${values.companyName}`,
      `*Contact Person:* ${values.contactPerson}`,
      `*Phone:* ${values.phone}`,
      `*Quantity:* ${values.quantity} hampers`,
      values.budgetPerHamper ? `*Budget per Hamper:* ${values.budgetPerHamper}` : '',
      values.productCategory ? `*Category:* ${values.productCategory}` : '',
      values.eventOccasion ? `*Occasion:* ${values.eventOccasion}` : '',
      values.eventDate ? `*Target Delivery Date:* ${values.eventDate}` : '',
      `*Delivery City:* ${values.deliveryCity}`,
      `*Company Logo Branding:* ${values.logoRequired ? 'Yes' : 'No'}`,
      values.brandingRequirements ? `*Branding Notes:* ${values.brandingRequirements}` : '',
      values.message ? `*Additional Message:* ${values.message}` : '',
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    setWaLink(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    reset({ quantity: 50, logoRequired: false });
  };

  return (
    <div className="bg-ivory">
      <section className="bg-champagne py-16 sm:py-20">
        <div className="luxury-container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="section-eyebrow">Corporate &amp; Bulk Gifting</p>
            <h1 className="mt-3 font-serif text-3xl font-medium text-burgundy sm:text-5xl">
              Make Every Business Relationship More Meaningful.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-darkbrown/80">
              Thoughtfully curated, 100% eggless and alcohol-free corporate hampers for employee
              appreciation, client gifting, conferences, festive seasons, and company milestones.
              Bulk orders start at 10 boxes, and sample boxes are available prior to bulk dispatch.
            </p>
            <a
              href={buildWhatsAppUrl(
                'Hello Scrumpts Gifting, I would like to request a corporate gifting proposal.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary mt-7"
            >
              <MessageCircle className="h-4 w-4" />
              Chat Directly on WhatsApp
            </a>
          </div>
          <div className="overflow-hidden rounded-3xl border border-beige shadow-luxury">
            <img
              src="/images/editorial/corporate-gifting.png"
              alt="Scrumpts Gifting corporate gift boxes"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="luxury-container max-w-4xl">
          <div className="rounded-3xl border border-beige bg-ivory p-7 shadow-luxury sm:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-champagne text-burgundy">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-medium text-burgundy">
                  Corporate WhatsApp Enquiry
                </h2>
                <p className="text-xs text-darkbrown/70">
                  Fill in your requirements below to send your proposal request directly on WhatsApp.
                </p>
              </div>
            </div>

            {waLink ? (
              <div className="mt-8 rounded-2xl border border-gold/40 bg-champagne p-8 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#25D366]" />
                <h3 className="mt-3 font-serif text-2xl text-burgundy">Ready on WhatsApp</h3>
                <p className="mt-2 text-sm text-darkbrown/80">
                  Your corporate enquiry has been formatted and opened in WhatsApp for instant
                  discussion with our team.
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
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Company Name *
                    </label>
                    <input {...register('companyName')} className="luxury-input" />
                    {errors.companyName && (
                      <p className="mt-1 text-xs text-red-600">{errors.companyName.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Contact Person *
                    </label>
                    <input {...register('contactPerson')} className="luxury-input" />
                    {errors.contactPerson && (
                      <p className="mt-1 text-xs text-red-600">{errors.contactPerson.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Phone / WhatsApp *
                    </label>
                    <input {...register('phone')} className="luxury-input" />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Delivery City *
                    </label>
                    <input {...register('deliveryCity')} className="luxury-input" />
                    {errors.deliveryCity && (
                      <p className="mt-1 text-xs text-red-600">{errors.deliveryCity.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Number of Hampers * (MOQ 10)
                    </label>
                    <input {...register('quantity')} type="number" min={10} className="luxury-input" />
                    {errors.quantity && (
                      <p className="mt-1 text-xs text-red-600">{errors.quantity.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Budget per Hamper
                    </label>
                    <input
                      {...register('budgetPerHamper')}
                      placeholder="e.g. ₹500 – ₹1,000"
                      className="luxury-input"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Target Delivery Date
                    </label>
                    <input {...register('eventDate')} type="date" className="luxury-input" />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Product Category
                    </label>
                    <select {...register('productCategory')} className="luxury-input">
                      <option value="">Select preference</option>
                      <option value="Chocolate Hampers">Chocolate Hampers</option>
                      <option value="Dry Fruit & Nut Hampers">Dry Fruit &amp; Nut Hampers</option>
                      <option value="Pralines & Gourmet Treats">Pralines &amp; Gourmet Treats</option>
                      <option value="Customised Corporate Box">Customised Corporate Box</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Event / Occasion
                    </label>
                    <input
                      {...register('eventOccasion')}
                      placeholder="Diwali, Onboarding, Summit…"
                      className="luxury-input"
                    />
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-beige bg-champagne/40 px-4 py-3 text-sm text-darkbrown">
                  <input type="checkbox" {...register('logoRequired')} className="accent-burgundy" />
                  <span>We require company logo branding on the box or greeting card</span>
                </label>

                <div>
                  <label className="mb-1 block text-xs font-medium text-darkbrown">
                    Branding &amp; Customisation Notes
                  </label>
                  <textarea
                    {...register('brandingRequirements')}
                    rows={2}
                    className="luxury-input"
                    placeholder="Brand colours, sleeve/ribbon preference, custom greeting message…"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-darkbrown">
                    Additional Message
                  </label>
                  <textarea {...register('message')} rows={3} className="luxury-input" />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full !bg-[#25D366] hover:!bg-[#1FB858]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Corporate Enquiry on WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
