
import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { generateConfirmationEmail } from '../services/geminiService';

interface BoutiqueReservationProps {
  language: Language;
}

const BoutiqueReservation: React.FC<BoutiqueReservationProps> = ({ language }) => {
  const t = TRANSLATIONS[language].reservation;
  const isRu = language === 'ru';
  
  const [selectedBoutique, setSelectedBoutique] = useState(0);
  const [selectedConsultant, setSelectedConsultant] = useState<string | null>(null);
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '',
    date: '', 
    time: '' 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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

  const consultants = [
    { id: 'amina', ...t.consultants.amina },
    { id: 'leyla', ...t.consultants.leyla },
    { id: 'sara', ...t.consultants.sara },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedConsultant) return;

    setIsSubmitting(true);
    
    // Simulate internal email sending and customer confirmation generation
    const consultantName = consultants.find(c => c.id === selectedConsultant)?.name || "";
    await generateConfirmationEmail(
      { ...formData, consultant: consultantName },
      locations[selectedBoutique],
      language
    );

    // After simulation, show success
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="py-40 text-center animate-fade-in bg-white">
        <div className="max-w-xl mx-auto space-y-8 p-16 border border-stone-50 shadow-2xl">
          <div className="w-24 h-24 border border-amber-600 rounded-full flex items-center justify-center mx-auto mb-8 bg-amber-50/20">
             <svg className="w-12 h-12 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M5 13l4 4L19 7" /></svg>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 tracking-tight">{isRu ? 'Визит Подтвержден' : 'Visit Confirmed'}</h2>
          <p className="text-stone-500 font-light leading-relaxed font-serif italic text-lg">{t.success}</p>
          <div className="pt-8">
            <button 
              onClick={() => { setIsSuccess(false); setFormData({ name: '', email: '', phone: '', date: '', time: '' }); setSelectedConsultant(null); }} 
              className="text-[9px] uppercase tracking-[0.6em] font-bold text-stone-900 border-b border-stone-900 pb-2 hover:text-amber-600 hover:border-amber-600 transition-all"
            >
              {isRu ? 'Забронировать еще раз' : 'Book Another Visit'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-32 max-w-[1600px] mx-auto px-6 grid lg:grid-cols-2 gap-24 items-start">
      {/* Map Section */}
      <div className="space-y-16 lg:sticky lg:top-32">
        <div className="space-y-8">
          <span className="text-amber-600 text-[10px] uppercase tracking-[0.8em] font-bold block">{t.tag}</span>
          <h2 className="text-5xl md:text-8xl font-serif text-stone-900 leading-none tracking-tight">{t.title}</h2>
          <p className="text-stone-400 font-light leading-relaxed max-w-lg text-lg font-serif italic">{t.desc}</p>
        </div>

        <div className="space-y-12">
          <div className="flex gap-4 border-b border-stone-100 pb-8">
            {locations.map((loc, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedBoutique(idx)}
                className={`text-[9px] uppercase tracking-[0.4em] px-10 py-4 transition-all border ${
                  selectedBoutique === idx ? 'bg-stone-900 text-white border-stone-900' : 'bg-transparent text-stone-400 border-stone-100 hover:border-stone-900 hover:text-stone-900'
                }`}
              >
                {loc.city}
              </button>
            ))}
          </div>

          <div className="relative aspect-video w-full overflow-hidden bg-stone-50 border border-stone-100 shadow-sm">
            <iframe
              title={`Map of BIKA ${locations[selectedBoutique].city}`}
              src={locations[selectedBoutique].mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.5) contrast(0.9) brightness(1.05)' }}
              allowFullScreen={false}
              loading="lazy"
              className="w-full h-full"
            ></iframe>
          </div>
          
          <div className="space-y-3">
            <p className="text-xs font-bold text-stone-900 uppercase tracking-widest">{locations[selectedBoutique].city} Boutique</p>
            <p className="text-stone-500 font-light text-sm italic font-serif">{locations[selectedBoutique].address}</p>
          </div>
        </div>
      </div>

      {/* Booking Form */}
      <div className="bg-white p-10 md:p-20 border border-stone-50 shadow-[0_40px_100px_rgba(0,0,0,0.05)] relative overflow-hidden">
        {isSubmitting && (
           <div className="absolute inset-0 z-50 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center">
              <div className="w-16 h-16 border-t-2 border-amber-600 rounded-full animate-spin mb-8" />
              <p className="text-[10px] uppercase tracking-[0.6em] text-stone-400 animate-pulse">{isRu ? 'Оформление визита...' : 'Curating Your Visit...'}</p>
           </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-16">
          {/* Consultant Selection */}
          <div className="space-y-10">
            <h3 className="text-[10px] uppercase tracking-[0.6em] font-bold text-stone-900 border-b border-stone-100 pb-4">{t.consultant}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {consultants.map(c => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedConsultant(c.id)}
                  className={`flex flex-col items-center p-8 border transition-all duration-500 text-center ${
                    selectedConsultant === c.id ? 'border-amber-600 bg-amber-50/20 shadow-lg' : 'border-stone-100 hover:border-stone-900'
                  }`}
                >
                  <span className="text-xs font-bold tracking-[0.2em] mb-2 uppercase text-stone-900">{c.name}</span>
                  <span className="text-[8px] uppercase tracking-widest text-stone-400 leading-tight">{c.role}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Customer Details */}
          <div className="space-y-12">
            <h3 className="text-[10px] uppercase tracking-[0.6em] font-bold text-stone-900 border-b border-stone-100 pb-4">{t.details}</h3>
            
            <div className="space-y-10">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <label className="text-[9px] uppercase tracking-[0.4em] font-bold text-stone-400">{t.name}</label>
                  <input 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    type="text" 
                    className="w-full bg-transparent border-b border-stone-200 py-3 outline-none focus:border-stone-900 transition-colors text-lg font-serif italic text-stone-800"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[9px] uppercase tracking-[0.4em] font-bold text-stone-400">{t.email}</label>
                  <input 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    type="email" 
                    className="w-full bg-transparent border-b border-stone-200 py-3 outline-none focus:border-stone-900 transition-colors text-lg font-serif italic text-stone-800"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[9px] uppercase tracking-[0.4em] font-bold text-stone-400">{t.phone}</label>
                <input 
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  type="tel" 
                  className="w-full bg-transparent border-b border-stone-200 py-3 outline-none focus:border-stone-900 transition-colors text-lg font-serif italic text-stone-800"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <label className="text-[9px] uppercase tracking-[0.4em] font-bold text-stone-400">{t.date}</label>
                  <input 
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                    type="date" 
                    className="w-full bg-stone-50 border-none p-5 outline-none focus:ring-1 focus:ring-stone-200 text-sm font-serif"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[9px] uppercase tracking-[0.4em] font-bold text-stone-400">{t.time}</label>
                  <input 
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    required
                    type="time" 
                    className="w-full bg-stone-50 border-none p-5 outline-none focus:ring-1 focus:ring-stone-200 text-sm font-serif"
                  />
                </div>
              </div>
            </div>
          </div>

          <button 
            disabled={!selectedConsultant || isSubmitting}
            type="submit"
            className={`w-full py-8 text-[11px] uppercase tracking-[0.8em] font-bold transition-all duration-700 ${
              selectedConsultant && !isSubmitting
                ? 'bg-stone-900 text-white hover:bg-black hover:tracking-[0.9em] shadow-2xl' 
                : 'bg-stone-50 text-stone-300 cursor-not-allowed border border-stone-100'
            }`}
          >
            {t.submit}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BoutiqueReservation;
