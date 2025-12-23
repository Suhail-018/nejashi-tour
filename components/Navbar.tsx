
import React, { useState } from 'react';
import { ChevronDown, ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (view: 'home' | 'registration' | 'itinerary' | 'logistics' | 'about') => void;
  currentView: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Registration', view: 'registration' as const, hasDropdown: true },
    { label: 'Itinerary', view: 'itinerary' as const, hasDropdown: true },
    { label: 'Logistics', view: 'logistics' as const, hasDropdown: false },
    { label: 'About Us', view: 'about' as const, hasDropdown: false },
  ];

  const handleNavigate = (view: 'home' | 'registration' | 'itinerary' | 'logistics' | 'about') => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 h-16 flex items-center">
      <div className="container mx-auto px-6 lg:px-12 flex items-center">
        
        {/* Left Side: Logo Branding */}
        <div 
          className="flex items-center gap-2 cursor-pointer flex-shrink-0 mr-12" 
          onClick={() => handleNavigate('home')}
        >
          <div className="w-8 h-8 bg-[#00A991] rounded-full flex items-center justify-center">
             <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/>
             </svg>
          </div>
          <span className="text-[19px] font-bold text-gray-800 tracking-tight whitespace-nowrap">Najashi Tour</span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-9">
          {navItems.map((item) => (
            <a 
              key={item.label}
              href={`#${item.view}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavigate(item.view);
              }}
              className={`flex items-center gap-1 text-[15px] font-medium transition-colors whitespace-nowrap ${
                currentView === item.view ? 'text-[#00A991] font-semibold' : 'text-[#555] hover:text-[#00A991]'
              }`}
            >
              {item.label}
              {item.hasDropdown && <ChevronDown className="w-4 h-4 text-gray-400" />}
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden lg:flex items-center ml-auto">
          <button 
            onClick={() => handleNavigate('registration')}
            className="bg-[#00A991] text-white px-5 py-2.5 rounded-full text-[14px] font-bold flex items-center gap-2 hover:bg-[#008f7a] transition-all shadow-sm active:scale-95 whitespace-nowrap"
          >
            <span>Register Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center ml-auto">
          <button 
            className="p-2 text-gray-600 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 right-0 bg-white border-b border-gray-100 py-6 px-8 shadow-2xl animate-menuFadeIn">
          <div className="flex flex-col gap-6">
            <button 
              onClick={() => handleNavigate('home')}
              className={`text-left text-lg font-medium py-2 border-b border-gray-50 ${currentView === 'home' ? 'text-[#00A991]' : 'text-gray-600'}`}
            >
              Home
            </button>
            {navItems.map((item) => (
              <button 
                key={item.label}
                onClick={() => handleNavigate(item.view)}
                className={`text-left text-lg font-medium py-2 border-b border-gray-50 ${currentView === item.view ? 'text-[#00A991]' : 'text-gray-600'}`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => handleNavigate('registration')}
              className="bg-[#00A991] text-white w-full py-4 rounded-full font-bold flex items-center justify-center gap-2 mt-4 shadow-lg active:scale-95 transition-transform"
            >
              Register Now <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes menuFadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-menuFadeIn { animation: menuFadeIn 0.2s ease-out forwards; }
      `}</style>
    </nav>
  );
};

export default Navbar;
