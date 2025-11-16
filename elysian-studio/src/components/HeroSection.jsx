import React from 'react';

const HeroSection = ({ title, subtitle, buttonText, buttonLink, imageUrl }) => {
  return (
    <section className="relative flex h-screen min-h-[600px] w-full items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 bg-black/60"></div>
      <div
        className="absolute inset-0 z-[-1] h-full w-full bg-cover bg-center"
        style={{ backgroundImage: `url('${imageUrl}')` }}
      ></div>
      <div className="relative z-10 flex flex-col items-center gap-6 px-4 text-center">
        <div className="flex flex-col gap-4">
          <h1 className="font-serif text-5xl font-bold leading-tight tracking-tight text-neutral-50 md:text-6xl lg:text-7xl">
            {title}
          </h1>
          <h2 className="mx-auto max-w-2xl text-base font-normal leading-normal text-neutral-200 md:text-lg">
            {subtitle}
          </h2>
        </div>
        <button className="flex h-12 min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-6 text-base font-bold leading-normal tracking-wide text-black transition-transform hover:scale-105">
          <span className="truncate">{buttonText}</span>
        </button>
      </div>
      <div className="absolute bottom-10 z-10 flex flex-col items-center gap-1 text-white">
        <span className="material-symbols-outlined animate-bounce">expand_more</span>
      </div>
    </section>
  );
};

export default HeroSection;
