
import React from 'react';
import { Mail, Phone, MapPin, Send, Globe, Users, Heart, Target } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#f0f9fa] to-white py-20 overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <span className="text-[#00A991] font-bold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-8 leading-tight">
              Preserving the Legacy of <span className="text-[#00A991]">Najashi</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-10">
              We are dedicated to bridging the gap between historical heritage and modern spirituality, offering travelers a profound connection to the First Hijra.
            </p>
          </div>
        </div>
        <div className="absolute right-[-10%] top-10 opacity-5 hidden lg:block">
           <svg width="600" height="600" viewBox="0 0 100 100" className="text-[#00A991] fill-current">
              <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/>
           </svg>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-10 rounded-[40px] bg-[#f8fdfd] border border-teal-50">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <Target className="w-8 h-8 text-[#00A991]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To facilitate authentic spiritual journeys that honor the history of the Sahaba and the hospitality of King Najashi.
              </p>
            </div>
            <div className="p-10 rounded-[40px] bg-[#f8fdfd] border border-teal-50">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <Heart className="w-8 h-8 text-[#00A991]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the world's leading gateway for religious and cultural tourism in the Tigray region and across Ethiopia.
              </p>
            </div>
            <div className="p-10 rounded-[40px] bg-[#f8fdfd] border border-teal-50">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <Users className="w-8 h-8 text-[#00A991]" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Community</h3>
              <p className="text-gray-600 leading-relaxed">
                Supporting local development in Negash through sustainable tourism and community-driven initiatives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive History Timeline */}
      <section className="py-24 bg-[#0f1d1c] text-white">
        <div className="container mx-auto px-6 text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The Najashi Legacy</h2>
          <p className="text-gray-400 max-w-2xl mx-auto italic">"A King in whose presence no one is wronged."</p>
        </div>
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 justify-center">
            <div className="flex-1 bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <span className="text-[#00A991] font-bold text-3xl mb-4 block">615 AD</span>
              <h4 className="text-xl font-bold mb-3">The First Hijra</h4>
              <p className="text-gray-400 text-sm leading-relaxed">The Prophet's companions migrate to Abyssinia, seeking refuge from persecution in Makkah.</p>
            </div>
            <div className="flex-1 bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <span className="text-[#00A991] font-bold text-3xl mb-4 block">1400+ Yrs</span>
              <h4 className="text-xl font-bold mb-3">Spiritual Beacon</h4>
              <p className="text-gray-400 text-sm leading-relaxed">The Al-Najashi Mosque stands as a testament to early Islamic presence in Africa.</p>
            </div>
            <div className="flex-1 bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <span className="text-[#00A991] font-bold text-3xl mb-4 block">2025</span>
              <h4 className="text-xl font-bold mb-3">Najashi Tour</h4>
              <p className="text-gray-400 text-sm leading-relaxed">Continuing the tradition of welcoming guests to the sacred land of the first migration.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section (Creative Display) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
           <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Meet the Curators</h2>
            <p className="text-gray-500">The team behind your spiritual logistics.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-12">
            {[1, 2, 3].map((member) => (
              <div key={member} className="group relative w-64">
                <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-xl">
                  <img 
                    src={`https://images.unsplash.com/photo-${1500000000000 + member}?auto=format&fit=crop&q=80&w=400`} 
                    alt="Team member" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div className="mt-6 text-center">
                  <h4 className="text-xl font-bold text-gray-800">Team Member {member}</h4>
                  <p className="text-[#00A991] text-sm font-medium">Tour Coordinator</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-[#f0f9fa]" id="contact">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-[50px] shadow-2xl overflow-hidden flex flex-col lg:flex-row">
            {/* Contact Info */}
            <div className="lg:w-2/5 bg-[#00A991] p-12 text-white relative">
              <h2 className="text-4xl font-bold mb-8">Get in Touch</h2>
              <p className="opacity-80 mb-12">Have questions about the tour? Our team is available 24/7 to assist you.</p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold">Call Us</h4>
                    <p className="opacity-80">+251 34 440 0000</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold">Email Us</h4>
                    <p className="opacity-80">support@najashitour.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold">Office</h4>
                    <p className="opacity-80">Mekelle, Tigray, Ethiopia</p>
                  </div>
                </div>
              </div>

              <div className="mt-20 flex gap-4">
                 <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                    <Globe className="w-5 h-5" />
                 </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-3/5 p-12 lg:p-20">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Name</label>
                    <input type="text" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#00A991] outline-none" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Email</label>
                    <input type="email" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#00A991] outline-none" placeholder="john@example.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Subject</label>
                  <input type="text" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#00A991] outline-none" placeholder="Tour Inquiry" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Message</label>
                  <textarea rows={4} className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#00A991] outline-none resize-none" placeholder="How can we help you?"></textarea>
                </div>
                <button className="bg-[#111] text-white w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl active:scale-95">
                  <span>Send Message</span>
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.8s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default AboutPage;
