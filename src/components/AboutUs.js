import { AdvancedImage } from '@cloudinary/react';
import { scale } from '@cloudinary/url-gen/actions/resize';
import { cld } from '../utils/cloudinary';

const proofPoints = [
  ['10,000+', 'Households reached'],
  ['500+', 'Cities delivered to'],
  ['2 years', 'Replacement warranty'],
];

export default function AboutUs() {
  const teamImage = cld.image('about-01_v8qtig').format('auto').quality('auto').resize(scale().width(900));

  return (
    <section className="bg-[#f4fbfb] pt-20">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#007d8a]">About Aqua Ultimate</p>
          <h1 className="mt-4 max-w-2xl text-4xl leading-tight sm:text-5xl">Practical water solutions for everyday homes.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#4f6470]">
            Aqua Ultimate offers water conditioners alongside RO systems, filters and softeners. Our nationwide focus is helping homeowners discover the right water conditioner for their home.
          </p>
          <p className="mt-4 max-w-xl leading-7 text-[#4f6470]">
            We keep product information, warranty details and installation guidance easy to find so you can make a considered choice before buying on Amazon.
          </p>
          <dl className="mt-8 grid grid-cols-3 divide-x divide-[#b9dde1] rounded-2xl border border-[#c8eaed] bg-white px-3 py-5 sm:px-5">
            {proofPoints.map(([value, label]) => (
              <div className="px-3 text-center sm:px-5" key={label}>
                <dt className="text-xl font-extrabold text-[#063b59] sm:text-2xl">{value}</dt>
                <dd className="mt-1 text-xs font-semibold leading-5 text-[#4f6470]">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-[#c8eaed] bg-white p-3 shadow-[0_20px_50px_rgba(6,59,89,0.12)]">
          <AdvancedImage cldImg={teamImage} className="h-[380px] w-full rounded-[1.4rem] object-cover sm:h-[500px]" />
        </div>
      </div>
    </section>
  );
}
