import React from 'react';

const ServiceCard = ({ imageUrl, title, description, link }) => {
  return (
    <div className="group relative overflow-hidden rounded-xl">
      <img
        className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        src={imageUrl}
        alt={title}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6 text-white @container">
        <h3 className="text-xl font-bold leading-tight @[200px]:text-2xl">{title}</h3>
        <p className="mt-2 text-sm leading-normal text-[#e0e0e0] @[200px]:text-base">{description}</p>
        <a className="mt-4 inline-block text-sm font-bold text-primary opacity-0 transition-opacity group-hover:opacity-100" href={link}>
          View Details →
        </a>
      </div>
    </div>
  );
};

export default ServiceCard;
