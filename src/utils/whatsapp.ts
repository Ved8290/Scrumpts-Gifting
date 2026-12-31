export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '918591356439';
export const PHONE_DISPLAY = '+91 8591356439';
export const INSTAGRAM_HANDLE = '@Scrumpts_official';
export const INSTAGRAM_URL = 'https://www.instagram.com/scrumpts_official/';
export const BUSINESS_LOCATION = 'Seawoods, Navi Mumbai, Maharashtra, India';

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello Scrumpts Gifting, I would like to enquire about your curated gift hampers.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function buildProductWhatsAppUrl(name: string, sku?: string | null): string {
  const skuText = sku ? ` (SKU: ${sku})` : '';
  const message = `Hello Scrumpts Gifting, I am interested in ${name}${skuText}. Please share the details and quotation.`;
  return buildWhatsAppUrl(message);
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
