import React from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  PhoneCall, 
  Sparkles, 
  CheckCircle2, 
  MapPin, 
  Star, 
  ArrowDown, 
  BookOpen, 
  Award,
  ShieldCheck,
  Zap,
  Camera
} from 'lucide-react';
import { HeroCanvas } from './HeroCanvas';
import { TEACHER_INFO } from '../data/initialData';

interface HeroSectionProps {
  onBookDemo: () => void;
  onContactClick: () => void;
  onExploreSubjects: () => void;
  teacherPhoto?: string;
  onOpenEditPhoto?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookDemo,
  onContactClick,
  onExploreSubjects,
  teacherPhoto,
  onOpenEditPhoto,
}) => {
  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden bg-slate-950 text-white">
      {/* Interactive Floating Canvas */}
      <HeroCanvas />

      {/* Background Gradient Blurs */}
      <div className="absolute top-1/4 left-10 w-80 h-80 rounded-full bg-blue-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-sky-500/15 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Top Badge */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-extrabold uppercase tracking-widest shadow-sm"
            >
              <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
              <span>Premium 1-on-1 Home Tutoring</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[0.95]">
                Expert Science <br className="hidden sm:inline" />& Math Tuition <br />
                <span className="text-blue-500 underline decoration-blue-500/40 decoration-wavy underline-offset-8">In Your Home.</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-slate-300 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Personalized <strong className="text-white font-medium">Mathematics</strong>,{' '}
                <strong className="text-white font-medium">Physics</strong>, and{' '}
                <strong className="text-white font-medium">Chemistry</strong> tutoring by educator <span className="font-semibold text-white">Abhishek</span>. Building confidence and academic excellence across Kathmandu.
              </p>
            </div>

            {/* Quick Feature Chips */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs text-slate-300 pt-1">
              <span className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] uppercase font-bold tracking-wider">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                <span>SEE, NEB (+2 Science) & A-Levels</span>
              </span>
              <span className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] uppercase font-bold tracking-wider">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                <span>Teacher: Abhishek (5+ Yrs Exp)</span>
              </span>
              <span className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] uppercase font-bold tracking-wider">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                <span>All Kathmandu Areas</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              {/* Primary CTA - Book Free Demo Class */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onBookDemo}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center space-x-2.5 shadow-2xl shadow-blue-600/40 transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Free Demo</span>
              </motion.button>

              {/* Secondary CTA - Contact Now */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onContactClick}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm uppercase tracking-wider border border-slate-800 transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>Call +977 {TEACHER_INFO.phone}</span>
              </motion.button>
            </div>

            {/* Rating & Trust Metrics Bar */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-slate-300 text-xs">
              <div className="flex items-center space-x-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-white">5.0 / 5.0</span>
                <span className="text-slate-400">(200+ Student Parents)</span>
              </div>

              <div className="flex items-center space-x-1.5 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                <span>Weekly Score Progress Reports</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Professional Image & Visual Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Main Visual Container */}
            <div className="relative rounded-3xl p-3 bg-gradient-to-b from-blue-500/30 via-slate-800/50 to-slate-900 border border-slate-700/60 shadow-2xl shadow-blue-900/30 backdrop-blur-xl group">
              
              {/* Image element with referrerPolicy */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-900">
                <img
                  src={teacherPhoto || TEACHER_INFO.heroImageUrl}
                  alt="Abhishek Sir home tuition session in Kathmandu"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

                {/* Edit Photo Floating Button */}
                {onOpenEditPhoto && (
                  <button
                    type="button"
                    onClick={onOpenEditPhoto}
                    className="absolute top-3 right-3 z-20 flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-blue-600 text-white text-[11px] font-extrabold uppercase tracking-wider border border-slate-700/80 shadow-2xl backdrop-blur-md transition-all hover:scale-105 cursor-pointer group/herobtn"
                    title="Edit Teacher Abhishek's Photo"
                  >
                    <Camera className="w-3.5 h-3.5 text-blue-400 group-hover/herobtn:text-white transition-colors" />
                    <span>Edit Photo</span>
                  </button>
                )}

                {/* Bottom Image Caption Badge */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="font-semibold text-white">Interactive 1-on-1 Class</span>
                  </div>
                  <span className="text-sky-300 font-bold">In-Home & Doorstep</span>
                </div>
              </div>

              {/* Floating Badge 1: Top Left Success Rate */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute -top-5 -left-5 p-3.5 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl flex items-center space-x-3"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-black text-xl">
                  95%
                </div>
                <div>
                  <span className="block text-xs font-black text-white uppercase tracking-wider">Success Rate</span>
                  <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-widest">Board Exam Results</span>
                </div>
              </motion.div>

              {/* Floating Badge 2: Bottom Right Subjects Tag */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="absolute -bottom-5 -right-5 p-3.5 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl flex items-center space-x-3"
              >
                <div className="p-2.5 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-white uppercase tracking-wider">Math • Physics • Chem</span>
                  <span className="block text-[10px] text-blue-400 font-bold uppercase tracking-widest">SEE, NEB +2 & Entrance</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Scroll Down Indicator */}
        <div className="pt-16 flex flex-col items-center justify-center text-slate-400">
          <button
            onClick={onExploreSubjects}
            className="flex flex-col items-center space-y-2 group cursor-pointer focus:outline-none"
          >
            <span className="text-xs font-medium text-slate-400 group-hover:text-sky-400 transition-colors">
              Explore Subjects & Syllabus
            </span>
            <div className="p-2 rounded-full bg-slate-900 border border-slate-800 text-sky-400 group-hover:translate-y-1 transition-transform">
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
