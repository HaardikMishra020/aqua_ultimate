import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageMeta, renderHeadTags } from '../seo';

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = getPageMeta(pathname);
    document.title = page.title;
    document.head.querySelectorAll('[data-seo]').forEach((tag) => tag.remove());
    document.head.insertAdjacentHTML('beforeend', renderHeadTags(page));
  }, [pathname]);

  return null;
}
