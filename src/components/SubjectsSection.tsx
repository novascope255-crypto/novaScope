import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  Atom, 
  FlaskConical, 
  ChevronDown, 
  ChevronUp, 
  BookOpen, 
  FileText, 
  Sparkles, 
  CheckCircle,
  Download,
  Zap,
  HelpCircle
} from 'lucide-react';
import { SUBJECTS_DATA } from '../data/initialData';
import { SubjectItem, SubjectTopic } from '../types';

interface SubjectsSectionProps {
  onBookDemoForSubject?: (subjectName: string) => void;
}

export const SubjectsSection: React.FC<SubjectsSectionProps> = ({ onBookDemoForSubject }) => {
  const [selectedSubject, setSelectedSubject] = useState<'math' | 'physics' | 'chemistry'>('math');
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);

  const getSubjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'Calculator':
        return <Calculator className="w-8 h-8" />;
      case 'Atom':
        return <Atom className="w-8 h-8" />;
      case 'FlaskConical':
        return <FlaskConical className="w-8 h-8" />;
      default:
        return <BookOpen className="w-8 h-8" />;
    }
  };

  const activeSubjectData = SUBJECTS_DATA.find((s) => s.id === selectedSubject) || SUBJECTS_DATA[0];

  return (
    <section id="subjects" className="py-20 md:py-28 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      
      {/* Background Glows */}
      <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-sky-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-extrabold uppercase tracking-widest"
          >
            <BookOpen className="w-3.5 h-3.5 text-blue-600" />
            <span>Specialized STEM Curriculum</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase">
            Subjects Offered for <span className="text-blue-500">Home Tuition</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            In-depth, structured 1-on-1 curriculum for Mathematics, Physics, and Chemistry. Select a subject below to explore chapter breakdowns, sample formulas, and syllabus coverage.
          </p>
        </div>

        {/* Subject Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {SUBJECTS_DATA.map((subject) => {
            const isSelected = selectedSubject === subject.id;
            return (
              <motion.button
                key={subject.id}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSelectedSubject(subject.id);
                  setExpandedTopic(null);
                }}
                className={`p-6 rounded-3xl text-left transition-all duration-300 cursor-pointer relative overflow-hidden border ${
                  isSelected
                    ? `bg-slate-900 border-blue-500 shadow-2xl shadow-blue-600/20`
                    : `bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900`
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-blue-600" />
                )}

                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3.5 rounded-2xl bg-blue-600/20 text-blue-400 font-bold`}>
                    {getSubjectIcon(subject.iconName)}
                  </div>
                  <span className={`text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-blue-100 text-blue-700`}>
                    SEE • NEB +2
                  </span>
                </div>

                <h3 className="text-xl font-black text-white mb-1 uppercase tracking-tight">{subject.name}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 uppercase tracking-wider font-medium">{subject.tagline}</p>

                <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                  <span className={isSelected ? 'text-blue-400' : 'text-slate-500'}>
                    {subject.topics.length} Key Modules
                  </span>
                  <span className="text-blue-400 flex items-center space-x-1">
                    <span>View Syllabus</span>
                    <span>→</span>
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Subject Detailed Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSubjectData.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="p-6 md:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-8 backdrop-blur-xl"
          >
            {/* Header Box */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <div className={`p-3 rounded-xl ${activeSubjectData.badgeColor}`}>
                    {getSubjectIcon(activeSubjectData.iconName)}
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                      {activeSubjectData.name} Master Syllabus
                    </h3>
                    <p className="text-xs sm:text-sm text-sky-400 font-medium">
                      {activeSubjectData.tagline}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 pt-1 max-w-3xl">
                  {activeSubjectData.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => onBookDemoForSubject?.(activeSubjectData.name)}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-500/25 hover:shadow-sky-500/40 transition-all cursor-pointer flex items-center justify-center space-x-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Request {activeSubjectData.name} Demo</span>
                </button>
              </div>
            </div>

            {/* Syllabus Badges */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Target Exam Coverage in Nepal:
              </span>
              <div className="flex flex-wrap gap-2">
                {activeSubjectData.syllabusCoverage.map((item, idx) => (
                  <span
                    key={idx}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-medium border border-slate-700"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Chapters & Topics Accordion Grid */}
            <div className="space-y-4 pt-2">
              <h4 className="text-lg font-bold text-white flex items-center space-x-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <span>Chapter Breakdown & Key Concepts</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeSubjectData.topics.map((topic: SubjectTopic) => {
                  const isExpanded = expandedTopic === topic.id;
                  return (
                    <div
                      key={topic.id}
                      className={`p-5 rounded-2xl transition-all border ${
                        isExpanded
                          ? 'bg-slate-800/90 border-sky-500/60 shadow-lg'
                          : 'bg-slate-800/40 border-slate-700/60 hover:border-slate-600'
                      }`}
                    >
                      <button
                        onClick={() => setExpandedTopic(isExpanded ? null : topic.id)}
                        className="w-full flex items-center justify-between text-left focus:outline-none cursor-pointer"
                      >
                        <div className="space-y-1 pr-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-900/50 text-sky-300 border border-blue-500/30">
                            {topic.examWeightage}
                          </span>
                          <h5 className="text-base font-bold text-white group-hover:text-sky-300">
                            {topic.title}
                          </h5>
                        </div>
                        <div className="p-1.5 rounded-lg bg-slate-700 text-slate-300">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </button>

                      <p className="text-xs text-slate-300 mt-2 line-clamp-2">
                        {topic.description}
                      </p>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="mt-4 pt-4 border-t border-slate-700/60 space-y-3"
                          >
                            <div>
                              <span className="text-[11px] font-bold text-sky-400 uppercase tracking-wider block mb-1.5">
                                High-Yield Exam Concepts:
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {topic.keyConcepts.map((concept, cIdx) => (
                                  <span
                                    key={cIdx}
                                    className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-200 text-xs font-mono border border-slate-700"
                                  >
                                    • {concept}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {topic.sampleFormula && (
                              <div className="p-3 rounded-xl bg-slate-950 border border-blue-500/30 text-xs font-mono text-sky-200">
                                <span className="text-[10px] font-sans font-bold text-slate-400 block mb-1">
                                  Core Formula / Key Derivation:
                                </span>
                                <code>{topic.sampleFormula}</code>
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
