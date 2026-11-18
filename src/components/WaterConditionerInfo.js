import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const WaterConditionerInfo = () => {
  const [playVideo, setPlayVideo] = useState(false);
  const videoId = 'pmBFATVfSUw';
  const { t } = useTranslation();

  return (
    <section className="bg-[#063b59]">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
        <div>
          <h2 className="text-3xl leading-tight text-white sm:text-4xl">{t('waterConditionerInfo.title')}</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">{t('waterConditionerInfo.description')}</p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-white/20 bg-[#0b2e43] shadow-[0_20px_40px_rgba(0,0,0,0.22)]">
          <div className="relative min-h-[240px] w-full sm:min-h-[340px] lg:min-h-[400px]">
          {playVideo ? (
            <iframe className="absolute inset-0 block h-full w-full" src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`} title={t('revamp.waterInfo.videoTitle')} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          ) : (
            <button type="button" className="group absolute inset-0 block w-full overflow-hidden text-left" onClick={() => setPlayVideo(true)} aria-label={t('revamp.waterInfo.playVideo')}>
              <img src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`} alt={t('revamp.waterInfo.previewAlt')} className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
              <span className="absolute inset-0 bg-[#063b59]/35" />
              <span className="absolute inset-0 flex items-center justify-center"><span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#063b59] shadow-lg"><Play size={30} aria-hidden="true" /></span></span>
            </button>
          )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WaterConditionerInfo;
