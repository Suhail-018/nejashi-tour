'use client';

import React, { useState, useEffect } from 'react';
import { Link, usePathname, useRouter } from '../i18n/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  ArrowRight, 
  Menu, 
  X, 
  Globe, 
  Map, 
  BookOpen, 
  ShieldCheck, 
  Users, 
  Sparkles,
  PhoneCall 
} from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('nav');
  const locale = useLocale();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Set initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navItems = [
    { label: t('home'), path: '/' },
    { label: t('registration'), path: '/registration' },
    { label: t('itinerary'), path: '/itinerary' },
    { label: t('logistics'), path: '/logistics' },
    { label: t('about'), path: '/about' },
  ];

  const servicesData = [
    { icon: Map, title: t('services.items.itinerary.title'), description: t('services.items.itinerary.desc'), path: '/itinerary' },
    { icon: ShieldCheck, title: t('services.items.security.title'), description: t('services.items.security.desc'), path: '/logistics' },
    { icon: BookOpen, title: t('services.items.archive.title'), description: t('services.items.archive.desc'), path: '/about' },
    { icon: Users, title: t('services.items.group.title'), description: t('services.items.group.desc'), path: '/registration' },
    { icon: Sparkles, title: t('services.items.guidance.title'), description: t('services.items.guidance.desc'), path: '/about' },
    { icon: PhoneCall, title: t('services.items.support.title'), description: t('services.items.support.desc'), path: '/logistics' }
  ];

  const toggleLanguage = () => {
    // This maintains the current path when switching languages
    router.replace(pathname, { locale: locale === 'en' ? 'ar' : 'en' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-16 flex items-center ${scrolled ? 'bg-white border-b border-gray-100 shadow-sm' : 'bg-white/80 backdrop-blur-md'}`}>
      <div className="container mx-auto px-6 lg:px-12 flex items-center">
        
        <Link href="/" className="flex items-center gap-2 cursor-pointer group" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center transition-transform group-hover:rotate-12">
             <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
          </div>
          <span className="text-[19px] font-bold text-gray-800 tracking-tight whitespace-nowrap">Najashi Tour</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-9 ms-12 h-16">
          <Link href="/" className={`text-[15px] font-medium transition-colors ${pathname === '/' ? 'text-primary font-semibold' : 'text-[#555] hover:text-primary'}`}>
            {t('home')}
          </Link>

          <div className="relative h-full flex items-center" onMouseEnter={() => setIsMegaMenuOpen(true)} onMouseLeave={() => setIsMegaMenuOpen(false)}>
            <button className={`flex items-center gap-1 text-[15px] font-medium transition-colors ${isMegaMenuOpen ? 'text-primary font-semibold' : 'text-[#555] hover:text-primary'}`}>
              {t('services.title')} <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>{isMegaMenuOpen && ( <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute top-full left-0 w-[650px] bg-white border border-gray-100 shadow-2xl rounded-2xl overflow-hidden mt-0">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4 px-2">
                    <span className="text-sm font-bold text-gray-900">{t('services.explore')}</span>
                    <Link href="/itinerary" className="text-primary text-xs font-bold hover:underline">{t('services.viewAll')}</Link>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {servicesData.map((item, i) => (
                      <Link key={i} href={item.path} className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group text-start">
                        <div className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors flex-shrink-0"><item.icon className="w-4 h-4" /></div>
                        <div>
                          <p className="text-sm font-bold text-gray-900 mb-0.5">{item.title}</p>
                          <p className="text-[11px] text-gray-500 leading-tight">{item.description}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-50 p-5 flex justify-between items-center border-t border-gray-100">
                  <div>
                    <p className="text-xs font-bold text-gray-900">{t('services.ready')}</p>
                    <p className="text-[10px] text-gray-500">{t('services.secure')}</p>
                  </div>
                  <button onClick={() => router.push('/registration')} className="bg-white border border-gray-200 px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-all shadow-sm">
                    {t('registerBtn')}
                  </button>
                </div>
            </motion.div>)}</AnimatePresence>
          </div>

          {navItems.filter(item => item.path !== '/' ).map((item) => (
            <Link key={item.path} href={item.path} className={`text-[15px] font-medium transition-colors ${pathname === item.path ? 'text-primary font-semibold' : 'text-[#555] hover:text-primary'}`}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center ms-auto gap-4">
          <button onClick={toggleLanguage} className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-primary transition-colors bg-gray-50 px-3 py-2 rounded-xl">
            <Globe className="w-4 h-4" />
            <span>{locale === 'en' ? 'العربية' : 'English'}</span>
          </button>
          
          <button onClick={() => router.push('/registration')} className="bg-primary text-white px-5 py-2.5 rounded-full text-[14px] font-bold flex items-center gap-2 hover:bg-secondary transition-all shadow-sm active:scale-95 whitespace-nowrap">
            <span>{t('registerBtn')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>

        <div className="lg:hidden flex items-center ms-auto">
          <button className="p-2 text-gray-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
              style={{ top: '64px' }}
            />
            <motion.div 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -10 }} 
              className="lg:hidden absolute top-16 left-0 right-0 bg-white border-b border-gray-100 py-6 px-8 shadow-2xl z-50 overflow-y-auto max-h-[calc(100vh-64px)] rounded-b-3xl"
            >
              <div className="flex flex-col gap-4">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className={`text-start text-lg font-bold py-2 border-b border-gray-50 ${pathname === '/' ? 'text-primary' : 'text-gray-800'}`}>{t('home')}</Link>
            
            <div>
              <button onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)} className="w-full flex items-center justify-between text-lg font-bold py-2 border-b border-gray-50 text-gray-800">
                <span>{t('services.title')}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>{isMobileServicesOpen && ( 
                <motion.div 
                  initial={{ height: 0, opacity: 0 }} 
                  animate={{ height: 'auto', opacity: 1 }} 
                  exit={{ height: 0, opacity: 0 }} 
                  className="overflow-hidden bg-gray-50 rounded-2xl mt-2"
                >
                  <div className="max-h-[40vh] overflow-y-auto px-2 py-2 custom-scrollbar">
                    <div className="grid grid-cols-1 gap-1">
                      {servicesData.map((item, i) => (
                        <Link key={i} href={item.path} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white transition-colors">
                          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm"><item.icon className="w-4 h-4" /></div>
                          <div className="text-start">
                            <p className="text-sm font-bold text-gray-900">{item.title}</p>
                            <p className="text-[10px] text-gray-500">{item.description}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
              </motion.div>)}</AnimatePresence>
            </div>

            {navItems.filter(item => item.path !== '/').map((item) => (
              <Link key={item.path} href={item.path} onClick={() => setIsMobileMenuOpen(false)} className={`text-start text-lg font-bold py-2 border-b border-gray-50 ${pathname === item.path ? 'text-primary' : 'text-gray-800'}`}>
                {item.label}
              </Link>
            ))}

            <div className="mt-4 space-y-4 pb-8">
              <button onClick={() => { toggleLanguage(); setIsMobileMenuOpen(false); }} className="flex items-center justify-center gap-2 text-lg font-bold text-primary bg-teal-50 w-full py-4 rounded-2xl">
                <Globe className="w-5 h-5" />
                {locale === 'en' ? 'العربية' : 'English'}
              </button>
              <button onClick={() => { router.push('/registration'); setIsMobileMenuOpen(false); }} className="bg-primary text-white w-full py-4 rounded-full font-bold flex items-center justify-center gap-2 shadow-lg">
                {t('registerBtn')} <ArrowRight className="w-5 h-5 rtl:rotate-180" />
              </button>
            </div>
          </div>
      </motion.div>
      </>
      )}</AnimatePresence>
    </nav>
  );
};

export default Navbar;