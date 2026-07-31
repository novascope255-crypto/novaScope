import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HelpCircle, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  PhoneCall, 
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { FAQ_DATA } from '../data/initialData';
import { TEACHER_INFO } from '../data/initialData';

export const FaqSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>('f1');

  const categories = ['all', 'Demo Class', 'Location Coverage', 'Fees & Schedule', 'Teaching Method'];

  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className="py-20 md:py-28 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-extrabold uppercase tracking-widest"
          >
            <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
            <span>Got Questions?</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase">
            Frequently Asked <span className="text-blue-500">Questions</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
            Find immediate answers regarding demo class booking, tuition schedules, fees, and location coverage across Kathmandu Valley.
          </p>
        </div>

        {/* Live Search Bar */}
        <div className="relative mb-8 max-w-xl mx-auto">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g. demo class, fees, Baneshwor, SEE, NEB)..."
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-950 border border-slate-700 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-sky-500 transition-colors shadow-inner"
          />
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat === 'all' ? 'All Questions' : cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`p-5 rounded-2xl transition-all border ${
                    isOpen
                      ? 'bg-slate-800/90 border-sky-500/60 shadow-xl'
                      : 'bg-slate-800/40 border-slate-700/60 hover:border-slate-600'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between text-left focus:outline-none cursor-pointer"
                  >
                    <div className="flex items-center space-x-3 pr-2">
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-blue-900/50 text-sky-300 border border-blue-500/30">
                        {faq.category}
                      </span>
                      <h3 className="text-base font-bold text-white group-hover:text-sky-300">
                        {faq.question}
                      </h3>
                    </div>
                    <div className="p-1.5 rounded-xl bg-slate-700 text-slate-300">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-4 pt-4 border-t border-slate-700/60"
                      >
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <div className="text-center p-8 bg-slate-950 rounded-2xl border border-slate-800 text-slate-400">
              No matching questions found. Feel free to call Abhishek Sir directly!
            </div>
          )}
        </div>

        {/* Direct Contact Prompt Banner */}
        <div className="mt-12 p-6 rounded-3xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base font-bold text-white">Have a specific question about your location or grade?</h4>
            <p className="text-xs text-slate-400">Abhishek Sir is just a quick phone call or WhatsApp message away.</p>
          </div>
          <div className="flex items-center space-x-3">
            <a
              href={`tel:${TEACHER_INFO.phone}`}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center space-x-1.5 transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call {TEACHER_INFO.phone}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
