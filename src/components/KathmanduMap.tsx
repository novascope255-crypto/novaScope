import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Clock, Users, CheckCircle, Shield } from 'lucide-react';
import { KATHMANDU_LOCATIONS } from '../data/initialData';

export const KathmanduMap: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState(KATHMANDU_LOCATIONS[0]);

  return (
    <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-emerald-400" />
            <span>Kathmandu Valley Location Coverage Map</span>
          </h3>
          <p className="text-xs text-slate-400">
            Doorstep home tuition service available across all major areas in Kathmandu, Lalitpur, and Bhaktapur.
          </p>
        </div>
        <div className="text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center space-x-1.5 self-start md:self-auto">
          <Shield className="w-4 h-4" />
          <span>Active Doorstep Service</span>
        </div>
      </div>

      {/* Area Pills Grid */}
      <div>
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
          Select Your Area in Kathmandu Valley:
        </span>
        <div className="flex flex-wrap gap-2">
          {KATHMANDU_LOCATIONS.map((loc) => {
            const isSelected = selectedLocation.name === loc.name;
            return (
              <button
                key={loc.name}
                onClick={() => setSelectedLocation(loc)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center space-x-1.5 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30 font-bold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
                }`}
              >
                <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-sky-400'}`} />
                <span>{loc.name}</span>
                {loc.isPopular && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" title="Popular Area" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Location Details Box */}
      <motion.div
        key={selectedLocation.name}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-5 rounded-2xl bg-slate-950 border border-blue-500/30 grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Selected Zone:</span>
          <h4 className="text-base font-bold text-white flex items-center space-x-1.5">
            <span>{selectedLocation.name}</span>
          </h4>
          <span className="text-xs text-sky-400 font-medium">{selectedLocation.district} District</span>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Estimated Tutor Travel Time:</span>
          <p className="text-base font-bold text-emerald-400 flex items-center space-x-1">
            <Clock className="w-4 h-4 inline" />
            <span>{selectedLocation.estimatedTravelTime}</span>
          </p>
          <span className="text-xs text-slate-400">Direct In-Person Commute</span>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Active Home Tuition Students:</span>
          <p className="text-base font-bold text-sky-300 flex items-center space-x-1">
            <Users className="w-4 h-4 inline" />
            <span>{selectedLocation.activeStudents} Students Enrolled</span>
          </p>
          <span className="text-xs text-emerald-400">100% Home Delivery</span>
        </div>
      </motion.div>
    </div>
  );
};
