import React from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  BookOpen, 
  GraduationCap, 
  Award, 
  CheckCircle, 
  Target, 
  MapPin, 
  Sparkles,
  Briefcase,
  Heart,
  Camera
} from 'lucide-react';
import { TEACHER_INFO } from '../data/initialData';

interface AboutSectionProps {
  teacherPhoto?: string;
  teacherPhotoZoom?: number;
  onOpenEditPhoto?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  teacherPhoto,
  teacherPhotoZoom = 100,
  onOpenEditPhoto,
}) => {
  const photo = teacherPhoto || TEACHER_INFO.portraitUrl;

  const skills = [
    { name: 'Mathematics (Calculus, Algebra, Geometry)', percentage: 98, color: 'bg-blue-600' },
    { name: 'Physics (Mechanics, Optics, Electromagnetism)', percentage: 96, color: 'bg-blue-500' },
    { name: 'Chemistry (Organic, Physical, Inorganic)', percentage: 95, color: 'bg-indigo-600' },
    { name: 'Student Mentorship & Board Exam Strategy', percentage: 99, color: 'bg-blue-700' },
  ];

  const timelineEvents = [
    {
      year: '2019 - 2021',
      title: 'Top Academic Distinction & STEM Foundations',
      description: 'Graduated with highest honors in Physical Sciences; began tutoring SEE & Class 11 students in Kathmandu.'
    },
    {
      year: '2021 - 2023',
      title: 'Expansion of 1-on-1 Home Tuition Network',
      description: 'Built specialized curriculum for NEB (+2 Science) Math & Physics across Baneshwor, Lazimpat, and Lalitpur.'
    },
    {
      year: '2023 - Present',
      title: 'Master Educator & Entrance Prep Specialist',
      description: 'Successfully mentored over 200+ students with 95% achieving A/A+ grades in board exams and top IOE/IOM ranks.'
    }
  ];

  const achievements = [
    { icon: GraduationCap, title: '200+ Students Taught', desc: 'Personalized 1-on-1 sessions' },
    { icon: Award, title: '95% Board A/A+ Grade', desc: 'Proven exam scoring methods' },
    { icon: Briefcase, title: '5+ Years Experience', desc: 'In-home tutoring across KTM' },
    { icon: Heart, title: 'Parent Satisfaction', desc: 'Transparent weekly updates' },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-extrabold uppercase tracking-widest"
          >
            <User className="w-3.5 h-3.5 text-blue-600" />
            <span>Meet Your Educator</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase">
            About Teacher <span className="text-blue-500">Abhishek</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Passionate educator dedicated to building conceptual mastery, mathematical logic, and scientific intuition for students in Kathmandu.
          </p>
        </div>

        {/* Profile Card & Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left Column: Teacher Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl p-3 bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
              <div className="rounded-2xl overflow-hidden aspect-[3/4] bg-slate-950 relative group">
                <img
                  src={photo}
                  alt="Teacher Abhishek Portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  style={{ transform: `scale(${teacherPhotoZoom / 100})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

                {/* Edit Photo Floating Overlay Button */}
                {onOpenEditPhoto && (
                  <button
                    type="button"
                    onClick={onOpenEditPhoto}
                    className="absolute top-4 right-4 z-20 flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-blue-600 text-white text-xs font-extrabold uppercase tracking-wider border border-slate-700/80 shadow-2xl backdrop-blur-md transition-all hover:scale-105 cursor-pointer group/editbtn"
                    title="Edit Teacher Abhishek's Photo"
                  >
                    <Camera className="w-4 h-4 text-blue-400 group-hover/editbtn:text-white transition-colors" />
                    <span>Edit Photo</span>
                  </button>
                )}

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-800 space-y-1 z-10">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white uppercase tracking-tight">{TEACHER_INFO.fullName}</h3>
                    {onOpenEditPhoto && (
                      <button
                        type="button"
                        onClick={onOpenEditPhoto}
                        className="text-[10px] font-extrabold uppercase tracking-wider text-blue-400 hover:text-blue-300 underline cursor-pointer"
                      >
                        Change
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-blue-400 font-bold uppercase tracking-wider">{TEACHER_INFO.title}</p>
                  <p className="text-[11px] text-slate-400 font-semibold flex items-center space-x-1 pt-1 uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5 text-blue-500 inline" />
                    <span>Based in Kathmandu, Nepal</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Teaching Philosophy & Mission */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 text-blue-400 font-bold text-xs uppercase tracking-widest">
                <Target className="w-4 h-4" />
                <span>Teaching Philosophy</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                "Understanding the 'Why' Before Applying the 'How'"
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                {TEACHER_INFO.bio}
              </p>
            </div>

            {/* Mission Statement Box */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3 relative overflow-hidden">
              <h4 className="text-xs font-extrabold text-blue-400 uppercase tracking-widest flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>Our Core Mission</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                "To eliminate fear in Mathematics, Physics, and Chemistry by replacing dry formula memorization with intuitive visual derivation, personalized pacing, and disciplined problem solving directly in the comfort of a student's home."
              </p>
            </div>

            {/* Skill Bars */}
            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Subject & Mentorship Proficiency
              </h4>

              <div className="space-y-3">
                {skills.map((skill, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                      <span className="text-slate-200">{skill.name}</span>
                      <span className="text-blue-400">{skill.percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: idx * 0.15 }}
                        className={`h-full rounded-full ${skill.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        </div>

        {/* Achievement Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {achievements.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition-all text-center space-y-2 group"
              >
                <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-white uppercase tracking-tight">{item.title}</h4>
                <p className="text-xs text-slate-400 uppercase font-semibold text-[10px] tracking-wider">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Experience Timeline */}
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold text-white uppercase tracking-tight">Educational & Mentorship Journey</h3>
            <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">Step-by-step commitment to excellence in Kathmandu</p>
          </div>

          <div className="relative border-l-2 border-blue-600 ml-4 md:ml-32 space-y-8 pl-6 md:pl-8">
            {timelineEvents.map((evt, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative group"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-4 border-slate-950 group-hover:bg-blue-400 transition-colors" />

                {/* Year tag for desktop */}
                <div className="hidden md:block absolute -left-36 top-1 text-xs font-bold text-blue-400 w-24 text-right uppercase tracking-wider">
                  {evt.year}
                </div>

                <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-1.5">
                  <span className="md:hidden inline-block text-xs font-bold text-blue-400 mb-1 uppercase tracking-wider">
                    {evt.year}
                  </span>
                  <h4 className="text-base font-bold text-white uppercase tracking-wider">{evt.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {evt.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
