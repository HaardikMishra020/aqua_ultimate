import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { blogPosts } from '../data/blogPosts';

export default function BlogIndex() {
  useEffect(() => { document.title = 'Hard Water Guides for Indian Homes | Aqua Ultimate'; }, []);
  return <div className="min-h-screen bg-[#f4fbfb]"><Navbar home={false} /><main className="section-shell pt-32"><h1 className="max-w-3xl text-4xl leading-tight sm:text-5xl">Hard-water guides for Indian homeowners</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-[#4f6470]">Practical articles about household hard-water concerns, water conditioners and installation planning.</p><div className="mt-12 grid gap-6 md:grid-cols-2">{blogPosts.map((post) => <article key={post.slug} className="rounded-2xl border border-[#c8eaed] bg-white p-7 shadow-[0_12px_28px_rgba(6,59,89,0.07)]"><p className="text-sm font-bold text-[#007d8a]">{post.readTime}</p><h2 className="mt-3 text-2xl leading-tight">{post.title}</h2><p className="mt-4 leading-7 text-[#4f6470]">{post.metaDescription}</p><Link to={`/blog/${post.slug}`} className="mt-6 inline-flex text-sm font-bold text-[#063b59] hover:text-[#00a6b5]">Read the guide</Link></article>)}</div></main><Footer /></div>;
}
