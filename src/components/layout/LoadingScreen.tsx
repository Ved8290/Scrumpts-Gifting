import React from 'react';
import { motion } from 'framer-motion';

export const LoadingScreen: React.FC<{ label?: string }> = ({ label = 'Curating your experience…' }) => (
  <div className="flex min-h-[55vh] flex-col items-center justify-center bg-ivory px-6 py-16">
    <motion.img
      src="/brand/scrumpts-logo-monogram.svg"
      alt="Scrumpts Gifting"
      className="h-20 w-20"
      animate={{ scale: [0.95, 1.04, 0.95], opacity: [0.85, 1, 0.85] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
    />
    <p className="mt-5 font-display text-lg italic text-burgundy/80">{label}</p>
  </div>
);
