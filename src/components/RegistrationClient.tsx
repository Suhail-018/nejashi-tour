'use client';

import React, { useState, useEffect, useTransition } from 'react';
import { useFormState } from 'react-dom';
import { useRouter } from '../i18n/navigation';
import { registerUser } from '@/actions/register';
import { updateTicketUrl } from '@/actions/update-ticket';
import { jsPDF } from 'jspdf';
import { 
  User, Phone, Hotel, Plane, ChevronRight, ChevronLeft, 
  CheckCircle, Bed, Users, Download, Calendar as CalendarIcon, 
  FileText, QrCode, MapPin, CreditCard, ShieldCheck, Loader2, 
  Utensils, ChefHat, Bus, Car, Home, Building2, Coffee,
  Mail, Globe, Flag, Clock
} from 'lucide-react';
import { useTranslations } from 'next-intl';

type Step = 1 | 2 | 3 | 4 | 5;

const COUNTRIES = [
  { name: 'Ethiopia', code: 'ET', dialCode: '+251', flag: '🇪🇹' },
  { name: 'Saudi Arabia', code: 'SA', dialCode: '+966', flag: '🇸🇦' },
  { name: 'United Arab Emirates', code: 'AE', dialCode: '+971', flag: '🇦🇪' },
  { name: 'United Kingdom', code: 'GB', dialCode: '+44', flag: '🇬🇧' },
  { name: 'United States', code: 'US', dialCode: '+1', flag: '🇺🇸' },
  { name: 'Canada', code: 'CA', dialCode: '+1', flag: '🇨🇦' },
  { name: 'Turkey', code: 'TR', dialCode: '+90', flag: '🇹🇷' },
  { name: 'Egypt', code: 'EG', dialCode: '+20', flag: '🇪🇬' },
  { name: 'Kenya', code: 'KE', dialCode: '+254', flag: '🇰🇪' },
  { name: 'Djibouti', code: 'DJ', dialCode: '+253', flag: '🇩🇯' },
  { name: 'Sudan', code: 'SD', dialCode: '+249', flag: '🇸🇩' },
];

/**
 * Custom Styled Date Input Component
 * Mimics the shadcn DatePicker functionality while staying within the project's styling.
 */
const CustomDateInput: React.FC<{
  label: string;
  name: string;
  value: string;
  onChange: (e: any) => void;
  error?: string;
  type?: 'date' | 'datetime-local' | 'text';
  icon: React.ReactNode;
  min?: string;
  placeholder?: string;
  maxLength?: number;
  autoComplete?: string;
}> = ({ label, name, value, onChange, error, type = 'date', icon, min, placeholder, maxLength, autoComplete }) => {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">{label}</label>
      <div className="relative group">
        <div className="absolute start-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#00A991] transition-colors">
          {icon}
        </div>
        <input 
          type={type} 
          name={name} 
          value={value} 
          onChange={onChange} 
          min={min}
          placeholder={placeholder}
          maxLength={maxLength}
          autoComplete={autoComplete}
          className={`w-full bg-gray-50 border-2 ${error ? 'border-red-300' : 'border-transparent'} rounded-xl ps-14 pe-5 py-4 focus:outline-none focus:border-[#00A991] transition-all text-lg font-medium appearance-none`}
        />
      </div>
      {error && <p className="text-red-500 text-xs font-bold mt-1 animate-fadeIn">{error}</p>}
    </div>
  );
};

