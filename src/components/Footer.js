import React from 'react';
import { Link, useLocation } from "react-router-dom";
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import { cld } from '../utils/cloudinary';
import {AdvancedImage} from '@cloudinary/react';
import { scale } from "@cloudinary/url-gen/actions/resize";
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const sectionHref = (hash) => (pathname === '/' ? hash : `/${hash}`);

  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/people/Aqua-Ultimate-Softening-solution/100054273500171', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/aqua_ultimate11/', label: 'Instagram' },
    { icon: Youtube, href: 'https://www.youtube.com/@aquaultimate17', label: 'Youtube' }
  ];
  const cldImg=cld.image('logo_geplrr').format("auto").quality("auto").resize(scale().width(100))

  return (
    <footer className="bg-[#063b59] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <AdvancedImage cldImg={cldImg} className="w-8 h-auto object-contain mr-3" />
              <span className="font-bold text-xl">Aqua Ultimate</span>
            </div>
            <p className="mb-6 leading-relaxed text-white/75">{t('revamp.footer.companyDesc')}</p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a href="tel:+919219265755" className="flex items-center text-white/75 hover:text-white">
                <Phone size={16} className="mr-3" />
                <span>+91-9219265755</span>
              </a>
              <div className="flex items-center text-white/75">
                <Mail size={16} className="mr-3" />
                <span>aquaultimate11@gmail.com</span>
              </div>
              <div className="flex items-center text-white/75">
                <MapPin size={16} className="mr-3" />
                <span>Agra, Uttar Pradesh, India</span>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6">{t('footer.product')}</h3>
            <ul className="space-y-3">
              <li><Link to="/water-conditioner-price" className="text-white/75 hover:text-white transition-colors">{t('revamp.footer.prices')}</Link></li>
              <li><Link to="/products/wc-650" className="text-white/75 hover:text-white transition-colors">WC-650</Link></li>
              <li><Link to="/products/wc-1000" className="text-white/75 hover:text-white transition-colors">WC-1000</Link></li>
              <li><a href={sectionHref('#how-it-works')} className="text-white/75 hover:text-white transition-colors">{t('revamp.footer.installationGuidance')}</a></li>
              <li><a href={sectionHref('#reviews')} className="text-white/75 hover:text-white transition-colors">{t('revamp.footer.customerStories')}</a></li>
              <li><a href={sectionHref('#products')} className="text-white/75 hover:text-white transition-colors">{t('revamp.footer.productRange')}</a></li>
              <li><Link to="/blog" className="text-white/75 hover:text-white transition-colors">{t('revamp.footer.guides')}</Link></li>
              <li><Link to="/cities" className="text-white/75 hover:text-white transition-colors">{t('revamp.footer.cities')}</Link></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6">{t('footer.support')}</h3>
            <ul className="space-y-3">
              <li><a href={sectionHref('#additional-info')} className="text-white/75 hover:text-white transition-colors">Installation details</a></li>
              <li><a href={sectionHref('#additional-info')} className="text-white/75 hover:text-white transition-colors">Warranty details</a></li>
              <li><a href={sectionHref('#faqs')} className="text-white/75 hover:text-white transition-colors">Customer support</a></li>
              <li><a href={sectionHref('#faqs')} className="text-white/75 hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-lg mb-3">{t('revamp.footer.supportTitle')}</h3>
            <p className="text-white/75 mb-6">{t('revamp.footer.supportDesc')}</p>
            <a href="https://wa.me/919219265755?text=Hi!%20I%20need%20help%20with%20Aqua%20Ultimate." target="_blank" rel="noreferrer" className="button border border-white/60 bg-transparent text-white hover:border-white hover:bg-white hover:text-[#063b59]">{t('revamp.common.whatsappUs')}</a>

            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#063b59] transition-colors"
                  aria-label={social.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-white/20 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-white/65 text-sm mb-4 md:mb-0">
              © 2026 Aqua Ultimate. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy-policy" className="text-white/65 hover:text-white transition-colors">{t('footer.privacyPolicy')}</Link>
              <Link to="/disclaimer" className="text-white/65 hover:text-white transition-colors">{t('footer.disclaimer')}</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer; 
