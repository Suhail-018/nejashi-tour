
import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsSection from './components/StatsSection';
import Destinations from './components/Destinations';
import BookingSteps from './components/BookingSteps';
import Testimonials from './components/Testimonials';
import Services from './components/Services';
import Footer from './components/Footer';
import RegistrationForm from './components/RegistrationForm';
import ItineraryPage from './components/ItineraryPage';
import GuidanceSection from './components/GuidanceSection';
import LogisticsPage from './components/LogisticsPage';
import AboutPage from './components/AboutPage';

type View = 'home' | 'registration' | 'itinerary' | 'logistics' | 'about';

const App: React.FC = () => {
  const [view, setView] = useState<View>(() => {
    const hash = window.location.hash.replace('#', '') as View;
    return ['home', 'registration', 'itinerary', 'logistics', 'about'].includes(hash) ? hash : 'home';
  });
  
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.pageYOffset / totalScroll) * 100;
      setScrollProgress(currentProgress);
    };

    const handleHashChange = () => {
      const newView = window.location.hash.replace('#', '') as View;
      setView(['home', 'registration', 'itinerary', 'logistics', 'about'].includes(newView) ? newView : 'home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHashChange);
    
    // Initial observer for reveal animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [view]);

  const navigateTo = (newView: View) => {
    window.location.hash = newView;
  };

  return (
    <div className="min-h-screen flex flex-col font-['Inter'] selection:bg-[#00A991] selection:text-white">
      {/* Global Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-[#00A991] z-[60] transition-all duration-150 ease-out" 
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar onNavigate={navigateTo} currentView={view} />
      
      <main className="flex-grow">
        {view === 'home' ? (
          <div className="animate-pageIn">
            <Hero onRegister={() => navigateTo('registration')} />
            
            <section className="reveal bg-[#f0f9fa] py-24">
              <div className="container mx-auto px-4">
                <StatsSection />
              </div>
            </section>
            
            <div className="reveal">
              <Destinations onNavigate={navigateTo} />
            </div>
            
            <div className="reveal">
              <Services />
            </div>
            
            <div className="reveal">
              <BookingSteps />
            </div>
            
            <div className="reveal">
              <GuidanceSection />
            </div>
            
            <div className="reveal">
              <Testimonials />
            </div>
          </div>
        ) : (
          <div className="animate-pageIn pt-16">
            {view === 'itinerary' && <ItineraryPage />}
            {view === 'logistics' && <LogisticsPage onRegister={() => navigateTo('registration')} />}
            {view === 'about' && <AboutPage />}
            {view === 'registration' && <RegistrationForm onCancel={() => navigateTo('home')} />}
          </div>
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <style>{`
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes pageIn {
          from { opacity: 0; filter: blur(10px); }
          to { opacity: 1; filter: blur(0); }
        }
        .animate-pageIn { animation: pageIn 0.6s ease-out forwards; }
        
        /* Custom Scrollbar */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { 
          background: #00A991; 
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover { background: #008f7a; }
      `}</style>
    </div>
  );
};

export default App;
