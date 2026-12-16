import React from 'react';
import { m } from 'framer-motion';
import { Global as Linkedin, Direct as Twitter } from 'iconsax-reactjs';
import { TEAM_MEMBERS } from '../data/team';
import { TRANSLATIONS } from '../data/translations';
import { Lang } from '../types';

interface TeamProps {
  lang: Lang;
}

const Team: React.FC<TeamProps> = ({ lang }) => {
  if (TEAM_MEMBERS.length === 0) return null;

  const isRtl = lang === 'ar';
  const t = TRANSLATIONS[lang];

  return (
    <section id="team" className="scroll-mt-24 py-24 bg-[#050507] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div aria-hidden="true" className="text-[#d4af37] font-musnad tracking-[0.45em] mb-4 text-xl opacity-55">
            𐩰𐩧𐩺𐩤
          </div>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold text-white ${isRtl ? 'font-reem' : 'font-serif-lux'}`}>
            {t.team.title.split(' ')[0]}{' '}
            <span className="gold-metallic">{t.team.title.split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="text-neutral-300 mt-4 max-w-2xl mx-auto">{t.team.desc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <m.div key={member.id} className="group relative">
              <div className="relative overflow-hidden rounded-2xl bg-[#101016] border border-[#d4af37]/15 group-hover:border-[#d4af37]/50 transition-all duration-300">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={member.image}
                    alt={isRtl ? member.name_ar : member.name_en}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all opacity-80 group-hover:opacity-100"
                  />
                  {(member.linkedin || member.twitter) && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent flex items-end justify-center pb-8 gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="LinkedIn"
                          className="btn-gold-outline p-3 rounded-full"
                        >
                          <Linkedin size={20} aria-hidden="true" />
                        </a>
                      )}
                      {member.twitter && (
                        <a
                          href={member.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="X / Twitter"
                          className="btn-gold-outline p-3 rounded-full"
                        >
                          <Twitter size={20} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
                <div className="p-6 text-center bg-[#0a0a0e]">
                  <h3 className={`text-xl font-bold text-white mb-1 group-hover:text-[#d4af37] transition-colors ${isRtl ? 'font-reem' : 'font-serif-lux'}`}>
                    {isRtl ? member.name_ar : member.name_en}
                  </h3>
                  <p className="text-sm text-neutral-400">
                    {isRtl ? member.role_ar : member.role_en}
                  </p>
                </div>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
