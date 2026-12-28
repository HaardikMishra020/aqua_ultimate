import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { cities } from '../data/cities';

export default function CityIndex() {
  return (
    <div className="min-h-screen bg-[#f4fbfb]">
      <Navbar home={false} />
      <main className="section-shell pt-32">
        <h1 className="max-w-3xl text-4xl leading-tight sm:text-5xl">Water conditioner advice by city</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[#4f6470]">Published water hardness figures for each city, and what they mean when choosing a conditioner.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {cities.map((city) => (
            <article key={city.slug} className="rounded-2xl border border-[#c8eaed] bg-white p-7">
              <h2 className="text-2xl">{city.name}</h2>
              <p className="mt-4 leading-7 text-[#4f6470]">{city.summary}</p>
              <Link to={city.path} className="mt-6 inline-flex text-sm font-bold text-[#063b59] hover:text-[#007d8a]">Water conditioner in {city.name}</Link>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
