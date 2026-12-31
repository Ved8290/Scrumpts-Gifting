import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => (
  <motion.a
    href={buildWhatsAppUrl()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with Scrumpts Gifting on WhatsApp"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: 1, duration: 0.4 }}
    whileHover={{ scale: 1.07 }}
    whileTap={{ scale: 0.96 }}
    className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-luxury transition-colors hover:bg-[#1FB858]"
  >
    <MessageCircle className="h-7 w-7" />
  </motion.a>
);
