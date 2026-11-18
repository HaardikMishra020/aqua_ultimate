import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const MobileWaterConditionerFlowDiagram = ({ activeStage, labels, description }) => {
  const reduceMotion = useReducedMotion();
  const stageOneActive = activeStage === 1;
  const stageTwoActive = activeStage === 2;
  const travel = reduceMotion ? { opacity: 1 } : { x: [-24, 76, 110, 110, 110, 110, 142, 398], y: [62, 62, 94, 258, 422, 724, 788, 788], opacity: [0, 1, 1, 1, 1, 1, 1, 0] };
  const travelTransition = { duration: 8, delay: 0.3, repeat: Infinity, ease: 'linear' };

  return (
    <div className="mx-auto max-w-[420px]">
      <svg className="block w-full" viewBox="0 0 384 860" role="img" aria-labelledby="mobile-flow-title mobile-flow-description">
        <title id="mobile-flow-title">{labels.title}</title>
        <desc id="mobile-flow-description">{description}</desc>
        <defs><clipPath id="mobile-conditioner-cap"><rect x="58" y="262" width="104" height="324" rx="52" /></clipPath></defs>

        <path d="M-10 62 H78 A32 32 0 0 1 110 94 V113" fill="none" stroke="#063b59" strokeWidth="46" />
        <path d="M-10 62 H78 A32 32 0 0 1 110 94 V113" fill="none" stroke="#fff" strokeWidth="40" />
        <path d="M110 735 V756 A32 32 0 0 0 142 788 H394" fill="none" stroke="#063b59" strokeWidth="46" />
        <path d="M110 735 V756 A32 32 0 0 0 142 788 H394" fill="none" stroke="#fff" strokeWidth="40" />
        <path d="M78 122 V168 Q78 176 86 176 H134 Q142 176 142 168 V122 A32 9 0 0 0 78 122Z" fill="#fff" stroke="#063b59" strokeWidth="3" />
        <ellipse cx="110" cy="122" rx="32" ry="9" fill="#fff" stroke="#063b59" strokeWidth="3" />
        <path d="M78 680 Q78 672 86 672 H134 Q142 672 142 680 V726 A32 9 0 0 1 78 726Z" fill="#fff" stroke="#063b59" strokeWidth="3" />
        <ellipse cx="110" cy="726" rx="32" ry="9" fill="none" stroke="#063b59" strokeWidth="3" />
        <rect x="90" y="170" width="40" height="38" rx="4" fill="#fff" stroke="#063b59" strokeWidth="3" />
        <rect x="90" y="640" width="40" height="38" rx="4" fill="#fff" stroke="#063b59" strokeWidth="3" />
        <rect x="44" y="204" width="132" height="440" rx="48" fill="#fff" stroke="#063b59" strokeWidth="3" />
        <path d="M48 245 H172 M48 603 H172" fill="none" stroke="#063b59" strokeWidth="3" />
        <rect x="58" y="262" width="104" height="324" rx="52" fill="#fff" stroke="#063b59" strokeWidth="3" />
        <g clipPath="url(#mobile-conditioner-cap)">
          <motion.rect x="58" y="262" width="104" height="162" fill="#00a6b5" initial={false} animate={{ opacity: stageOneActive ? 0.14 : 0 }} transition={{ duration: 0.35 }} />
          <motion.rect x="58" y="424" width="104" height="162" fill="#00a6b5" initial={false} animate={{ opacity: stageTwoActive ? 0.14 : 0 }} transition={{ duration: 0.35 }} />
        </g>
        <line x1="68" y1="424" x2="152" y2="424" stroke="#063b59" strokeWidth="3" strokeDasharray="6 6" />

        <motion.g initial={false} animate={{ opacity: stageTwoActive ? 1 : 0.34 }} transition={{ duration: 0.35 }}>
          {[['M40 457 C80 441 140 441 180 457', 0], ['M40 481 C80 474 140 474 180 481', -0.5], ['M40 505 H180', -1], ['M40 529 C80 536 140 536 180 529', -1.5], ['M40 553 C80 569 140 569 180 553', -2]].map(([path, delay]) => <motion.path key={path} d={path} fill="none" stroke="#00a6b5" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 9" animate={reduceMotion ? {} : { strokeDashoffset: -56 }} transition={{ duration: 2.2, delay, repeat: Infinity, ease: 'linear' }} />)}
        </motion.g>

        <line x1="214" y1="266" x2="214" y2="420" stroke={stageOneActive ? '#00a6b5' : '#063b59'} strokeWidth="3" strokeLinecap="round" />
        <line x1="214" y1="428" x2="214" y2="582" stroke={stageTwoActive ? '#00a6b5' : '#063b59'} strokeWidth="3" strokeLinecap="round" />
        <text x="222" y="285" className="fill-[#063b59] text-[15px] font-bold">{labels.stageOne}</text>
        <text x="222" y="450" className="fill-[#063b59] text-[15px] font-bold">{labels.stageTwo}</text>
        <text x="8" y="30" className="fill-[#063b59] text-[17px] font-bold">{labels.input}</text>
        <text x="376" y="838" textAnchor="end" className="fill-[#063b59] text-[17px] font-bold">{labels.output}</text>

        {Array.from({ length: 12 }, (_, index) => <motion.g key={`mobile-ion-${index}`} initial={{ x: -20, y: 62, opacity: 0 }} animate={travel} transition={{ ...travelTransition, delay: index * 0.34 }}><motion.circle fill="#c9651f" animate={reduceMotion ? { r: 2.3 } : { r: [6.5, 6.5, 6.5, 6.5, 2.3, 2.3, 2.3, 2.3] }} transition={{ ...travelTransition, delay: index * 0.34 }} /><motion.circle fill="#c9651f" animate={reduceMotion ? { r: 2 } : { cx: [0, 0, 0, 0, -8, -8, -8, -8], cy: [0, 0, 0, 0, -6, -6, -6, -6], r: [0, 0, 0, 0, 2.3, 2.3, 2.3, 2.3] }} transition={{ ...travelTransition, delay: index * 0.34 }} /><motion.circle fill="#c9651f" animate={reduceMotion ? { r: 2 } : { cx: [0, 0, 0, 0, 7, 7, 7, 7], cy: [0, 0, 0, 0, 7, 7, 7, 7], r: [0, 0, 0, 0, 2.3, 2.3, 2.3, 2.3] }} transition={{ ...travelTransition, delay: index * 0.34 }} /></motion.g>)}
        {Array.from({ length: 18 }, (_, index) => <motion.ellipse key={`mobile-water-${index}`} fill="#2477d4" rx="4.4" ry="2.3" initial={{ cx: -20, cy: 62, opacity: 0 }} animate={reduceMotion ? { opacity: 1 } : { cx: [-20, 76, 110, 110, 110, 110, 142, 398], cy: [62, 62, 94, 258, 422, 724, 788, 788], opacity: [0, 1, 1, 1, 1, 1, 1, 0] }} transition={{ duration: 8, delay: 1.7 + index * 0.28, repeat: Infinity, ease: 'linear' }} />)}
      </svg>
      <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-semibold text-[#4f6470]" aria-hidden="true">
        <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#c9651f]" />{labels.minerals}</span>
        <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#2477d4]" />{labels.water}</span>
        <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#00a6b5]" />{labels.field}</span>
      </div>
    </div>
  );
};

export default MobileWaterConditionerFlowDiagram;
