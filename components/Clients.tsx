
import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import useEntrance, { ENTRANCE_MARGIN } from './useEntrance';
import { CLIENTS, TRANSLATIONS } from '../constants';

interface ClientsProps {
  lang: 'ar' | 'en';
}

const Clients: React.FC<ClientsProps> = ({ lang }) => {
  const [selectedLogo, setSelectedLogo] = useState<string | null>(null);
  const isRtl = lang === 'ar';
  const reveal = useEntrance();
  const logoRow = useRef<HTMLDivElement>(null);
  const logosInView = useInView(logoRow, { once: true, margin: ENTRANCE_MARGIN });
  const t = TRANSLATIONS[lang];
  
  // Triple the clients list for a perfect seamless loop
  // We animate only 1/3 of the total width to create the infinite illusion
  const tripledClients = [...CLIENTS, ...CLIENTS, ...CLIENTS];

  return (
    <section className="py-24 bg-[#020202] overflow-hidden relative border-t border-b border-[#d4af37]/10">
      <div className="container mx-auto px-6 mb-12 relative z-10">
        <motion.div {...reveal('heading')} className="text-center">
          <div className={`flex items-center justify-center gap-4 text-[#d4af37] font-musnad tracking-[0.6em] mb-4 text-xl opacity-40 ${isRtl ? 'flex-row' : 'flex-row-reverse'}`}>
            <span>𐩦𐩧𐩫𐩱𐩱</span>
          </div>
          <motion.h2 
            className={`text-3xl md:text-5xl font-bold text-white ${isRtl ? 'font-reem' : 'font-serif-lux'}`}
          >
            {t.clients.title.split(' ')[0]} <span className="gold-metallic">{t.clients.title.split(' ').slice(1).join(' ')}</span>
          </motion.h2>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent mx-auto mt-6"></div>
        </motion.div>
      </div>

      {/* 
          Infinite Marquee Container
          dir="ltr" is essential to keep the X-axis coordinates consistent 
      */}
      <motion.div ref={logoRow} {...reveal('marquee')} className="relative flex items-center overflow-hidden py-8" dir="ltr">
        <motion.div 
          className="flex flex-nowrap w-max items-center"
          animate={logosInView ? { x: [0, '-33.333%'] } : undefined}
          transition={{ 
            duration: 30, 
            repeat: Infinity, 
            ease: "linear",
          }}
        >
          {tripledClients.map((client, index) => (
            <div key={`${client.logo}-${index}`} className="flex items-center justify-center px-12 md:px-20">
              <button
                type="button"
                aria-label={client[lang]}
                aria-pressed={selectedLogo === client.logo}
                onClick={() => setSelectedLogo(current => current === client.logo ? null : client.logo)}
                className="relative group flex flex-col items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37]"
              >
                <div className="relative h-16 w-16 md:h-20 md:w-20">
                  <div className="absolute inset-0 bg-[#d4af37]/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 group-aria-pressed:opacity-100 transition-opacity duration-700"></div>
                  <img
                    src={`${import.meta.env.BASE_URL}clients/display/${client.logo}`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`relative z-10 h-full w-full object-contain grayscale opacity-70 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 group-aria-pressed:grayscale-0 group-aria-pressed:opacity-100 group-aria-pressed:scale-110 ${client.lightOutline ? 'drop-shadow-[0_0_1px_rgba(255,255,255,0.95)]' : ''}`}
                  />
                </div>
                <span aria-hidden="true" className={`pointer-events-none absolute top-full mt-3 whitespace-nowrap text-[10px] text-[#d4af37] tracking-[0.3em] uppercase opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-aria-pressed:opacity-100 ${isRtl ? 'font-reem' : 'font-english'}`}>
                  {client[lang]}
                </span>
              </button>
            </div>
          ))}
        </motion.div>

        {/* Cinematic Fade Masks */}
        <div className="absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-[#020202] via-[#020202]/90 to-transparent z-20 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-32 md:w-64 bg-gradient-to-l from-[#020202] via-[#020202]/90 to-transparent z-20 pointer-events-none"></div>
      </motion.div>
    </section>
  );
};

export default Clients;
