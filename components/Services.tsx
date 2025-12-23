
import React from 'react';
import { ClipboardCheck, Hotel, PlaneTakeoff } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    { 
      title: 'Registration Portal', 
      desc: 'Secure and simple registration for all attendees, including ID and contact management.', 
      icon: <ClipboardCheck className="w-8 h-8 text-[#00A991]" />,
      iconBg: 'bg-teal-50'
    },
    { 
      title: 'Hotel Integration', 
      desc: 'Partnered with top hotels in Mekelle to offer single, double, and suite accommodations.', 
      icon: <Hotel className="w-8 h-8 text-[#00A991]" />,
      iconBg: 'bg-teal-50'
    },
    { 
      title: 'Travel Coordinator', 
      desc: 'Flight registration and coordinated airport shuttles for a seamless arrival experience.', 
      icon: <PlaneTakeoff className="w-8 h-8 text-[#00A991]" />,
      iconBg: 'bg-teal-50'
    }
  ];

  return (
    <section className="py-20 bg-[#f0f9fa]">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Core Tour Services</h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-16">The functional heart of Najashi Tour, managing every aspect of your spiritual logistics.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center group cursor-pointer">
              <div className={`w-20 h-20 ${s.iconBg} rounded-3xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform`}>
                {s.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{s.title}</h3>
              <p className="text-gray-500 max-w-xs">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
