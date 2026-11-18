import React from 'react';
import { motion } from 'framer-motion';
import { AdvancedImage } from '@cloudinary/react';
import { scale } from '@cloudinary/url-gen/actions/resize';
import { cld } from '../utils/cloudinary';

const ProductFlowVisual = ({ activeStage, runId, reduceMotion, labels, diagramTitle, diagramDescription }) => {
  const productImage = cld.image('IMG20250122144729-Photoroom_oj0cw1').format('auto').quality('auto').resize(scale().width(1000));
  const stageOneActive = activeStage === 1;
  const stageTwoActive = activeStage === 2;
  const complete = activeStage === 3;

  return (
    <div className="relative isolate overflow-hidden rounded-2xl border border-[#b9dfe2] bg-[#f8fdfd] px-4 py-8 sm:px-8 sm:py-10" role="img" aria-label={diagramTitle} aria-describedby="water-flow-description">
      <span id="water-flow-description" className="sr-only">{diagramDescription}</span>
      <div className="absolute inset-x-0 top-1/2 h-20 -translate-y-1/2 bg-[#e7f7f8]" aria-hidden="true" />
      <div className="absolute left-0 right-0 top-1/2 h-7 -translate-y-1/2 bg-[#c0e3e7]" aria-hidden="true" />
      <div className="absolute left-0 right-0 top-1/2 h-4 -translate-y-1/2 bg-white" aria-hidden="true" />

      <div className="relative mx-auto h-[310px] max-w-5xl sm:h-[360px] lg:h-[400px]">
        <div className="absolute left-0 top-1/2 z-30 -translate-y-[4.7rem] rounded-xl bg-white px-3 py-2 shadow-[0_8px_18px_rgba(6,59,89,0.10)] sm:-translate-y-20 sm:px-4">
          <span className="block text-xs font-bold text-[#007d8a]">{labels.input}</span>
        </div>
        <div className="absolute right-0 top-1/2 z-30 -translate-y-[4.7rem] rounded-xl bg-white px-3 py-2 text-right shadow-[0_8px_18px_rgba(6,59,89,0.10)] sm:-translate-y-20 sm:px-4">
          <span className="block text-xs font-bold text-[#007d8a]">{labels.output}</span>
        </div>

        {[0, 1, 2, 3].map((particle) => (
          <motion.span
            key={`incoming-${runId}-${particle}`}
            className="absolute top-1/2 z-10 block rounded-full bg-[#007d8a] shadow-[0_0_20px_rgba(0,166,181,0.35)]"
            style={{ left: `${3 + particle * 5}%`, width: particle % 2 ? 15 : 21, height: particle % 2 ? 15 : 21, marginTop: -10 + particle * 5 }}
            initial={{ opacity: 0 }}
            animate={reduceMotion ? { opacity: 0 } : { left: [`${3 + particle * 5}%`, `${44 + particle * 1.5}%`], opacity: [0, 1, 1, 0], scale: [1, 1, 0.66] }}
            transition={{ duration: 4.2, delay: particle * 0.2, ease: 'easeInOut' }}
          />
        ))}

        <motion.div className="absolute left-[49%] top-1/2 z-0 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00a6b5]/30" initial={false} animate={{ opacity: stageOneActive ? 1 : 0, scale: stageOneActive ? 1 : 0.82 }} transition={{ duration: 0.45 }} aria-hidden="true">
          <span className="absolute inset-5 rounded-full border border-dashed border-[#00a6b5]/60" />
        </motion.div>
        <motion.div className="absolute left-[58%] top-1/2 z-0 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#00a6b5]/35" initial={false} animate={{ opacity: stageTwoActive ? 1 : 0, scale: stageTwoActive ? [0.82, 1.08, 0.98] : 0.8 }} transition={{ duration: 1.1, repeat: stageTwoActive ? Infinity : 0, repeatType: 'reverse' }} aria-hidden="true">
          <span className="absolute inset-7 rounded-full border border-dashed border-[#00a6b5]/70" />
        </motion.div>

        <div className="absolute left-1/2 top-1/2 z-20 w-[56%] max-w-[540px] -translate-x-1/2 -translate-y-1/2">
          <AdvancedImage cldImg={productImage} alt={diagramTitle} className="h-[220px] w-full object-contain drop-shadow-[0_22px_20px_rgba(6,59,89,0.22)] sm:h-[285px] lg:h-[320px]" />
        </div>

        {[0, 1, 2, 3, 4, 5, 6, 7].map((particle) => (
          <motion.span
            key={`outgoing-${runId}-${particle}`}
            className="absolute top-1/2 z-10 block rounded-full bg-[#00a6b5] shadow-[0_0_16px_rgba(0,166,181,0.30)]"
            style={{ left: `${59 + (particle % 3) * 1.2}%`, width: particle % 3 === 0 ? 9 : 6, height: particle % 3 === 0 ? 9 : 6, marginTop: -12 + (particle % 4) * 8 }}
            initial={{ opacity: 0 }}
            animate={reduceMotion ? { opacity: 1 } : { left: [`${59 + (particle % 3) * 1.2}%`, `${92 - (particle % 4) * 2}%`], opacity: [0, 1, 1, 0], scale: [0.8, 1, 1] }}
            transition={{ duration: 3.6, delay: 5.4 + particle * 0.1, ease: 'easeInOut' }}
          />
        ))}

        <div className="absolute bottom-0 left-1/2 z-30 grid w-full max-w-md -translate-x-1/2 grid-cols-2 gap-2 px-2 sm:gap-3">
          {[labels.stageOne, labels.stageTwo].map((label, index) => {
            const selected = index === 0 ? stageOneActive : stageTwoActive;
            return <motion.div key={label} animate={{ y: selected ? -4 : 0, opacity: selected || complete ? 1 : 0.68 }} className={`rounded-xl border px-3 py-2 text-center text-xs font-bold shadow-[0_8px_16px_rgba(6,59,89,0.10)] sm:px-4 sm:py-3 sm:text-sm ${selected ? 'border-[#063b59] bg-[#063b59] text-white' : 'border-[#b9dfe2] bg-white text-[#063b59]'}`}>{label}</motion.div>;
          })}
        </div>
      </div>
    </div>
  );
};

export default ProductFlowVisual;
