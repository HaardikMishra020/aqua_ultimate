import { blogPosts } from './data/blogPosts';
import { cities } from './data/cities';
import { MODEL_PAGES, PRICE_FAQS, PRICE_PAGE_PATH, formatPrice, getModelFaqs } from './data/modelPages';

export const SITE_URL = 'https://www.aquaultimate.in';

const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
});

const productSchema = (model) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: `Aqua Ultimate ${model.name} Water Conditioner`,
  model: model.name,
  brand: { '@type': 'Brand', name: 'Aqua Ultimate' },
  image: `https://res.cloudinary.com/dvragaic8/image/upload/f_jpg,q_auto,w_1000/${model.imageId}`,
  description: `Salt-free magnetic water conditioner for the main household water line. ${model.homeSize}.`,
  url: `${SITE_URL}${model.path}`,
  offers: { '@type': 'Offer', price: model.price, priceCurrency: 'INR', url: model.amazonUrl },
});

// Every indexable page. The prerender step and sitemap are generated from this list.
export const PAGES = [
  { path: '/', title: 'Water Conditioner for Hard Water | Aqua Ultimate', description: 'Explore Aqua Ultimate water conditioners for homes dealing with hard water. Compare WC-650 and WC-1000, then view the current price on Amazon.' },
  { path: PRICE_PAGE_PATH, title: 'Salt-Free Water Conditioner Price in India: WC-650 and WC-1000 | Aqua Ultimate', description: `Aqua Ultimate water conditioner prices: ${MODEL_PAGES.map((m) => `${m.name} ${formatPrice(m.price)}`).join(', ')}. Compare flow rate, home size, technology and warranty.`, schema: [faqSchema(PRICE_FAQS)] },
  ...MODEL_PAGES.map((model) => ({
    path: model.path,
    title: `Aqua Ultimate ${model.name}: Price, Specifications and Home Size`,
    description: `Aqua Ultimate ${model.name} salt-free magnetic water conditioner: ${formatPrice(model.price)}, ${model.flowRate}. ${model.homeSize}. See specifications, limits and warranty.`,
    schema: [productSchema(model), faqSchema(getModelFaqs(model))],
  })),
  { path: '/about', title: 'About Aqua Ultimate | Water Treatment Company in Agra', description: 'Aqua Ultimate is a water-treatment company based in Agra, Uttar Pradesh, supplying water conditioners, softeners and RO systems.' },
  { path: '/blog', title: 'Hard Water Guides for Indian Homes | Aqua Ultimate', description: 'Practical articles about household hard-water concerns, water conditioners and installation planning.' },
  ...blogPosts.map((post) => ({ path: `/blog/${post.slug}`, title: `${post.title} | Aqua Ultimate`, description: post.metaDescription, type: 'article', schema: [faqSchema(post.faqs)] })),
  { path: '/cities', title: 'Water Conditioner Advice by City | Aqua Ultimate', description: `Published water hardness figures for ${cities.length} Indian cities, including Agra, Delhi, Mumbai and Bengaluru, with advice on choosing a water conditioner.` },
  ...cities.map((city) => ({ path: city.path, title: `${city.title} | Aqua Ultimate`, description: city.summary, schema: [faqSchema(city.faqs)] })),
  { path: '/privacy-policy', title: 'Privacy Policy | Aqua Ultimate', description: 'How Aqua Ultimate handles personal information collected through its website.' },
  { path: '/disclaimer', title: 'Disclaimer | Aqua Ultimate', description: 'Terms on which Aqua Ultimate provides the information on this website.' },
];

export const NOT_FOUND = { path: null, title: 'Page not found | Aqua Ultimate', description: 'This page does not exist.', noindex: true };

export const getPageMeta = (pathname) => PAGES.find((page) => page.path === (pathname.replace(/\/+$/, '') || '/')) || NOT_FOUND;

const escapeHtml = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Tags carry data-seo so client-side navigation can swap the whole set.
export const renderHeadTags = (page) => {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = page.path && `${SITE_URL}${page.path}`;
  return [
    `<meta data-seo name="description" content="${description}">`,
    page.noindex && '<meta data-seo name="robots" content="noindex">',
    url && `<link data-seo rel="canonical" href="${url}">`,
    url && `<meta data-seo property="og:url" content="${url}">`,
    `<meta data-seo property="og:title" content="${title}">`,
    `<meta data-seo property="og:description" content="${description}">`,
    `<meta data-seo property="og:type" content="${page.type || 'website'}">`,
    ...(page.schema || []).map((item) => `<script data-seo type="application/ld+json">${JSON.stringify(item).replace(/</g, '\\u003c')}</script>`),
  ].filter(Boolean).join('');
};
