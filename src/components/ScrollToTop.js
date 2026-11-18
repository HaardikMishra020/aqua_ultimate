import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const scrollToSection = () => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const timers = [0, 120, 360].map((delay) => window.setTimeout(scrollToSection, delay));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [pathname, hash]);

  return null;
}
