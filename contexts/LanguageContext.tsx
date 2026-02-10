import React, { createContext, useState, useContext, ReactNode } from 'react';

type Language = 'ko' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  ko: {
    // Nav
    'nav.home': '홈',
    'nav.about': '회사소개',
    'nav.technology': '핵심역량',
    'nav.process': '제조공정',
    'nav.vision': '비전',
    'nav.contact': '문의하기',
    
    // Hero
    'hero.tag': '2026 회사소개서',
    'hero.title.1': '로봇을 보호하고,',
    'hero.title.2': '산업을 움직이다',
    'hero.desc': '우리는 산업용 로봇이 더 오래, 더 안전하게, 더 정확하게 작동하도록 돕는 보호복을 제조합니다. 자동화 자산을 위한 완벽한 방패입니다.',
    'hero.btn.explore': '솔루션 보기',
    'hero.btn.process': '공정 보기',

    // About
    'about.exec': 'Executive Summary',
    'about.title.1': '산업용 로봇 커버',
    'about.title.2': '전문 제조 기업',
    'about.desc': '제이디테크는 산업용 로봇에 사용되는 보호 커버를 안정적으로 생산하는 전문 제조 기업입니다. 자재 입고부터 가공, 봉제, 검수까지 전 과정을 직접 관리합니다.',
    'about.card1.title': '직접 생산',
    'about.card1.desc': '품질 안정성과 납기 신뢰성을 위해 전 공정을 직접 관리합니다.',
    'about.card2.title': '핵심 제품',
    'about.card2.desc': '자동차, 반도체, 화학, 식음료, 물류 산업용 로봇 보호 커버.',
    'about.stats.cert': '9001 / 14001 인증기업',
    'about.stats.check': '품질 보증',

    // Features
    'features.title': '핵심 경쟁력',
    'features.subtitle': '선도 기업들이 제이디테크를 선택하는 이유.',
    'features.1.title': '안정적 생산 공정',
    'features.1.sub': 'ISO 9001 / 14001 기반',
    'features.1.desc': 'ISO 표준에 입각한 품질 및 환경 경영 시스템을 운영하며, 표준화된 공정을 통해 일관된 품질을 보장합니다.',
    'features.2.title': '맞춤형 대응 능력',
    'features.2.sub': '다품종 소량 생산',
    'features.2.desc': '고객의 니즈에 맞춘 사양 변경을 빠른 응답 속도로 처리하며, 다양한 제품군을 수용합니다.',
    'features.3.title': '신뢰 기반 파트너십',
    'features.3.sub': '장기 거래 중심',
    'features.3.desc': '장기 고객 중심의 매출 구조를 확보하고, 반복 납품을 통해 안정적인 협력 관계를 유지합니다.',
    'features.value.title': '고객 가치',
    'features.value.1': '불량 및 클레임 리스크 감소',
    'features.value.2': '납기 지연 최소화',
    'features.value.3': '커뮤니케이션 비용 절감',
    'features.quote': '"제이디테크의 경쟁력은 기술 그 자체뿐만 아니라, 문제 없이 그 기술을 반복해내는 능력입니다."',
    'features.quote.author': 'CEO 메시지',

    // Process
    'process.title': '제조 공정',
    'process.subtitle': '속도보다 안정을, 단기 생산보다 지속 가능한 품질을 우선하는 시스템.',
    'process.step.1': '자재',
    'process.step.1.desc': '검수 및 입고',
    'process.step.2': '재단',
    'process.step.2.desc': '정밀 재단',
    'process.step.3': '봉제',
    'process.step.3.desc': '전문가 조립',
    'process.step.4': '검수',
    'process.step.4.desc': '이중 체크 (공정+최종)',
    'process.step.5': '출고',
    'process.step.5.desc': '최적 포장',
    'process.qc.title': '품질 관리',
    'process.qc.desc': '공정 중 검사 + 출고 전 최종 검사의 이중 검수 시스템을 가동합니다. 불량 발생 시 즉각적인 원인 분석과 피드백이 이루어집니다.',
    'process.ship.title': '포장 및 출고',
    'process.ship.desc': '제품 특성에 맞춘 최적의 포장 방식을 적용합니다. 납기 준수를 위한 철저한 출고 관리를 수행합니다.',
    'process.tag.std': '표준화 공정',
    'process.tag.time': '납기 준수',
    'process.tag.track': '배송 추적',

    // Clients
    'clients.title': '주요 고객사',
    'clients.subtitle': '제이디테크는 말이 아닌 기존 고객을 통해 신뢰를 증명합니다.',
    'clients.test.1': '"납기 지연 없이 안정적인 공급을 받고 있으며, 사양 변경 요청에도 유연하게 대처해줍니다."',
    'clients.client.1': '고객사 K',
    'clients.client.1.desc': '자동차 제조사',
    'clients.test.2': '"공정상 이슈가 있었을 때, 원인 분석과 개선이 놀랍도록 빨랐습니다."',
    'clients.client.2': '고객사 D',
    'clients.client.2.desc': '로봇 통합 기업',

    // Vision
    'vision.mission': 'OUR MISSION',
    'vision.main': '"로봇의 환경을 보호하는 옷을 만듭니다."',
    'vision.desc': '우리는 로봇을 단순한 장비가 아닌 산업 현장의 핵심 자산으로 봅니다. 분진, 열, 수분 등 환경적 문제를 해결하는 전문 솔루션을 제공합니다.',
    'vision.pos.title': '포지셔닝',
    'vision.pos.desc': '자체 생산 능력을 갖춘 로봇 커버 전문 기업으로서의 입지 구축.',
    'vision.exp.title': '영역 확장',
    'vision.exp.desc': '로봇 모델과 작업 환경에 맞춘 커스터마이징 보호 솔루션 확대.',
    'vision.glob.title': '글로벌 성장',
    'vision.glob.desc': '5년 내 해외에서도 인정받는 Global Top 5 기업 도약.',
    'vision.final': '"현장에서 \'문제 없는 선택\'으로 기억되는 기업이 되겠습니다."',

    // Footer
    'footer.desc': '산업용 로봇 보호 커버 전문. 정밀한 기술과 고품질 자재로 귀사의 자동화 자산을 보호합니다.',
    'footer.contact': '문의하기',
    'footer.address': '대한민국 경기도',
    'footer.cert': '인증 현황',
    'footer.cert.list.1': 'ISO 9001 / 14001',
    'footer.cert.list.2': '벤처기업 인증',
    'footer.cert.list.3': '경영혁신형 중소기업 (Main-Biz)',
    'footer.cert.list.4': '기업부설연구소 보유',
  },
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.technology': 'Technology',
    'nav.process': 'Process',
    'nav.vision': 'Vision',
    'nav.contact': 'Contact Us',

    // Hero
    'hero.tag': '2026 Company Profile',
    'hero.title.1': 'PROTECTING ROBOTS,',
    'hero.title.2': 'POWERING INDUSTRY',
    'hero.desc': 'We manufacture protective clothing that ensures your industrial robots work longer, safer, and more accurately. The ultimate shield for your automation assets.',
    'hero.btn.explore': 'Explore Solutions',
    'hero.btn.process': 'Our Process',

    // About
    'about.exec': 'Executive Summary',
    'about.title.1': 'Specialized Manufacturing for',
    'about.title.2': 'Industrial Robot Covers',
    'about.desc': 'JD TECH is a specialized manufacturing company that stably produces protective covers used for industrial robots. From material input to processing, assembly, and inspection, we directly manage the entire process.',
    'about.card1.title': 'Direct Manufacturing',
    'about.card1.desc': 'Managing all processes to ensure quality stability and delivery reliability.',
    'about.card2.title': 'Core Product',
    'about.card2.desc': 'Industrial robot protective covers for Automotive, Semiconductor, Chemical, F&B, and Logistics.',
    'about.stats.cert': '9001 / 14001 Certified',
    'about.stats.check': 'Quality Guaranteed',

    // Features
    'features.title': 'Core Competitiveness',
    'features.subtitle': 'Why leading industries choose JD TECH for their robotics protection.',
    'features.1.title': 'Stable Manufacturing Process',
    'features.1.sub': 'ISO 9001 / 14001 Based',
    'features.1.desc': 'We operate a quality and environment management system based on ISO standards, ensuring consistent quality through standardized processes.',
    'features.2.title': 'Custom Response Capability',
    'features.2.sub': 'Small Quantity, High Mix',
    'features.2.desc': 'We can handle specification changes according to customer needs with rapid response speeds, accommodating diverse product varieties.',
    'features.3.title': 'Trust-Based Partnership',
    'features.3.sub': 'Long-term Transaction Focus',
    'features.3.desc': 'We secure sales structures centered on long-term customers and maintain stable cooperative relationships through repeated deliveries.',
    'features.value.title': 'Customer Value',
    'features.value.1': 'Reduced Defects & Claims Risk',
    'features.value.2': 'Minimized Delivery Delays',
    'features.value.3': 'Reduced Communication Costs',
    'features.quote': '"JD TECH\'s competitiveness is not just the technology itself, but the ability to repeat the technology without problems."',
    'features.quote.author': 'CEO Message',

    // Process
    'process.title': 'Manufacturing Process',
    'process.subtitle': 'A system that prioritizes stability over speed, and sustainable quality over short-term production.',
    'process.step.1': 'Material',
    'process.step.1.desc': 'Inspection & Reception',
    'process.step.2': 'Cutting',
    'process.step.2.desc': 'Precision Cutting',
    'process.step.3': 'Sewing',
    'process.step.3.desc': 'Expert Assembly',
    'process.step.4': 'Inspection',
    'process.step.4.desc': 'Double Check (Process + Final)',
    'process.step.5': 'Shipping',
    'process.step.5.desc': 'Optimal Packaging',
    'process.qc.title': 'Quality Control',
    'process.qc.desc': 'We operate a double inspection system: In-process inspection + Final inspection before shipment. Immediate cause analysis and process feedback occur if defects arise.',
    'process.ship.title': 'Packaging & Shipping',
    'process.ship.desc': 'Optimal packaging methods applied to product characteristics. strict shipment management to comply with delivery schedules.',
    'process.tag.std': 'Standardized',
    'process.tag.time': 'On-Time Delivery',
    'process.tag.track': 'Tracking',

    // Clients
    'clients.title': 'Trusted Partners',
    'clients.subtitle': 'JD TECH proves trust not with words, but through our existing customers.',
    'clients.test.1': '"We receive stable supplies without delivery delays, and they respond flexibly to specification change requests."',
    'clients.client.1': 'Client K',
    'clients.client.1.desc': 'Automotive Manufacturer',
    'clients.test.2': '"When there was an issue in the process, the cause analysis and improvement were incredibly fast."',
    'clients.client.2': 'Client D',
    'clients.client.2.desc': 'Robotics Integrator',

    // Vision
    'vision.mission': 'OUR MISSION',
    'vision.main': '"We create clothes that protect the robot\'s environment."',
    'vision.desc': 'We view robots not just as equipment, but as core assets of the industrial site. We provide professional solutions to solve environmental problems like dust, heat, and moisture.',
    'vision.pos.title': 'Positioning',
    'vision.pos.desc': 'Establishing a position as a specialized robot cover company with dedicated manufacturing capabilities.',
    'vision.exp.title': 'Expansion',
    'vision.exp.desc': 'Expanding customized protective solutions tailored to robot models and working environments.',
    'vision.glob.title': 'Global Growth',
    'vision.glob.desc': 'Aiming to become a Global Top 5 company recognized overseas within 5 years.',
    'vision.final': '"We will become a company remembered for \'problem-free choices\' in the field."',

    // Footer
    'footer.desc': 'Industrial robot protective cover specialists. Protecting your automation assets with precision engineering and high-quality materials.',
    'footer.contact': 'Contact',
    'footer.address': 'Gyeonggi-do, Republic of Korea',
    'footer.cert': 'Certifications',
    'footer.cert.list.1': 'ISO 9001 / 14001',
    'footer.cert.list.2': 'Venture Enterprise',
    'footer.cert.list.3': 'Main-Biz Certified',
    'footer.cert.list.4': 'Research Institute',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ko');

  const t = (key: string): string => {
    // @ts-ignore
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};