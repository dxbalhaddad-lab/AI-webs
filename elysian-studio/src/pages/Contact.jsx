import React from 'react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  return (
    <main className="flex-grow">
      <section className="relative">
        <div className="absolute inset-0 bg-black/50"></div>
        <div
          className="relative flex min-h-[400px] flex-col items-center justify-center bg-cover bg-center bg-no-repeat p-4"
          style={{
            backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCC47jiFxHF6qhAco_67Id463srBJ9Iq57_04hp2ZmtecIY1bxwMaS6yGu8rX4hDUrd3ZEQDlvoB4eIjB0yAub0fUnA45K9KSeekHEoA6OV8XvzahWFzQbohVcAodZhXT6ZLwLwOUPmGfnnjXk6LDgULzQ2BixUhoTtIGJ7nNwnW3g46op7mJP5_gpRq2A741jYPW2HTIkJU2l5-w-2TJvvfWYnNPwmy0qRE0fNHlJTVhF4va4Vv3N-Ba_bKf6n6vrYRbADXBDPAYY")`,
          }}
        >
          <div className="flex flex-col gap-4 text-center z-10">
            <h1 className="text-text-light text-4xl font-black leading-tight tracking-tight font-display sm:text-5xl md:text-6xl">Begin Your Story</h1>
            <h2 className="text-text-light text-base font-normal leading-normal max-w-2xl sm:text-lg">
              Let's create timeless art together. Inquire about a session or book your consultation below.
            </h2>
          </div>
        </div>
      </section>
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="flex flex-col gap-12">
            <ContactForm />
            <div>
              <h3 className="font-display text-text-light text-2xl font-bold leading-tight tracking-tight mb-6">Studio Information</h3>
              <div className="space-y-4 text-text-light">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary text-2xl">mail</span>
                  <a className="hover:text-primary transition-colors" href="mailto:contact@elysianstudio.com">contact@elysianstudio.com</a>
                </div>
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary text-2xl">call</span>
                  <a className="hover:text-primary transition-colors" href="tel:+1234567890">+1 (234) 567-890</a>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary text-2xl mt-1">location_on</span>
                  <p>123 Elegance Avenue, Suite 400<br />Metropolis, 10001</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-12">
            <div>
              <h2 className="font-display text-text-light text-3xl font-bold leading-tight tracking-tight mb-2">Schedule a Consultation</h2>
              <p className="text-text-muted text-base font-normal leading-normal mb-8">
                Choose a time that works for you. We look forward to discussing your vision.
              </p>
              <div className="bg-surface-dark rounded-xl p-2 aspect-[3/4] flex items-center justify-center">
                <p className="text-text-muted">[Appointment Scheduling Widget Placeholder]</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
