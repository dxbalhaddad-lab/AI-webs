import React, { useState } from 'react';

const portfolioItems = [
  {
    id: 1,
    title: 'Monochrome Gaze',
    category: 'Portraits',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjdkS04y0-_q__K7cNK4QDVPtc4IFIyC8-1A8sdxO1xGl8-ckBjvErukJ8kDiKwOPmQp2X62oZ_Spv7cC1s_veL3T3M3APWRyggQii3_o5DOfeLuBEvP6mVGWwwdTtgoDkLJyzYTjX2yx_huZe3j5EPmW0SzP7rH6QVaRFhZ_dsU3MOBFHftf7yW4PrUYF0dltEi6tK0kwJi1NJCK7aziZ5GcLuD4xRaN5qxT_W5pHaoCxerg7lNzznBcNueewhpX8RCm5Uf_tAnM',
  },
  {
    id: 2,
    title: 'Crimson Dance',
    category: 'Fashion',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTyWkoHiOQQI6Ag5rHLua_l_DKadJ4j61oLzt3dzbTgRa1sqVE3snEOKMrZ1fYK5oH4RSS8namzKshypl-QbshJ1GuT8lYpz96FjSJSq4ljiAY0DgA6IWojoQOwm8WqKWRHbWj4P3CaT3FccQ2eyTAxgxMc4taRK2yhD0G7CxA170G7rqEAKOs2eR5NtYqhrPKn7LSAloCvTa3QFE52pWGeWzFgeJlk7NJZRc0eUbQhgmZ8s0NxRddUFwtOOuIyP6gW5RyoIuV948',
  },
  {
    id: 3,
    title: 'Timeless Precision',
    category: 'Products',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEgF4f-5P72ArOp-8lKyEqxcnMsGjeGMjs9GFucJy3A6RXqrDiWWayE4eXY8y9sq4Sx-Cord-daZhqf06KpDXYRqDzlxAH561vu33EO4LTLG7CM-zbJekJLZ03UCCGjbROObPtrxVq14fE5PuqoctheNCPJ6DYlnbZ0clAcOJGyixMPRMH2P8OYm7VXlVq4cIs6OCDh69HvohomjhOy0soTK6VJW7YEEfVjBgP2_clF9XTwKJPYWfdcCLShQHFQuBgvElGo7jHr60',
  },
  {
    id: 4,
    title: 'The Gentleman',
    category: 'Portraits',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9A6TRY9lE57CSjY-SNFMFRXrMYGV9DjQKBafLVx_aAKHrU_RVQithnh_HvKX29B8AKLMt0SFny3VoJy8VKQjmfKvrPwbtO5aNPWSNN0qoKGAw9QY4rwot5jfToh3AoCYRWWI3YJDVua-Q7glX8EhWnTQ2tpjZbwfeZkksmTUT9j7Gc1NqGICKxbI9OODp1tpis8D73EIFbqs0GNxW-6JoS309cc1L0oOtEgG2l_RNhu5SrQJPsh3Z5m52r5yAJW_c_4ERFC1pD2o',
  },
  {
    id: 5,
    title: 'Steel & Glass',
    category: 'Products',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcMobc2iPqGznkAsD5eSzWrfCmg3IdMCvbZU8aSAqqV3C6Ps0qYToujpdVzLdo4swJtB-j3Cz18jZ5u-ITNCpqoR6j5qNp88o2ic1vfPUseeDiQJJmLOPsHV1xcA2_7FtwFN6Bk1g9d2B5UXCb2ArGOHPBuB2Y2UDXcACnNZOnoIhSRyI78gGyWaSv8wm8l7Vu7ySsgjRT5gtsVJNZfr_mu9Y5fH1AKLUJKnFM1He49_LqhPubjlY9KOTWdWKsLlRFip6KpQ7efSs',
  },
  {
    id: 6,
    title: 'Eternal Vow',
    category: 'Events',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA70Ix2Sr6_OJMSsOFiB4Pt82EXBDTsJkVQELSn1si8P7mPZBKvW6mOkhT-bktdhKzzKKpY5F5_3guBoAZeSt-4XquwtA-teRdRBUQhF2s_68CszvC8rk7I1-sffY_SGI97Yt4NJdThXoaPnaqRsJyiRnbkYrjX8IdYXOEQL7CYruK2P9RoR7iVe_s1GcdMKec7bQRJQT_ENdxIbeQCbFZU4giRZ95BuJaHiSVt4owaYZ-b3SVE5ULEGEDuV1xHzb0o4YC_VThhZuo',
  },
];

const PortfolioGrid = () => {
  const [filter, setFilter] = useState('All');

  const filteredItems = filter === 'All'
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === filter);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:py-32">
      <div className="flex flex-col gap-12">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
          <button
            className={`flex h-10 min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full px-5 text-sm font-bold leading-normal transition-colors ${
              filter === 'All' ? 'bg-primary text-black' : 'border border-white/20 bg-transparent text-white hover:bg-white/10'
            }`}
            onClick={() => setFilter('All')}
          >
            All
          </button>
          {['Portraits', 'Fashion', 'Events', 'Products'].map((category) => (
            <button
              key={category}
              className={`flex h-10 min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full px-5 text-sm font-medium leading-normal transition-colors ${
                filter === category ? 'bg-primary text-black' : 'border border-white/20 bg-transparent text-white hover:bg-white/10'
              }`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="masonry-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="masonry-item group relative overflow-hidden rounded-xl cursor-pointer">
              <img
                alt={item.title}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                src={item.imageUrl}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-neutral-300">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioGrid;
