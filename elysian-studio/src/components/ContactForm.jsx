import React from 'react';

const ContactForm = () => {
  return (
    <div>
      <h2 className="font-display text-text-light text-3xl font-bold leading-tight tracking-tight mb-2">Get in Touch</h2>
      <p className="text-text-muted text-base font-normal leading-normal mb-8">
        Fill out the form below to inquire about our services, and we will get back to you shortly.
      </p>
      <form action="#" className="space-y-6" method="POST">
        <label className="flex flex-col">
          <p className="text-text-muted text-sm font-medium leading-normal pb-2">Full Name</p>
          <input
            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-white/20 bg-surface-dark h-12 placeholder:text-text-muted/60 px-4 text-base font-normal leading-normal transition-all"
            name="name"
            placeholder="Enter your full name"
            required=""
            type="text"
          />
        </label>
        <label className="flex flex-col">
          <p className="text-text-muted text-sm font-medium leading-normal pb-2">Email Address</p>
          <input
            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-white/20 bg-surface-dark h-12 placeholder:text-text-muted/60 px-4 text-base font-normal leading-normal transition-all"
            name="email"
            placeholder="Enter your email address"
            required=""
            type="email"
          />
        </label>
        <label className="flex flex-col">
          <p className="text-text-muted text-sm font-medium leading-normal pb-2">Service of Interest</p>
          <select
            className="form-select flex w-full min-w-0 flex-1 overflow-hidden rounded-lg text-text-light focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-white/20 bg-surface-dark h-12 px-4 text-base font-normal leading-normal transition-all appearance-none"
            name="service"
            required=""
          >
            <option>Select a service</option>
            <option>Portrait Session</option>
            <option>Wedding Photography</option>
            <option>Commercial Project</option>
            <option>Other</option>
          </select>
        </label>
        <label className="flex flex-col">
          <p className="text-text-muted text-sm font-medium leading-normal pb-2">Message</p>
          <textarea
            className="form-textarea flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-text-light focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-white/20 bg-surface-dark min-h-32 placeholder:text-text-muted/60 p-4 text-base font-normal leading-normal transition-all"
            name="message"
            placeholder="Tell us about your project..."
            required=""
          ></textarea>
        </label>
        <button
          className="flex w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-background-dark text-base font-bold leading-normal tracking-wide transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background-dark"
          type="submit"
        >
          <span className="truncate">Send Inquiry</span>
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
