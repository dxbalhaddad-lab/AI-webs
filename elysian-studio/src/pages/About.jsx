import React from 'react';

const About = () => {
  return (
    <main className="flex flex-col">
      <section
        className="flex min-h-screen flex-col gap-6 bg-cover bg-center bg-no-repeat items-center justify-center p-4 relative"
        style={{
          backgroundImage: `linear-gradient(rgba(17, 17, 17, 0.8) 0%, rgba(17, 17, 17, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBASvFbESTF3HiMOZX7rnmy5nimV5WxfRXcTmrQev5cx4WrOp8TJ2pFvCTEoXpmr1FrjiqtrGAMXzGdvFjtA-3c2yNczL2pvg1Q7SQH76EzHFKCM-mTKEX73u8D1UDcs99pqWjSoZtKyBv2V9pBLcu-nCuzD1dLQ1eowTTIFU5U91qJ3s8s4cSvlNIZ-pofsM9z2ThEAFR3fkDo2iF-opGAT_aHFrO0MM7krPqy0-PCa6DrjQ04HK2sJ_nP9_soKWyqiK1IZK43taA")`,
        }}
      >
        <div className="flex flex-col gap-4 text-center items-center">
          <h1 className="text-text-dark text-5xl font-black leading-tight tracking-[-0.033em] md:text-7xl font-display max-w-3xl">
            Two Decades of Light
          </h1>
          <h2 className="text-text-dark/90 text-base font-normal leading-normal md:text-lg font-sans max-w-2xl">
            Discover the journey behind our passion for perfection and the art of capturing timeless moments.
          </h2>
        </div>
        <div className="absolute bottom-10 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-sm text-text-dark/80 font-sans">Scroll Down</span>
          <span className="material-symbols-outlined text-text-dark/80">arrow_downward</span>
        </div>
      </section>
      <section className="flex flex-col gap-16 px-4 py-20 @container md:px-10 lg:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div
            className="w-full bg-center bg-no-repeat aspect-[4/5] bg-cover rounded-lg"
            style={{
              backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAfrZTkAF31lV1WZzSKcfI1ZguZ4eePm6mAoE8pBSx5NIjULyrH8Xm_g-37YAwKrheUAKYyR6VJkVyjliwtl3jjjj2BIyXLgtn_vQZESB6bTEKvGKkS_W9ONU3aWA64cwlXZKBKBT7jNeL03fg-Dh98V7-o1BNu59YD50lZlLaBDsUGW3-hhykjfLVOWXyoQBC92hufALgAmDWMTs4VZq7fZx6UPNhKwznq6bkaT0VtydGyp0hFxxmLrti2lo-OabhDKr9VgwOX5Vs")`,
            }}
          ></div>
          <div className="flex flex-col gap-4">
            <h3 className="text-primary font-sans text-sm font-bold tracking-widest uppercase">THE BEGINNING</h3>
            <h1 className="text-text-dark tracking-tight text-4xl font-bold leading-tight md:text-5xl font-display">
              The Early Years: A Vision Takes Form
            </h1>
            <p className="text-text-dark/80 text-base font-normal leading-relaxed font-sans">
              Our story began two decades ago with a single camera and a relentless pursuit of capturing beauty in its purest form. From a humble beginning, we laid the foundation for a studio dedicated to luxury and an unparalleled client experience. Our founding philosophy was simple: blend timeless artistry with cutting-edge technique, creating heirlooms that transcend generations.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
