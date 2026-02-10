import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Stars, Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const AnimatedGlobe = () => {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      {/* Core */}
      <Sphere args={[1, 32, 32]} scale={1.8}>
        <MeshDistortMaterial
          color="#3b82f6"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
      
      {/* Outer Shield Wireframe */}
      <Sphere args={[1, 32, 32]} scale={2.5}>
        <meshStandardMaterial
          color="#06b6d4"
          wireframe
          transparent
          opacity={0.3}
        />
      </Sphere>

       {/* Outer Shield Wireframe 2 */}
       <Sphere args={[1, 16, 16]} scale={3.2} rotation={[1,1,1]}>
        <meshStandardMaterial
          color="#ffffff"
          wireframe
          transparent
          opacity={0.1}
        />
      </Sphere>
    </Float>
  );
};

const HeroSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-jd-dark via-jd-dark to-[#0B1120]">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#06b6d4" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3b82f6" />
          <Suspense fallback={null}>
            <AnimatedGlobe />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          </Suspense>
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-left"
        >
          <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6">
            <span className="text-jd-accent font-semibold tracking-wide text-sm uppercase">{t('hero.tag')}</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-gray-400">
            {t('hero.title.1')}<br />
            <span className="text-jd-primary">{t('hero.title.2')}</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed max-w-xl break-keep">
            {t('hero.desc')}
          </p>
          <div className="flex gap-4">
            <button 
                onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'})}
                className="px-8 py-4 bg-jd-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-all shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_50px_rgba(59,130,246,0.5)] whitespace-nowrap"
            >
              {t('hero.btn.explore')}
            </button>
            <button 
                 onClick={() => document.getElementById('process')?.scrollIntoView({behavior: 'smooth'})}
                className="px-8 py-4 bg-transparent border border-white/30 hover:border-white hover:bg-white/5 text-white font-bold rounded-lg transition-all whitespace-nowrap"
            >
              {t('hero.btn.process')}
            </button>
          </div>
        </motion.div>

        {/* Right side is intentionally empty to show 3D graphic */}
        <div className="hidden md:block"></div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 10 }}
        transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer z-10"
        onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'})}
      >
        <ArrowDown className="text-white/50 hover:text-white transition-colors w-8 h-8" />
      </motion.div>

      {/* Background Gradient Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-jd-dark/90 via-jd-dark/50 to-transparent pointer-events-none z-0" />
    </section>
  );
};

export default HeroSection;