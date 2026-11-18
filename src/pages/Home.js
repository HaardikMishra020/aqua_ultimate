import React from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import FAQSection from '../components/FAQSection';
import ProductsSection from '../components/ProductsSection';
import WaterConditionerInfo from '../components/WaterConditionerInfo';
import AdditionalInfo from '../components/AdditionalInfo';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ModelComparison from '../components/ModelComparison';
import BeforeAfter from '../components/BeforeAfter';
import MapSection from '../components/MapSection';
import BenefitsShowcase from '../components/BenefitsShowcase';

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import About from "./pages/About";

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar home={true} />
      <HeroSection />
      <WaterConditionerInfo />
      <ModelComparison />
      <HowItWorks />
      <BenefitsShowcase />
      <BeforeAfter />
      <Testimonials />
      <MapSection />
      <ProductsSection />
      <FAQSection />
      <AdditionalInfo />
      {/* <Certifications /> */}
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default Home; 
