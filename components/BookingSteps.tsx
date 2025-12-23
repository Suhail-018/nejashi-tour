
import React from 'react';

const BookingSteps: React.FC = () => {
  const steps = [
    { id: '01', title: 'Register Info', desc: 'Submit your personal and passport details for the tour.' },
    { id: '02', title: 'Select Stay', desc: 'Choose your preferred hotel and room type in Mekelle.' },
    { id: '03', title: 'Logistics Link', desc: 'Provide flight details for airport shuttle scheduling.' },
    { id: '04', title: 'Final Confirmation', desc: 'Receive your digital event pass and attendee guide.' },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">How to Join the Journey?</h2>
        <p className="text-gray-500 mb-20">Follow these simple steps to secure your place in the Al-Najashi spiritual tour.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-[2px] border-t-2 border-dashed border-[#00A991]/30 -z-0"></div>
          
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center relative z-10">
              <div className="w-24 h-24 bg-white border-2 border-[#00A991] rounded-full flex items-center justify-center mb-8 shadow-lg">
                <span className="text-2xl font-bold text-[#00A991]">{step.id}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
              <p className="text-sm text-gray-500 max-w-[200px]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="absolute top-20 left-20 opacity-20">
        <div className="w-12 h-12 border-4 border-[#00A991] rounded-lg rotate-12"></div>
      </div>
      <div className="absolute bottom-20 right-20 opacity-20">
        <div className="w-16 h-16 bg-[#00A991] rounded-full"></div>
      </div>
    </section>
  );
};

export default BookingSteps;
