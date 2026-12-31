import React from 'react';

const terms = [
  {
    title: '1. Minimum Order Quantity (MOQ)',
    body: 'Our minimum order quantity is 10 boxes for all bulk orders.',
  },
  {
    title: '2. Sample Box',
    body: "If you'd like to check the quality before placing a bulk order, we can send you a sample box. Courier/delivery charges will be borne by the customer.",
  },
  {
    title: '3. GST',
    body: '5% GST will be applicable on all orders as per government regulations.',
  },
  {
    title: '4. Delivery Charges',
    body: 'Delivery charges will be applicable on all orders depending upon the location.',
  },
  {
    title: '5. Product Quality',
    body: 'All our products are 100% eggless and alcohol-free, ensuring premium quality and suitability for everyone.',
  },
  {
    title: '6. Payment Terms',
    body: 'To confirm your order, we require a 50% advance payment. The remaining 50% balance is payable at the time of delivery.',
  },
  {
    title: '7. Delivery & Order Verification',
    body: 'We request you to kindly check the quantity and condition of your order in the presence of the delivery partner at the time of delivery. Once the order has been accepted, we will not be able to entertain claims regarding shortages or damages.',
  },
];

export const TermsPage: React.FC = () => (
  <div className="bg-ivory py-16 sm:py-20">
    <div className="luxury-container max-w-3xl">
      <p className="section-eyebrow">Official Catalogue Terms</p>
      <h1 className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl">
        Terms &amp; Conditions
      </h1>
      <p className="mt-3 text-sm text-darkbrown/70">
        The following terms apply verbatim from the Scrumpts Gifting official product catalogue.
      </p>

      <div className="mt-10 space-y-5">
        {terms.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-beige bg-champagne/45 p-6"
          >
            <h2 className="font-serif text-lg font-medium text-burgundy">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-darkbrown/85">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);
