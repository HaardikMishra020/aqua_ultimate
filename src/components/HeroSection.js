import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, MessageCircle, Phone } from 'lucide-react';
import { cld } from '../utils/cloudinary';
import { AdvancedImage } from '@cloudinary/react';
import { scale } from '@cloudinary/url-gen/actions/resize';
import { NATIONAL_MODELS, SUPPORT_PHONE, getWhatsAppUrl } from '../data/products';
import { useTranslation } from 'react-i18next';

const HeroSection = () => {
  const [selectedModel, setSelectedModel] = useState(NATIONAL_MODELS[0]);
  const { t } = useTranslation();
  const productImage = cld.image(selectedModel.heroImageId).format('auto').quality('auto').resize(scale().width(960));

  const openAmazon = () => {
    if (window.fbq) window.fbq('track', 'RedirectToAmazon');
    window.open(selectedModel.amazonUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="home" className="hero-shell">
      <div className="hero-shell__grid">
        <div className="hero-copy">
          <p className="hero-copy__product">{t('revamp.hero.product')}</p>
          <h1>{t('revamp.hero.title')}</h1>
          <p className="hero-copy__lead">{t('revamp.hero.lead')}</p>
          <div className="model-picker" aria-label={t('revamp.hero.pickerLabel')}>
            {NATIONAL_MODELS.map((model) => (
              <button
                key={model.id}
                type="button"
                className={selectedModel.id === model.id ? 'is-selected' : ''}
                onClick={() => setSelectedModel(model)}
                aria-pressed={selectedModel.id === model.id}
              >
                {model.name}
              </button>
            ))}
          </div>
          <div className="hero-copy__model-fit" aria-live="polite">
            <strong>{t('revamp.hero.recommendedFor')}</strong>
            <span>{t(`revamp.modelComparison.models.${selectedModel.id}.homeFit`)} · {t(`revamp.modelComparison.models.${selectedModel.id}.motorFit`)}</span>
          </div>
          <div className="hero-copy__actions">
            <button className="button button--primary" onClick={openAmazon}>
              {t('revamp.hero.buyOnAmazon', { model: selectedModel.name })} <ArrowUpRight size={19} aria-hidden="true" />
            </button>
            <a className="button button--secondary" href="#model-comparison">
              {t('revamp.common.compareModels')} <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-copy__support">
            <a href={`tel:${SUPPORT_PHONE}`}><Phone size={18} aria-hidden="true" /> +91-9219265755</a>
            <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> {t('revamp.common.whatsappUs')}</a>
          </div>
        </div>
        <div className="hero-visual" aria-label={`${selectedModel.name} Aqua Ultimate water conditioner`}>
          <div className="hero-visual__caption">
            <span>{t('revamp.hero.selectedModel')}</span>
            <strong>{selectedModel.name}</strong>
          </div>
          <AdvancedImage key={selectedModel.id} cldImg={productImage} alt={`${selectedModel.name} Aqua Ultimate water conditioner`} className="hero-visual__product" />
          <div className="hero-visual__detail"><Check size={16} aria-hidden="true" /> {t('revamp.common.warranty')}</div>
        </div>
      </div>
      <div className="hero-proof" aria-label="Aqua Ultimate customer proof">
        <span>{t('revamp.proof.cities')}</span>
        <span>{t('revamp.proof.rating')}</span>
        <span>{t('revamp.proof.households')}</span>
      </div>
    </section>
  );
};

export default HeroSection;
