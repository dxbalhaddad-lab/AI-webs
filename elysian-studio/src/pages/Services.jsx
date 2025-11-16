import React from 'react';
import ServiceCard from '../components/ServiceCard';

const services = [
  {
    title: 'Fine Art Portraiture',
    description: 'Timeless, artistic portraits that capture your essence with painterly light and profound expression.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzZ6TPbb3kb3ftaMuHfLClfvVfSj0o48zgdGBvYZHTQ9spQcJpbJqLbmSCzd3OF8qDUXB-HPeNztIle0jSaZA0SNJSWs1qTrKLIkozBtyc_GAISEQWSJOfawhu8rBb8CueE5tOjtWP0Gv3JL3FmuE-5mR75X-fbwYGmHSjzF3KuCR3SNpi1DHn3UdZjzpWUDDz-H9nudIc_LGSKs_uZTApOfuO0QP_-8jldaxqVqKM5YG4nEqPJ3JYKIoAED59IdcXMJ3leO08Rr8',
    link: '#',
  },
  {
    title: 'Luxury Wedding & Elopement',
    description: 'Documenting your love story with cinematic artistry and attention to every exclusive detail.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBukB9pUYszx1H4E2ecBq41TR665RUudfCC9_gBy8xIumkRfpindSlRSk4BI0CV4YyLGS231vjLUvhB7_z9bCRLyhDg8nC8t5zIR-Sl-ddmOZZL5Ctlo25xkzmF0i8oQU0s1tcfnQRkXuUsv4Onupyx3_-59fGTx1o-xUFgEwHKg7kZjD7mwIyq4J0pK2p8btwVME2vWI-48Z8iNhlqJ_Ek9hOBl6a_TRj1ckt7C4yWRzILY3NsKa-E0GYs1xFZ2d7y7QsZ-xtHalw',
    link: '#',
  },
  {
    title: 'Brand & Editorial',
    description: 'Sophisticated commercial and fashion photography that elevates your brand\'s narrative.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIWXWTFb36-fDnF1CKuWdfywgcNdGQ3evDV3JoO9yvvR9MQNKSJMAjr5KcjVtx7GawupTWmsPYlujJgZtYz4Nng-1BormyHhC9h7E5mT0zWKFL_HPYWG6QpIGsbaixbG_z_LhmWKGvfuH1pPu4RvMXXx7esa0GLPY8CLeWhdMvK-LFEzcBEj7VetoUgVpKPRQJS0XcsRJLJ5KqF74sGo6sDc38vrs_lVZbw1aGJYug_DK7bKx-dfMMc3sjOjXvj1AYD8pq8S1iQzo',
    link: '#',
  },
  {
    title: 'Heirloom Family Sessions',
    description: 'Creating a beautifully crafted visual legacy for your family to cherish for generations.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCP2JjKA7bJ4a_zWFRbapIBjMyjqEB8yjkOhGc48iS5xhTesAbBlvOcJVymj8_rOmhoWLMGsF14satjSOsBul294NDzhvm5tWK06tlt3NC-vyEIcvWYWT8rDqNfhRMJGuLd4stoHeDvmuaDqBjSpXSshoy0GDhTH4undz4WOlD1fFVhGMVNN7ecn_09Bl0HoK1Pc-eF2Zzk4nlKG9Sd1SLTKxbdwICIdyFQhYSw4H5WMViAQIu5FfO3nYGS7FReiMvvvNL17TiLeLw',
    link: '#',
  },
];

const Services = () => {
  return (
    <main className="flex-grow">
      <section className="px-4 py-20 text-center sm:px-6 md:py-28 lg:py-32">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl md:text-6xl">
            Our Signature Photography Experiences
          </h1>
          <p className="mt-4 text-[#e0e0e0] text-base font-normal leading-normal sm:text-lg">
            Explore our commitment to creating bespoke, high-end photographic art, tailored to capture your most cherished moments with elegance and sophistication.
          </p>
        </div>
      </section>
      <section className="px-4 py-16 sm:px-6 md:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`lg:col-span-${index === 0 ? 8 : index === 1 ? 4 : index === 2 ? 5 : 7}`}
              >
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
