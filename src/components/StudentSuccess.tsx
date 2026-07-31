import React from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  TrendingUp, 
  Users, 
  Award, 
  Sparkles, 
  CheckCircle2, 
  Star 
} from 'lucide-react';

export const StudentSuccess: React.FC = () => {
  const stats = [
    { label: 'Students Mentored', value: '200+', detail: 'SEE, NEB +2 & A-Levels', percent: 98 },
    { label: 'Success Rate', value: '95%', detail: 'A/A+ Board Exam Marks', percent: 95 },
    { label: 'Years Experience', value: '5+', detail: 'Kathmandu Home Tuition', percent: 92 },
    { label: 'Happy Parents', value: '100s', detail: '5-Star Reviews & Ratings', percent: 100 },
  ];

  const transformations = [
    {
      student: 'Aarav Shrestha',
      college: 'St. Xavier’s College, Maitighar',
      level: 'NEB Class 12 Physics',
      before: '62% (C+)',
      after: '94% (A+)',
      increase: '+32% Boost',
      quote: 'Physics derivations became my favorite topic after 3 months of home tuition.'
    },
    {
      student: 'Subhash Thapa',
      college: 'Ghattekulo, Kathmandu',
      level: 'SEE Opt. Mathematics',
      before: 'GPA 2.8',
      after: 'GPA 3.95',
      increase: 'Top Rank A+',
      quote: 'Secured full marks in Trigonometry and Vectors in board exam.'
    },
    {
      student: 'Prashant Adhikari',
      college: 'Prasadi Academy',
      level: 'Class 12 Chemistry & IOE Prep',
      before: 'Failed Mock',
      after: 'IOE Rank 142',
      increase: 'Pass with Merit',
      quote: 'Organic reaction mechanisms made complete sense with handwritten flowcharts.'
    }
  ];

  return (
    <section id="success" className="py-20 md:py-28 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-extrabold uppercase tracking-widest"
          >
            <Trophy className="w-3.5 h-3.5 text-blue-600" />
            <span>Proven Academic Results</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase">
            Student <span className="text-blue-500">Success & Track Record</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Real metrics, measurable score increases, and transformed confidence across Kathmandu.
          </p>
        </div>

        {/* Animated Counter Stats Grid with Circular Indicators */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12 }}
              className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-blue-500/50 shadow-xl text-center space-y-3 relative overflow-hidden group"
            >
              {/* Circular Progress Bar Representation */}
              <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="40"
                    cy="40"
                    r="34"
                    className="stroke-slate-800"
                    strokeWidth="6"
                    fill="transparent"
                  />
                  <motion.circle
                    cx="40"
                    cy="40"
                    r="34"
                    className="stroke-blue-500"
                    strokeWidth="6"
                    strokeDasharray={213}
                    initial={{ strokeDashoffset: 213 }}
                    whileInView={{ strokeDashoffset: 213 - (213 * stat.percent) / 100 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
                <span className="absolute text-xl font-black text-white group-hover:text-sky-300 transition-colors">
                  {stat.value}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-white">{stat.label}</h3>
                <p className="text-xs text-slate-400">{stat.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Grade Transformation Stories */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold text-white flex items-center justify-center space-x-2">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
              <span>Real Score Improvement Transformations</span>
            </h3>
            <p className="text-xs text-slate-400">Verified board exam marksheets & entrance ranks</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {transformations.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-sky-400 px-2.5 py-1 rounded-full bg-blue-900/40 border border-blue-500/30">
                      {item.level}
                    </span>
                    <span className="text-xs font-extrabold text-emerald-400 px-2.5 py-1 rounded-full bg-emerald-950 border border-emerald-800">
                      {item.increase}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-white">{item.student}</h4>
                    <p className="text-xs text-slate-400">{item.college}</p>
                  </div>

                  {/* Score Before/After Bar */}
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Initial Level:</span>
                      <span className="font-bold text-rose-400">{item.before}</span>
                    </div>
                    <div className="text-slate-500 font-bold">➔</div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">After Tuition:</span>
                      <span className="font-bold text-emerald-400">{item.after}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 italic">
                    "{item.quote}"
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center space-x-1 text-amber-400 text-xs">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                  <span className="text-slate-400 text-[11px] font-medium ml-1">Verified Result</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
