import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Phone, 
  MessageSquare, 
  Menu, 
  X, 
  User, 
  Calendar, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { NavTab } from '../types';
import { TEACHER_INFO } from '../data/initialData';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  onOpenDemoModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenDemoModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: NavTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Abhishek' },
    { id: 'subjects', label: 'Subjects' },
    { id: 'why-us', label: 'Why Choose Us' },
    { id: 'success', label: 'Student Results' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (tab: NavTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    
    // Scroll to top or section if on single page layout
    const sectionElement = document.getElementById(tab);
    if (sectionElement) {
      sectionElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-md shadow-2xl border-b border-slate-800/80 py-3'
          : 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-3 text-left group cursor-pointer focus:outline-none"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-blue-600/30 group-hover:scale-105 transition-transform duration-300">
            A
          </div>
          <div>
            <span className="block text-base sm:text-lg font-black text-white tracking-tight group-hover:text-blue-400 transition-colors uppercase">
              Home Tuition <span className="text-blue-500 underline decoration-2 underline-offset-4">Kathmandu</span>
            </span>
            <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              Teacher {TEACHER_INFO.name} • Math, Physics & Chemistry
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 bg-slate-900/90 p-1.5 rounded-full border border-slate-800">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/70'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute inset-0 bg-blue-600 rounded-full -z-10 shadow-md shadow-blue-600/30"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls & Contact Buttons */}
        <div className="hidden sm:flex items-center space-x-3">
          {/* Direct Phone Link */}
          <a
            href={`tel:${TEACHER_INFO.phone}`}
            className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-800 transition-all cursor-pointer"
            title="Call Abhishek Sir"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span>{TEACHER_INFO.phone}</span>
          </a>

          {/* Student/Admin Portal Button */}
          <button
            onClick={() => handleNavClick('dashboard')}
            className={`flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-xl border transition-all cursor-pointer ${
              activeTab === 'dashboard' || activeTab === 'admin'
                ? 'bg-blue-600/20 text-blue-300 border-blue-500/50'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
            }`}
            title="Student & Admin Portal"
          >
            <User className="w-3.5 h-3.5 text-blue-400" />
            <span>Portal</span>
          </button>

          {/* Book Demo CTA */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenDemoModal}
            className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition-all cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Free Demo</span>
          </motion.button>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <div className="flex items-center space-x-2 lg:hidden">
          <button
            onClick={onOpenDemoModal}
            className="sm:hidden text-xs font-bold px-3 py-1.5 rounded-lg bg-blue-600 text-white cursor-pointer"
          >
            Book
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-slate-800 text-slate-200 hover:text-white focus:outline-none border border-slate-700 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 overflow-hidden shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-2 pt-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left text-xs font-medium px-3 py-2.5 rounded-xl transition-all ${
                    activeTab === item.id
                      ? 'bg-blue-600 text-white font-bold'
                      : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-2">
              <button
                onClick={() => handleNavClick('dashboard')}
                className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold border border-slate-700"
              >
                <User className="w-4 h-4 text-sky-400" />
                <span>Student / Admin Portal Access</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${TEACHER_INFO.phone}`}
                  className="flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {TEACHER_INFO.phone}</span>
                </a>

                <a
                  href={TEACHER_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
