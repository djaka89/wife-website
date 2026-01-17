
import React from 'react';
import { Language } from '../types';

interface StoreMapProps {
  language: Language;
}

const StoreMap: React.FC<StoreMapProps> = ({ language }) => {
  const isRu = language === 'ru';
  
  const locations = [
    {
      city: isRu ? 'Нью-Йорк' : 'New York',
      address: '42 Water Street, Brooklyn, NY 11201',
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.544154471415!2d-73.99341862341908!3d40.70610093797686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a30f1d1997d%3A0x6a055531d2797746!2s42%20Water%20St%2C%20Brooklyn%2C%20NY%2011201!5e0!3m2!1sen!2sus!4v1709900000000!5m2!1sen!2sus",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=42+Water+Street+Brooklyn+NY+11201"
    },
    {
      city: isRu ? 'Дубай' : 'Dubai',
      address: 'Jumeirah Beach Road, Villa 12, Dubai, UAE',
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178652011388!2d55.2265!3d25.2048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a67e24b%3A0xff45e7d48440753b!2sJumeirah%20Beach%20Rd%20-%20Dubai!5e0!3m2!1sen!2sae!4v1709900000001!5m2!1sen!2sae",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Jumeirah+Beach+Road+Dubai"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1600px] mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="text-amber-600 text-[9px] uppercase tracking-[0.6em] block">
            {isRu ? 'Наши Бутики' : 'Our Boutiques'}
          </span>
          <h2 className="text-5xl font-serif text-stone-900">
            {isRu ? 'Приглашаем Вас в гости' : 'Visit Our Spaces'}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {locations.map((loc, idx) => (
            <div key={idx} className="group space-y-8">
              <div className="relative aspect-video w-full overflow-hidden bg-stone-100 shadow-sm border border-stone-100 group-hover:shadow-xl transition-shadow duration-700">
                <iframe
                  title={`Map of BIKA ${loc.city}`}
                  src={loc.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(0.2) contrast(0.9)' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                ></iframe>
              </div>
              
              <div className="flex flex-col items-center text-center space-y-4">
                <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-stone-900">{loc.city}</h3>
                <p className="text-stone-500 font-light text-sm max-w-xs">{loc.address}</p>
                <a 
                  href={loc.directionsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[9px] uppercase tracking-[0.5em] font-bold text-amber-600 border-b border-amber-600/30 pb-1 hover:border-amber-600 transition-all"
                >
                  {isRu ? 'Проложить маршрут' : 'Get Directions'}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoreMap;
