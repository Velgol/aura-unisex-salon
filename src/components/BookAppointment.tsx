import React, { useState } from 'react';
import { Calendar, Clock, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';
import { BookingForm } from '../types';

const SERVICES_DROPDOWN = [
  { id: 'hair-1', label: 'Artistic Hair Cut', category: 'Hair' },
  { id: 'hair-2', label: 'Couture Hair Styling', category: 'Hair' },
  { id: 'hair-3', label: 'Hydrating Botanical Hair Spa', category: 'Hair' },
  { id: 'hair-4', label: 'Dimensional Hair Coloring', category: 'Hair' },
  { id: 'hair-5', label: 'Enzyme Hair Smoothening', category: 'Hair' },
  { id: 'hair-6', label: 'Pro-Keratin Infusion Therapy', category: 'Hair' },
  { id: 'hair-7', label: 'Crystalline Hair Rebonding', category: 'Hair' },
  { id: 'skin-1', label: 'Aura Luxury Facials', category: 'Skin' },
  { id: 'skin-2', label: 'Epidermal Pore Cleanup', category: 'Skin' },
  { id: 'skin-3', label: 'Luminous Tan Removal (Detan)', category: 'Skin' },
  { id: 'skin-4', label: 'Active Meso Skin Treatments', category: 'Skin' },
  { id: 'makeup-1', label: 'Couture Party Makeup', category: 'Beauty' },
  { id: 'makeup-2', label: 'Royal Bridal Makeover', category: 'Beauty' },
  { id: 'makeup-3', label: 'Bespoke Groom Packages', category: 'Beauty' },
  { id: 'groom-1', label: 'Architectural Beard Styling', category: 'Grooming' },
  { id: 'groom-2', label: 'Royal Charcoal Shave', category: 'Grooming' },
  { id: 'nail-1', label: 'Elite Manicure Care', category: 'Nails' },
  { id: 'nail-2', label: 'Restorative Organic Pedicure', category: 'Nails' }
];

const TIME_SLOTS = [
  '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM',
  '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM'
];

export default function BookAppointment() {
  const [formData, setFormData] = useState<BookingForm>({
    fullName: '',
    phoneNumber: '',
    serviceId: '',
    preferredDate: '',
    preferredTime: '',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<BookingForm>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear individual errors on keystroke
    if (errors[name as keyof BookingForm]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<BookingForm> = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters.';
    }

    // Indian phone regex standard: 10 digits
    const phoneNo = formData.phoneNumber.trim().replace(/\s+/g, '');
    const cleanPhone = phoneNo.startsWith('+91') ? phoneNo.slice(3) : phoneNo;
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone Number is required.';
    } else if (!/^\d{10}$/.test(cleanPhone)) {
      newErrors.phoneNumber = 'Please provide a valid 10-digit mobile number.';
    }

    if (!formData.serviceId) {
      newErrors.serviceId = 'Please select a salon service.';
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = 'Please select your preferred date.';
    } else {
      const selectedDate = new Date(formData.preferredDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.preferredDate = 'Preferred date cannot be in the past.';
      }
    }

    if (!formData.preferredTime) {
      newErrors.preferredTime = 'Please pick a convenient time slot.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate luxury API booking dispatch latency
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1800);
  };

  const handleWhatsAppVerification = () => {
    const selectedService = SERVICES_DROPDOWN.find(s => s.id === formData.serviceId)?.label || 'Bespoke Aura Treatment';
    const msgText = `Hello Aura Unisex Salon! I would like to verify my pre-booking request details:
- Name: ${formData.fullName}
- Phone: ${formData.phoneNumber}
- Service: ${selectedService}
- Date: ${formData.preferredDate}
- Time: ${formData.preferredTime}
- Message: ${formData.message || 'None'}`;

    const url = `https://wa.me/919019932311?text=${encodeURIComponent(msgText)}`;
    window.open(url, '_blank');
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      phoneNumber: '',
      serviceId: '',
      preferredDate: '',
      preferredTime: '',
      message: ''
    });
    setErrors({});
    setIsSuccess(false);
  };

  // Get current date representation in local Indian time for min-date blocker
  const getMinDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <section 
      id="booking" 
      className="py-24 md:py-32 relative bg-[#0C0C0C]/40 border-t border-[#D4AF37]/10"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Panel: Luxury Booking Invitation */}
          <div className="lg:col-span-5 flex flex-col items-start text-left select-none">
            <span className="font-mono text-xs tracking-[0.4em] text-[#D4AF37] uppercase mb-4 block">
              RESERVE YOUR EXPERT
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-extralight tracking-tight text-white mb-6 leading-tight">
              Embark on Your <br />
              <span className="font-serif italic font-normal text-[#D4AF37]">
                Aesthetic Journey
              </span>
            </h2>
            <div className="w-16 h-[1.5px] bg-[#D4AF37]/50 my-2" />
            
            <p className="text-zinc-400 font-light text-sm mt-4 leading-relaxed max-w-md">
              Secure your private dressing table at our premier RR Nagar branch. We suggest pre-booking 24 hours in advance to guarantee your select time slot with Director Artisans.
            </p>

            {/* Quick trust metrics */}
            <div className="mt-10 space-y-4">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-full border border-zinc-800 bg-black flex items-center justify-center text-[#D4AF37]">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-mono text-xs text-white uppercase font-semibold">Immediate Dispatch</h4>
                  <p className="text-zinc-500 text-xs">Verify your booking slot via WhatsApp in 1-click.</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-full border border-zinc-800 bg-black flex items-center justify-center text-[#D4AF37]">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-mono text-xs text-white uppercase font-semibold">Flexible Reschedules</h4>
                  <p className="text-zinc-500 text-xs">Cancel or adjust your timing easily up to 4 hours prior.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Sleek Interactive Form Box */}
          <div className="lg:col-span-7">
            <div className="p-[1px] rounded-3xl bg-zinc-900 border border-zinc-850 bg-gradient-to-br from-white/10 to-transparent shadow-2xl relative overflow-hidden">
              
              {!isSuccess ? (
                <form
                  onSubmit={handleSubmit}
                  className="bg-[#0C0C0C]/85 backdrop-blur-xl p-8 md:p-10 rounded-[23px] text-left space-y-6 animate-fade-in"
                >
                  {/* Glowing gold halo behind card */}
                  <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Name input */}
                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase mb-1">
                        Full Name *
                      </label>
                      <input 
                        type="text" 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Lord/Lady Name"
                        className={`w-full px-4 py-3 bg-zinc-950 font-sans text-sm font-light text-white rounded-xl border ${
                          errors.fullName ? 'border-red-500/70 focus:border-red-500' : 'border-zinc-800 focus:border-[#D4AF37]/50'
                        } focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/20 transition-all duration-300 shadow-inner`}
                      />
                      {errors.fullName && (
                        <span className="text-red-400 font-mono text-[9px] tracking-wide flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          {errors.fullName}
                        </span>
                      )}
                    </div>

                    {/* Phone input */}
                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase mb-1">
                        Phone Number *
                      </label>
                      <input 
                        type="tel" 
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        placeholder="Enter your 10-digit mobile number"
                        className={`w-full px-4 py-3 bg-zinc-950 font-sans text-sm font-light text-white rounded-xl border ${
                          errors.phoneNumber ? 'border-red-500/70 focus:border-red-500' : 'border-zinc-800 focus:border-[#D4AF37]/50'
                        } focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/20 transition-all duration-300 shadow-inner`}
                      />
                      {errors.phoneNumber && (
                        <span className="text-red-400 font-mono text-[9px] tracking-wide flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          {errors.phoneNumber}
                        </span>
                      )}
                    </div>

                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Service select dropdown */}
                    <div className="flex flex-col gap-2 md:col-span-1">
                      <label className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase mb-1">
                        Service *
                      </label>
                      <select 
                        id="booking-service-select"
                        name="serviceId"
                        value={formData.serviceId}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-zinc-950 font-sans text-sm font-light text-white rounded-xl border ${
                          errors.serviceId ? 'border-red-500/70 focus:border-red-500' : 'border-zinc-800 focus:border-[#D4AF37]/50'
                        } focus:outline-none transition-all duration-300 shadow-inner cursor-pointer`}
                      >
                        <option value="">Select Service</option>
                        {SERVICES_DROPDOWN.map((serv) => (
                          <option key={serv.id} value={serv.id} className="bg-[#0C0C0C] text-white">
                            [{serv.category}] {serv.label}
                          </option>
                        ))}
                      </select>
                      {errors.serviceId && (
                        <span className="text-red-400 font-mono text-[9px] tracking-wide flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          {errors.serviceId}
                        </span>
                      )}
                    </div>

                    {/* Date input */}
                    <div className="flex flex-col gap-2 md:col-span-1">
                      <label className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase mb-1">
                        Preferred Date *
                      </label>
                      <input 
                        type="date" 
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        min={getMinDateString()}
                        className={`w-full px-4 py-3 bg-zinc-950 font-sans text-sm font-light text-white rounded-xl border ${
                          errors.preferredDate ? 'border-red-500/70 focus:border-red-500' : 'border-zinc-800 focus:border-[#D4AF37]/50'
                        } focus:outline-none transition-all duration-300 shadow-inner cursor-pointer`}
                      />
                      {errors.preferredDate && (
                        <span className="text-red-400 font-mono text-[9px] tracking-wide flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          {errors.preferredDate}
                        </span>
                      )}
                    </div>

                    {/* Time slot select */}
                    <div className="flex flex-col gap-2 md:col-span-1">
                      <label className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase mb-1">
                        Preferred Time *
                      </label>
                      <select 
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-zinc-950 font-sans text-sm font-light text-white rounded-xl border ${
                          errors.preferredTime ? 'border-red-500/70 focus:border-red-500' : 'border-zinc-800 focus:border-[#D4AF37]/50'
                        } focus:outline-none transition-all duration-300 shadow-inner cursor-pointer`}
                      >
                        <option value="">Choose Time</option>
                        {TIME_SLOTS.map((time) => (
                          <option key={time} value={time} className="bg-[#0C0C0C] text-white">
                            {time}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <span className="text-red-400 font-mono text-[9px] tracking-wide flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          {errors.preferredTime}
                        </span>
                      )}
                    </div>

                  </div>

                  {/* Message textarea */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-[10px] tracking-widest text-[#E6C76A] uppercase mb-1">
                      Additional Instructions (Optional)
                    </label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Detail any specifics like scalp hyper-sensitivities or unique wedding colors..."
                      className="w-full px-4 py-3 bg-zinc-950 font-sans text-sm font-light text-white rounded-xl border border-zinc-800 focus:border-[#D4AF37]/50 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/20 transition-all duration-300 resize-none shadow-inner"
                    />
                  </div>

                  {/* Submit lock button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gradient-to-r from-[#D4AF37] to-[#E6C76A] hover:bg-[#E6C76A] text-black font-mono text-xs tracking-widest uppercase font-bold rounded-xl transition-all duration-300 relative overflow-hidden shadow-lg active:scale-98 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                        TRANSMITTING SECURELY...
                      </>
                    ) : (
                      'Request Royal Reservation'
                    )}
                  </button>

                </form>
              ) : (
                <div
                  className="bg-[#0C0C0C]/85 backdrop-blur-xl p-10 md:p-12 rounded-[23px] text-center flex flex-col items-center justify-center space-y-6 animate-fade-in"
                >
                  <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-2 shadow-[0_0_20px_rgba(212,175,55,0.15)] filter saturate-120 animate-pulse">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <h3 className="font-sans text-2xl font-light text-white tracking-tight">
                    Reservation Transmitted
                  </h3>

                  <p className="text-zinc-400 font-light text-xs max-w-sm leading-relaxed">
                    Your premium slot request is now staged in our scheduling dock. To instantly coordinate seat readiness and prevent delays, please lock your slot on WhatsApp.
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full max-w-md pt-4">
                    
                    {/* WhatsApp confirmation integration */}
                    <button
                      onClick={handleWhatsAppVerification}
                      className="flex-1 py-3.5 px-6 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-mono text-[10px] tracking-widest uppercase font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg active:scale-98"
                    >
                      <MessageSquare className="w-4 h-4 fill-white" />
                      Verify on WhatsApp
                    </button>

                    {/* Reset button */}
                    <button
                      onClick={handleReset}
                      className="py-3.5 px-6 rounded-xl border border-zinc-800 hover:border-[#D4AF37]/50 text-white font-mono text-[10px] tracking-widest uppercase transition-colors cursor-pointer shadow-md bg-zinc-950/40"
                    >
                      Add Another Slot
                    </button>

                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
