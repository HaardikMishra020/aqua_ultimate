import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = '919219265755';
    const message = encodeURIComponent('Hi! I\'m interested in Aqua Ultimate Water Conditioner. Can you provide more information?');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.button
      onClick={handleWhatsAppClick}
      className="group fixed bottom-6 right-6 z-50 hidden h-16 w-16 rounded-full bg-[#0b6b57] text-white shadow-[0_12px_28px_rgba(6,59,89,0.24)] transition hover:bg-[#075746] hover:shadow-[0_16px_32px_rgba(6,59,89,0.30)] md:inline-flex md:items-center md:justify-center"
      aria-label="Chat with Aqua Ultimate on WhatsApp"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <MessageCircle size={24} aria-hidden="true" />
      
      {/* Tooltip */}
      <div className="pointer-events-none absolute right-20 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#063b59] px-3 py-2 text-sm font-semibold text-white opacity-0 shadow-[0_10px_24px_rgba(6,59,89,0.20)] transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        Chat with us on WhatsApp
        <div className="absolute left-full top-1/2 -translate-y-1/2 border-b-4 border-l-4 border-t-4 border-b-transparent border-l-[#063b59] border-t-transparent"></div>
      </div>
    </motion.button>
  );
};

export default WhatsAppButton; 
