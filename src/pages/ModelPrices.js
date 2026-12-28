import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BulletList, Faqs, PageSection, Scope, trackAmazonClick } from '../components/ModelPageParts';
import { MODEL_PAGES, PRICES_UPDATED, PRICE_FAQS, formatPrice, getModelPage } from '../data/modelPages';
import { getWhatsAppUrl } from '../data/products';

const rows = [
  ['Price', (model) => formatPrice(model.price)],
  ['Technology', () => 'Magnetic, salt-free'],
  ['Flow rate', (model) => model.flowRate],
  ['Home size', (model) => model.homeSize],
  ['Pump compatibility', (model) => model.pump],
  ['Warranty', () => '2-year replacement'],
];

export default function ModelPrices() {
  const small = getModelPage('wc-650');
  const large = getModelPage('wc-1000');
  return (
    <div className="min-h-screen bg-white">
      <Navbar home={false} />
      <main className="mx-auto max-w-4xl px-4 pb-20 pt-32 sm:px-6">
        <h1 className="text-4xl leading-tight sm:text-5xl">Salt-Free Water Conditioner Price in India: WC-650 and WC-1000</h1>
        <p className="mt-6 text-lg leading-8 text-[#4f6470]">Aqua Ultimate salt-free water conditioners cost {formatPrice(small.price)} for the WC-650 and {formatPrice(large.price)} for the WC-1000. The WC-650 suits homes up to 2 BHK, and the WC-1000 suits homes of 2 BHK and larger.</p>
        <p className="mt-3 text-sm text-[#4f6470]">Prices updated {PRICES_UPDATED}. Amazon shows the current price.</p>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-[#d7e4e8]">
          <table className="w-full min-w-[520px] text-left text-[#274553]">
            <thead className="bg-[#e7f7f8] text-[#063b59]"><tr><th scope="col" className="p-4">Model</th>{MODEL_PAGES.map((model) => <th key={model.id} scope="col" className="p-4"><Link to={model.path} className="underline hover:text-[#007d8a]">{model.name}</Link></th>)}</tr></thead>
            <tbody>{rows.map(([label, value]) => <tr key={label} className="border-t border-[#d7e4e8]"><th scope="row" className="p-4 font-semibold">{label}</th>{MODEL_PAGES.map((model) => <td key={model.id} className="p-4">{value(model)}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {MODEL_PAGES.map((model) => <a key={model.id} href={model.amazonUrl} onClick={trackAmazonClick} target="_blank" rel="noreferrer" className="button button--primary">View {model.name} on Amazon</a>)}
          <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="button button--secondary">Ask on WhatsApp</a>
        </div>

        <PageSection title="How to choose a model">
          <BulletList items={[
            'Water source: note whether your home uses borewell, municipal, tanker or mixed supply, and whether it changes during the year.',
            'Installation point: both models fit on the main household water line, before it branches to the bathrooms and other outlets.',
            `Budget: allow ${formatPrice(small.price)} to ${formatPrice(large.price)} for the unit, plus your plumber's charge.`,
            'Hardness: test your water first. TDS is not the same as hardness, so use a hardness test kit or a laboratory report.',
          ]} />
        </PageSection>
        <PageSection title="What the conditioner does and does not do"><Scope /></PageSection>
        <PageSection title="Installation and running costs">
          <p>A local plumber can fit either model with the CPVC sockets supplied. There is no salt, filter or other consumable to buy, and no routine servicing.</p>
          <p className="mt-4"><Link to="/blog/water-conditioner-installation-guide" className="font-bold text-[#007d8a] hover:text-[#063b59]">Read the installation checklist</Link></p>
          <p className="mt-2"><Link to="/blog/whole-house-water-conditioner-3-bhk-4-bhk" className="font-bold text-[#007d8a] hover:text-[#063b59]">See the 3 and 4 BHK size and cost guide</Link></p>
        </PageSection>
        <PageSection title="Common questions"><Faqs items={PRICE_FAQS} /></PageSection>
      </main>
      <Footer />
    </div>
  );
}
