import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Quote, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Award,
  Sparkles,
  MessageSquare
} from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/initialData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const current = TESTIMONIALS_DATA[currentIndex];

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      
      {/* Background Subtle Blurs */}
      <div className="absolute top-1/2 left-10 w-96 h-96 rounded-full bg-blue-600/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-extrabold uppercase tracking-widest"
          >
            <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
            <span>Parent & Student Feedback</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase">
            What Families Say About <span className="text-blue-500">Abhishek Sir</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Heartfelt testimonials from students and parents across Baneshwor, Lazimpat, Jhamsikhel, Ghattekulo, and surrounding areas in Kathmandu.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative p-8 sm:p-12 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl">
            
            {/* Floating Quote Icon */}
            <div className="absolute -top-6 left-8 p-4 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-500 text-white shadow-xl shadow-blue-500/30">
              <Quote className="w-8 h-8 fill-white" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 pt-4"
              >
                {/* Score Improvement Badge */}
                {current.scoreImprovement && (
                  <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                    <Award className="w-4 h-4 text-emerald-400" />
                    <span>Result: {current.scoreImprovement}</span>
                  </div>
                )}

                {/* Main Quote Text */}
                <p className="text-base sm:text-xl text-slate-200 leading-relaxed font-normal italic">
                  "{current.quote}"
                </p>

                {/* Student / Parent Profile Details */}
                <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <img
                      src={current.avatarUrl}
                      alt={current.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-full object-cover border-2 border-sky-400/60 shadow-lg"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-white">{current.name}</h4>
                      <p className="text-xs text-sky-400 font-medium">
                        {current.role} • {current.gradeOrSchool}
                      </p>
                      <p className="text-[11px] text-slate-400 flex items-center space-x-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-emerald-400 inline" />
                        <span>{current.locationArea}</span>
                      </p>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation Buttons */}
            <div className="absolute -bottom-5 right-8 flex items-center space-x-2">
              <button
                onClick={handlePrev}
                className="p-3 rounded-xl bg-slate-800 text-slate-200 hover:bg-blue-600 hover:text-white transition-all shadow-lg border border-slate-700 cursor-pointer"
                aria-label="Previous Review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 rounded-xl bg-slate-800 text-slate-200 hover:bg-blue-600 hover:text-white transition-all shadow-lg border border-slate-700 cursor-pointer"
                aria-label="Next Review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Carousel Dots */}
          <div className="flex items-center justify-center space-x-2 mt-8">
            {TESTIMONIALS_DATA.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === idx ? 'w-8 bg-sky-400' : 'w-2.5 bg-slate-800 hover:bg-slate-700'
                }`}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
