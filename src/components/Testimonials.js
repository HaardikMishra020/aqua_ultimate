import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { cld } from '../utils/cloudinary';
import { AdvancedImage } from '@cloudinary/react';
import { scale } from '@cloudinary/url-gen/actions/resize';
import { useTranslation } from 'react-i18next';
import { useSwipeable } from 'react-swipeable';

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const { t } = useTranslation();
  const testimonials = t('revamp.testimonials.items', { returnObjects: true }).map((item, index) => ({
    ...item,
    imageId: ['1000008624_czfotd', '1000008625_tiufyj', '1000008626_j98isl'][index],
    videoUrl: index === 3 ? 'https://www.youtube.com/embed/yDxKwhVQ-C0?rel=0' : null,
  }));
  const testimonial = testimonials[active];
  const image = testimonial.imageId ? cld.image(testimonial.imageId).format('auto').quality('auto').resize(scale().width(800)) : null;
  const previous = () => setActive((active - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((active + 1) % testimonials.length);
  const handlers = useSwipeable({ onSwipedLeft: next, onSwipedRight: previous, preventScrollOnSwipe: true, trackMouse: true });

  return (
    <section id="reviews" className="bg-[#e7f7f8]">
      <div className="section-shell">
        <div className="section-heading max-w-3xl">
          <h2>{t('revamp.testimonials.title')}</h2>
          <p>{t('revamp.testimonials.description')}</p>
          <p className="mt-4 text-sm font-bold text-[#007d8a]">{t('revamp.testimonials.slideHint')}</p>
        </div>
        <div {...handlers} className="mt-10 grid touch-pan-y overflow-hidden rounded-2xl border border-[#c8eaed] bg-white shadow-[0_14px_32px_rgba(6,59,89,0.09)] lg:h-[440px] lg:grid-cols-[0.82fr_1.18fr]">
          <div className="min-h-[300px] bg-[#063b59] p-6 sm:p-8 lg:min-h-0">
            {image ? <AdvancedImage cldImg={image} alt={testimonial.name} className={`h-[252px] w-full rounded-xl object-cover sm:h-[340px] lg:h-full ${active === 0 ? 'object-top' : ''}`} /> : <iframe className="h-[252px] w-full rounded-xl sm:h-[340px] lg:h-full" src={testimonial.videoUrl} title={t('revamp.testimonials.videoTitle', { name: testimonial.name })} allow="encrypted-media; picture-in-picture" allowFullScreen />}
          </div>
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:h-full">
            <div>
              <Play size={24} className="text-[#00a6b5]" aria-hidden="true" />
              <blockquote className="mt-6 text-xl leading-9 text-[#274553] sm:text-2xl">“{testimonial.text}”</blockquote>
              <div className="mt-8">
                <p className="font-bold text-[#063b59]">{testimonial.name}</p>
                <p className="mt-1 text-sm text-[#4f6470]">{testimonial.model}</p>
              </div>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-[#d7e4e8] pt-5">
              <p className="text-sm font-semibold text-[#4f6470]">{t('revamp.testimonials.position', { current: active + 1, total: testimonials.length })}</p>
              <div className="flex gap-2" aria-label={t('revamp.testimonials.slideIndicator')}>
                {testimonials.map((item, index) => <button key={item.name} type="button" onClick={() => setActive(index)} aria-label={t('revamp.testimonials.goTo', { name: item.name })} aria-current={index === active ? 'true' : undefined} className={`h-2.5 rounded-full transition-all ${index === active ? 'w-8 bg-[#007d8a]' : 'w-2.5 bg-[#b9dfe2] hover:bg-[#8ed8de]'}`} />)}
              </div>
              <div className="hidden gap-2 lg:flex">
                <button className="rounded-lg border border-[#9ccad0] p-2 text-[#063b59] transition hover:bg-[#e7f7f8]" onClick={previous} aria-label={t('revamp.testimonials.previous')}><ChevronLeft size={20} /></button>
                <button className="rounded-lg border border-[#9ccad0] p-2 text-[#063b59] transition hover:bg-[#e7f7f8]" onClick={next} aria-label={t('revamp.testimonials.next')}><ChevronRight size={20} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
