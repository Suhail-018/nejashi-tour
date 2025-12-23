
import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Star, User, BookOpen, Coffee, Award, Sparkles } from 'lucide-react';

const ItineraryPage: React.FC = () => {
  const [activeDay, setActiveDay] = useState(1);

  const days = [
    {
      id: 1,
      title: "Arrival & Welcome",
      subtitle: "Day 1: Settlement and Historical Induction",
      events: [
        { time: "10:00 AM", title: "Arrival & Shuttle Transfer", desc: "VIP pickup from Mekelle Alula Aba Nega Airport and transfer to your selected accommodation.", icon: <MapPin /> },
        { time: "02:00 PM", title: "Introductory Seminar", desc: "Welcome gathering featuring an overview of the First Hijra's significance in Islamic history.", icon: <BookOpen /> },
        { time: "06:30 PM", title: "Cultural Welcome Dinner", desc: "Authentic Tigrayan cuisine with a traditional coffee ceremony at the Grand Hill Hotel.", icon: <Coffee /> }
      ]
    },
    {
      id: 2,
      title: "Spiritual Core",
      subtitle: "Day 2: Al-Najashi Mosque Pilgrimage",
      events: [
        { time: "08:30 AM", title: "Journey to Al-Najashi", desc: "Scenic drive through the mountains toward Negash village, the home of the First Hijra.", icon: <MapPin /> },
        { time: "11:00 AM", title: "Workshop: The Justice of the King", desc: "Interactive lecture at the Mosque complex about the legacy of King Najashi.", icon: <Star /> },
        { time: "01:30 PM", title: "Communal Prayer & Dhikr", desc: "Joint prayer session followed by quiet reflection at the historical tombs of the Sahaba.", icon: <Sparkles /> },
        { time: "04:00 PM", title: "Mekelle City Tour", desc: "Exploring the local markets and the historic Emperor Yohannes IV Palace.", icon: <MapPin /> }
      ]
    },
    {
      id: 3,
      title: "Legacy & Reflection",
      subtitle: "Day 3: Scholars' Q&A and Farewell",
      events: [
        { time: "09:30 AM", title: "Scholars' Round Table", desc: "Open Q&A session with our guest speakers regarding spiritual growth and communal ties.", icon: <User /> },
        { time: "12:30 PM", title: "Farewell Luncheon", desc: "Final gathering to share reflections and receive participation certificates.", icon: <Award /> },
        { time: "04:00 PM", title: "Final Departures", desc: "Coordinated shuttle service back to Mekelle Airport for departing flights.", icon: <MapPin /> }
      ]
    }
  ];

  const speakers = [
    {
      name: "Dr. Khalid Al-Faisal",
      role: "Islamic History Specialist",
      bio: "Renowned scholar with a PhD in Ethio-Islamic relations, specializing in the Axumite period and the First Hijra.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Ustadh Bilal Habesha",
      role: "Lead Cultural Guide",
      bio: "Mekelle native and historian. Bilal has spent 15 years uncovering the oral histories of the Al-Najashi complex.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Dr. Maryam Idris",
      role: "Spiritual Wellbeing Coach",
      bio: "Focuses on the intersection of travel and spirituality, guiding attendees through mindfulness practices during the tour.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    }
  ];

  return (
    <div className="container mx-auto px-6 py-12">
      {/* Header Section */}
      <div className="text-center mb-16 animate-fadeIn">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Journey Schedule</h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
          Our carefully curated 3-day itinerary balances spiritual reflection, historical education, and cultural exploration.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Timeline Section */}
        <div className="lg:col-span-2">
          <div className="flex gap-4 mb-10 overflow-x-auto pb-2 scrollbar-hide">
            {days.map((day) => (
              <button
                key={day.id}
                onClick={() => setActiveDay(day.id)}
                className={`px-8 py-3 rounded-2xl font-bold transition-all whitespace-nowrap ${
                  activeDay === day.id 
                    ? 'bg-[#00A991] text-white shadow-lg shadow-teal-100' 
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                Day {day.id}
              </button>
            ))}
          </div>

          <div className="space-y-0 relative before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-0.5 before:bg-[#00A991]/20">
            {days[activeDay - 1].events.map((event, idx) => (
              <div key={idx} className="relative pl-14 pb-12 last:pb-0 animate-fadeIn" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-[#e0f2f1] flex items-center justify-center border-2 border-white z-10">
                  <span className="text-[#00A991] scale-75">{event.icon}</span>
                </div>
                <div className="bg-gray-50 rounded-3xl p-6 hover:bg-white hover:shadow-xl hover:shadow-gray-100 transition-all border border-transparent hover:border-teal-100">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                    <h4 className="text-xl font-bold text-gray-800">{event.title}</h4>
                    <div className="flex items-center gap-1.5 text-[#00A991] text-sm font-bold bg-[#e0f2f1] px-3 py-1 rounded-full w-fit">
                      <Clock className="w-4 h-4" />
                      {event.time}
                    </div>
                  </div>
                  <p className="text-gray-500 leading-relaxed">
                    {event.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar: Speakers & Highlights */}
        <div className="space-y-12">
          {/* Speaker Profiles */}
          <div className="bg-[#f0f9fa] rounded-[40px] p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2">
              <User className="text-[#00A991] w-6 h-6" />
              Guest Speakers
            </h3>
            <div className="space-y-8">
              {speakers.map((speaker, i) => (
                <div key={i} className="flex gap-4">
                  <img 
                    src={speaker.image} 
                    alt={speaker.name} 
                    className="w-16 h-16 rounded-2xl object-cover ring-4 ring-white"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800 leading-tight">{speaker.name}</h4>
                    <p className="text-[#00A991] text-xs font-bold mb-2">{speaker.role}</p>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                      {speaker.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Event Highlights Feature */}
          <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Star className="text-yellow-400 w-6 h-6 fill-current" />
              Event Highlights
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00A991] mt-2"></div>
                <p className="text-sm text-gray-600 font-medium">Interactive Workshops at the Tomb Site</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00A991] mt-2"></div>
                <p className="text-sm text-gray-600 font-medium">Guided History Tour of Mekelle Palace</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00A991] mt-2"></div>
                <p className="text-sm text-gray-600 font-medium">Night of Reflection & Poetry (Dhikr)</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00A991] mt-2"></div>
                <p className="text-sm text-gray-600 font-medium">Certificate Ceremony & Group Dinner</p>
              </li>
            </ul>
            <div className="mt-8">
               <img 
                  src="https://images.unsplash.com/photo-1590076214667-c0f3531682b8?auto=format&fit=crop&q=80&w=400" 
                  className="w-full h-40 object-cover rounded-3xl"
                  alt="Mosque Interior"
               />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default ItineraryPage;
