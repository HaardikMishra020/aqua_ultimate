import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { cld } from '../utils/cloudinary';
import { AdvancedImage } from '@cloudinary/react';
import { scale } from '@cloudinary/url-gen/actions/resize';

const BeforeAfterSlider = ({ before, after }) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const updatePosition = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const clientX = event.touches ? event.touches[0].clientX : event.clientX;
    setSliderPosition(Math.max(0, Math.min(((clientX - rect.left) / rect.width) * 100, 100)));
  };

  const beforeImage = cld.image(before.imageUrl).format('auto').quality('auto').resize(scale().width(720));
  const afterImage = cld.image(after.imageUrl).format('auto').quality('auto').resize(scale().width(720));

  return (
    <div className="relative mx-auto h-[360px] w-full max-w-[560px] overflow-hidden rounded-3xl border border-white/50 shadow-[0_20px_42px_rgba(6,59,89,0.18)] sm:h-[460px]">
      <div
        className="absolute inset-0 cursor-ew-resize touch-none select-none"
        onPointerDown={updatePosition}
        onPointerMove={(event) => { if (event.buttons === 1) updatePosition(event); }}
        onTouchMove={updatePosition}
        role="slider"
        tabIndex="0"
        aria-label="Compare household water-use images"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={Math.round(sliderPosition)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') setSliderPosition((value) => Math.max(0, value - 5));
          if (event.key === 'ArrowRight') setSliderPosition((value) => Math.min(100, value + 5));
        }}
      >
        <AdvancedImage cldImg={beforeImage} alt={before.title} className="h-full w-full object-cover" />
        <span className="absolute right-4 top-4 rounded-lg bg-[#063b59]/90 px-3 py-1.5 text-sm font-bold text-white">{before.title}</span>
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}>
          <AdvancedImage cldImg={afterImage} alt={after.title} className="h-full w-full object-cover" />
          <span className="absolute left-4 top-4 rounded-lg bg-white/95 px-3 py-1.5 text-sm font-bold text-[#063b59]">{after.title}</span>
        </div>
        <div className="absolute bottom-0 top-0 w-1 bg-white" style={{ left: `calc(${sliderPosition}% - 2px)` }}>
          <span className="absolute -left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#063b59] shadow-lg"><MoveHorizontal size={20} aria-hidden="true" /></span>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
