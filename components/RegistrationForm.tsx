
import React, { useState } from 'react';
import { User, Phone, Hotel, Plane, ChevronRight, ChevronLeft, CheckCircle, Bed, Users, Download, Calendar as CalendarIcon, FileText, QrCode, MapPin, Sparkles } from 'lucide-react';

interface RegistrationFormProps {
  onCancel: () => void;
}

type Step = 1 | 2 | 3 | 4;

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onCancel }) => {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState({
    fullName: '',
    whatsapp: '',
    emergencyContact: '',
    roomType: 'single',
    roommateName: '',
    flightNumber: '',
    arrivalTime: '',
  });

  const [passId] = useState(`NT-25-${Math.floor(1000 + Math.random() * 9000)}`);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRoomSelect = (type: string) => {
    setFormData(prev => ({ ...prev, roomType: type }));
  };

  const nextStep = () => {
    setStep(prev => (prev < 4 ? (prev + 1) as Step : prev));
  };
  const prevStep = () => setStep(prev => (prev > 1 ? (prev - 1) as Step : prev));

  const progressPercentage = ((step - 1) / 3) * 100;

  return (
    <div className="container mx-auto px-4 md:px-6 max-w-6xl py-6 md:py-12">
      {/* Progress Bar Header */}
      {step < 4 && (
        <div className="mb-8 md:mb-12 max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight">Registration</h2>
            <div className="bg-teal-50 px-3 py-1 rounded-full">
              <span className="text-[10px] md:text-xs font-bold text-[#00A991] uppercase tracking-widest">Step {step} of 3</span>
            </div>
          </div>
          <div className="h-1.5 md:h-2 w-full bg-gray-100 rounded-full overflow-hidden shadow-inner">
            <div 
              className="h-full bg-[#00A991] transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1)" 
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      )}

      <div className={`transition-all duration-700 ${step === 4 ? 'w-full' : 'max-w-2xl mx-auto'}`}>
        {step < 4 ? (
          <div className="bg-white rounded-[32px] md:rounded-[48px] shadow-2xl p-6 md:p-14 min-h-[400px] md:min-h-[450px] flex flex-col justify-between overflow-hidden border border-gray-50 relative">
            {step === 1 && (
              <div className="animate-slideIn">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 md:mb-8 flex items-center gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-teal-50 rounded-xl flex items-center justify-center">
                    <User className="text-[#00A991] w-4 h-4 md:w-5 md:h-5" /> 
                  </div>
                  Your Identity
                </h3>
                <div className="grid grid-cols-1 gap-6 md:gap-8">
                  <div className="group">
                    <label className="block text-[10px] font-bold text-gray-400 mb-1.5 md:mb-2 uppercase tracking-widest">Full Name</label>
                    <input 
                      type="text" 
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Trump" 
                      className="w-full bg-gray-50 border-2 border-transparent rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 focus:outline-none focus:border-[#00A991] focus:bg-white transition-all text-base md:text-lg font-medium"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-[10px] font-bold text-gray-400 mb-1.5 md:mb-2 uppercase tracking-widest">WhatsApp Number</label>
                    <div className="relative">
                      <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4 md:w-5 md:h-5" />
                      <input 
                        type="tel" 
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleChange}
                        placeholder="+251 ..." 
                        className="w-full bg-gray-50 border-2 border-transparent rounded-xl md:rounded-2xl pl-12 md:pl-16 pr-5 md:pr-6 py-3 md:py-4 focus:outline-none focus:border-[#00A991] focus:bg-white transition-all text-base md:text-lg font-medium"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-slideIn">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 md:mb-8 flex items-center gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-teal-50 rounded-xl flex items-center justify-center">
                    <Hotel className="text-[#00A991] w-4 h-4 md:w-5 md:h-5" /> 
                  </div>
                  Accommodation
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                  <div 
                    onClick={() => handleRoomSelect('single')}
                    className={`p-6 md:p-8 rounded-2xl md:rounded-[32px] border-2 cursor-pointer transition-all duration-300 transform active:scale-95 ${formData.roomType === 'single' ? 'border-[#00A991] bg-teal-50/30 ring-4 ring-teal-50' : 'border-gray-100 bg-gray-50'}`}
                  >
                    <Bed className={`w-8 h-8 md:w-10 md:h-10 mb-4 md:mb-6 ${formData.roomType === 'single' ? 'text-[#00A991]' : 'text-gray-300'}`} />
                    <h4 className="font-bold text-lg md:text-xl text-gray-800">Single Room</h4>
                    <p className="text-xs md:text-sm text-gray-500 mt-1">Private oasis for focused reflection.</p>
                  </div>
                  <div 
                    onClick={() => handleRoomSelect('double')}
                    className={`p-6 md:p-8 rounded-2xl md:rounded-[32px] border-2 cursor-pointer transition-all duration-300 transform active:scale-95 ${formData.roomType === 'double' ? 'border-[#00A991] bg-teal-50/30 ring-4 ring-teal-50' : 'border-gray-100 bg-gray-50'}`}
                  >
                    <Users className={`w-8 h-8 md:w-10 md:h-10 mb-4 md:mb-6 ${formData.roomType === 'double' ? 'text-[#00A991]' : 'text-gray-300'}`} />
                    <h4 className="font-bold text-lg md:text-xl text-gray-800">Shared Room</h4>
                    <p className="text-xs md:text-sm text-gray-500 mt-1">Experience the tour with a companion.</p>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-slideIn">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 md:mb-8 flex items-center gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-teal-50 rounded-xl flex items-center justify-center">
                    <Plane className="text-[#00A991] w-4 h-4 md:w-5 md:h-5" /> 
                  </div>
                  Logistics Link
                </h3>
                <div className="space-y-6 md:space-y-8">
                  <div className="group">
                    <label className="block text-[10px] font-bold text-gray-400 mb-1.5 md:mb-2 uppercase tracking-widest">Flight Number</label>
                    <input 
                      type="text" 
                      name="flightNumber"
                      value={formData.flightNumber}
                      onChange={handleChange}
                      placeholder="e.g. ET288" 
                      className="w-full bg-gray-50 border-2 border-transparent rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 focus:outline-none focus:border-[#00A991] focus:bg-white transition-all text-base md:text-lg font-medium uppercase"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-[10px] font-bold text-gray-400 mb-1.5 md:mb-2 uppercase tracking-widest">Arrival Date & Time</label>
                    <input 
                      type="datetime-local" 
                      name="arrivalTime"
                      value={formData.arrivalTime}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border-2 border-transparent rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 focus:outline-none focus:border-[#00A991] focus:bg-white transition-all text-base md:text-lg font-medium"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between items-center mt-8 md:mt-12 pt-6 md:pt-10 border-t border-gray-100">
              <button 
                onClick={step === 1 ? onCancel : prevStep}
                className="text-gray-400 font-bold text-sm md:text-base flex items-center gap-1.5 md:gap-3 hover:text-gray-800 transition-all"
              >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" /> 
                {step === 1 ? 'Cancel' : 'Back'}
              </button>
              <button 
                onClick={nextStep}
                disabled={step === 1 && !formData.fullName}
                className={`bg-[#00A991] text-white px-5 py-2.5 md:px-10 md:py-4 rounded-xl md:rounded-2xl font-extrabold text-sm md:text-base flex items-center gap-2 md:gap-3 transition-all ${step === 1 && !formData.fullName ? 'opacity-40 grayscale cursor-not-allowed' : 'hover:bg-[#008f7a] active:scale-95'}`}
              >
                {step === 3 ? 'Confirm Registration' : 'Continue Journey'} 
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
              </button>
            </div>
          </div>
        ) : (
          /* Step 4: Success Page - Refined for perfect mobile fit */
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 items-center lg:items-start animate-fadeIn max-w-full mx-auto">
            
            {/* Left Content Column */}
            <div className="w-full lg:w-[42%] text-center lg:text-left">
              <div className="mb-8">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-[#e6f7f4] rounded-full flex items-center justify-center mb-6 md:mb-8 mx-auto lg:mx-0">
                  <CheckCircle className="text-[#00A991] w-7 h-7 md:w-8 md:h-8" />
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-[#1a2b29] mb-4 md:mb-6">You're All Set!</h2>
                <p className="text-[#6b7280] text-base md:text-lg leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
                  Welcome to the journey, <span className="font-bold text-gray-800">{formData.fullName || "trump"}</span>! Your spiritual path is now coordinated.
                </p>

                <div className="flex flex-col gap-3 md:gap-4 max-w-xs mx-auto lg:mx-0">
                  <button className="w-full bg-[#111111] text-white py-3.5 md:py-4 rounded-2xl font-bold flex items-center justify-center gap-2 md:gap-3 hover:bg-black transition-all shadow-lg active:scale-95 text-sm md:text-base">
                    <Download className="w-5 h-5 md:w-6 md:h-6" /> Download Pass
                  </button>
                  <button onClick={onCancel} className="w-full bg-[#f3f4f6] text-[#4b5563] py-3.5 md:py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all active:scale-95 text-sm md:text-base">
                    Return to Home
                  </button>
                </div>
              </div>

              {/* Next Steps Panel - Optimized for Mobile Spacing */}
              <div className="bg-[#f0fdfa] border border-[#e0f2f1] rounded-2xl md:rounded-3xl p-6 md:p-8 max-w-sm mx-auto lg:mx-0 text-left">
                <h4 className="flex items-center gap-2 text-[#00A991] font-black text-xs md:text-sm uppercase tracking-widest mb-4 md:mb-6">
                  <FileText className="w-4 h-4" /> Next Steps
                </h4>
                <ul className="space-y-3 md:space-y-4 text-xs md:text-sm text-[#374151] font-medium">
                  <li className="flex gap-3">
                    <span className="text-gray-400 mt-1 flex-shrink-0">•</span>
                    <span>Watch for a WhatsApp message</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-gray-400 mt-1 flex-shrink-0">•</span>
                    <span>Check your email for the guide</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-gray-400 mt-1 flex-shrink-0">•</span>
                    <span>Prepare your modest attire</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Ticket Column - Proportional Ticket Wrapper */}
            <div className="w-full lg:w-[58%] mt-4 lg:mt-0 px-2 sm:px-0">
              <div className="bg-white rounded-[24px] md:rounded-[40px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.12)] overflow-hidden border border-gray-100 w-full max-w-xl mx-auto">
                {/* Ticket Header */}
                <div className="bg-[#00A991] p-6 md:p-10 text-white flex justify-between items-center relative overflow-hidden">
                  <div className="flex items-center gap-3 md:gap-5 relative z-10">
                    <div className="w-10 h-10 md:w-14 md:h-14 bg-white rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                      <svg viewBox="0 0 24 24" className="w-6 h-6 md:w-10 md:h-10 text-[#00A991] fill-current">
                        <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-extrabold text-lg md:text-2xl tracking-tight leading-none mb-0.5 md:mb-1">NAJASHI TOUR</h4>
                      <p className="text-[7px] md:text-[10px] opacity-80 font-bold uppercase tracking-[0.15em] md:tracking-[0.2em]">OFFICIAL REGISTRATION PASS 2025</p>
                    </div>
                  </div>
                  <div className="text-right relative z-10 flex-shrink-0">
                    <span className="text-[7px] md:text-[9px] block opacity-70 font-bold uppercase tracking-widest mb-0.5 md:mb-1">PASS ID</span>
                    <span className="text-sm md:text-lg font-mono font-bold tracking-wider">{passId}</span>
                  </div>
                  <div className="absolute -bottom-1 left-0 right-0 h-4 bg-white/10 blur-xl"></div>
                </div>

                {/* Ticket Body - Multi-column grid optimized for mobile */}
                <div className="p-6 md:p-12 bg-white">
                  <div className="grid grid-cols-2 gap-y-6 md:gap-y-12 gap-x-4 md:gap-x-8 mb-8 md:mb-12">
                    {/* Traveler Name */}
                    <div className="space-y-1 md:space-y-2">
                      <label className="text-[8px] md:text-[10px] font-black text-[#9ca3af] uppercase tracking-[0.1em] md:tracking-[0.15em] block">TRAVELER NAME</label>
                      <p className="text-base md:text-2xl font-bold text-[#1f2937] truncate leading-tight">{formData.fullName || "trump"}</p>
                    </div>

                    {/* Flight Data */}
                    <div className="space-y-1 md:space-y-2">
                      <label className="text-[8px] md:text-[10px] font-black text-[#9ca3af] uppercase tracking-[0.1em] md:tracking-[0.15em] block">FLIGHT DATA</label>
                      <div className="flex items-center gap-1.5 md:gap-2 text-[#00A991] font-bold text-sm md:text-lg uppercase">
                        <Plane className="w-3.5 h-3.5 md:w-5 md:h-5" /> {formData.flightNumber || "et288"}
                      </div>
                    </div>

                    {/* Contact Method */}
                    <div className="space-y-1 md:space-y-2">
                      <label className="text-[8px] md:text-[10px] font-black text-[#9ca3af] uppercase tracking-[0.1em] md:tracking-[0.15em] block">CONTACT METHOD</label>
                      <div className="flex items-center gap-1.5 md:gap-2 text-[#1f2937] font-bold text-sm md:text-lg truncate">
                        <Phone className="w-3.5 h-3.5 md:w-5 md:h-5 text-[#00A991] flex-shrink-0" /> {formData.whatsapp || "261911745655"}
                      </div>
                    </div>

                    {/* ETA Mekelle */}
                    <div className="space-y-1 md:space-y-2">
                      <label className="text-[8px] md:text-[10px] font-black text-[#9ca3af] uppercase tracking-[0.1em] md:tracking-[0.15em] block">ETA MEKELLE</label>
                      <div className="flex items-start gap-1.5 md:gap-2 text-[#1f2937] font-bold text-xs md:text-base leading-tight">
                        <CalendarIcon className="w-3.5 h-3.5 md:w-5 md:h-5 text-[#00A991] flex-shrink-0 mt-0.5" /> 
                        <div>
                          {formData.arrivalTime ? (
                            <>
                              <div>{new Date(formData.arrivalTime).toLocaleDateString()}</div>
                              <div className="text-[9px] md:text-sm opacity-60 font-medium">{new Date(formData.arrivalTime).toLocaleTimeString()}</div>
                            </>
                          ) : (
                            <>
                              <div>12/23/2025</div>
                              <div className="text-[9px] md:text-sm opacity-60 font-medium">4:07:00 AM</div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Allocation and QR Section - Stacked on smaller mobile screens */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-12 items-end">
                    {/* Stay Allocation */}
                    <div className="space-y-2 md:space-y-3">
                      <label className="text-[8px] md:text-[10px] font-black text-[#9ca3af] uppercase tracking-[0.1em] md:tracking-[0.15em] block">STAY ALLOCATION</label>
                      <div className="flex items-center gap-3 md:gap-4 bg-[#f9fafb] p-3 md:p-5 rounded-2xl md:rounded-3xl border border-gray-50">
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg md:rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                          <Bed className="w-4 h-4 md:w-6 md:h-6 text-[#00A991]" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-black text-sm md:text-base text-[#1f2937] leading-none mb-0.5 md:mb-1 capitalize truncate">{formData.roomType} Room</p>
                          <p className="text-[8px] md:text-[10px] text-[#6b7280] font-bold truncate">Mekelle Partner Hotel</p>
                        </div>
                      </div>
                    </div>

                    {/* QR and Pickup */}
                    <div className="flex items-center gap-4 md:gap-6 justify-between sm:justify-end">
                      <div className="bg-[#f3f4f6] p-2 md:p-4 rounded-2xl flex-shrink-0">
                        <QrCode className="w-10 h-10 md:w-16 md:h-16 text-[#111827]" />
                      </div>
                      <div className="text-left max-w-[100px] md:max-w-[120px]">
                        <div className="flex items-center gap-1 text-[#00A991] font-black text-[8px] md:text-[10px] uppercase tracking-wider mb-1 md:mb-2">
                          <MapPin className="w-2.5 h-2.5 md:w-3.5 md:h-3.5" /> PICKUP READY
                        </div>
                        <p className="text-[7px] md:text-[8px] text-[#9ca3af] font-bold leading-tight uppercase tracking-tight">
                          Show this code to our shuttle team at Alula Aba Nega terminal.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ticket Footer */}
                <div className="px-6 md:px-12 py-6 md:py-8 bg-[#f9fafb] border-t border-gray-100 flex justify-between items-center gap-4">
                  <p className="text-[7px] md:text-[10px] italic text-[#9ca3af] font-bold leading-tight">
                    "A journey of spiritual legacy begins with hospitality."
                  </p>
                  <p className="text-[8px] md:text-[10px] font-black text-[#00A991] uppercase tracking-widest flex-shrink-0">
                    WWW.NAJASHITOUR.COM
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.6s ease-out forwards; }
        .animate-slideIn { animation: slideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(10px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default RegistrationForm;
