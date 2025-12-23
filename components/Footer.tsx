
import React from 'react';
import { Facebook, Instagram, Twitter, Send, Mail, Phone, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: 'home' | 'registration' | 'itinerary' | 'logistics') => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0f1d1c] text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#00A991] rounded-full flex items-center justify-center">
                 <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/>
                 </svg>
              </div>
              <span className="text-2xl font-bold">Najashi Tour</span>
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Experience the historical importance of the First Hijra and discover the cultural treasures of the Tigray region.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#00A991] transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#00A991] transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#00A991] transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6">Resources</h3>
            <ul className="space-y-4 text-gray-400 text-left">
              <li><button onClick={() => onNavigate('home')} className="hover:text-[#00A991] transition-colors">Home</button></li>
              <li><button onClick={() => onNavigate('registration')} className="hover:text-[#00A991] transition-colors">Registration</button></li>
              <li><button onClick={() => onNavigate('itinerary')} className="hover:text-[#00A991] transition-colors">Itinerary</button></li>
              <li><button onClick={() => onNavigate('logistics')} className="hover:text-[#00A991] transition-colors">Logistics</button></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6">Explore</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-[#00A991] transition-colors">Al-Najashi Mosque</a></li>
              <li><a href="#" className="hover:text-[#00A991] transition-colors">Mekelle City</a></li>
              <li><button onClick={() => onNavigate('itinerary')} className="hover:text-[#00A991] transition-colors text-left">Events Calendar</button></li>
              <li><button onClick={() => onNavigate('itinerary')} className="hover:text-[#00A991] transition-colors text-left">Speaker Profiles</button></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Support</h3>
            <ul className="space-y-4 text-gray-400 mb-8">
              <li className="flex items-center gap-3"><Phone className="w-5 h-5 text-[#00A991]" /> +251 34 440 0000</li>
              <li className="flex items-center gap-3"><Mail className="w-5 h-5 text-[#00A991]" /> support@najashitour.com</li>
              <li className="flex items-center gap-3"><ShieldCheck className="w-5 h-5 text-[#00A991]" /> 24/7 Emergency Support</li>
            </ul>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider opacity-60">Stay Updated</h4>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00A991]"
              />
              <button className="absolute right-1 top-1 bottom-1 px-4 bg-[#00A991] rounded-md hover:bg-[#008f7a] transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>©2025 Najashi Tour. All rights reserved. Mekelle, Tigray, Ethiopia.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
