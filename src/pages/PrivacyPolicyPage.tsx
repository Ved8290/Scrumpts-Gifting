import React from 'react';
import { BUSINESS_LOCATION, PHONE_DISPLAY } from '../utils/whatsapp';

export const PrivacyPolicyPage: React.FC = () => (
  <div className="bg-ivory py-16 sm:py-20">
    <div className="luxury-container max-w-3xl space-y-6 text-sm leading-relaxed text-darkbrown/85">
      <div>
        <p className="section-eyebrow">Legal</p>
        <h1 className="mt-2 font-serif text-3xl font-medium text-burgundy sm:text-4xl">
          Privacy Policy
        </h1>
      </div>

      <p>
        Scrumpts Gifting respects your privacy. Information submitted through our product enquiry,
        corporate gifting, and contact forms—such as your name, phone number, email address, event
        date, delivery city, and personalisation notes—is used strictly to respond to your enquiry
        and prepare your quotation.
      </p>

      <h2 className="font-serif text-xl font-medium text-burgundy">Information Security</h2>
      <p>
        Enquiry data is stored securely in our MongoDB database and is accessible only to authorised
        Scrumpts Gifting administrators via encrypted, authenticated sessions. We do not sell or
        rent customer details to third parties.
      </p>

      <h2 className="font-serif text-xl font-medium text-burgundy">Contact for Privacy Requests</h2>
      <p>
        To update or remove your submitted enquiry details, please reach us at{' '}
        <strong>{PHONE_DISPLAY}</strong> or visit our studio in {BUSINESS_LOCATION}.
      </p>
    </div>
  </div>
);
