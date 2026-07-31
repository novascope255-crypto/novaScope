import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Phone, 
  MessageSquare, 
  MapPin, 
  Mail, 
  Send, 
  CheckCircle, 
  Clock, 
  User, 
  Sparkles,
  PhoneCall
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { KathmanduMap } from './KathmanduMap';
import { TEACHER_INFO } from '../data/initialData';
import { InquiryMessage } from '../types';

interface ContactSectionProps {
  onInquirySubmitted?: (inquiry: InquiryMessage) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onInquirySubmitted }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
      });

      const newInquiry: InquiryMessage = {
        id: `inq-${Date.now().toString().slice(-4)}`,
        name: formData.name,
        phone: formData.phone,
        message: formData.message,
        date: new Date().toISOString().split('T')[0],
        read: false,
      };

      if (onInquirySubmitted) {
        onInquirySubmitted(newInquiry);
      }
    }, 700);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-extrabold uppercase tracking-widest"
          >
            <Phone className="w-3.5 h-3.5 text-blue-600" />
            <span>Direct Communication</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase">
            Get in Touch with <span className="text-blue-500">Abhishek Sir</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Ready to give your child an academic edge in Mathematics, Physics, and Chemistry? Call, WhatsApp, or send an inquiry below.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Phone Card */}
          <a
            href={`tel:${TEACHER_INFO.phone}`}
            className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 shadow-xl transition-all group flex items-start space-x-4 cursor-pointer"
          >
            <div className="p-3.5 rounded-2xl bg-emerald-600/20 text-emerald-400 group-hover:scale-110 transition-transform">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Direct Call</span>
              <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">{TEACHER_INFO.phone}</h3>
              <p className="text-xs text-slate-400 mt-1">Available 6:00 AM - 9:00 PM Every Day</p>
            </div>
          </a>

          {/* WhatsApp Card */}
          <a
            href={TEACHER_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 shadow-xl transition-all group flex items-start space-x-4 cursor-pointer"
          >
            <div className="p-3.5 rounded-2xl bg-emerald-600 text-white group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Instant Chat</span>
              <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">WhatsApp Chat</h3>
              <p className="text-xs text-slate-400 mt-1">Instant reply for tuition inquiries</p>
            </div>
          </a>

          {/* Location Card */}
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl flex items-start space-x-4">
            <div className="p-3.5 rounded-2xl bg-blue-600/20 text-sky-400">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider block">Tuition Location</span>
              <h3 className="text-lg font-bold text-white">Kathmandu, Nepal</h3>
              <p className="text-xs text-slate-400 mt-1">Doorstep Private Instruction</p>
            </div>
          </div>

        </div>

        {/* Form & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Email Inquiry Form */}
          <div className="lg:col-span-6 p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                <Mail className="w-5 h-5 text-sky-400" />
                <span>Send a Direct Message</span>
              </h3>
              <p className="text-xs text-slate-400">
                Fill in your contact details and message below. Teacher Abhishek will respond promptly.
              </p>
            </div>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-300 block">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Karki"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-300 block">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 9841234567"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-300 block">Message / Tuition Inquiry Details *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details such as student grade, location in Kathmandu, and subject preferences..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold text-xs sm:text-sm shadow-xl shadow-blue-500/25 transition-all cursor-pointer flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Direct Message</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-3">
                <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="text-base font-bold text-white">Message Delivered Successfully!</h4>
                <p className="text-xs text-slate-300">
                  Thank you, <strong className="text-white">{formData.name}</strong>. Teacher Abhishek has received your message and will contact you via phone or WhatsApp.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold border border-slate-700"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Kathmandu Map Component */}
          <div className="lg:col-span-6">
            <KathmanduMap />
          </div>

        </div>

      </div>
    </section>
  );
};
