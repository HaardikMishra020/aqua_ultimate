import React, { useState } from 'react';
import { Droplets, Shirt, Sparkles, TimerReset, Wrench } from 'lucide-react';
import { cld } from '../utils/cloudinary';
import { AdvancedImage } from '@cloudinary/react';
import { scale } from '@cloudinary/url-gen/actions/resize';
import { useTranslation } from 'react-i18next';

const benefits = [
  { title: 'Designed for everyday household water', text: 'Fits on the main water line for bathing, washing and other non-drinking-water uses.', icon: Droplets, imageId: 'generated-image_9_nh7bgu' },
  { title: 'A considered hard-water choice', text: 'Built for households looking to reduce the harsh effects associated with hard water in daily routines.', icon: Sparkles, imageId: 'pexels-ximenamora-1727200_rpaw9i' },
  { title: 'Activate Soap', text: 'Soap lathers better', icon: Sparkles, imageId: 'generated-image_11_lddhqd' },
  { title: 'Protect Clothes', text: 'Protect clothes from fading', icon: Shirt, imageId: 'generated-image_8_pq8zkf' },
  { title: 'No Maintenance', text: 'Set it and forget it', icon: Wrench, imageId: 'generated-image_7_ywb2pl' },
  { title: '15 Year Life', text: 'Long-lasting performance', icon: TimerReset, imageId: 'generated-image_6_yvs4vb' },
];

const BenefitsShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { t } = useTranslation();
  const translatedBenefits = benefits.map((benefit, index) => ({
    ...benefit,
    title: t(`revamp.benefits.items.${index}.title`),
    text: t(`revamp.benefits.items.${index}.text`),
  }));
  const active = translatedBenefits[activeIndex];
  const ActiveIcon = active.icon;
  const image = cld.image(active.imageId).format('auto').quality('auto').resize(scale().width(900));

  return (
    <section id="benefits" className="bg-[#f4fbfb] py-16 md:py-24">
      <div className="section-shell py-0">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div>
            <h2 className="max-w-md text-3xl leading-tight text-[#063b59] sm:text-4xl md:text-5xl">{t('revamp.benefits.title')}</h2>
            <p className="mt-5 max-w-lg text-base leading-8 text-[#4f6470] md:text-lg">{t('revamp.benefits.description')}</p>
          </div>
          <div className="overflow-hidden rounded-3xl bg-[#063b59] p-6 sm:p-8">
            <div className="grid gap-6 md:grid-cols-[0.88fr_1.12fr] md:items-center">
              <div className="overflow-hidden rounded-2xl bg-[#d8f2f3]">
                <AdvancedImage key={active.imageId} cldImg={image} alt={active.title} className="h-64 w-full object-cover sm:h-72" />
              </div>
              <div>
                <ActiveIcon size={28} className="text-[#a5e5e8]" aria-hidden="true" />
                <h3 className="mt-5 text-2xl leading-tight text-white sm:text-3xl">{active.title}</h3>
                <p className="mt-4 text-base leading-7 text-white/80">{active.text}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 border-t border-[#b9dfe2] lg:grid-cols-3">
          {translatedBenefits.map((benefit, index) => {
            const Icon = benefit.icon;
            const isActive = activeIndex === index;
            return (
              <button key={benefit.title} type="button" onClick={() => setActiveIndex(index)} aria-pressed={isActive} className={`min-h-[76px] border-b border-[#b9dfe2] px-3 py-4 text-left transition even:border-l even:border-[#b9dfe2] sm:px-5 ${isActive ? 'bg-white text-[#007d8a]' : 'text-[#274553] hover:bg-white/70 hover:text-[#007d8a]'}`}>
                <span className="flex items-center gap-2 text-sm font-bold sm:gap-3"><Icon size={18} className="shrink-0" aria-hidden="true" /> <span>{benefit.title}</span></span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitsShowcase;
