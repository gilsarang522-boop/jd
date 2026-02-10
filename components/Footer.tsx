import React from 'react';
import { ShieldCheck, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="bg-black text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
               <ShieldCheck className="text-jd-primary w-8 h-8" />
               <span className="text-2xl font-bold tracking-tighter">JD TECH</span>
            </div>
            <p className="text-gray-500 max-w-sm mb-6 break-keep">
              {t('footer.desc')}
            </p>
            <p className="text-gray-600 text-sm">© 2026 JD TECH. All rights reserved.</p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">{t('footer.contact')}</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-jd-primary shrink-0" />
                <span>{t('footer.address')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-jd-primary shrink-0" />
                <span>+82 10-3853-9671</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-jd-primary shrink-0" />
                <span> ehdqns223@naver.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">{t('footer.cert')}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>{t('footer.cert.list.1')}</li>
              <li>{t('footer.cert.list.2')}</li>
              <li>{t('footer.cert.list.3')}</li>
              <li>{t('footer.cert.list.4')}</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;