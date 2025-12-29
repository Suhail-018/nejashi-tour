'use client';

import { SmoothScroll } from '../components/SmoothScroll';
import { PhoneCall } from 'lucide-react';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      {children}
      <a 
        href="https://wa.me/251344400000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 group flex items-center gap-2"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-bold text-sm">Chat with Us</span>
        <PhoneCall className="w-6 h-6" />
      </a>
    </SmoothScroll>
  );
}