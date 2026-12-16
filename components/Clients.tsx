import React from 'react';
import { m } from 'framer-motion';
import useEntrance from './useEntrance';
import { CLIENTS } from '../data/clients';
import { TRANSLATIONS } from '../data/translations';
import { ClientItem, Lang } from '../types';

interface ClientsProps {
  lang: Lang;
}

interface MarqueeRowConfig {
  id: string;
  items: ClientItem[];
  direction: 'right' | 'left';
  duration: string;
  halfRepeats: number;
  entrance: 'left' | 'right';
  delay: number;
}

const Clients: React.FC<ClientsProps> = ({ lang }) => {
  const isRtl = lang === 'ar';
  const reveal = useEntrance();
  const t = TRANSLATIONS[lang];

  // Split 11 clients cleanly across 2 balanced rows without duplicating a client across rows
  const splitIndex = Math.ceil(CLIENTS.length / 2); // 6 in row 1, 5 in row 2
  const rows: MarqueeRowConfig[] = [
    {
      id: 'row-right',
      items: CLIENTS.slice(0, splitIndex),
      direction: 'right',
      duration: '40s',
      halfRepeats: 2, // 12 cards per 50% loop (~2496px) -> gap-free even on 2K/4K screens
      entrance: 'left',
      delay: 0.08,
    },
    {
      id: 'row-left',
      items: CLIENTS.slice(splitIndex),
      direction: 'left',
      duration: '44s',
      halfRepeats: 3, // 15 cards per 50% loop (~3120px) -> gap-free even on 2K/4K screens
      entrance: 'right',
      delay: 0.16,
    },
  ];

  return (
    <section
      id="clients"
      className="scroll-mt-24 py-24 bg-[#0a0a0e] overflow-hidden relative border-y border-[#d4af37]/10"
    >
      <div className="container mx-auto px-6 mb-12 relative z-10">
        <div className="text-center">
          <m.div
            {...reveal('musnad')}
            aria-hidden="true"
            className="text-[#d4af37] font-musnad tracking-[0.45em] mb-4 text-xl opacity-55"
          >
            𐩦𐩧𐩫𐩱𐩱
          </m.div>
          <m.h2
            {...reveal('heading', 0, 0.08)}
            className={`text-3xl sm:text-4xl md:text-5xl font-bold text-white ${isRtl ? 'font-reem' : 'font-serif-lux'}`}
          >
            {t.clients.title.split(' ')[0]}{' '}
            <span className="gold-metallic">{t.clients.title.split(' ').slice(1).join(' ')}</span>
          </m.h2>
          <m.p
            {...reveal('subtext', 0, 0.16)}
            className="text-neutral-300 mt-4 text-base max-w-xl mx-auto"
          >
            {t.clients.desc}
          </m.p>
          <m.div
            {...reveal('lineX', 0, 0.22)}
            aria-hidden="true"
            className="origin-center h-px w-24 bg-gradient-to-r from-transparent via-[#d4af37]/45 to-transparent mx-auto mt-6"
          />
        </div>
      </div>

      {/* Dual Opposite-Direction CSS Marquee (Row 1 -> Right, Row 2 -> Left; per-row hover pause) */}
      <div className="relative space-y-5" dir="ltr">
        {rows.map((row, rowIndex) => {
          const halfTrack = Array.from({ length: row.halfRepeats }, () => row.items).flat();
          const trackItems = [...halfTrack, ...halfTrack];
          const trackClass =
            row.direction === 'right' ? 'marquee-track-right' : 'marquee-track-left';

          return (
            <m.div
              key={row.id}
              {...reveal(row.entrance, rowIndex, row.delay)}
              className="marquee-container relative flex items-center overflow-hidden py-1.5"
            >
              <div
                className={`${trackClass} flex flex-nowrap w-max items-center`}
                style={{ '--marquee-duration': row.duration } as React.CSSProperties}
              >
                {trackItems.map((client, index) => {
                  const isDuplicate = index >= row.items.length;
                  return (
                    <div
                      key={`${row.id}-${client.logo}-${index}`}
                      aria-hidden={isDuplicate || undefined}
                      className="flex-shrink-0 px-3 sm:px-3.5"
                    >
                      <div className="group flex flex-col items-center justify-center gap-3 w-36 sm:w-44 py-5 px-4 rounded-2xl bg-[#101016] border border-white/[0.08] hover:border-[#d4af37]/45 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(212,175,55,0.1)] hover:-translate-y-1">
                        <div
                          className={`relative h-16 w-24 sm:h-[72px] sm:w-28 rounded-xl flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105 ${
                            client.lightSurface
                              ? 'bg-[#f4f2ec] p-2.5 shadow-inner'
                              : 'bg-[#050507]/70 p-2'
                          }`}
                        >
                          <img
                            src={`${import.meta.env.BASE_URL}clients/display/${client.logo}`}
                            alt={isDuplicate ? '' : client[lang]}
                            loading="eager"
                            decoding="async"
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <span
                          dir={isRtl ? 'rtl' : 'ltr'}
                          className={`text-xs font-medium text-neutral-300 group-hover:text-[#d4af37] transition-colors text-center truncate max-w-full ${
                            isRtl ? 'font-reem' : 'font-english tracking-wide'
                          }`}
                        >
                          {client[lang]}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </m.div>
          );
        })}

        {/* Edge Fade Masks spanning both rows */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-16 sm:w-36 md:w-52 bg-gradient-to-r from-[#0a0a0e] via-[#0a0a0e]/85 to-transparent z-20 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-16 sm:w-36 md:w-52 bg-gradient-to-l from-[#0a0a0e] via-[#0a0a0e]/85 to-transparent z-20 pointer-events-none"
        />
      </div>
    </section>
  );
};

export default Clients;
