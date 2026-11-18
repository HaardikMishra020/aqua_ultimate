import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import WaterConditionerFlowDiagram from './WaterConditionerFlowDiagram';

const HowItWorks = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const hasStarted = useRef(false);
  const isInView = useInView(sectionRef, { amount: 0.42, once: true });
  const reduceMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);
  const [runId, setRunId] = useState(0);
  const stages = t('revamp.howItWorks.stages', { returnObjects: true });

  const playNarration = useCallback(() => {
    if (reduceMotion) {
      setActiveStage(2);
      return undefined;
    }
    setRunId((value) => value + 1);
    setActiveStage(0);
    const firstStage = window.setTimeout(() => setActiveStage(1), 900);
    const secondStage = window.setTimeout(() => setActiveStage(2), 6000);
    const complete = window.setTimeout(() => setActiveStage(3), 11400);
    return () => [firstStage, secondStage, complete].forEach(window.clearTimeout);
  }, [reduceMotion]);

  useEffect(() => {
    if (!isInView || hasStarted.current) return undefined;
    hasStarted.current = true;
    return playNarration();
  }, [isInView, playNarration]);

  const replay = () => {
    const cleanup = playNarration();
    if (cleanup) window.setTimeout(cleanup, 11600);
  };

  const currentNarration = stages[activeStage] || stages[0];
  return (
    <section id="how-it-works" className="bg-white" ref={sectionRef}>
      <div className="section-shell">
        <div className="section-heading max-w-3xl">
          <h2>{t('revamp.howItWorks.title')}</h2>
          <p>{t('revamp.howItWorks.description')}</p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[#c8eaed] bg-[#f4fbfb] p-4 shadow-[0_12px_30px_rgba(6,59,89,0.07)] sm:p-7 lg:p-10">
          <div className="rounded-2xl border border-[#b9dfe2] bg-white px-3 py-5 sm:px-7 sm:py-8">
            <WaterConditionerFlowDiagram
              key={runId}
              activeStage={activeStage}
              labels={{
                title: t('revamp.howItWorks.diagramTitle'),
                input: t('revamp.howItWorks.inputLabel'),
                output: t('revamp.howItWorks.outputLabel'),
                stageOne: t('revamp.howItWorks.stageOneLabel'),
                stageTwo: t('revamp.howItWorks.stageTwoLabel'),
                minerals: t('revamp.howItWorks.legendMinerals'),
                water: t('revamp.howItWorks.legendWater'),
                field: t('revamp.howItWorks.legendField'),
              }}
              description={t('revamp.howItWorks.diagramDescription')}
            />
            {/* Previous vector treatment retained for reference only.
            <svg className="mx-auto block w-full max-w-5xl" viewBox="0 0 960 350" role="img" aria-labelledby="water-flow-title water-flow-description">
              <title id="water-flow-title">{t('revamp.howItWorks.diagramTitle')}</title>
              <desc id="water-flow-description">{t('revamp.howItWorks.diagramDescription')}</desc>
              <defs>
                <filter id="field-soften" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" /></filter>
                <linearGradient id="conditioner-shell" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#f7ffff" /><stop offset="0.48" stopColor="#d8f2f3" /><stop offset="1" stopColor="#b9dfe2" /></linearGradient>
                <linearGradient id="conditioner-rim" x1="0" x2="1" y1="0" y2="0"><stop stopColor="#ffffff" /><stop offset="0.5" stopColor="#d8f2f3" /><stop offset="1" stopColor="#8ed8de" /></linearGradient>
                <clipPath id="chamber-clip"><rect x="342" y="122" width="276" height="92" rx="38" /></clipPath>
              </defs>

              <text x="42" y="112" className="fill-[#063b59] text-[21px] font-bold">{t('revamp.howItWorks.inputLabel')}</text>
              <path d="M231 103H259M250 94L259 103L250 112" fill="none" stroke="#007d8a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <text x="741" y="112" className="fill-[#063b59] text-[21px] font-bold">{t('revamp.howItWorks.outputLabel')}</text>
              <path d="M42 168H275M685 168H918" stroke="#9ccad0" strokeWidth="44" strokeLinecap="round" />
              <path d="M42 168H275M685 168H918" stroke="#e7f7f8" strokeWidth="28" strokeLinecap="round" />
              {[0, 1, 2, 3].map((particle) => (
                <motion.circle key={`incoming-${runId}-${particle}`} cy={139 + particle * 19} r={particle % 2 ? 10 : 13} fill="#00a6b5" initial={{ cx: -45, opacity: 0 }} animate={reduceMotion ? { cx: 272, opacity: 0 } : { cx: [-45, 115 + particle * 22, 272], opacity: [0, 1, 0] }} transition={reduceMotion ? { duration: 0 } : { duration: 3.25, delay: particle * 0.22, ease: 'easeInOut' }} />
              ))}
              <rect x="239" y="133" width="59" height="70" rx="15" fill="url(#conditioner-rim)" stroke="#063b59" strokeWidth="3" />
              <rect x="254" y="143" width="44" height="50" rx="11" fill="#f9ffff" stroke="#063b59" strokeWidth="2" />
              <rect x="662" y="133" width="59" height="70" rx="15" fill="url(#conditioner-rim)" stroke="#063b59" strokeWidth="3" />
              <rect x="662" y="143" width="44" height="50" rx="11" fill="#f9ffff" stroke="#063b59" strokeWidth="2" />
              <rect x="275" y="77" width="410" height="182" rx="78" fill="url(#conditioner-shell)" stroke="#063b59" strokeWidth="4" />
              <path d="M333 79C306 107 306 229 333 257M627 79C654 107 654 229 627 257" fill="none" stroke="#063b59" strokeWidth="4" />
              <rect x="342" y="122" width="276" height="92" rx="38" fill="#ffffff" stroke="#063b59" strokeWidth="3" />
              <motion.rect x="345" y="125" width="134" height="86" rx="34" fill="#00a6b5" initial={false} animate={{ opacity: isStageOneActive ? 0.15 : 0 }} transition={{ duration: 0.35 }} />
              <motion.rect x="481" y="125" width="134" height="86" rx="34" fill="#00a6b5" initial={false} animate={{ opacity: isStageTwoActive ? 0.15 : 0 }} transition={{ duration: 0.35 }} />
              <path d="M480 126V211" stroke="#063b59" strokeWidth="2.5" strokeDasharray="7 7" />
              <circle cx="300" cy="104" r="5" fill="#007d8a" /><circle cx="660" cy="104" r="5" fill="#007d8a" /><circle cx="300" cy="232" r="5" fill="#007d8a" /><circle cx="660" cy="232" r="5" fill="#007d8a" />
              <motion.g initial={false} animate={{ opacity: isStageTwoActive ? 0.72 : 0 }} transition={{ duration: 0.35 }}>
                <ellipse cx="550" cy="168" rx="64" ry="50" fill="none" stroke="#00a6b5" strokeWidth="4" filter="url(#field-soften)" />
                <ellipse cx="550" cy="168" rx="51" ry="37" fill="none" stroke="#00a6b5" strokeWidth="2" strokeDasharray="6 7" />
              </motion.g>
              <g clipPath="url(#chamber-clip)">
                {[0, 1, 2, 3].map((particle) => (
                  <motion.circle key={`large-${runId}-${particle}`} cy={139 + particle * 19} r={particle % 2 ? 10 : 13} fill="#00a6b5" initial={{ cx: -45, opacity: 0 }} animate={reduceMotion ? { cx: 460, opacity: 0 } : { cx: [-45, 144 + particle * 22, 465], opacity: [0, 1, 1, 0] }} transition={reduceMotion ? { duration: 0 } : { duration: 4.7, delay: particle * 0.22, ease: 'easeInOut' }} />
                ))}
                {[0, 1, 2, 3, 4, 5, 6, 7].map((particle) => (
                  <motion.circle key={`small-${runId}-${particle}`} cy={140 + (particle % 4) * 17} r={particle % 3 === 0 ? 5 : 3.5} fill={particle % 2 ? '#8ed8de' : '#00a6b5'} initial={{ cx: 465, opacity: 0 }} animate={reduceMotion ? { cx: 618, opacity: 1 } : { cx: [465, 552, 680], opacity: [0, 1, 0] }} transition={reduceMotion ? { duration: 0 } : { duration: 3.1, delay: 4.3 + particle * 0.1, ease: 'easeInOut' }} />
                ))}
              </g>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((particle) => (
                <motion.circle key={`outgoing-${runId}-${particle}`} cy={140 + (particle % 4) * 17} r={particle % 3 === 0 ? 5 : 3.5} fill={particle % 2 ? '#8ed8de' : '#00a6b5'} initial={{ cx: 680, opacity: 0 }} animate={reduceMotion ? { cx: 880, opacity: 1 } : { cx: [680, 892], opacity: [0, 1, 0] }} transition={reduceMotion ? { duration: 0 } : { duration: 3.8, delay: 7.1 + particle * 0.1, ease: 'easeInOut' }} />
              ))}
              <text x="380" y="174" className="fill-[#063b59] text-[18px] font-bold">{t('revamp.howItWorks.stageOneLabel')}</text>
              <text x="516" y="174" className="fill-[#063b59] text-[18px] font-bold">{t('revamp.howItWorks.stageTwoLabel')}</text>
              <motion.path d="M706 168H917" stroke="#00a6b5" strokeWidth="5" strokeLinecap="round" initial={false} animate={{ opacity: hasCompleted ? 1 : 0.35 }} transition={{ duration: 0.45 }} />
            </svg>
            */}
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
            <div className="flex flex-wrap gap-3" aria-label={t('revamp.howItWorks.controlsLabel')}>
              {stages.slice(1, 3).map((stage, index) => {
                const stageNumber = index + 1;
                const selected = activeStage === stageNumber;
                return <button key={stage.title} type="button" onClick={() => setActiveStage(stageNumber)} aria-pressed={selected} className={`rounded-xl border px-4 py-3 text-left text-sm font-bold transition ${selected ? 'border-[#063b59] bg-[#063b59] text-white' : 'border-[#9ccad0] bg-white text-[#063b59] hover:border-[#063b59] hover:bg-[#e7f7f8]'}`}>{stage.label}</button>;
              })}
              <button type="button" onClick={replay} className="inline-flex items-center gap-2 rounded-xl border border-[#9ccad0] bg-white px-4 py-3 text-sm font-bold text-[#063b59] transition hover:border-[#063b59] hover:bg-[#e7f7f8]"><RotateCcw size={16} aria-hidden="true" /> {t('revamp.howItWorks.replay')}</button>
            </div>
            <div className="rounded-xl border border-[#c8eaed] bg-white px-5 py-5" aria-live="polite">
              <p className="text-sm font-bold text-[#007d8a]">{currentNarration.label}</p>
              <h3 className="mt-2 text-xl text-[#063b59] sm:text-2xl">{currentNarration.title}</h3>
              <p className="mt-2 max-w-2xl leading-7 text-[#4f6470]">{currentNarration.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
