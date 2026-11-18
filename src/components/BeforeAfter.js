import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import { useTranslation } from 'react-i18next';


const BeforeAfter = () => {
  const [current, setCurrent] = useState(0);
  const { t } = useTranslation();
  const slidesData = [
    {
      beforeImg: "generated-image_3_pp2omw",
      afterImg: "generated-image_2_l55aqk"
    },
    {
      beforeImg: "generated-image_hzm8uz",
      afterImg: "generated-image_1_p1wxy1"
    },
    {
      beforeImg: "generated-image_12_gfsrwh",
      afterImg: "generated-image_13_bymtao"
    },
    {
      beforeImg: "generated-image_5_aqoejo",
      afterImg: "generated-image_4_p4fccm"
    }
  ];
  const slides = t('revamp.beforeAfter.slides', { returnObjects: true });

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-[#e7f7f8] py-16 md:py-24">
      <div className="section-shell py-0">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 max-w-2xl"
        >
          <h2 className="text-3xl leading-tight text-[#063b59] sm:text-4xl md:text-5xl">{t('revamp.beforeAfter.title')}</h2>
          <p className="mt-4 text-base leading-7 text-[#4f6470] md:text-lg">{t('revamp.beforeAfter.description')}</p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          {/* Left Column - Carousel */}
          <div className="flex flex-col items-center order-2 lg:order-1">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center"
            >
              <BeforeAfterSlider
                before={{
                  title: slides[current].beforeTitle,
                  description: slides[current].beforeDescription,
                  imageUrl: slidesData[current].beforeImg
                }}
                after={{
                  title: slides[current].afterTitle,
                  description: slides[current].afterDescription,
                  imageUrl: slidesData[current].afterImg
                }}
              />
            </motion.div>

            <p className="mt-4 max-w-[560px] text-center text-xs leading-5 text-[#4f6470]">
              {t('revamp.beforeAfter.disclaimer')}
            </p>

            {/* Prev/Next buttons below slider */}
            <div className="flex justify-center items-center mt-6 space-x-4">
              <button
                onClick={handlePrev}
                className="w-12 h-12 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-50 transition"
              >
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-50 transition"
              >
                <ChevronRight className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            {/* Dots */}
            <div className="flex justify-center space-x-2 mt-4">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`w-3 h-3 rounded-full ${
                    idx === current ? "bg-accent" : "bg-gray-900"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Column - Details Box */}
          <div className="order-1 rounded-3xl bg-[#063b59] px-6 py-8 sm:px-10 sm:py-12 lg:order-2">
            <h3 className="text-3xl font-semibold text-white md:text-4xl">
              {slides[current].title}
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-base font-bold text-[#a5e5e8] md:text-lg">{slides[current].beforeTitle}</h4>
                <p className="mt-2 text-sm leading-7 text-white/80 md:text-lg">{slides[current].beforeDescription}</p>
              </div>
              <div>
                <h4 className="text-base font-bold text-[#a5e5e8] md:text-lg">{slides[current].afterTitle}</h4>
                <p className="mt-2 text-sm leading-7 text-white/80 md:text-lg">{slides[current].afterDescription}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
