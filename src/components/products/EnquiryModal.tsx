import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import type { Product } from '../../utils/types';
import { buildWhatsAppUrl, formatINR } from '../../utils/whatsapp';

const schema = z.object({
  customerName: z.string().min(2, 'Please enter your name'),
  phone: z.string().min(8, 'Please enter a valid phone number'),
  quantity: z.coerce.number().int().min(1, 'Minimum quantity is 1'),
  eventType: z.string().optional(),
  eventDate: z.string().optional(),
  deliveryLocation: z.string().optional(),
  personalisation: z.string().optional(),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface EnquiryModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({ product, open, onClose }) => {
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
      'Hello Scrumpts Gifting, I would like to enquire about:',
      '',
      product
        ? `*Product:* ${product.name}${product.sku ? ` (SKU: ${product.sku})` : ''}`
        : '*Enquiry Type:* Custom / General Hamper Enquiry',
      product ? `*Listed Price:* ${formatINR(product.price)} (+ ${product.gstPercentage}% GST extra)` : '',
      `*Name:* ${values.customerName}`,
      `*Phone:* ${values.phone}`,
      `*Quantity:* ${values.quantity} boxes`,
      values.eventType ? `*Occasion:* ${values.eventType}` : '',
      values.eventDate ? `*Event Date:* ${values.eventDate}` : '',
      values.deliveryLocation ? `*Delivery Location:* ${values.deliveryLocation}` : '',
      values.personalisation ? `*Personalisation:* ${values.personalisation}` : '',
      values.message ? `*Notes:* ${values.message}` : '',
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    setWaLink(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    reset({ quantity: 10 });
  };

  const handleClose = () => {
    setWaLink('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-darkbrown/55 p-4 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-beige bg-ivory p-6 shadow-luxury sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 rounded-full border border-beige p-2 text-darkbrown/70 hover:bg-champagne"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="section-eyebrow">Direct WhatsApp Enquiry</p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-burgundy">
              {product ? product.name : 'Start Your Enquiry'}
            </h2>
            {product?.sku && (
              <p className="mt-1 text-xs text-darkbrown/60">SKU: {product.sku}</p>
            )}

            {waLink ? (
              <div className="mt-6 rounded-2xl border border-gold/40 bg-champagne p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#25D366]" />
                <p className="mt-3 font-serif text-xl text-burgundy">Opening WhatsApp</p>
                <p className="mt-2 text-sm text-darkbrown/80">
                  Your enquiry details are prefilled and ready to send directly to Scrumpts
                  Gifting on WhatsApp.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary !bg-[#25D366] hover:!bg-[#1FB858]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Open WhatsApp Again
                  </a>
                  <button type="button" onClick={handleClose} className="btn-secondary">
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Full Name *
                    </label>
                    <input {...register('customerName')} className="luxury-input" placeholder="Your name" />
                    {errors.customerName && (
                      <p className="mt-1 text-xs text-red-600">{errors.customerName.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Phone / WhatsApp *
                    </label>
                    <input {...register('phone')} className="luxury-input" placeholder="+91 98XXXXXXXX" />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Quantity * (Bulk MOQ: 10)
                    </label>
                    <input {...register('quantity')} type="number" min={1} className="luxury-input" />
                    {errors.quantity && (
                      <p className="mt-1 text-xs text-red-600">{errors.quantity.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Event Date
                    </label>
                    <input {...register('eventDate')} type="date" className="luxury-input" />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Event / Occasion
                    </label>
                    <input
                      {...register('eventType')}
                      className="luxury-input"
                      placeholder="Baby Announcement, Shower, Wedding…"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-darkbrown">
                      Delivery Location
                    </label>
                    <input
                      {...register('deliveryLocation')}
                      className="luxury-input"
                      placeholder="City / Area"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-darkbrown">
                    Personalisation Requirements
                  </label>
                  <input
                    {...register('personalisation')}
                    className="luxury-input"
                    placeholder="Name card, ribbon colour, theme preference…"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-darkbrown">Message</label>
                  <textarea
                    {...register('message')}
                    rows={3}
                    className="luxury-input"
                    placeholder="Share any additional notes for your order."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full !bg-[#25D366] hover:!bg-[#1FB858]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Enquiry on WhatsApp
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
