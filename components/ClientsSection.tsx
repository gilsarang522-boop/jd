import React from 'react';
import SectionContainer from './SectionContainer';
import { useLanguage } from '../contexts/LanguageContext';

const clients = [
  "KIA MOTORS", "HYUNDAI", "DOOLIM-YASKAWA", "HANWHA ROBOTICS",
  "NEUROMEKA", "CMES AI ROBOTICS", "DAESUNG", "PROTEC"
];

const ClientsSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <SectionContainer id="clients" className="bg-jd-dark border-t border-white/5">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">{t('clients.title')}</h2>
        <p className="text-gray-400 break-keep">
          {t('clients.subtitle')}
        </p>
      </div>

      {/* Logo Grid (Simulated with text for reliability, but styled like logos) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
        {clients.map((client, index) => (
          <div 
            key={index} 
            className="h-24 bg-white/5 rounded-lg flex items-center justify-center border border-white/5 hover:bg-white/10 hover:border-jd-primary/50 transition-all cursor-default group"
          >
            <span className="font-bold text-lg md:text-xl text-gray-500 group-hover:text-white transition-colors uppercase tracking-wider">
                {client}
            </span>
          </div>
        ))}
      </div>

      {/* Testimonials */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-jd-surface to-[#111] p-8 rounded-2xl border border-white/10 relative">
            <div className="text-6xl text-jd-primary/20 font-serif absolute top-4 left-6">"</div>
            <p className="text-gray-300 relative z-10 pt-6 text-lg break-keep">
                {t('clients.test.1')}
            </p>
            <div className="mt-6 flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-600 rounded-full"></div>
                <div>
                    <p className="font-bold text-white">{t('clients.client.1')}</p>
                    <p className="text-xs text-gray-500">{t('clients.client.1.desc')}</p>
                </div>
            </div>
        </div>

        <div className="bg-gradient-to-br from-jd-surface to-[#111] p-8 rounded-2xl border border-white/10 relative">
             <div className="text-6xl text-jd-primary/20 font-serif absolute top-4 left-6">"</div>
            <p className="text-gray-300 relative z-10 pt-6 text-lg break-keep">
                {t('clients.test.2')}
            </p>
            <div className="mt-6 flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-600 rounded-full"></div>
                <div>
                    <p className="font-bold text-white">{t('clients.client.2')}</p>
                    <p className="text-xs text-gray-500">{t('clients.client.2.desc')}</p>
                </div>
            </div>
        </div>
      </div>
    </SectionContainer>
  );
};

export default ClientsSection;