const RegistrationClient: React.FC = () => {
  const router = useRouter();
  const t = useTranslations();
  const onCancel = () => router.push('/');

  const [step, setStep] = useState<Step>(1);
  const [isPending, startTransition] = useTransition();
  
  // Server Action state
  const [state, formAction] = useFormState(registerUser, null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    countryCode: '+251',
    gender: '',
    dateOfBirth: '',
    nationality: '',
    residenceCountry: '',
    roomPreference: 'double', 
    mealPlan: 'standard',
    transportType: 'shuttle',
    flightNumber: '',
    arrivalDate: '',
    packageType: 'Standard',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [passId, setPassId] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [ticketUrl, setTicketUrl] = useState('');

  // Generate PDF Blob (reusable)
  const generatePdfBlob = (reg: any, currentPassId: string) => {
    const doc = new jsPDF();
    doc.setFillColor(0, 169, 145);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('AL-NAJASHI TOUR PASS', 105, 25, { align: 'center' });
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(12);
    let y = 60;
    const addLine = (label: string, value: any) => {
      doc.setFont('helvetica', 'bold');
      doc.text(`${label}:`, 20, y);
      doc.setFont('helvetica', 'normal');
      doc.text(String(value || 'N/A'), 70, y);
      y += 12;
    };
    addLine('Pass ID', currentPassId);
    addLine('Traveler', reg.fullName);
    addLine('Email', reg.email);
    addLine('Nationality', reg.nationality);
    addLine('Residence', reg.residenceCountry);
    addLine('Package', reg.packageType);
    addLine('Room', reg.roomPreference);
    addLine('Meal Plan', reg.mealPlan);
    addLine('Flight', reg.flightNumber || 'TBD');
    doc.setDrawColor(200, 200, 200);
    doc.line(20, y + 10, 190, y + 10);
    doc.setFontSize(10);
    doc.setTextColor(150, 150, 150);
    doc.text('This is your official travel document. Please present this at pickup.', 105, y + 25, { align: 'center' });
    doc.text('www.najashitour.com', 105, y + 32, { align: 'center' });
    
    return { blob: doc.output('blob'), doc };
  };

  // Auto-upload effect
  useEffect(() => {
    const autoUpload = async () => {
      if (state?.success && state.registration && !ticketUrl && !isUploading && step === 5) {
        // Ensure passId is generated
        const currentPassId = passId || `NT-25-${Math.floor(1000 + Math.random() * 9000)}`;
        if (!passId) setPassId(currentPassId);

        setIsUploading(true);
        try {
          const reg = state.registration;
          const { blob } = generatePdfBlob(reg, currentPassId);
          const filename = `Najashi-Pass-${reg.fullName.replace(/\s+/g, '-')}.pdf`;
          
          const formData = new FormData();
          formData.append('file', blob, filename);
          
          const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData,
          });
          
          if (response.ok) {
            const data = await response.json();
            setTicketUrl(data.url);
            if (reg.id) {
              await updateTicketUrl(reg.id, data.url);
            }
          }
        } catch (error) {
          console.error('Auto-upload failed:', error);
        } finally {
          setIsUploading(false);
        }
      }
    };
    
    autoUpload();
  }, [state, step, ticketUrl, isUploading, passId]);

  useEffect(() => {
    setPassId(`NT-25-${Math.floor(1000 + Math.random() * 9000)}`);
    if (state?.success) {
      setStep(5);
    }
  }, [state]);

  const isEmailValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPhoneValid = (phone: string) => /^\d{7,15}$/.test(phone.replace(/\s/g, ''));
  const isDateValid = (date: string) => {
    if (!date) return true;
    // Check for YYYY-MM-DD (standard date input) or ISO string
    const d = new Date(date);
    if (!isNaN(d.getTime())) return true;
    
    // Check for DD/MM/YYYY (masked input)
    const parts = date.split('/');
    if (parts.length === 3) {
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10);
      const year = parseInt(parts[2], 10);
      const dateObj = new Date(year, month - 1, day);
      return dateObj.getFullYear() === year && dateObj.getMonth() === month - 1 && dateObj.getDate() === day;
    }
    return false;
  };

  const validateField = (name: string, value: string) => {
    let error = '';
    if (name === 'email') {
      // Email is now optional
      if (value && !isEmailValid(value)) error = 'Invalid email format';
    } else if (name === 'phone') {
      if (!value) error = 'Phone number is required';
      else if (!isPhoneValid(value)) error = 'Invalid phone number';
    } else if (name === 'dateOfBirth') {
      // Optional, but if provided must be valid
      if (value && !isDateValid(value)) error = 'Invalid date (DD/MM/YYYY)';
    } else if (name === 'arrivalDate') {
      if (value && !isDateValid(value)) error = 'Invalid arrival date/time';
    }
    setFieldErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleDateMask = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { value } = e.target;
    const numericValue = value.replace(/\D/g, '');
    
    // If user is deleting (length decreased), don't add slash back
    if (value.length < formData.dateOfBirth.length) {
      setFormData(prev => ({ ...prev, dateOfBirth: value }));
      validateField('dateOfBirth', value);
      return;
    }

    if (numericValue.length <= 2) {
      value = numericValue;
      if (numericValue.length === 2) value += '/';
    } else if (numericValue.length <= 4) {
      value = `${numericValue.slice(0, 2)}/${numericValue.slice(2)}`;
      if (numericValue.length === 4) value += '/';
    } else {
      value = `${numericValue.slice(0, 2)}/${numericValue.slice(2, 4)}/${numericValue.slice(4, 8)}`;
    }
    
    setFormData(prev => ({ ...prev, dateOfBirth: value }));
    validateField('dateOfBirth', value);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const nextStep = () => {
    // Final check before moving
    const currentStepErrors = Object.keys(fieldErrors).filter(key => {
      if (step === 1) return ['email', 'phone'].includes(key);
      if (step === 2) return ['dateOfBirth'].includes(key);
      if (step === 4) return ['arrivalDate'].includes(key);
      return false;
    });

    if (currentStepErrors.some(k => !!fieldErrors[k])) return;
    setStep(prev => (prev < 4 ? (prev + 1) as Step : prev));
  };

  const prevStep = () => setStep(prev => (prev > 1 ? (prev - 1) as Step : prev));

  const isStepValid = () => {
    const errors = Object.values(fieldErrors).some(err => !!err);
    if (errors) return false;

    switch(step) {
      case 1: 
        // Email is optional, so we check if it's valid ONLY if it has a value
        return formData.fullName && (!formData.email || isEmailValid(formData.email)) && isPhoneValid(formData.phone);
      case 2: 
        // Date of Birth is optional
        return formData.gender && formData.nationality && formData.residenceCountry && (!formData.dateOfBirth || isDateValid(formData.dateOfBirth));
      case 4:
        return !fieldErrors.arrivalDate;
      default: return true;
    }
  }

  const handleFormAction = (formData: FormData) => {
    startTransition(() => {
      formAction(formData);
    });
  };

  const handleDownload = async () => {
    if (!state?.registration) return;
    
    // If already uploaded, just open it? Or download local copy?
    // Let's download local copy for user convenience
    const reg = state.registration;
    const { doc } = generatePdfBlob(reg, passId);
    const filename = `Najashi-Pass-${reg.fullName.replace(/\s+/g, '-')}.pdf`;
    doc.save(filename);
  };

  const progressPercentage = ((step - 1) / 3) * 100;

  return (
    <div className="container mx-auto px-4 md:px-6 max-w-6xl py-6 md:py-12 font-sans">
      {step < 5 && (
        <div className="mb-8 md:mb-12 max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight">{t('registration.title')}</h2>
            <div className="bg-teal-50 px-3 py-1 rounded-full">
              <span className="text-[10px] md:text-xs font-bold text-[#00A991] uppercase tracking-widest">STEP {step} OF 4</span>
            </div>
          </div>
          <div className="h-1.5 md:h-2 w-full bg-gray-100 rounded-full overflow-hidden shadow-inner">
            <div className="h-full bg-[#00A991] transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1)" style={{ width: `${progressPercentage}%` }} />
          </div>
        </div>
      )}

      <form action={handleFormAction} className={`transition-all duration-700 ${step === 5 ? 'w-full' : 'max-w-2xl mx-auto'}`}>
        {Object.entries(formData).map(([key, value]) => (
          <input key={key} type="hidden" name={key} value={value} />
        ))}

        {step < 5 ? (
          <div className="bg-white rounded-[32px] md:rounded-[48px] shadow-2xl p-6 md:p-14 min-h-[480px] flex flex-col justify-between overflow-hidden border border-gray-50 relative">
            {state && !state.success && state.message && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl relative mb-6 animate-slideIn" role="alert">
                <strong className="font-bold">Database Error: </strong><span className="block sm:inline">{state.message}</span>
              </div>
            )}

            {step === 1 && (
              <div className="animate-slideIn space-y-8">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 flex items-center gap-3"><div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center"><User className="text-[#00A991] w-5 h-5" /></div>{t('registration.identity')}</h3>
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">{t('registration.fullName')}</label>
                    <div className="relative group">
                      <User className="absolute start-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#00A991] transition-colors w-5 h-5" />
                      <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} autoComplete="name" placeholder="e.g. John Doe" className="w-full bg-gray-50 border-2 border-transparent rounded-xl ps-14 pe-5 py-4 focus:outline-none focus:border-[#00A991] transition-all text-lg font-medium"/>
                    </div>
                    {state?.errors?.fullName && <p className="text-red-500 text-xs mt-1">{state.errors.fullName[0]}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Email Address <span className="text-gray-300 font-normal lowercase">(optional)</span></label>
                    <div className="relative group">
                      <Mail className="absolute start-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#00A991] transition-colors w-5 h-5" />
                      <input type="email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" placeholder="e.g. you@example.com" className={`w-full bg-gray-50 border-2 ${fieldErrors.email ? 'border-red-300' : 'border-transparent'} rounded-xl ps-14 pe-5 py-4 focus:outline-none focus:border-[#00A991] transition-all text-lg font-medium`}/>
                    </div>
                    {fieldErrors.email && <p className="text-red-500 text-xs font-bold mt-1 animate-fadeIn">{fieldErrors.email}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Phone Number</label>
                    <div className="flex gap-2">
                      <div className="relative w-32 shrink-0 group">
                        <select name="countryCode" value={formData.countryCode} onChange={handleChange} autoComplete="tel-country-code" className="w-full bg-gray-50 border-2 border-transparent rounded-xl px-3 py-4 focus:outline-none focus:border-[#00A991] transition-all text-lg font-medium appearance-none cursor-pointer">
                          {COUNTRIES.map(c => (
                            <option key={c.code} value={c.dialCode}>{c.flag} {c.dialCode}</option>
                          ))}
                        </select>
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none group-focus-within:text-[#00A991] transition-colors"><ChevronLeft className="w-4 h-4 text-gray-400 -rotate-90" /></div>
                      </div>
                      <div className="relative flex-1 group">
                        <Phone className="absolute start-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#00A991] transition-colors w-5 h-5" />
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} autoComplete="tel" placeholder="911 234 567" className={`w-full bg-gray-50 border-2 ${fieldErrors.phone ? 'border-red-300' : 'border-transparent'} rounded-xl ps-14 pe-5 py-4 focus:outline-none focus:border-[#00A991] transition-all text-lg font-medium`}/>
                      </div>
                    </div>
                    {fieldErrors.phone && <p className="text-red-500 text-xs font-bold mt-1 animate-fadeIn">{fieldErrors.phone}</p>}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-slideIn space-y-8">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 flex items-center gap-3"><div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center"><Users className="text-[#00A991] w-5 h-5" /></div>Demographics</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Gender</label>
                    <div className="grid grid-cols-2 gap-3">
                      <div onClick={() => setFormData({...formData, gender: 'MALE'})} className={`cursor-pointer rounded-xl border-2 py-3 px-4 flex items-center justify-center gap-2 transition-all ${formData.gender === 'MALE' ? 'border-[#00A991] bg-teal-50 text-[#00A991]' : 'border-transparent bg-gray-50 text-gray-500 hover:bg-gray-100'}`}>
                        <span className="font-bold">Male</span>
                      </div>
                      <div onClick={() => setFormData({...formData, gender: 'FEMALE'})} className={`cursor-pointer rounded-xl border-2 py-3 px-4 flex items-center justify-center gap-2 transition-all ${formData.gender === 'FEMALE' ? 'border-[#00A991] bg-teal-50 text-[#00A991]' : 'border-transparent bg-gray-50 text-gray-500 hover:bg-gray-100'}`}>
                        <span className="font-bold">Female</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <CustomDateInput 
                      label="Date of Birth"
                      name="dateOfBirth"
                      type="text"
                      value={formData.dateOfBirth}
                      onChange={handleDateMask}
                      placeholder="DD/MM/YYYY"
                      maxLength={10}
                      error={fieldErrors.dateOfBirth}
                      icon={<CalendarIcon className="w-5 h-5" />}
                      // @ts-ignore
                      autoComplete="bday"
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Nationality</label>
                    <div className="relative group">
                      <Flag className="absolute start-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#00A991] transition-colors w-5 h-5" />
                      <input type="text" name="nationality" value={formData.nationality} onChange={handleChange} autoComplete="country-name" placeholder="e.g. Ethiopian" className="w-full bg-gray-50 border-2 border-transparent rounded-xl ps-14 pe-5 py-4 focus:outline-none focus:border-[#00A991] transition-all text-lg font-medium"/>
                    </div>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Country of Residence</label>
                    <div className="relative group">
                      <Globe className="absolute start-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#00A991] transition-colors w-5 h-5" />
                      <input type="text" name="residenceCountry" value={formData.residenceCountry} onChange={handleChange} autoComplete="country-name" placeholder="e.g. United States" className="w-full bg-gray-50 border-2 border-transparent rounded-xl ps-14 pe-5 py-4 focus:outline-none focus:border-[#00A991] transition-all text-lg font-medium"/>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-slideIn space-y-8">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 flex items-center gap-3"><div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center"><Hotel className="text-[#00A991] w-5 h-5" /></div>{t('registration.stayDining')}</h3>
                <div className="space-y-6">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t('registration.roomType')}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div onClick={() => setFormData({...formData, roomPreference: 'single'})} className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${formData.roomPreference === 'single' ? 'border-[#00A991] bg-teal-50/30' : 'border-gray-100 bg-gray-50'}`}><Home className={`w-8 h-8 mb-3 ${formData.roomPreference === 'single' ? 'text-[#00A991]' : 'text-gray-300'}`} /><h4 className="font-bold text-gray-800">{t('registration.privateRoom')}</h4><p className="text-xs text-gray-500 mt-1">{t('registration.singleOcc')}</p></div>
                    <div onClick={() => setFormData({...formData, roomPreference: 'double'})} className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${formData.roomPreference === 'double' ? 'border-[#00A991] bg-teal-50/30' : 'border-gray-100 bg-gray-50'}`}><Building2 className={`w-8 h-8 mb-3 ${formData.roomPreference === 'double' ? 'text-[#00A991]' : 'text-gray-300'}`} /><h4 className="font-bold text-gray-800">{t('registration.sharedSuite')}</h4><p className="text-xs text-gray-500 mt-1">{t('registration.sharedOcc')}</p></div>
                  </div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest pt-4">{t('registration.mealPlan')}</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[{ id: 'standard', label: 'Standard', price: 'Included', icon: <Coffee className="w-5 h-5" /> },{ id: 'premium', label: 'Premium', price: '+$50', icon: <Utensils className="w-5 h-5" /> },{ id: 'full', label: 'Gourmet', price: '+$120', icon: <ChefHat className="w-5 h-5" /> },].map((meal) => (
                      <div key={meal.id} onClick={() => setFormData({...formData, mealPlan: meal.id})} className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col items-center text-center ${formData.mealPlan === meal.id ? 'border-[#00A991] bg-teal-50/30' : 'border-gray-100 bg-gray-50'}`}><div className={`mb-2 ${formData.mealPlan === meal.id ? 'text-[#00A991]' : 'text-gray-300'}`}>{meal.icon}</div><h5 className="font-bold text-sm text-gray-800">{meal.label}</h5><p className="text-xs text-gray-500">{meal.price}</p></div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="animate-slideIn space-y-8">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 flex items-center gap-3"><div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center"><Plane className="text-[#00A991] w-5 h-5" /></div>{t('registration.logistics')}</h3>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">{t('registration.flightNum')}</label>
                      <input type="text" name="flightNumber" value={formData.flightNumber} onChange={handleChange} placeholder="e.g. ET288" className="w-full bg-gray-50 border-2 border-transparent rounded-xl px-5 py-4 focus:outline-none focus:border-[#00A991] transition-all font-bold uppercase"/>
                    </div>
                    <CustomDateInput 
                      label="Arrival Date & Time"
                      name="arrivalDate"
                      type="datetime-local"
                      value={formData.arrivalDate}
                      onChange={handleChange}
                      error={fieldErrors.arrivalDate}
                      icon={<Clock className="w-5 h-5" />}
                      min={new Date(new Date().getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16)}
                    />
                  </div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest pt-4">{t('registration.transUpgrade')}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div onClick={() => setFormData({...formData, transportType: 'shuttle'})} className={`p-5 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-4 ${formData.transportType === 'shuttle' ? 'border-[#00A991] bg-teal-50/30' : 'border-gray-100 bg-gray-50'}`}><Bus className={`w-6 h-6 ${formData.transportType === 'shuttle' ? 'text-[#00A991]' : 'text-gray-300'}`} /><div><h4 className="font-bold text-sm text-gray-800">{t('registration.groupShuttle')}</h4><p className="text-xs text-gray-500">{t('registration.luxuryCoach')}</p></div></div>
                    <div onClick={() => setFormData({...formData, transportType: 'private'})} className={`p-5 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-4 ${formData.transportType === 'private' ? 'border-[#00A991] bg-teal-50/30' : 'border-gray-100 bg-gray-50'}`}><Car className={`w-6 h-6 ${formData.transportType === 'private' ? 'text-[#00A991]' : 'text-gray-300'}`} /><div><h4 className="font-bold text-sm text-gray-800">{t('registration.privateSUV')}</h4><p className="text-xs text-gray-500">{t('registration.dedicatedChauffeur')}</p></div></div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-100">
              <button type="button" onClick={step === 1 ? onCancel : prevStep} disabled={isPending} className="text-gray-400 font-bold text-sm flex items-center gap-2 hover:text-gray-800 transition-all disabled:opacity-30"><ChevronLeft className="w-5 h-5 rtl:rotate-180" /> {step === 1 ? t('registration.cancel') : t('registration.back')}</button>
              <div className="flex gap-3">
                {step === 1 && (
                  <button type="button" onClick={nextStep} disabled={!isStepValid()} className={`bg-[#00A991] text-white px-8 py-4 rounded-2xl font-extrabold text-sm flex items-center gap-2 transition-all min-w-[160px] justify-center ${(!isStepValid()) ? 'opacity-40 grayscale cursor-not-allowed' : 'hover:bg-[#008f7a] active:scale-95 shadow-lg'}`}>{t('registration.next')} <ChevronRight className="w-5 h-5 rtl:rotate-180" /></button>
                )}
                {(step === 2 || step === 3) && (
                  <>
                    <button type="button" onClick={nextStep} disabled={!isStepValid()} className="text-[#00A991] px-6 py-4 rounded-2xl font-extrabold text-sm hover:bg-teal-50 transition-all">{step === 2 ? 'Next: Stay (Optional)' : 'Next: Logistics (Optional)'}</button>
                    <button type="submit" disabled={!isStepValid() || isPending} className={`bg-[#00A991] text-white px-8 py-4 rounded-2xl font-extrabold text-sm flex items-center gap-2 transition-all min-w-[160px] justify-center ${(!isStepValid() || isPending) ? 'opacity-40 grayscale cursor-not-allowed' : 'hover:bg-[#008f7a] active:scale-95 shadow-lg'}`}>{isPending ? <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</> : 'Submit Now'}</button>
                  </>
                )}
                {step === 4 && (
                  <button type="submit" disabled={!isStepValid() || isPending} className={`bg-[#00A991] text-white px-8 py-4 rounded-2xl font-extrabold text-sm flex items-center gap-2 transition-all min-w-[200px] justify-center ${(!isStepValid() || isPending) ? 'opacity-40 grayscale cursor-not-allowed' : 'hover:bg-[#008f7a] active:scale-95 shadow-lg'}`}>{isPending ? <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</> : 'Submit Registration'}</button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center lg:items-start animate-fadeIn max-w-full mx-auto">
            <div className="w-full lg:w-[40%] text-center lg:text-start">
              <div className="mb-8">
                <div className="w-16 h-16 bg-[#e6f7f4] rounded-full flex items-center justify-center mb-8 mx-auto lg:mx-0"><CheckCircle className="text-[#00A991] w-8 h-8" /></div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-[#1a2b29] mb-6 tracking-tight text-balance">{t('registration.confirmed')}</h2>
                <p className="text-[#6b7280] text-lg leading-relaxed mb-10 max-w-md mx-auto lg:mx-0 text-balance">{t('registration.peaceUpon', {name: state?.registration?.fullName || formData.fullName})}</p>
                <div className="flex flex-col gap-4 max-w-xs mx-auto lg:mx-0">
                  <button type="button" onClick={handleDownload} className="w-full bg-[#111111] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl active:scale-95">
                    <Download className="w-6 h-6" /> {t('registration.download')}
                  </button>
                  {isUploading && <p className="text-center text-sm text-gray-500 animate-pulse">Generating and saving ticket...</p>}
                  {ticketUrl && (
                    <a href={ticketUrl} target="_blank" rel="noopener noreferrer" className="text-[#00A991] font-bold underline text-center block">
                      View Online Ticket
                    </a>
                  )}
                  <button type="button" onClick={onCancel} className="w-full bg-[#f3f4f6] text-[#4b5563] py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all active:scale-95">{t('registration.returnHome')}</button>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-[60%] px-2">
              <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100 max-w-2xl mx-auto">
                <div className="bg-[#00A991] p-8 md:p-12 text-white flex justify-between items-center relative">
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg"><svg viewBox="0 0 24 24" className="w-8 h-8 md:w-12 md:h-12 text-[#00A991] fill-current"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg></div>
                    <div>
                      <h4 className="font-black text-xl md:text-3xl tracking-tight">{t('registration.passHeader')}</h4>
                      <p className="text-[8px] md:text-[10px] opacity-80 font-bold uppercase tracking-[0.2em]">{t('registration.passSub')}</p>
                    </div>
                  </div>
                  <div className="text-end z-10"><span className="text-[8px] opacity-70 font-bold uppercase block mb-1">{t('registration.passId')}</span><span className="text-base md:text-xl font-mono font-bold">{passId || 'NT-25-....'}</span></div>
                </div>
                <div className="p-8 md:p-12 bg-white">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 md:gap-y-12 gap-x-12 mb-12">
                    <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t('registration.traveler')}</label><p className="text-xl md:text-2xl font-bold text-gray-800">{state?.registration?.fullName || formData.fullName}</p></div>
                    <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t('registration.flightData')}</label><div className="flex items-center gap-2 text-[#00A991] font-bold text-lg"><Plane className="w-5 h-5" /> {state?.registration?.flightNumber || formData.flightNumber || "TBD"}</div></div>
                    <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t('registration.mealPlan')}</label><div className="flex items-center gap-2 text-gray-700 font-bold text-base md:text-lg capitalize"><Utensils className="w-4 h-4 text-[#00A991]" /> {state?.registration?.mealPlan || formData.mealPlan} Package</div></div>
                    <div className="space-y-1"><label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t('registration.transUpgrade')}</label><div className="flex items-center gap-2 text-gray-700 font-bold text-base md:text-lg capitalize">{state?.registration?.transportType || formData.transportType} SUV</div></div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pt-8 border-t border-gray-100">
                    <div className="flex items-center gap-4 bg-gray-50 px-6 py-4 rounded-3xl w-full sm:w-auto"><div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm"><Home className="w-6 h-6 text-[#00A991]" /></div><div><p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{t('registration.stayAlloc')}</p><p className="font-bold text-gray-800 capitalize">{state?.registration?.roomPreference || formData.roomPreference} Suite</p></div></div>
                    <div className="flex items-center gap-6">
                      <div className="text-end">
                        <div className="flex items-center justify-end gap-1 text-[#00A991] font-black text-[10px] uppercase mb-1"><MapPin className="w-3 h-3" /> {t('registration.pickupReady')}</div>
                        <p className="text-[9px] text-gray-400 font-bold leading-tight max-w-[120px]">{t('registration.showCode')}</p>
                      </div>
                      <div className="bg-gray-100 p-3 rounded-2xl"><QrCode className="w-16 h-16 text-gray-800" /></div>
                    </div>
                  </div>
                </div>
                <div className="px-12 py-6 bg-gray-50 flex justify-center border-t border-gray-100"><p className="text-[10px] font-black text-[#00A991] uppercase tracking-[0.3em]">WWW.NAJASHITOUR.COM</p></div>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default RegistrationClient;
