import { Link, useParams } from 'react-router-dom';
import { AdvancedImage } from '@cloudinary/react';
import { scale } from '@cloudinary/url-gen/actions/resize';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import NotFound from './NotFound';
import { BulletList, Faqs, PageSection, Scope, trackAmazonClick } from '../components/ModelPageParts';
import { MODEL_PAGES, PRICES_UPDATED, PRICE_PAGE_PATH, formatPrice, getModelFaqs, getModelPage, getSpecRows } from '../data/modelPages';
import { getWhatsAppUrl } from '../data/products';
import { cld } from '../utils/cloudinary';

export default function ProductPage() {
  const { id } = useParams();
  const model = getModelPage(id);
  if (!model) return <NotFound />;

  const other = MODEL_PAGES.find((item) => item.id !== model.id);
  const image = cld.image(model.imageId).format('auto').quality('auto').resize(scale().width(640));

  return (
    <div className="min-h-screen bg-white">
      <Navbar home={false} />
      <main className="mx-auto max-w-5xl px-4 pb-20 pt-32 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl leading-tight">Aqua Ultimate {model.name}: Salt-Free Whole-House Water Conditioner</h1>
            <p className="mt-6 text-lg leading-8 text-[#4f6470]">The {model.name} is a salt-free conditioner that passes household water through a magnetic field on the main water line. It is rated at {model.flowRate} and suits {model.homeSize.charAt(0).toLowerCase()}{model.homeSize.slice(1)}.</p>
            <p className="mt-6 text-3xl font-bold text-[#063b59]">{formatPrice(model.price)}</p>
            <p className="mt-1 text-sm text-[#4f6470]">Updated {PRICES_UPDATED}. Amazon shows the current price.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={model.amazonUrl} onClick={trackAmazonClick} target="_blank" rel="noreferrer" className="button button--primary">View {model.name} on Amazon</a>
              <a href={getWhatsAppUrl(`Hi! I have a question about the Aqua Ultimate ${model.name}.`)} target="_blank" rel="noreferrer" className="button button--secondary">Ask on WhatsApp</a>
            </div>
          </div>
          <div className="rounded-2xl bg-[#f4fbfb] p-6"><AdvancedImage cldImg={image} alt={`Aqua Ultimate ${model.name} water conditioner`} className="h-80 w-full object-contain" /></div>
        </div>

        <PageSection title={`${model.name} specifications`}>
          <div className="overflow-hidden rounded-2xl border border-[#d7e4e8]">
            <table className="w-full text-left"><tbody>{getSpecRows(model).map(([label, value]) => <tr key={label} className="border-b border-[#d7e4e8] last:border-0"><th scope="row" className="w-2/5 bg-[#f4fbfb] p-4 align-top font-semibold text-[#063b59]">{label}</th><td className="p-4">{value}</td></tr>)}</tbody></table>
          </div>
        </PageSection>
        <PageSection title="What it does and does not do"><Scope /></PageSection>
        <PageSection title={`Do not buy the ${model.name} if`}>
          <BulletList items={[
            'You need a measured reduction in hardness. An ion-exchange softener is the better choice.',
            'You want drinking water. Choose a purifier suited to your water report.',
            'Only one tap or shower is affected. A point-of-use product may be enough.',
            `Your home or pump is outside the range above. Compare the ${other.name} or ask us first.`,
          ]} />
        </PageSection>
        <PageSection title="How it compares with other options">
          <BulletList items={[
            'Salt-based softener: removes calcium and magnesium by ion exchange, but needs salt and regeneration.',
            'TAC conditioner: uses a media bed to form scale crystals. The media has a limited life. Aqua Ultimate does not use TAC.',
            'Tank cartridge: hangs in the overhead tank with no plumbing, but has to be replaced regularly.',
            'Electronic descaler: applies a signal to the pipe and needs a power supply.',
          ]} />
        </PageSection>
        <PageSection title="Common questions"><Faqs items={getModelFaqs(model)} /></PageSection>
        <PageSection title="Manufacturer details">
          <p>Aqua Ultimate, 73 Roshan Bagh, Dayal Bagh, Agra, Uttar Pradesh 282005. Phone: <a className="font-bold text-[#007d8a]" href="tel:+919219265755">+91-9219265755</a>.</p>
          <p className="mt-4 flex flex-wrap gap-x-6"><Link to={PRICE_PAGE_PATH} className="font-bold text-[#007d8a] hover:text-[#063b59]">Compare models and prices</Link><Link to={other.path} className="font-bold text-[#007d8a] hover:text-[#063b59]">See the {other.name}</Link></p>
        </PageSection>
      </main>
      <Footer />
    </div>
  );
}
