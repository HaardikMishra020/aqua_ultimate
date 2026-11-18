import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { cld } from '../utils/cloudinary';
import { AdvancedImage } from '@cloudinary/react';
import { scale } from '@cloudinary/url-gen/actions/resize';
import { SUPPORT_PHONE, getWhatsAppUrl } from '../data/products';
import { useTranslation } from 'react-i18next';

const links = [
  { key: 'models', href: '#model-comparison' },
  { key: 'howItWorks', href: '#how-it-works' },
  { key: 'reviews', href: '#reviews' },
  { key: 'support', href: '#additional-info' },
];

const Navbar = ({ home }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useTranslation();
  const logo = cld.image('logo_geplrr').format('auto').quality('auto').resize(scale().width(96));
  const { pathname } = useLocation();
  const sectionHref = (hash) => (home ? hash : `/${hash}`);
  const translatedLinks = links.map((link) => ({ ...link, label: t(`revamp.navigation.${link.key}`) }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition ${scrolled ? 'border-[#d7e4e8] bg-white/95 shadow-[0_6px_24px_rgba(6,59,89,0.08)] backdrop-blur' : 'border-transparent bg-white'}`}>
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-2 text-[#063b59]" onClick={close} aria-label="Aqua Ultimate home">
          <AdvancedImage cldImg={logo} alt="" className="h-10 w-10 object-contain brightness-0 saturate-100" />
          <span className="text-lg font-extrabold tracking-[-0.04em] sm:text-xl">AQUA ULTIMATE</span>
        </Link>
        <div className="hidden items-center gap-7 lg:flex">
          {translatedLinks.map((link) => <a key={link.href} href={sectionHref(link.href)} className="text-sm font-semibold text-[#254957] transition hover:text-[#00a6b5]">{link.label}</a>)}
          <Link to="/blog" className="text-sm font-semibold text-[#254957] transition hover:text-[#00a6b5]">{t('revamp.navigation.guides')}</Link>
          <Link to="/about" aria-current={pathname === '/about' ? 'page' : undefined} className="text-sm font-semibold text-[#254957] transition hover:text-[#00a6b5]">{t('revamp.navigation.about')}</Link>
        </div>
        <div className="hidden items-center gap-4 md:flex">
          <a className="text-sm font-bold text-[#063b59] hover:text-[#00a6b5]" href={`tel:${SUPPORT_PHONE}`}>+91-9219265755</a>
          {home ? <a className="button button--primary min-h-0 rounded-lg px-4 py-2.5" href="#model-comparison">{t('revamp.navigation.viewModels')}</a> : <Link className="button button--primary min-h-0 rounded-lg px-4 py-2.5" to="/#model-comparison">{t('revamp.navigation.viewModels')}</Link>}
        </div>
        <button className="rounded-lg p-2 text-[#063b59] md:hidden" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open && <div id="mobile-nav" className="border-t border-[#d7e4e8] bg-white px-4 py-4 md:hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-1">
          <Link to="/" onClick={close} className="rounded-lg px-3 py-3 font-semibold text-[#063b59] hover:bg-[#e7f7f8]">{t('navbar.home')}</Link>
          {translatedLinks.map((link) => <a key={link.href} href={sectionHref(link.href)} onClick={close} className="rounded-lg px-3 py-3 font-semibold text-[#063b59] hover:bg-[#e7f7f8]">{link.label}</a>)}
          <Link to="/blog" onClick={close} className="rounded-lg px-3 py-3 font-semibold text-[#063b59] hover:bg-[#e7f7f8]">{t('revamp.navigation.guides')}</Link>
          <Link to="/about" onClick={close} className="rounded-lg px-3 py-3 font-semibold text-[#063b59] hover:bg-[#e7f7f8]">{t('revamp.navigation.about')}</Link>
          <a href={`tel:${SUPPORT_PHONE}`} className="mt-2 inline-flex items-center gap-2 rounded-lg px-3 py-3 font-bold text-[#063b59]"><Phone size={18} aria-hidden="true" /> +91-9219265755</a>
          <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" onClick={close} className="inline-flex items-center gap-2 rounded-lg px-3 py-3 font-bold text-[#063b59]"><MessageCircle size={18} aria-hidden="true" /> {t('revamp.common.whatsappUs')}</a>
        </div>
      </div>}
    </header>
  );
};

export default Navbar;
