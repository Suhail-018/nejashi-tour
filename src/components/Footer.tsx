"use client";

import React from 'react';
import { Link } from '../i18n/navigation';
import { Facebook, Instagram, Twitter, Send, ShieldCheck, Youtube } from 'lucide-react';
import { useTranslations } from 'next-intl';

const Footer: React.FC = () => {
  const t = useTranslations();

  return (
    <footer className="bg-[#0f1d1c] text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-8 cursor-pointer group">
              <div className="w-10 h-10 bg-[#00A991] rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                 <svg viewBox="0 0 24 24" className="w-6 h-6 text-white fill-current" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/>
                 </svg>
              </div>
              <span className="text-2xl font-bold tracking-tight">Najashi Tour</span>
            </Link>
            <p className="text-gray-400 mb-10 leading-relaxed text-sm">
              {t('footer.desc')}
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#00A991] hover:border-[#00A991] transition-all duration-300 text-gray-400 hover:text-white">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-[#00A991]">{t('footer.resources')}</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><Link href="/" className="hover:text-white flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-[#00A991] opacity-0 group-hover:opacity-100 transition-opacity"></span> {t('nav.home')}</Link></li>
              <li><Link href="/registration" className="hover:text-white flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-[#00A991] opacity-0 group-hover:opacity-100 transition-opacity"></span> {t('nav.registration')}</Link></li>
              <li><Link href="/itinerary" className="hover:text-white flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-[#00A991] opacity-0 group-hover:opacity-100 transition-opacity"></span> {t('nav.itinerary')}</Link></li>
              <li><Link href="/logistics" className="hover:text-white flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-[#00A991] opacity-0 group-hover:opacity-100 transition-opacity"></span> {t('nav.logistics')}</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-[#00A991]">{t('footer.experience')}</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white">{t('footer.mosque')}</a></li>
              <li><a href="#" className="hover:text-white">{t('footer.tombs')}</a></li>
              <li><a href="#" className="hover:text-white">{t('footer.culture')}</a></li>
              <li><Link href="/about" className="hover:text-white">{t('nav.about')}</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-[#00A991]">{t('footer.circle')}</h3>
            <p className="text-xs text-gray-500 mb-6 leading-relaxed">{t('footer.subscribe')}</p>
            <div className="relative mb-8">
              <input 
                type="email" 
                placeholder={t('footer.emailPlaceholder')} 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-[#00A991] focus:ring-1 focus:ring-[#00A991] transition-all"
                suppressHydrationWarning
              />
              <button className="absolute end-2 top-2 bottom-2 px-4 bg-[#00A991] rounded-xl hover:bg-[#008f7a] transition-colors shadow-lg">
                <Send className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-gray-500 font-bold uppercase tracking-widest bg-white/5 p-3 rounded-xl border border-white/5">
              <ShieldCheck className="w-4 h-4 text-[#00A991]" />
              {t('footer.secure')}
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[11px] font-bold uppercase tracking-widest text-gray-600">
          <p>©2025 Najashi Tour. Mekelle, Tigray, Ethiopia.</p>
          <div className="flex gap-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('footer.terms')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('footer.cookies')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;