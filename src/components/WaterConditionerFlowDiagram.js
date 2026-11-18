import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import MobileWaterConditionerFlowDiagram from './MobileWaterConditionerFlowDiagram';

const ION_COUNT = 13;
const WATER_COUNT = 22;
const PATH_POINTS = [[432, 28], [525, 28], [560, 15], [622, 15], [652, 38], [958, 38], [988, 15], [1042, 15], [1078, 28], [1168, 28]];

const smooth = (value) => {
  const bounded = Math.max(0, Math.min(1, value));
  return bounded * bounded * (3 - 2 * bounded);
};

const pipeHalfHeight = (x) => {
  for (let index = 1; index < PATH_POINTS.length; index += 1) {
    if (x <= PATH_POINTS[index][0]) {
      const [fromX, fromHeight] = PATH_POINTS[index - 1];
      const [toX, toHeight] = PATH_POINTS[index];
      return fromHeight + ((x - fromX) / (toX - fromX)) * (toHeight - fromHeight);
    }
  }
  return 28;
};

const WaterConditionerFlowDiagram = ({ activeStage, labels, description }) => {
  const svgRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const stageOneActive = activeStage === 1;
  const stageTwoActive = activeStage === 2;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;
    const ions = [...svg.querySelectorAll('[data-flow-ion]')];
    const waters = [...svg.querySelectorAll('[data-flow-water]')];
    const flowLength = 736;
    const speed = 85;

    const update = (time) => {
      ions.forEach((group, index) => {
        const x = 432 + ((index * 59 + time * speed) % flowLength);
        const spread = pipeHalfHeight(x);
        const stageOneProgress = smooth((x - 665) / 70);
        const y = 246 + Math.sin(index * 1.71) * spread * 0.72 + Math.sin(time * 1.4 + index) * 2.2 * (1 - smooth((x - 805) / 60));
        const core = group.querySelector('[data-ion-core]');
        const splitOne = group.querySelector('[data-ion-split-one]');
        const splitTwo = group.querySelector('[data-ion-split-two]');
        group.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        core.setAttribute('r', (7 - 4.6 * stageOneProgress).toFixed(2));
        splitOne.setAttribute('r', (2.4 * stageOneProgress).toFixed(2));
        splitTwo.setAttribute('r', (2.4 * stageOneProgress).toFixed(2));
        splitOne.setAttribute('cx', (-9 * stageOneProgress).toFixed(2));
        splitOne.setAttribute('cy', (-6 * stageOneProgress).toFixed(2));
        splitTwo.setAttribute('cx', (8 * stageOneProgress).toFixed(2));
        splitTwo.setAttribute('cy', (7 * stageOneProgress).toFixed(2));
        group.setAttribute('opacity', (1 - 0.35 * smooth((x - 805) / 80)).toFixed(2));
      });

      waters.forEach((particle, index) => {
        const x = 432 + ((index * 37 + time * speed) % flowLength);
        const spread = pipeHalfHeight(x);
        const stageTwoProgress = smooth((x - 805) / 70);
        const y = 246 + Math.sin(index * 1.39) * spread * 0.78 + Math.cos(time * 1.8 + index) * 3 * (1 - stageTwoProgress);
        let rotation = ((index * 47 + time * (index % 2 ? 88 : -104)) % 360 + 360) % 360;
        if (rotation > 180) rotation -= 360;
        particle.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(rotation * (1 - stageTwoProgress)).toFixed(1)})`);
      });
    };

    update(0);
    if (reduceMotion) return undefined;
    let start;
    let frame;
    const loop = (timestamp) => {
      if (!start) start = timestamp;
      update((timestamp - start) / 1000);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion]);

  return (
    <>
      <div className="md:hidden">
        <MobileWaterConditionerFlowDiagram activeStage={activeStage} labels={labels} description={description} />
      </div>
      <div className="hidden overflow-x-auto pb-2 md:block">
      <svg ref={svgRef} className="mx-auto block min-w-[620px] w-full max-w-6xl" viewBox="330 100 940 265" role="img" aria-labelledby="water-flow-title water-flow-description">
        <title id="water-flow-title">{labels.title}</title>
        <desc id="water-flow-description">{description}</desc>
        <defs><clipPath id="conditioner-cap"><rect x="622" y="188" width="366" height="116" rx="56" /></clipPath></defs>

        <path d="M428 208 H520 Q530 208 530 218 V273 Q530 283 520 283 H428 A9 37.5 0 0 1 428 208Z" fill="#fff" stroke="#063b59" strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="428" cy="245.5" rx="9" ry="37.5" fill="none" stroke="#063b59" strokeWidth="3" />
        <rect x="518" y="225" width="42" height="43" rx="4" fill="#fff" stroke="#063b59" strokeWidth="3" />
        <path d="M1085 208 H1170 A9 37.5 0 0 1 1170 283 H1085 Q1075 283 1075 273 V218 Q1075 208 1085 208Z" fill="#fff" stroke="#063b59" strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="1170" cy="245.5" rx="9" ry="37.5" fill="none" stroke="#063b59" strokeWidth="3" />
        <rect x="1040" y="225" width="42" height="43" rx="4" fill="#fff" stroke="#063b59" strokeWidth="3" />
        <rect x="558" y="172" width="482" height="148" rx="52" fill="#fff" stroke="#063b59" strokeWidth="3" />
        <path d="M603 176 V316 M995 176 V316" fill="none" stroke="#063b59" strokeWidth="3" />
        <rect x="622" y="188" width="366" height="116" rx="56" fill="#fff" stroke="#063b59" strokeWidth="3" />
        <g clipPath="url(#conditioner-cap)">
          <motion.rect x="622" y="188" width="183" height="116" fill="#00a6b5" initial={false} animate={{ opacity: stageOneActive ? 0.14 : 0 }} transition={{ duration: 0.35 }} />
          <motion.rect x="805" y="188" width="183" height="116" fill="#00a6b5" initial={false} animate={{ opacity: stageTwoActive ? 0.14 : 0 }} transition={{ duration: 0.35 }} />
        </g>
        <line x1="805" y1="197" x2="805" y2="296" stroke="#063b59" strokeWidth="3" strokeDasharray="7 7" />
        <motion.g initial={false} animate={{ opacity: stageTwoActive ? 1 : 0.34 }} transition={{ duration: 0.35 }}>
          {[['M828 174 C812 222 812 270 828 318', 0], ['M850 174 C840 222 840 270 850 318', -0.45], ['M872 174 V318', -0.9], ['M894 174 C904 222 904 270 894 318', -1.35], ['M916 174 C932 222 932 270 916 318', -1.8]].map(([path, delay]) => <motion.path key={path} d={path} fill="none" stroke="#00a6b5" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 9" animate={reduceMotion ? {} : { strokeDashoffset: -56 }} transition={{ duration: 2.2, delay, repeat: Infinity, ease: 'linear' }} />)}
        </motion.g>
        <path d="M340 246 H402 M391 235 L402 246 L391 257" fill="none" stroke="#063b59" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1193 246 H1255 M1244 235 L1255 246 L1244 257" fill="none" stroke="#063b59" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="473" y="350" textAnchor="middle" className="fill-[#063b59] text-[20px] font-bold">{labels.input}</text>
        <text x="1126" y="350" textAnchor="middle" className="fill-[#063b59] text-[20px] font-bold">{labels.output}</text>

        {Array.from({ length: ION_COUNT }, (_, index) => <g key={`ion-${index}`} data-flow-ion><circle data-ion-core fill="#c9651f" r="7" /><circle data-ion-split-one fill="#c9651f" r="0" /><circle data-ion-split-two fill="#c9651f" r="0" /></g>)}
        {Array.from({ length: WATER_COUNT }, (_, index) => <ellipse key={`water-${index}`} data-flow-water fill="#2477d4" rx="4.4" ry="2.3" />)}
      </svg>
      <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-semibold text-[#4f6470] sm:text-sm" aria-hidden="true">
        <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#c9651f]" />{labels.minerals}</span>
        <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#2477d4]" />{labels.water}</span>
        <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#00a6b5]" />{labels.field}</span>
      </div>
      </div>
    </>
  );
};

export default WaterConditionerFlowDiagram;
