import React from 'react';
import HeroSection from '../components/HeroSection';

const Home = () => {
  return (
    <main className="flex-grow">
      <HeroSection
        title="Capturing Timeless Elegance"
        subtitle="Luxury Portrait & Fine Art Photography"
        buttonText="Discover the Collection"
        buttonLink="/portfolio"
        imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuAjdkS04y0-_q__K7cNK4QDVPtc4IFIyC8-1A8sdxO1xGl8-ckBjvErukJ8kDiKwOPmQp2X62oZ_Spv7cC1s_veL3T3M3APWRyggQii3_o5DOfeLuBEvP6mVGWwwdTtgoDkLJyzYTjX2yx_huZe3j5EPmW0SzP7rH6QVaRFhZ_dsU3MOBFHftf7yW4PrUYF0dltEi6tK0kwJi1NJCK7aziZ5GcLuD4xRaN5qxT_W5pHaoCxerg7lNzznBcNueewhpX8RCm5Uf_tAnM"
      />
      {/* Add other sections here */}
    </main>
  );
};

export default Home;
