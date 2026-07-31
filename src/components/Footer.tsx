import React from 'react';
import { motion } from 'motion/react';
import { 
  GraduationCap, 
  Phone, 
  MessageSquare, 
  MapPin, 
  Mail, 
  ArrowUp, 
  Heart,
  BookOpen,
  CheckCircle2
} from 'lucide-react';
import { TEACHER_INFO } from '../data/initialData';
import { NavTab } from '../types';

interface FooterProps {
  setActiveTab: (tab: NavTab) => void;
  onOpenDemoModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenDemoModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800/80 pt-16 pb-12 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-blue-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-blue-600/30">
                A
              </div>
              <div>
                <span className="block text-lg font-black text-white tracking-tight uppercase">
                  Home Tuition <span className="text-blue-500 underline decoration-2 underline-offset-4">Kathmandu</span>
                </span>
                <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  Teacher: {TEACHER_INFO.name} • Math, Physics & Chem
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Providing world-class 1-on-1 private home tuition in Mathematics, Physics, and Chemistry for SEE, NEB Class 11 & 12 (+2 Science), A-Levels, and Engineering/Medical Entrance examinations across Kathmandu Valley.
            </p>

            <div className="pt-2 flex items-center space-x-2 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Baneshwor, Lazimpat, Jhamsikhel, Ghattekulo & All KTM Areas</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-sky-300 transition-colors cursor-pointer">
                  • Home & Overview
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-sky-300 transition-colors cursor-pointer">
                  • About Teacher Abhishek
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('subjects')} className="hover:text-sky-300 transition-colors cursor-pointer">
                  • Mathematics, Physics & Chemistry
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('why-us')} className="hover:text-sky-300 transition-colors cursor-pointer">
                  • Why Choose Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('success')} className="hover:text-sky-300 transition-colors cursor-pointer">
                  • Student Success & Board Results
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('gallery')} className="hover:text-sky-300 transition-colors cursor-pointer">
                  • Media Gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Subjects Offered */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Subjects
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                <span>Mathematics</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                <span>Physics</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Chemistry</span>
              </li>
              <li className="pt-2">
                <button
                  onClick={onOpenDemoModal}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] transition-colors cursor-pointer"
                >
                  Book Free Demo Class
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact Info */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Contact Abhishek Sir
            </h4>
            <div className="space-y-2 text-xs text-slate-300">
              <a href={`tel:${TEACHER_INFO.phone}`} className="flex items-center space-x-2 hover:text-emerald-300 transition-colors">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-white">{TEACHER_INFO.phone}</span>
              </a>

              <a href={TEACHER_INFO.whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center space-x-2 hover:text-emerald-300 transition-colors">
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Message</span>
              </a>

              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-sky-400" />
                <span className="truncate">{TEACHER_INFO.email}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar & SEO Micro-Text */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Home Tuition in Kathmandu • Teacher: Abhishek. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-slate-900 hover:bg-slate-800 text-sky-400 border border-slate-700 transition-all cursor-pointer flex items-center space-x-1.5"
            aria-label="Back to Top"
          >
            <span className="text-[11px] font-bold">Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
