import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  BookOpen, 
  Download, 
  Calendar, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  FileText, 
  Sparkles,
  ShieldCheck,
  Search,
  Award,
  Bell
} from 'lucide-react';
import { 
  StudentProfile, 
  TestScore, 
  AttendanceRecord, 
  StudyMaterial, 
  DemoBooking,
  Announcement 
} from '../types';

interface StudentDashboardProps {
  students: StudentProfile[];
  testScores: TestScore[];
  attendance: AttendanceRecord[];
  materials: StudyMaterial[];
  demoBookings: DemoBooking[];
  announcements: Announcement[];
  onSwitchToAdmin: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  students,
  testScores,
  attendance,
  materials,
  demoBookings,
  announcements,
  onSwitchToAdmin,
}) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || 'st-01');
  const [activeTab, setActiveTab] = useState<'overview' | 'materials' | 'scores' | 'attendance' | 'bookings'>('overview');
  const [searchMaterial, setSearchMaterial] = useState('');

  const currentStudent = students.find((s) => s.id === selectedStudentId) || students[0];
  const studentScores = testScores.filter((sc) => sc.studentId === currentStudent?.id);
  const studentAttendance = attendance.filter((a) => a.studentId === currentStudent?.id);

  const filteredMaterials = materials.filter((m) =>
    m.title.toLowerCase().includes(searchMaterial.toLowerCase()) ||
    m.subject.toLowerCase().includes(searchMaterial.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-28 pb-16 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header Banner */}
        <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[10px] font-extrabold uppercase tracking-widest">
                Student Portal
              </span>
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider flex items-center space-x-1">
                <CheckCircle className="w-3.5 h-3.5 inline" />
                <span>Active 2026 Batch</span>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              Welcome Back, <span className="text-blue-400">{currentStudent?.name || 'Student'}</span>!
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 uppercase tracking-wider font-medium">
              {currentStudent?.grade} • {currentStudent?.schoolName} • {currentStudent?.addressArea}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Student Select Dropdown */}
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 focus:outline-none focus:border-sky-500"
            >
              {students.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.name} ({st.studentId})
                </option>
              ))}
            </select>

            {/* Switch to Admin CTA */}
            <button
              onClick={onSwitchToAdmin}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Teacher Admin Portal</span>
            </button>
          </div>
        </div>

        {/* Announcements Ticker */}
        {announcements.length > 0 && (
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center space-x-3 text-xs">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 flex-shrink-0">
              <Bell className="w-4 h-4 animate-bounce" />
            </div>
            <div className="space-y-0.5 overflow-hidden">
              <span className="font-bold text-amber-300 block">
                Announcement: {announcements[0].title}
              </span>
              <p className="text-slate-300 truncate">{announcements[0].content}</p>
            </div>
          </div>
        )}

        {/* Metrics Overview Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Overall Exam Score</span>
            <p className="text-2xl font-black text-emerald-400">{currentStudent?.overallPerformance}%</p>
            <span className="text-[11px] text-slate-400 font-medium">A+ Grade Average</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Class Attendance</span>
            <p className="text-2xl font-black text-sky-400">{currentStudent?.attendanceRate}%</p>
            <span className="text-[11px] text-slate-400 font-medium">Punctual & Disciplined</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Enrolled Subjects</span>
            <p className="text-lg font-bold text-white">{currentStudent?.enrolledSubjects.join(' & ')}</p>
            <span className="text-[11px] text-slate-400 font-medium">Home Tuition</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Study Materials Available</span>
            <p className="text-2xl font-black text-amber-400">{materials.length} PDFs</p>
            <span className="text-[11px] text-slate-400 font-medium">Formula & Notes</span>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="flex space-x-2 border-b border-slate-800 overflow-x-auto pb-2">
          {[
            { id: 'overview', label: 'Progress Overview' },
            { id: 'materials', label: 'Download Study Notes' },
            { id: 'scores', label: 'Test Scores' },
            { id: 'attendance', label: 'Attendance Log' },
            { id: 'bookings', label: 'Demo Class Status' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Score History List */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <span>Recent Test Performance</span>
              </h3>

              <div className="space-y-3">
                {studentScores.map((score) => (
                  <div
                    key={score.id}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-white">{score.testTitle}</h4>
                      <span className="text-xs font-black px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                        {score.scoreObtained} / {score.totalMarks} ({score.gradeLetter})
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">{score.subject} • Date: {score.date}</p>
                    <p className="text-xs text-sky-300 italic pt-1">"{score.remarks}"</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Attendance & Topics Covered */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-sky-400" />
                <span>Recent Home Tuition Classes</span>
              </h3>

              <div className="space-y-3">
                {studentAttendance.map((att) => (
                  <div
                    key={att.id}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-white">{att.subject}</span>
                        <span className="text-[10px] text-slate-400">({att.date})</span>
                      </div>
                      <p className="text-xs text-slate-300">Topic: {att.topicCovered}</p>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                      Present
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Study Materials Tab */}
        {activeTab === 'materials' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <h3 className="text-xl font-bold text-white">Download Formula Sheets & Solution Sets</h3>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchMaterial}
                  onChange={(e) => setSearchMaterial(e.target.value)}
                  placeholder="Search PDFs..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredMaterials.map((mat) => (
                <div
                  key={mat.id}
                  className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-blue-950 text-sky-300 border border-blue-800">
                        {mat.subject} • {mat.gradeLevel}
                      </span>
                      <span className="text-xs text-slate-400">{mat.fileSize}</span>
                    </div>
                    <h4 className="text-base font-bold text-white">{mat.title}</h4>
                    <p className="text-xs text-slate-300">{mat.description}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">{mat.downloadCount} Downloads</span>
                    <button
                      onClick={() => alert(`Downloading ${mat.title}...`)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer shadow-md"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Demo Class Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Your Demo Class Requests</h3>

            <div className="space-y-3">
              {demoBookings.map((b) => (
                <div
                  key={b.id}
                  className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-base font-bold text-white">{b.studentName}</h4>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-blue-900 text-sky-300">
                        {b.subject}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">
                      Grade: {b.grade} • Area: {b.locationArea} • Preferred Slot: {b.preferredTime}
                    </p>
                  </div>

                  <span className={`text-xs font-bold px-3 py-1 rounded-full text-center ${
                    b.status === 'approved'
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      : 'bg-amber-950 text-amber-300 border border-amber-800'
                  }`}>
                    Status: {b.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
