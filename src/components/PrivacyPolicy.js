import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

export default function PrivacyPolicy() {
  const { t } = useTranslation();
  return (
    <section className="relative bg-[#f4fbfb] px-4 pb-12 pt-28 sm:px-6">
      {/* Overlay Card */}
      <div className="relative mx-auto max-w-4xl rounded-2xl bg-[#063b59] p-6 text-center shadow-[0_16px_40px_rgba(6,59,89,0.18)] sm:p-10">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-white mb-8"
        >
          {t('privacyPolicy.heading')}
        </motion.h2>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg text-white text-left space-y-6"
        >
          {t('privacyPolicy.content', { returnObjects: true }).map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
