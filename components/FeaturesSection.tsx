import React from 'react';
import SectionContainer from './SectionContainer';
import { Settings, Sliders, Users, Box, TrendingUp, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const FeaturesSection: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Settings,
      title: t('features.1.title'),
      subtitle: t('features.1.sub'),
      desc: t('features.1.desc'),
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Sliders,
      title: t('features.2.title'),
      subtitle: t('features.2.sub'),
      desc: t('features.2.desc'),
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Users,
      title: t('features.3.title'),
      subtitle: t('features.3.sub'),
      desc: t('features.3.desc'),
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <SectionContainer id="features" className="bg-jd-dark">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">{t('features.title')}</h2>
        <p className="text-gray-400 max-w-2xl mx-auto break-keep">
          {t('features.subtitle')}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10 }}
            className="group relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-jd-primary hover:to-jd-accent transition-all duration-300"
          >
            <div className="bg-[#131c2e] p-8 rounded-xl h-full relative overflow-hidden">
                {/* Background glow on hover */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-500`}></div>

              <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}>
                <feature.icon className="text-white w-7 h-7" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-jd-primary text-sm font-semibold uppercase tracking-wider mb-4">{feature.subtitle}</p>
              <p className="text-gray-400 text-sm leading-relaxed break-keep">
                {feature.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Value Proposition Comparison */}
      <div className="mt-24 bg-jd-surface rounded-3xl p-8 md:p-12 border border-white/5">
        <div className="grid md:grid-cols-2 gap-12">
            <div>
                <h3 className="text-2xl font-bold mb-6">{t('features.value.title')}</h3>
                <ul className="space-y-4">
                    <li className="flex items-center gap-3">
                        <div className="bg-green-500/20 p-2 rounded-full shrink-0">
                            <Box className="w-5 h-5 text-green-400" />
                        </div>
                        <span className="text-gray-300">{t('features.value.1')}</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <div className="bg-blue-500/20 p-2 rounded-full shrink-0">
                            <Clock className="w-5 h-5 text-blue-400" />
                        </div>
                        <span className="text-gray-300">{t('features.value.2')}</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <div className="bg-purple-500/20 p-2 rounded-full shrink-0">
                            <TrendingUp className="w-5 h-5 text-purple-400" />
                        </div>
                        <span className="text-gray-300">{t('features.value.3')}</span>
                    </li>
                </ul>
            </div>
            <div className="bg-[#0B1120] p-6 rounded-xl border-l-4 border-jd-primary flex flex-col justify-center">
                <blockquote className="text-xl text-white italic font-medium mb-4 break-keep">
                    {t('features.quote')}
                </blockquote>
                <p className="text-gray-400 text-sm">- {t('features.quote.author')}</p>
            </div>
        </div>
      </div>
    </SectionContainer>
  );
};

export default FeaturesSection;