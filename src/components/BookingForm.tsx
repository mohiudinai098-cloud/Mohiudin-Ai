import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2 } from 'lucide-react';
import { Service, BookingData, BookingErrors } from '../types';
import { SERVICES, TIME_SLOTS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface BookingFormProps {
  selectedServiceId: string;
  setSelectedServiceId: (id: string) => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  selectedServiceId,
  setSelectedServiceId,
}) => {
  const [formData, setFormData] = useState<BookingData>({
    name: '',
    phone: '',
    email: '',
    serviceId: selectedServiceId,
    date: '',
    time: '',
    message: '',
  });

  const [errors, setErrors] = useState<BookingErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingData | null>(null);
  const [bookingCode, setBookingCode] = useState('');

  // Update form service selection when selectedServiceId from outer component changes
  useEffect(() => {
    setFormData((prev) => ({ ...prev, serviceId: selectedServiceId }));
  }, [selectedServiceId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error inline when typing
    if (errors[name as keyof BookingErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: BookingErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[+]?[0-9\s\-()]{7,20}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.serviceId) {
      newErrors.serviceId = 'Please select a service';
    }
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    if (!formData.time) {
      newErrors.time = 'Time is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      const code = `GENT-${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingCode(code);
      setConfirmedBooking({ ...formData });
      setIsSubmitted(true);

      // Reset form variables
      setFormData({
        name: '',
        phone: '',
        email: '',
        serviceId: '',
        date: '',
        time: '',
        message: '',
      });
      setSelectedServiceId('');
    }
  };

  const selectedServiceObj = SERVICES.find((s) => s.id === confirmedBooking?.serviceId);

  // Get current date representation for the input's minimum date constraint
  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div id="booking-form-container" className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {isSubmitted && confirmedBooking ? (
          <motion.div 
            id="booking-success-card"
            key="success-card"
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -30 }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
            className="bg-neutral-50 border-2 border-green-500/10 rounded-2xl p-6 md:p-10 shadow-xl text-center flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-2">
              Booking Confirmed!
            </h3>
            <p className="text-gray-600 text-sm max-w-md mb-8">
              We've secured your appointment slot. We'll contact you shortly at <span className="font-semibold text-primary">{confirmedBooking.email}</span> to confirm.
            </p>

            {/* Receipt Style Ticket */}
            <div className="w-full bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden text-left mb-8 max-w-md divide-y divide-gray-100">
              <div className="p-4 bg-primary text-white flex justify-between items-center">
                <span className="text-xs font-mono tracking-widest uppercase">Appointment Code</span>
                <span className="font-mono font-bold tracking-wider">{bookingCode}</span>
              </div>
              
              <div className="p-4 space-y-3">
                <div className="flex justify-between items-start text-sm">
                  <span className="text-gray-500">Client Name</span>
                  <span className="font-medium text-primary text-right">{confirmedBooking.name}</span>
                </div>
                <div className="flex justify-between items-start text-sm">
                  <span className="text-gray-500">Selected Style</span>
                  <span className="font-medium text-accent text-right">
                    {selectedServiceObj ? selectedServiceObj.name : 'Custom Service'}
                  </span>
                </div>
                <div className="flex justify-between items-start text-sm">
                  <span className="text-gray-500">Scheduled Date</span>
                  <span className="font-medium text-primary text-right">
                    {new Date(confirmedBooking.date + 'T00:00:00').toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <div className="flex justify-between items-start text-sm">
                  <span className="text-gray-500">Scheduled Time</span>
                  <span className="font-medium text-primary text-right">{confirmedBooking.time}</span>
                </div>
                {confirmedBooking.message && (
                  <div className="pt-2">
                    <span className="text-xs text-gray-400 block mb-1">Notes:</span>
                    <p className="text-xs text-gray-600 bg-gray-50 p-2.5 rounded-lg italic">
                      "{confirmedBooking.message}"
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-gray-50/50 flex justify-between items-center font-sans">
                <span className="text-sm font-semibold text-primary">Service Fee</span>
                <span className="text-lg font-bold text-primary">
                  ${selectedServiceObj ? selectedServiceObj.price : '0'}
                </span>
              </div>
            </div>

            <button
              id="book-another-btn"
              onClick={() => setIsSubmitted(false)}
              className="px-8 py-3 bg-primary text-white hover:bg-accent rounded-lg font-medium text-sm transition-colors duration-200 shadow-md cursor-pointer"
            >
              Book Another Appointment
            </button>
          </motion.div>
        ) : (
          <motion.form 
            id="appointment-form"
            key="booking-form-element"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleSubmit}
            className="bg-white border-2 border-slate-100 rounded-lg p-6 md:p-10 shadow-md relative"
            noValidate
          >
            <div className="space-y-5">
              
              {/* Full Name */}
              <div>
                <label htmlFor="name-input" className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    id="name-input"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={`block w-full pl-10 pr-3 py-2.5 border rounded outline-none transition-all text-sm font-sans ${
                      errors.name 
                        ? 'border-red-500 bg-red-50/20 focus:border-red-500' 
                        : 'border-slate-200 focus:border-accent bg-white'
                    }`}
                  />
                </div>
                {errors.name && (
                  <p id="error-name" className="mt-1 text-xs text-red-500 font-bold">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Phone & Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Phone */}
                <div>
                  <label htmlFor="phone-input" className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <input
                      id="phone-input"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 000-0000"
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded outline-none transition-all text-sm font-sans ${
                        errors.phone 
                          ? 'border-red-500 bg-red-50/20 focus:border-red-500' 
                          : 'border-slate-200 focus:border-accent bg-white'
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p id="error-phone" className="mt-1 text-xs text-red-500 font-bold">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email-input" className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="email-input"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded outline-none transition-all text-sm font-sans ${
                        errors.email 
                          ? 'border-red-500 bg-red-50/20 focus:border-red-500' 
                          : 'border-slate-200 focus:border-accent bg-white'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p id="error-email" className="mt-1 text-xs text-red-500 font-bold">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Service Dropdown */}
              <div>
                <label htmlFor="service-select" className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
                  Select Service <span className="text-red-500">*</span>
                </label>
                <select
                  id="service-select"
                  name="serviceId"
                  value={formData.serviceId}
                  onChange={handleChange}
                  className={`block w-full px-3 py-2.5 border rounded outline-none transition-all text-sm font-sans bg-white ${
                    errors.serviceId 
                      ? 'border-red-500 bg-red-50/20 focus:border-red-500' 
                      : 'border-slate-200 focus:border-accent'
                  }`}
                >
                  <option value="">-- Choose a service --</option>
                  {SERVICES.map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      {srv.name} (${srv.price})
                    </option>
                  ))}
                </select>
                {errors.serviceId && (
                  <p id="error-service" className="mt-1 text-xs text-red-500 font-bold">
                    {errors.serviceId}
                  </p>
                )}
              </div>

              {/* Date & Time Selection Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Preferred Date */}
                <div>
                  <label htmlFor="date-input" className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
                    Preferred Date <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <input
                      id="date-input"
                      type="date"
                      name="date"
                      min={todayStr}
                      value={formData.date}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded outline-none transition-all text-sm font-sans ${
                        errors.date 
                          ? 'border-red-500 bg-red-50/20 focus:border-red-500' 
                          : 'border-slate-200 focus:border-accent bg-white'
                      }`}
                    />
                  </div>
                  {errors.date && (
                    <p id="error-date" className="mt-1 text-xs text-red-500 font-bold">
                      {errors.date}
                    </p>
                  )}
                </div>

                {/* Preferred Time */}
                <div>
                  <label htmlFor="time-select" className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
                    Preferred Time <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Clock className="w-4 h-4" />
                    </div>
                    <select
                      id="time-select"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded outline-none transition-all text-sm font-sans bg-white ${
                        errors.time 
                          ? 'border-red-500 bg-red-50/20 focus:border-red-500' 
                          : 'border-slate-200 focus:border-accent'
                      }`}
                    >
                      <option value="">-- Choose a time --</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.time && (
                    <p id="error-time" className="mt-1 text-xs text-red-500 font-bold">
                      {errors.time}
                    </p>
                  )}
                </div>
              </div>

              {/* Custom Notes */}
              <div>
                <label htmlFor="message-input" className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
                  Special Instructions / Notes <span className="text-xs font-normal text-slate-400 lowercase italic">(optional)</span>
                </label>
                <div className="relative">
                  <div className="absolute top-3 left-3 text-slate-400">
                    <FileText className="w-4 h-4" />
                  </div>
                  <textarea
                    id="message-input"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Special requests..."
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded outline-none focus:border-accent bg-white transition-all text-sm font-sans resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  id="submit-booking-btn"
                  type="submit"
                  className="w-full mt-2 bg-primary text-white font-bold py-4 rounded hover:bg-neutral-800 uppercase tracking-widest text-xs transition-colors duration-250 cursor-pointer inline-flex justify-center items-center gap-2"
                >
                  Confirm Booking
                </button>
              </div>
              
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
