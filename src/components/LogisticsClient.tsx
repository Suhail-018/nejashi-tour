'use client';

import React from 'react';
import { Link } from '../i18n/navigation';
import { Plane, Bus, Globe, Map, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { useTranslations } from 'next-intl';
import NextImage from 'next/image';

const LogisticsClient: React.FC = () => {
  const t = useTranslations();

  const shuttleWindows = [
    { window: t('logistics.morningSlot'), time: "08:00 AM - 10:00 AM", status: t('logistics.active') },
    { window: t('logistics.afternoonSlot'), time: "01:00 PM - 03:00 PM", status: t('logistics.active') },
    { window: t('logistics.eveningSlot'), time: "05:00 PM - 07:00 PM", status: t('logistics.limited') },
  ];

  return (
    <div className="container mx-auto px-6 py-8 md:py-16 animate-fadeInUp">
      <div className="relative rounded-[40px] p-8 md:p-16 text-white mb-16 overflow-hidden shadow-2xl h-[400px] flex items-center">
        <NextImage
          src="/images/eventheader.jpg"
          alt="Logistics"
          fill
          className="object-cover object-center brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#00A991]/80 to-transparent mix-blend-multiply"></div>

        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-xl">{t('logistics.travelCoordination')}</h1>
          <p className="text-xl opacity-90 mb-10 leading-relaxed font-medium text-gray-100">
            {t('logistics.travelCoordinationDesc')}
          </p>
          <Link
            href="/registration"
            className="inline-flex bg-white text-[#00A991] px-10 py-5 rounded-2xl font-bold items-center gap-3 hover:bg-teal-50 transition-all shadow-xl active:scale-95 text-lg"
          >
            {t('logistics.updateFlightInfo')} <ArrowRight className="w-5 h-5 rtl:rotate-180" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center">
                <Bus className="text-[#00A991] w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">{t('logistics.airportPickup')}</h2>
            </div>
            <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
              <p className="text-gray-600 mb-8">
                {t('logistics.shuttleDesc')}
              </p>
              <div className="space-y-4">
                {shuttleWindows.map((slot, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-teal-100 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-[#00A991]"></div>
                      <div>
                        <h4 className="font-bold text-gray-800">{slot.window}</h4>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium mt-0.5">
                          <Clock className="w-3 h-3" /> {slot.time}
                        </div>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${slot.status === t('logistics.active') ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                      {slot.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center">
                <Map className="text-[#00A991] w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">{t('logistics.localTransport')}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-100 p-6 rounded-[32px] shadow-sm">
                <h4 className="font-bold text-gray-800 mb-2">{t('logistics.contractTaxis')}</h4>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{t('logistics.contractTaxisDesc')}</p>
              </div>
              <div className="bg-white border border-gray-100 p-6 rounded-[32px] shadow-sm">
                <h4 className="font-bold text-gray-800 mb-2">{t('logistics.tourBuses')}</h4>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{t('logistics.tourBusesDesc')}</p>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-white border border-gray-100 rounded-[40px] p-8 shadow-sm">
            <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-6">
              <Globe className="text-[#00A991] w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">{t('logistics.visaInfo')}</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">{t('logistics.visaInfoDesc')}</p>
            <a href="https://www.evisa.gov.et/" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-[#e0f2f1] text-[#00A991] rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#b2dfdb] transition-all">
              {t('logistics.e_visaPortal')} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </a>
          </div>

          <div className="bg-[#f0f9fa] rounded-[40px] p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <ShieldCheck className="text-[#00A991] w-5 h-5" />
              {t('logistics.safetyProtocols')}
            </h3>
            <ul className="space-y-4 text-xs text-gray-600 font-medium">
              <li className="flex items-start gap-3">{t('logistics.drivers')}</li>
              <li className="flex items-start gap-3">{t('logistics.gps')}</li>
              <li className="flex items-start gap-3">{t('logistics.firstAid')}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogisticsClient;
