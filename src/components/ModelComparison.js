import React from 'react';
import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { cld } from '../utils/cloudinary';
import { AdvancedImage } from '@cloudinary/react';
import { scale } from '@cloudinary/url-gen/actions/resize';
import { NATIONAL_MODELS, SUPPORT_PHONE, getWhatsAppUrl } from '../data/products';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const ModelComparison = () => {
  const { t } = useTranslation();
  const openAmazon = (model) => {
    if (window.fbq) window.fbq('track', 'RedirectToAmazon');
    window.open(model.amazonUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="model-comparison" className="section-shell bg-white">
      <div className="section-heading max-w-3xl">
        <h2>{t('revamp.modelComparison.title')}</h2>
        <p>{t('revamp.modelComparison.description')}</p>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {NATIONAL_MODELS.map((model) => {
          const image = cld.image(model.imageId).format('auto').quality('auto').resize(scale().width(640));
          return (
            <article key={model.id} className="model-card">
              <div className="model-card__visual">
                <AdvancedImage cldImg={image} alt={t('revamp.modelComparison.imageAlt', { model: model.name })} className="h-64 w-full object-contain" />
              </div>
              <div className="model-card__body">
                <p className="model-card__label">{t('revamp.common.productLabel')}</p>
                <h3>{model.name}</h3>
                <p>{t('revamp.modelComparison.modelDescription')}</p>
                <ul>
                  <li><Check size={18} aria-hidden="true" /> {t(`revamp.modelComparison.models.${model.id}.homeFit`)}</li>
                  <li><Check size={18} aria-hidden="true" /> {t(`revamp.modelComparison.models.${model.id}.motorFit`)}</li>
                  <li><Check size={18} aria-hidden="true" /> {t('revamp.common.warranty')}</li>
                </ul>
                <button className="button button--primary w-full" onClick={() => openAmazon(model)}>
                  {t('revamp.modelComparison.viewOnAmazon', { model: model.name })} <ArrowUpRight size={18} aria-hidden="true" />
                </button>
                <Link to={`/products/${model.id}`} className="button button--secondary mt-3 w-full">{t('revamp.modelComparison.viewSpecs', { model: model.name })}</Link>
              </div>
            </article>
          );
        })}
      </div>
      <div className="comparison-help">
        <div>
          <h3>{t('revamp.modelComparison.helpTitle')}</h3>
          <p>{t('revamp.modelComparison.helpDescription')}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a className="button button--secondary" href={`tel:${SUPPORT_PHONE}`}><Phone size={18} aria-hidden="true" /> {t('revamp.common.callUs')}</a>
          <a className="button button--secondary" href={getWhatsAppUrl()} target="_blank" rel="noreferrer">{t('revamp.common.whatsappUs')}</a>
        </div>
      </div>
    </section>
  );
};

export default ModelComparison;
