import { DOES, DOES_NOT } from '../data/modelPages';

export const PageSection = ({ title, children }) => (
  <section className="mt-14">
    <h2 className="text-2xl leading-tight sm:text-3xl">{title}</h2>
    <div className="mt-5 leading-8 text-[#274553]">{children}</div>
  </section>
);

export const BulletList = ({ items }) => (
  <ul className="space-y-3">
    {items.map((item) => <li key={item} className="flex gap-3"><span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-[#00a6b5]" />{item}</li>)}
  </ul>
);

export const Scope = () => (
  <div className="grid gap-8 md:grid-cols-2">
    <div><h3 className="mb-4 text-xl">What it does</h3><BulletList items={DOES} /></div>
    <div><h3 className="mb-4 text-xl">What it does not do</h3><BulletList items={DOES_NOT} /></div>
  </div>
);

export const Faqs = ({ items }) => (
  <div className="space-y-5">
    {items.map(([question, answer]) => (
      <div key={question} className="border-b border-[#d7e4e8] pb-5">
        <h3 className="text-lg">{question}</h3>
        <p className="mt-2 leading-7 text-[#4f6470]">{answer}</p>
      </div>
    ))}
  </div>
);

export const trackAmazonClick = () => {
  if (window.fbq) window.fbq('track', 'RedirectToAmazon');
};
