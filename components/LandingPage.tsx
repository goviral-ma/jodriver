import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Clock, Calendar, CheckCircle2, ShieldCheck, UserCheck, ChevronRight, Car, Star, Gem, CarFront } from 'lucide-react';
import { CURRENCY } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  const { t, isRTL } = useLanguage();

  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  return (
    <div ref={containerRef} className="bg-jo-dark min-h-screen text-white overflow-hidden selection:bg-jo-accent selection:text-jo-dark" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop" 
            alt="Morocco Road" 
            className="w-full h-full object-cover scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-jo-dark/60 via-jo-dark/80 to-jo-dark"></div>
        </motion.div>

        {/* Animated Background Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <motion.div 
            animate={{ 
              y: [0, -20, 0], 
              opacity: [0.3, 0.5, 0.3],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-jo-accent/10 rounded-full blur-[100px]" 
          />
          <motion.div 
            animate={{ 
              y: [0, 30, 0], 
              opacity: [0.2, 0.4, 0.2],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]" 
          />
        </div>

        <div className="container mx-auto px-6 relative z-10 pt-20 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeInUp} className="flex justify-center mb-6">
              <span className="bg-white/10 backdrop-blur-md border border-white/20 text-jo-accent px-4 py-1.5 rounded-full text-sm font-bold tracking-widest uppercase shadow-lg">
                {t('hero.badge')}
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8">
              {t('hero.title.1')}<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-jo-accent via-amber-200 to-white">{t('hero.title.2')}</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              {t('hero.desc')}
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onGetStarted}
                className="group relative flex items-center justify-center px-10 py-5 text-lg font-bold text-jo-dark bg-jo-accent rounded-full shadow-[0_0_20px_rgba(251,191,36,0.4)] hover:shadow-[0_0_30px_rgba(251,191,36,0.6)] transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {t('hero.cta.book')}
                  <ChevronRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : 'group-hover:translate-x-1'} transition-transform`} />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 text-lg font-semibold text-white border border-white/20 rounded-full backdrop-blur-sm transition-all"
              >
                {t('hero.cta.how')}
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 2, duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white/80 rounded-full"></div>
          </div>
        </motion.div>
      </div>

      {/* Services Section */}
      <section className="py-32 bg-jo-primary/20 relative">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">{t('services.title')}</h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">{t('services.desc')}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Clock, 
                title: t('service.hour.title'), 
                desc: t('service.hour.desc'), 
                price: t('service.hour.price'),
                color: 'from-blue-500 to-cyan-400'
              },
              { 
                icon: Calendar, 
                title: t('service.day.title'), 
                desc: t('service.day.desc'), 
                price: t('service.day.price'),
                color: 'from-amber-400 to-orange-500'
              },
              { 
                icon: UserCheck, 
                title: t('service.month.title'), 
                desc: t('service.month.desc'), 
                price: t('service.month.price'),
                color: 'from-purple-500 to-pink-500'
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: { opacity: 1, y: 0 }
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                whileHover={{ y: -15, transition: { duration: 0.3 } }}
                className="group relative bg-white/5 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <motion.div 
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="bg-jo-dark w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-white shadow-lg group-hover:scale-110 transition-transform duration-300 border border-white/10"
                  >
                    <service.icon size={32} className="text-jo-accent" />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-jo-accent transition-colors">{service.title}</h3>
                  <p className="text-slate-400 mb-8 leading-relaxed min-h-[4rem]">{service.desc}</p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-white font-bold text-lg">{service.price}</span>
                    <motion.div 
                      initial={{ x: isRTL ? 10 : -10, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-jo-accent group-hover:text-jo-dark transition-colors"
                    >
                      <ChevronRight size={16} className={isRTL ? 'rotate-180' : ''} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust/Features Section */}
      <section className="py-32 bg-white text-jo-dark relative rounded-t-[3rem] -mt-10 z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              className="flex-1"
              initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-4">
                 <ShieldCheck className="text-jo-accent w-6 h-6" />
                 <span className="text-jo-primary font-bold uppercase tracking-widest text-sm">{t('safety.badge')}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">{t('safety.title')}</h2>
              <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                {t('safety.desc')}
              </p>
              
              <ul className="space-y-6">
                {[
                  t('safety.1'),
                  t('safety.2'),
                  t('safety.3'),
                  t('safety.4')
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.5 }}
                    className="flex items-center gap-4 font-medium text-slate-800 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="text-green-600 w-4 h-4" />
                    </div>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              className="flex-1 relative"
              initial={{ opacity: 0, rotate: 5, scale: 0.9 }}
              whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="absolute -inset-4 bg-jo-accent rounded-[2rem] -rotate-3 opacity-20"></div>
              <img 
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop" 
                alt="Driver opening door" 
                className="rounded-[2rem] shadow-2xl relative z-10 w-full object-cover h-[500px]"
              />
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-30 flex items-center gap-4 max-w-xs"
              >
                <div className="bg-jo-accent/10 p-3 rounded-full">
                  <ShieldCheck className="text-jo-accent w-10 h-10" />
                </div>
                <div>
                  <div className="font-bold text-2xl text-jo-dark">100% Verified</div>
                  <div className="text-slate-500 text-sm">Every driver is tested</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LUXURY SECTION */}
      <section className="py-24 relative overflow-hidden bg-slate-900 z-10">
         {/* Gold gradient accent */}
         <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
         <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
         
         <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16 relative z-10">
            <div className="w-full md:w-1/2">
                <motion.div
                  initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-2 mb-4 text-amber-400">
                    <Gem size={20} />
                    <span className="uppercase tracking-[0.2em] text-sm font-bold">{t('luxury.badge')}</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-white leading-tight">{t('luxury.title')}</h2>
                  <p className="text-slate-400 text-lg leading-relaxed mb-8 border-l-2 border-amber-500/30 pl-6">
                    {t('luxury.desc')}
                  </p>
                  <button 
                    onClick={onGetStarted}
                    className="px-8 py-4 bg-transparent border border-amber-400/50 text-amber-400 hover:bg-amber-400 hover:text-slate-900 transition-all rounded-none uppercase tracking-widest text-sm font-bold"
                  >
                    {t('luxury.cta')}
                  </button>
                </motion.div>
            </div>
            <div className="w-full md:w-1/2">
               <motion.div
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 className="relative"
               >
                 <div className="absolute -inset-4 bg-amber-500/20 blur-2xl rounded-full opacity-30"></div>
                 <img 
                   src="https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=2070&auto=format&fit=crop" 
                   alt="Luxury Interior" 
                   className="relative z-10 rounded-sm shadow-2xl border border-white/10"
                 />
                 <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-amber-500/30 z-0"></div>
                 <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-amber-500/30 z-0"></div>
               </motion.div>
            </div>
         </div>
      </section>

      {/* DRIVER + CAR SECTION */}
      <section className="py-24 bg-jo-primary text-white relative">
         <div className="container mx-auto px-6">
            <div className="bg-gradient-to-r from-blue-900/40 to-slate-800/40 border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
               <div className="md:w-1/2">
                   <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-bold uppercase mb-4">{t('driverCar.badge')}</div>
                   <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('driverCar.title')}</h2>
                   <p className="text-slate-300 mb-6 text-lg">{t('driverCar.desc')}</p>
                   <ul className="grid grid-cols-2 gap-4 mb-6">
                      <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle2 className="w-4 h-4 text-blue-400"/> Sedan & SUV</li>
                      <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle2 className="w-4 h-4 text-blue-400"/> Insurance Included</li>
                      <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle2 className="w-4 h-4 text-blue-400"/> Fuel Packages</li>
                      <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle2 className="w-4 h-4 text-blue-400"/> Pro Chauffeur</li>
                   </ul>
                   <button onClick={onGetStarted} className="bg-white text-jo-primary hover:bg-blue-50 px-6 py-3 rounded-xl font-bold transition-colors">
                      {t('card.book')}
                   </button>
               </div>
               <div className="md:w-1/2 flex justify-end">
                   <img src="https://cdni.iconscout.com/illustration/premium/thumb/car-rental-service-illustration-download-in-svg-png-gif-file-formats--booking-rent-transport-business-pack-services-illustrations-4545594.png" alt="Car Rental" className="w-full max-w-sm drop-shadow-xl" />
               </div>
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-jo-primary via-slate-900 to-jo-dark animate-gradient-slow"></div>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#fbbf24 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">{t('cta.title')}</h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">{t('cta.desc')}</p>
            
            <motion.button 
              onClick={onGetStarted}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-jo-dark px-12 py-5 rounded-full font-bold text-xl hover:bg-jo-accent transition-colors shadow-2xl flex items-center gap-3 mx-auto"
            >
              <Car size={24} />
              {t('cta.btn')}
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;