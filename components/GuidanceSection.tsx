
import React from 'react';
import { Shirt, Footprints, HeartHandshake, ShieldAlert, CloudSun, PhoneCall } from 'lucide-react';

const GuidanceSection: React.FC = () => {
  const resources = [
    {
      title: "Packing List",
      icon: <Shirt className="w-6 h-6 text-[#00A991]" />,
      items: [
        "Modest attire (long sleeves, long pants/skirts)",
        "Light scarf for head covering (required inside mosque)",
        "Comfortable walking shoes (for Mekelle city tours)",
        "Sunscreen and a wide-brimmed hat"
      ]
    },
    {
      title: "Cultural Etiquette",
      icon: <HeartHandshake className="w-6 h-6 text-[#00A991]" />,
      items: [
        "Remove shoes before entering Al-Najashi Mosque",
        "Avoid loud conversations within the tomb areas",
        "Greeting locals with 'Selam' is highly appreciated",
        "Seek permission before photographing individuals"
      ]
    },
    {
      title: "Safety & Health",
      icon: <ShieldAlert className="w-6 h-6 text-[#00A991]" />,
      items: [
        "Mekelle Weather: Sunny days (24°C), cool nights (10°C)",
        "Emergency Contact: +251 34 440 9111",
        "Drink bottled water only (provided by tour guides)",
        "Stay with the group during evening city walks"
      ]
    }
  ];

  return (
    <section className="py-24 bg-[#f8fdfd]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Attendee Guide & Resources</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Essential information to ensure your journey is comfortable, respectful, and safe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <div key={index} className="bg-white p-8 rounded-[40px] shadow-sm border border-teal-50 hover:shadow-xl hover:shadow-teal-100 transition-all duration-300">
              <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center mb-6">
                {resource.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-6">{resource.title}</h3>
              <ul className="space-y-4">
                {resource.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00A991] mt-2 flex-shrink-0"></div>
                    <p className="text-sm text-gray-600 leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Quick Help Banner */}
        <div className="mt-12 bg-[#00A991] rounded-[32px] p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-teal-200">
          <div className="flex items-center gap-6 text-center md:text-left">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center hidden md:flex">
              <PhoneCall className="w-8 h-8 text-white" />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-1">Need Immediate Assistance?</h4>
              <p className="opacity-90">Our ground team in Mekelle is available 24/7 for all registered attendees.</p>
            </div>
          </div>
          <a 
            href="https://wa.me/251344400000" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white text-[#00A991] px-8 py-4 rounded-2xl font-bold hover:bg-teal-50 transition-colors whitespace-nowrap shadow-lg"
          >
            Contact via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default GuidanceSection;
