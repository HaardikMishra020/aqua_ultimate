import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import NotFound from './NotFound';
import { BulletList, Faqs, PageSection } from '../components/ModelPageParts';
import { cities, getCity } from '../data/cities';
import { MODEL_PAGES, PRICE_PAGE_PATH, formatPrice } from '../data/modelPages';
import { getWhatsAppUrl } from '../data/products';

const linkClass = 'font-bold text-[#007d8a] hover:text-[#063b59]';

export default function CityPage() {
  const { slug } = useParams();
  const city = getCity(slug);
  if (!city) return <NotFound />;

  return (
    <div className="min-h-screen bg-white">
      <Navbar home={false} />
      <main className="mx-auto max-w-4xl px-4 pb-20 pt-32 sm:px-6">
        <Link to="/cities" className={`text-sm ${linkClass}`}>All cities</Link>
        <h1 className="mt-6 text-4xl leading-tight sm:text-5xl">{city.title}</h1>
        <p className="mt-6 text-lg leading-8 text-[#4f6470]">{city.summary}</p>

        <PageSection title={city.waterHeading}>{city.water.map((text) => <p key={text} className="mb-4">{text}</p>)}</PageSection>
        <PageSection title={city.adviceHeading}><BulletList items={city.advice} /></PageSection>
        <PageSection title="Models and prices">
          <BulletList items={MODEL_PAGES.map((model) => `${model.name}: ${formatPrice(model.price)}. ${model.homeSize}, ${model.flowRate}.`)} />
          <p className="mt-5">Both are salt-free magnetic conditioners. They do not lower hardness or TDS readings. <Link to={PRICE_PAGE_PATH} className={linkClass}>Compare the models</Link></p>
        </PageSection>
        <PageSection title={`Help for ${city.name} homes`}>
          <p>{city.local}</p>
          <a href={getWhatsAppUrl(`Hi! I need help choosing a water conditioner in ${city.name}.`)} target="_blank" rel="noreferrer" className="button button--primary mt-5">Ask on WhatsApp</a>
        </PageSection>
        <PageSection title="Common questions"><Faqs items={city.faqs} /></PageSection>
        <PageSection title="Sources">
          <ul>{city.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className={linkClass}>{source.label}</a></li>)}</ul>
        </PageSection>
        <PageSection title="Other cities">
          <div className="flex flex-wrap gap-x-6">{cities.filter((item) => item.slug !== city.slug).map((item) => <Link key={item.slug} to={item.path} className={linkClass}>{item.name}</Link>)}</div>
        </PageSection>
      </main>
      <Footer />
    </div>
  );
}
