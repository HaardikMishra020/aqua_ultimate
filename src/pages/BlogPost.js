import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getBlogPost, blogPosts } from '../data/blogPosts';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getBlogPost(slug);
  useEffect(() => {
    if (!post) return undefined;
    document.title = `${post.title} | Aqua Ultimate`;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.appendChild(description);
    }
    description.content = post.metaDescription;
  }, [post]);
  if (!post) return <Navigate to="/blog" replace />;
  return <div className="min-h-screen bg-white"><Navbar home={false} /><main className="pt-20"><article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20"><Link to="/blog" className="text-sm font-bold text-[#007d8a] hover:text-[#063b59]">All guides</Link><p className="mt-8 text-sm font-bold text-[#007d8a]">{post.readTime}</p><h1 className="mt-3 text-4xl leading-[1.04] sm:text-5xl">{post.title}</h1><p className="mt-7 text-lg leading-8 text-[#4f6470]">{post.intro}</p><div className="mt-12 space-y-11">{post.sections.map((section) => <section key={section.heading}><h2 className="text-2xl leading-tight sm:text-3xl">{section.heading}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-4 leading-8 text-[#274553]">{paragraph}</p>)}{section.bullets && <ul className="mt-5 space-y-3 text-[#274553]">{section.bullets.map((bullet) => <li key={bullet} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#00a6b5]" />{bullet}</li>)}</ul>}</section>)}</div><section className="mt-14 rounded-3xl bg-[#063b59] p-7 sm:p-10"><h2 className="text-2xl text-white sm:text-3xl">Explore Aqua Ultimate water conditioners</h2><p className="mt-4 max-w-xl leading-7 text-white/80">If you are considering main-water-line conditioning for household use, compare WC-650 and WC-1000, see installation guidance and review warranty details first.</p><div className="mt-6"><Link to="/#model-comparison" className="button border border-white/60 bg-white text-[#063b59] hover:bg-[#d8f2f3]">Compare Aqua Ultimate models</Link></div></section><section className="mt-14"><h2 className="text-2xl sm:text-3xl">Common questions</h2><div className="mt-6 space-y-5">{post.faqs.map(([question, answer]) => <div key={question} className="border-b border-[#d7e4e8] pb-5"><h3 className="text-lg">{question}</h3><p className="mt-2 leading-7 text-[#4f6470]">{answer}</p></div>)}</div></section><section className="mt-14 border-t border-[#d7e4e8] pt-8"><h2 className="text-xl">Further reading and sources</h2><ul className="mt-4 space-y-3">{post.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="text-sm font-bold text-[#007d8a] hover:text-[#063b59]">{source.label}</a></li>)}</ul></section><aside className="mt-12 border-t border-[#d7e4e8] pt-8"><h2 className="text-xl">Continue reading</h2><div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">{blogPosts.filter((item) => item.slug !== post.slug).map((item) => <Link key={item.slug} to={`/blog/${item.slug}`} className="text-sm font-bold text-[#007d8a] hover:text-[#063b59]">{item.title}</Link>)}</div></aside></article></main><Footer /></div>;
}
