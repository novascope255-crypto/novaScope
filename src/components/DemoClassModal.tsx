import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, Phone, MapPin, BookOpen, Clock, Sparkles, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DemoBooking } from '../types';
import { TEACHER_INFO } from '../data/initialData';

interface DemoClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSubject?: string;
  onBookingSubmitted?: (booking: DemoBooking) => void;
}

export const DemoClassModal: React.FC<DemoClassModalProps> = ({
  isOpen,
  onClose,
  defaultSubject = 'All Three',
  onBookingSubmitted,
}) => {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    grade: 'NEB Class 12 (+2)',
    subject: defaultSubject as any,
    locationArea: 'Baneshwor, Kathmandu',
    preferredTime: 'Evening 5:00 PM',
    additionalNotes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.phone) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger Confetti Celebration
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });

      const newBooking: DemoBooking = {
        id: `db-${Date.now().toString().slice(-4)}`,
        studentName: formData.studentName,
        parentName: formData.parentName || formData.studentName,
        phone: formData.phone,
        email: formData.email || `${formData.studentName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
        grade: formData.grade,
        subject: formData.subject,
        locationArea: formData.locationArea,
        preferredTime: formData.preferredTime,
        additionalNotes: formData.additionalNotes,
        status: 'pending',
        createdAt: new Date().toISOString().split('T')[0],
      };

      if (onBookingSubmitted) {
        onBookingSubmitted(newBooking);
      }
    }, 800);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative max-w-xl w-full bg-slate-900 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl my-8 overflow-hidden text-white"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white border border-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {!isSubmitted ? (
            <div className="space-y-6">
              {/* Modal Header */}
              <div className="space-y-2 pr-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-900/40 border border-blue-500/30 text-sky-400 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
                  <span>100% Free • No Commitment</span>
                </div>
                <h3 className="text-2xl font-black text-white">
                  Book a Free Demo Class
                </h3>
                <p className="text-xs text-slate-300">
                  Experience Abhishek Sir’s 1-on-1 teaching methodology right at your home in Kathmandu before enrolling.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Student Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-300 block">
                      Student Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        value={formData.studentName}
                        onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                        placeholder="e.g. Aarav Shrestha"
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>

                  {/* Contact Phone */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-300 block">
                      Phone / Mobile Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. 9841234567"
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Grade / Level */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-300 block">
                      Grade / Level
                    </label>
                    <select
                      value={formData.grade}
                      onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-500"
                    >
                      <option value="SEE Class 10 (Comp & Opt Math/Science)">SEE Board Class 9-10</option>
                      <option value="NEB Class 11 (+2 Science)">NEB Class 11 (+2 Science)</option>
                      <option value="NEB Class 12 (+2 Science)">NEB Class 12 (+2 Science)</option>
                      <option value="CIE A-Levels Physics/Math">A-Levels CIE</option>
                      <option value="Engineering/Medical Entrance">Entrance Prep (IOE/IOM)</option>
                    </select>
                  </div>

                  {/* Preferred Subject */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-300 block">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value as any })}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-500"
                    >
                      <option value="Mathematics">Mathematics</option>
                      <option value="Physics">Physics</option>
                      <option value="Chemistry">Chemistry</option>
                      <option value="All Three">All Three (Math, Physics & Chem)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Kathmandu Location */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-300 block">
                      Location in Kathmandu
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        value={formData.locationArea}
                        onChange={(e) => setFormData({ ...formData, locationArea: e.target.value })}
                        placeholder="e.g. Baneshwor, Lazimpat, Ghattekulo"
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>

                  {/* Preferred Timing */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-300 block">
                      Preferred Time Slot
                    </label>
                    <div className="relative">
                      <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        placeholder="e.g. Morning 7:00 AM or Evening 5:00 PM"
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 hover:from-blue-500 hover:to-sky-400 text-white font-bold text-sm shadow-xl shadow-blue-500/25 transition-all cursor-pointer flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" />
                      <span>Confirm Free Demo Class Request</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-slate-400 text-center">
                  Or call directly at <a href={`tel:${TEACHER_INFO.phone}`} className="text-emerald-400 font-bold underline">{TEACHER_INFO.phone}</a> for instant confirmation.
                </p>
              </form>
            </div>
          ) : (
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black text-white">Demo Class Request Received!</h3>
                <p className="text-xs text-slate-300 leading-relaxed max-w-md mx-auto">
                  Thank you, <strong className="text-white">{formData.studentName}</strong>. Teacher Abhishek has received your request for <strong className="text-sky-300">{formData.subject}</strong> demo in <strong className="text-white">{formData.locationArea}</strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-2 text-left">
                <div className="flex justify-between">
                  <span className="text-slate-400">Phone Contact:</span>
                  <span className="font-bold text-white">{formData.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Preferred Slot:</span>
                  <span className="font-bold text-emerald-400">{formData.preferredTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Status:</span>
                  <span className="font-bold text-sky-400">Confirmed in Student Portal</span>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 cursor-pointer"
              >
                Close Window
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
