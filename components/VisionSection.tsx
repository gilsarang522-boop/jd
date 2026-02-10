import React from 'react';
import SectionContainer from './SectionContainer';
import { Globe, Target, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const VisionSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <SectionContainer id="vision" className="bg-gradient-to-t from-[#000] to-jd-dark py-32">
       <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-jd-primary font-bold tracking-[0.2em] mb-4 text-lg">{t('vision.mission')}</h2>
            <h3 className="text-3xl md:text-5xl font-black text-white leading-tight mb-8 break-keep">
                {t('vision.main')}
            </h3>
            <p className="text-gray-400 text-lg md:text-xl mb-16 break-keep">
                {t('vision.desc')}
            </p>
       </div>

       <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="p-8 rounded-2xl bg-jd-surface/50 border border-white/10 hover:border-jd-accent/50 transition-all text-center group">
                <div className="w-16 h-16 mx-auto bg-blue-500/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Target className="w-8 h-8 text-blue-400" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{t('vision.pos.title')}</h4>
                <p className="text-gray-400 text-sm break-keep">
                    {t('vision.pos.desc')}
                </p>
            </div>

            <div className="p-8 rounded-2xl bg-jd-surface/50 border border-white/10 hover:border-jd-accent/50 transition-all text-center group">
                <div className="w-16 h-16 mx-auto bg-purple-500/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Zap className="w-8 h-8 text-purple-400" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{t('vision.exp.title')}</h4>
                <p className="text-gray-400 text-sm break-keep">
                    {t('vision.exp.desc')}
                </p>
            </div>

            <div className="p-8 rounded-2xl bg-jd-surface/50 border border-white/10 hover:border-jd-accent/50 transition-all text-center group">
                <div className="w-16 h-16 mx-auto bg-cyan-500/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Globe className="w-8 h-8 text-cyan-400" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{t('vision.glob.title')}</h4>
                <p className="text-gray-400 text-sm break-keep">
                    {t('vision.glob.desc')}
                </p>
            </div>
       </div>

       <div className="mt-24 text-center">
            <div className="inline-block p-1 bg-gradient-to-r from-jd-primary to-jd-accent rounded-xl">
                <div className="bg-jd-dark px-10 py-6 rounded-lg">
                    <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 break-keep">
                        {t('vision.final')}
                    </p>
                </div>
            </div>
       </div>
    </SectionContainer>
  );
};

export default VisionSection;