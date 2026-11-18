import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cld } from '../utils/cloudinary';
import { AdvancedImage } from '@cloudinary/react';
import { scale } from '@cloudinary/url-gen/actions/resize';
import { OTHER_PRODUCTS, getWhatsAppUrl } from '../data/products';
import { useTranslation } from 'react-i18next';

const ProductsSection = () => {
  const { t } = useTranslation();
  const categories = useMemo(() => [...new Set(OTHER_PRODUCTS.map((product) => product.category))], []);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const products = OTHER_PRODUCTS.filter((product) => product.category === activeCategory);
  const formatPrice = (price) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
  const categoryLabel = (category) => ({
    'Water Conditioner': t('productsSection.categories.0'),
    'Whole House Water Filter': t('productsSection.categories.1'),
    'RO System': t('productsSection.categories.2'),
    'Water Softener': t('productsSection.categories.3'),
  }[category] || category);
  const productName = (product) => t(`productsSection.productNames.${product.name}`, { defaultValue: product.name });
  return (
  <section id="products" className="bg-[#f4fbfb]">
    <div className="section-shell">
      <div className="section-heading max-w-3xl">
        <h2>{t('revamp.products.title')}</h2>
        <p>{t('revamp.products.description')}</p>
      </div>
      <div className="mt-8 flex gap-2 overflow-x-auto pb-2" aria-label={t('revamp.products.categoriesLabel')}>
        {categories.map((category) => <button key={category} type="button" onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-bold transition ${activeCategory === category ? 'border-[#063b59] bg-[#063b59] text-white' : 'border-[#9ccad0] bg-white text-[#063b59] hover:bg-[#e7f7f8]'}`}>{categoryLabel(category)}</button>)}
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => {
          const image = product.imageId ? cld.image(product.imageId).format('auto').quality('auto').resize(scale().width(400)) : null;
          return (
            <article key={product.name} className="overflow-hidden rounded-2xl border border-[#d7e4e8] bg-white shadow-[0_10px_24px_rgba(6,59,89,0.06)]">
              <div className="flex h-48 items-center justify-center bg-white p-5">
                {image ? <AdvancedImage cldImg={image} alt={productName(product)} className="h-full w-full object-contain" /> : <span className="rounded-xl bg-[#e7f7f8] px-4 py-3 text-sm font-bold text-[#063b59]">{t('revamp.products.comingSoon')}</span>}
              </div>
              <div className="p-5">
                <p className="text-xs font-bold text-[#007d8a]">{categoryLabel(product.category)}</p>
                <h3 className="mt-2 text-xl">{productName(product)}</h3>
                {product.comingSoon ? <p className="mt-5 text-sm font-bold text-[#4f6470]">{t('revamp.products.comingSoon')}</p> : <div className="mt-5 flex items-center justify-between gap-3"><div>{product.previousPrice && <span className="mr-2 text-sm text-[#70838d] line-through">{formatPrice(product.previousPrice)}</span>}<strong className="text-lg text-[#063b59]">{formatPrice(product.price)}</strong></div><a href={getWhatsAppUrl(`Hi! I would like to know more about ${productName(product)}.`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-bold text-[#063b59] hover:text-[#00a6b5]">{t('revamp.products.askAbout')} <ArrowUpRight size={16} aria-hidden="true" /></a></div>}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
  );
};

export default ProductsSection;
