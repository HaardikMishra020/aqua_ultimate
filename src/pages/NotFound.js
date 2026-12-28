import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar home={false} />
      <main className="section-shell pt-32">
        <h1 className="text-4xl sm:text-5xl">Page not found</h1>
        <p className="mt-5 text-lg text-[#4f6470]">This page does not exist or has moved.</p>
        <Link to="/" className="button button--primary mt-8">Go to the homepage</Link>
      </main>
      <Footer />
    </div>
  );
}
