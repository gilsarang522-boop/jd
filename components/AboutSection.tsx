import React from 'react';
import SectionContainer from './SectionContainer';
import { CheckCircle2, Factory, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <SectionContainer id="about" className="bg-jd-surface relative overflow-hidden">
        {/* Decorational background element */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-jd-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h4 className="text-jd-accent font-bold uppercase tracking-wider mb-2">{t('about.exec')}</h4>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            {t('about.title.1')} <span className="text-white">{t('about.title.2')}</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed break-keep">
            {t('about.desc')}
          </p>
          
          <div className="grid gap-6">
             <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-jd-primary/50 transition-colors">
                <div className="bg-jd-primary/20 p-3 rounded-lg text-jd-primary shrink-0">
                    <Factory className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white mb-1">{t('about.card1.title')}</h3>
                    <p className="text-gray-400 text-sm break-keep">{t('about.card1.desc')}</p>
                </div>
             </div>
             
             <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-jd-primary/50 transition-colors">
                <div className="bg-jd-primary/20 p-3 rounded-lg text-jd-primary shrink-0">
                    <Shield className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white mb-1">{t('about.card2.title')}</h3>
                    <p className="text-gray-400 text-sm break-keep">{t('about.card2.desc')}</p>
                </div>
             </div>
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
             <img 
                src="https://picsum.photos/400/500?grayscale" 
                alt="Robot Cover Production" 
                className="rounded-2xl shadow-2xl w-full h-64 object-cover transform translate-y-12"
             />
             <img 
                src="https://picsum.photos/401/501?grayscale" 
                alt="Industrial Facility" 
                className="rounded-2xl shadow-2xl w-full h-64 object-cover"
             />
          </div>
          
          {/* Stats Box */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-jd-primary/90 backdrop-blur-xl p-8 rounded-2xl shadow-2xl text-center border border-white/20 w-3/4">
            <h3 className="text-4xl font-black text-white mb-1">ISO</h3>
            <p className="text-white/80 font-medium whitespace-nowrap">{t('about.stats.cert')}</p>
            <div className="w-full h-px bg-white/20 my-4"></div>
            <div className="flex justify-center gap-2 items-center text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>{t('about.stats.check')}</span>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
};

export default AboutSection;