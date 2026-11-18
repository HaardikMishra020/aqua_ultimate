import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Wrench, Play, Contact, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const AdditionalInfo = () => {
  const { t } = useTranslation();
  const [selectedOption, setSelectedOption] = useState('contact');

  const options = [
    {
      id: 'contact',
      title: t('additionalInfo.options.0.title'),
      icon: Contact,
      content: {
        title: t('additionalInfo.options.0.cta'),
        description: t('additionalInfo.options.0.desc'),
        details: t('additionalInfo.options.0.details', { returnObjects: true }),
        videoUrl: null,
        appUrl: null,
        map:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3547.9009750233545!2d77.99661047589507!3d27.222258646718604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397479e0f9283c25%3A0x5d8cd89f945e38ce!2sAqua%20Ultimate%20Water%20Conditioner!5e0!3m2!1sen!2sin!4v1755366500613!5m2!1sen!2sin'
      }
    },
    {
      id: 'warranty',
      title: t('additionalInfo.options.1.title'),
      icon: Shield,
      content: {
        title: t('additionalInfo.options.1.cta'),
        description: t('additionalInfo.options.1.desc'),
        details: t('additionalInfo.options.1.details', { returnObjects: true }),
        videoUrl: null,
        appUrl: 'https://play.google.com/store/apps/details?id=com.aquaUltimate.powerTester',
        map:null
      }
    },
    {
      id: 'installation',
      title: t('additionalInfo.options.2.title'),
      icon: Wrench,
      content: {
        title: t('additionalInfo.options.2.cta'),
        description: t('additionalInfo.options.2.desc'),
        details: t('additionalInfo.options.2.details', { returnObjects: true }),
        videoUrl: null,
        appUrl: null,
        map:null
      }
    }
  ];

  const currentContent = options.find(option => option.id === selectedOption)?.content;

  return (
    <section className="bg-[#f4fbfb] py-16" id="additional-info">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-[#063b59] md:text-4xl">
            {t('additionalInfo.title')}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#4f6470]">
            {t('additionalInfo.subtitle')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side - Dynamic Content */}
          <motion.div
            key={selectedOption}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="order-2 rounded-2xl border border-[#c8eaed] bg-white p-6 shadow-[0_14px_32px_rgba(6,59,89,0.08)] sm:p-8 lg:order-1"
          >
            {currentContent && (
              <>
                <h3 className="mb-4 text-2xl font-bold text-[#063b59]">
                  {currentContent.title}
                </h3>
                <p className="mb-6 text-lg text-[#4f6470]">
                  {currentContent.description}
                </p>
                
                <div className="space-y-4 mb-8">
                  {currentContent.details.map((detail, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#00a6b5]"></div>
                      <p className="text-[#274553]">{detail}</p>
                    </div>
                  ))}
                </div>

                {currentContent.appUrl && (
                  <a className="button button--primary" href={currentContent.appUrl} target="_blank" rel="noreferrer">
                    Download Aqua Ultimate Power Tester App <ExternalLink size={18} aria-hidden="true" />
                  </a>
                )}

                {/* Video Section - Only show if video URL exists */}
                {currentContent.videoUrl && (
                  <div className="mt-8">
                    <div className="relative bg-gray-700 rounded-xl overflow-hidden">
                      <video 
                        className="w-full h-64 object-cover"
                        controls
                        poster={currentContent.videoUrl}
                      >
                        <source src={currentContent.videoUrl} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Play size={48} className="text-white opacity-80" />
                      </div>
                    </div>
                  </div>
                )}

                  {currentContent.map && (
                    <div className="relative w-full pb-[56.25%]">
                   <iframe
                    src={currentContent.map}
                    title="map"
                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                  
                  )}


                {/* CTA Button */}
                {/* <div className="mt-8">
                  <button className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-all duration-300 flex items-center gap-2">
                    Learn More
                    <motion.div
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.div>
                  </button>
                </div> */}
              </>
            )}
          </motion.div>

          {/* Right Side - Options */}
          <div className="space-y-4 order-1 lg:order-2">
            {options.map((option) => {
              const IconComponent = option.icon;
              return (
                <motion.button
                  key={option.id}
                  onClick={() => setSelectedOption(option.id)}
                  className={`w-full p-6 rounded-xl transition-all duration-300 text-left ${
                    selectedOption === option.id
                      ? 'bg-[#063b59] text-white shadow-[0_12px_28px_rgba(6,59,89,0.20)]'
                      : 'border border-[#c8eaed] bg-white text-[#063b59] hover:bg-[#e7f7f8]'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg ${
                      selectedOption === option.id
                        ? 'bg-white/20'
                        : 'bg-[#e7f7f8]'
                    }`}>
                      <IconComponent size={24} />
                    </div>
                    <div className={selectedOption === option.id ? 'text-white' : 'text-[#063b59]'}>
                      <h3 className={selectedOption === option.id ? 'mb-1 text-lg font-semibold !text-white' : 'mb-1 text-lg font-semibold text-[#063b59]'}>
                        {option.title}
                      </h3>
                      <p className={selectedOption === option.id ? 'text-sm text-white/80' : 'text-sm text-[#4f6470]'}>
                        {t(`additionalInfo.options.${options.findIndex(o => o.id === option.id)}.learnMore`)}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdditionalInfo; 
