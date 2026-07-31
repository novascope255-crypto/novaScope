import React from 'react';
import { motion } from 'motion/react';
import { 
  UserCheck, 
  Target, 
  FileCheck2, 
  GraduationCap, 
  Clock, 
  Coins, 
  Smile, 
  Lightbulb,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: UserCheck,
      title: 'One-on-One Home Tuition',
      description: '100% undivided personal focus at your home in Kathmandu. Every question is answered immediately without classroom peer pressure.',
      badge: 'Maximum Focus'
    },
    {
      icon: Target,
      title: 'Personalized Learning Plans',
      description: 'Customized pace designed specifically around the student’s current strengths, weak topics, and target grade goals.',
      badge: 'Custom Pacing'
    },
    {
      icon: FileCheck2,
      title: 'Weekly Progress Reports',
      description: 'Transparent updates sent directly to parents with attendance logs, weekly test scores, and assignment completion feedback.',
      badge: 'Parent Trust'
    },
    {
      icon: GraduationCap,
      title: 'Exam Preparation & Past Papers',
      description: 'Rigorous board exam drill sets for SEE, NEB (+2 Science), A-Levels, and Engineering/Medical Entrance exam question banks.',
      badge: 'Target 90%+'
    },
    {
      icon: Clock,
      title: 'Flexible Timing & Schedules',
      description: 'Convenient morning (6:00 - 8:30 AM) or evening (4:00 - 8:00 PM) slots that fit comfortably around school/college hours.',
      badge: 'Zero Stress'
    },
    {
      icon: Coins,
      title: 'Affordable & Transparent Fees',
      description: 'High-quality private instruction with transparent monthly rates, no hidden fees, and a complimentary 1-hour trial demo class.',
      badge: 'Great Value'
    },
    {
      icon: Smile,
      title: 'Friendly & Supportive Mentorship',
      description: 'Patient, encouraging teaching style that boosts student confidence, reduces exam anxiety, and fosters genuine interest in STEM.',
      badge: 'Zero Fear'
    },
    {
      icon: Lightbulb,
      title: 'Practical & Visual Learning',
      description: 'Complex math derivations and physics/chemistry concepts explained using real-world analogies and visual physical models.',
      badge: 'Clear Logic'
    },
  ];

  return (
    <section id="why-us" className="py-20 md:py-28 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-extrabold uppercase tracking-widest"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>The Home Tuition Advantage</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase">
            Why Choose <span className="text-blue-500">Home Tuition in Kathmandu</span>?
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            We combine high academic standards with unmatched personal care so every student transforms from feeling overwhelmed to achieving top exam ranks.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-blue-500/60 shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3.5 rounded-2xl bg-blue-600/20 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-blue-100 text-blue-700">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  <span className="flex items-center space-x-1 text-blue-400">
                    <Sparkles className="w-3 h-3" />
                    <span>In-Home Feature</span>
                  </span>
                  <span className="group-hover:text-blue-400 transition-colors">Verified ★</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
