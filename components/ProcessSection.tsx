import React from 'react';
import SectionContainer from './SectionContainer';
import { Warehouse, Scissors, PenTool, ClipboardCheck, PackageCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ProcessSection: React.FC = () => {
  const { t } = useLanguage();

  const steps = [
    { icon: Warehouse, title: t('process.step.1'), desc: t('process.step.1.desc') },
    { icon: Scissors, title: t('process.step.2'), desc: t('process.step.2.desc') },
    { icon: PenTool, title: t('process.step.3'), desc: t('process.step.3.desc') },
    { icon: ClipboardCheck, title: t('process.step.4'), desc: t('process.step.4.desc') },
    { icon: PackageCheck, title: t('process.step.5'), desc: t('process.step.5.desc') },
  ];

  return (
    <SectionContainer id="process" className="bg-gradient-to-b from-jd-dark to-jd-surface">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">{t('process.title')}</h2>
        <p className="text-gray-400 break-keep">
          {t('process.subtitle')}
        </p>
      </div>

      <div className="relative">
        {/* Connecting Line (Desktop) */}
        <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-transparent via-jd-primary to-transparent opacity-30"></div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-full bg-jd-surface border-4 border-jd-dark flex items-center justify-center relative z-10 group-hover:border-jd-accent transition-colors duration-300 shadow-xl mb-6">
                <step.icon className="w-10 h-10 text-gray-400 group-hover:text-jd-accent transition-colors" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-jd-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 break-keep">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 rounded-2xl p-8 border border-white/5 hover:border-jd-primary/30 transition-colors">
            <h4 className="text-xl font-bold text-jd-accent mb-4">{t('process.qc.title')}</h4>
            <p className="text-gray-300 mb-4 break-keep">
                {t('process.qc.desc')}
            </p>
            <div className="flex gap-2">
                <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">ISO 9001</span>
                <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">{t('process.tag.std')}</span>
            </div>
        </div>
        <div className="bg-white/5 rounded-2xl p-8 border border-white/5 hover:border-jd-primary/30 transition-colors">
            <h4 className="text-xl font-bold text-jd-accent mb-4">{t('process.ship.title')}</h4>
            <p className="text-gray-300 mb-4 break-keep">
                {t('process.ship.desc')}
            </p>
             <div className="flex gap-2">
                <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded">{t('process.tag.time')}</span>
                <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded">{t('process.tag.track')}</span>
            </div>
        </div>
      </div>
    </SectionContainer>
  );
};

export default ProcessSection;