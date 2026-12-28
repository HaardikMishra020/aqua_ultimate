import { Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import Loader from "./components/Loader";

import ScrollToTop from "./components/ScrollToTop";
import MetaPixel from "./components/MetaPixel";
import Seo from "./components/Seo";
import { PRICE_PAGE_PATH } from "./data/modelPages";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Discl = lazy(() => import("./pages/Discl"));
const BlogIndex = lazy(() => import("./pages/BlogIndex"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const ModelPrices = lazy(() => import("./pages/ModelPrices"));
const ProductPage = lazy(() => import("./pages/ProductPage"));
const CityIndex = lazy(() => import("./pages/CityIndex"));
const CityPage = lazy(() => import("./pages/CityPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

// The router is supplied by index.js in the browser and by src/prerender.js at build time.
function App() {
  return (
    <>
      <Seo />
      <MetaPixel />
      <ScrollToTop />

      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path={PRICE_PAGE_PATH} element={<ModelPrices />} />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="/disclaimer" element={<Discl />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/cities" element={<CityIndex />} />
          <Route path="/cities/:slug" element={<CityPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
