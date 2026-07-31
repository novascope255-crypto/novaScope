import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Users, 
  Calendar, 
  Plus, 
  CheckCircle, 
  X, 
  Trash2, 
  FileText, 
  Bell, 
  Search, 
  Edit, 
  MessageSquare,
  Lock,
  Sparkles,
  Key,
  Camera
} from 'lucide-react';
import { 
  DemoBooking, 
  StudentProfile, 
  TestScore, 
  StudyMaterial, 
  Announcement, 
  InquiryMessage 
} from '../types';
import { TEACHER_INFO } from '../data/initialData';

interface AdminDashboardProps {
  demoBookings: DemoBooking[];
  setDemoBookings: React.Dispatch<React.SetStateAction<DemoBooking[]>>;
  students: StudentProfile[];
  setStudents: React.Dispatch<React.SetStateAction<StudentProfile[]>>;
  materials: StudyMaterial[];
  setMaterials: React.Dispatch<React.SetStateAction<StudyMaterial[]>>;
  announcements: Announcement[];
  setAnnouncements: React.Dispatch<React.SetStateAction<Announcement[]>>;
  inquiries: InquiryMessage[];
  onExitAdmin: () => void;
  teacherPhoto?: string;
  onOpenEditPhoto?: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  demoBookings,
  setDemoBookings,
  students,
  setStudents,
  materials,
  setMaterials,
  announcements,
  setAnnouncements,
  inquiries,
  onExitAdmin,
  teacherPhoto,
  onOpenEditPhoto,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [activeTab, setActiveTab] = useState<'bookings' | 'students' | 'materials' | 'announcements' | 'inquiries'>('bookings');

  // Form states for adding items
  const [newAnnTitle, setNewAnnTitle] = useState('');
  const [newAnnContent, setNewAnnContent] = useState('');

  const [newMatTitle, setNewMatTitle] = useState('');
  const [newMatSubject, setNewMatSubject] = useState<'Mathematics' | 'Physics' | 'Chemistry' | 'General'>('Physics');
  const [newMatDesc, setNewMatDesc] = useState('');

  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === '9845471435' || passcode === 'admin' || passcode === '1234') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect Passcode! Try 9845471435 or click Quick Unlock.');
    }
  };

  const updateBookingStatus = (id: string, status: 'approved' | 'completed' | 'cancelled') => {
    setDemoBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnTitle || !newAnnContent) return;

    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      title: newAnnTitle,
      content: newAnnContent,
      date: new Date().toISOString().split('T')[0],
      priority: 'important',
    };

    setAnnouncements([newAnn, ...announcements]);
    setNewAnnTitle('');
    setNewAnnContent('');
  };

  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMatTitle) return;

    const newMat: StudyMaterial = {
      id: `sm-${Date.now()}`,
      title: newMatTitle,
      subject: newMatSubject,
      gradeLevel: 'NEB Class 11 & 12',
      type: 'lecture_note',
      fileSize: '3.2 MB',
      downloadCount: 0,
      description: newMatDesc || 'Comprehensive handwritten revision notes.',
      downloadUrl: '#',
    };

    setMaterials([newMat, ...materials]);
    setNewMatTitle('');
    setNewMatDesc('');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-32 pb-16 bg-slate-950 flex items-center justify-center p-4 text-white">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-600/20 flex items-center justify-center text-blue-400">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[10px] font-extrabold uppercase tracking-widest inline-block">
              Teacher Access
            </span>
            <h2 className="text-2xl font-black text-white uppercase tracking-tight">Teacher Abhishek Portal</h2>
            <p className="text-xs text-slate-400 font-light">Enter teacher passcode or tap Quick Passcode to manage tuition bookings and students.</p>
          </div>

          <form onSubmit={handlePasscodeSubmit} className="space-y-4">
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter passcode (9845471435)"
              className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-center text-white font-mono text-sm focus:outline-none focus:border-blue-500"
            />

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-600/30 cursor-pointer transition-all"
            >
              Verify Passcode
            </button>
          </form>

          <button
            onClick={() => setIsAuthenticated(true)}
            className="w-full py-2.5 rounded-xl bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-bold hover:bg-emerald-900 transition-colors cursor-pointer flex items-center justify-center space-x-1.5"
          >
            <Key className="w-3.5 h-3.5" />
            <span>Quick Admin Access (Teacher Mode)</span>
          </button>

          <button
            onClick={onExitAdmin}
            className="text-xs text-slate-500 hover:text-slate-300 cursor-pointer block mx-auto"
          >
            ← Back to Main Website
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-16 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin Header */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative group shrink-0">
              <img
                src={teacherPhoto || TEACHER_INFO.portraitUrl}
                alt={TEACHER_INFO.fullName}
                className="w-14 h-14 rounded-2xl object-cover object-top border-2 border-blue-500 shadow-lg"
              />
              {onOpenEditPhoto && (
                <button
                  type="button"
                  onClick={onOpenEditPhoto}
                  className="absolute -bottom-1 -right-1 p-1 rounded-full bg-blue-600 text-white shadow-md hover:bg-blue-500 cursor-pointer"
                  title="Edit Teacher Photo"
                >
                  <Camera className="w-3 h-3" />
                </button>
              )}
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 text-[10px] font-extrabold uppercase tracking-wider">
                  Admin Mode Active
                </span>
                <span className="text-xs text-blue-400 font-bold uppercase tracking-wider">{TEACHER_INFO.fullName}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">Control Panel & Management</h1>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {onOpenEditPhoto && (
              <button
                type="button"
                onClick={onOpenEditPhoto}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider flex items-center space-x-2 cursor-pointer shadow-lg shadow-blue-600/30 transition-all"
              >
                <Camera className="w-4 h-4" />
                <span>Edit Photo</span>
              </button>
            )}
            <button
              type="button"
              onClick={onExitAdmin}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold uppercase tracking-wider border border-slate-700 cursor-pointer transition-all"
            >
              Exit Admin Panel
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 border-b border-slate-800 overflow-x-auto pb-2">
          {[
            { id: 'bookings', label: `Demo Requests (${demoBookings.length})` },
            { id: 'students', label: `Student Roster (${students.length})` },
            { id: 'materials', label: 'Manage Study Notes' },
            { id: 'announcements', label: 'Post Announcements' },
            { id: 'inquiries', label: `Parent Inquiries (${inquiries.length})` },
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

        {/* Tab 1: Demo Bookings */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Demo Class Requests from Kathmandu</h3>

            <div className="space-y-3">
              {demoBookings.map((b) => (
                <div
                  key={b.id}
                  className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-base font-bold text-white">{b.studentName}</h4>
                      <span className="text-xs font-bold text-sky-400">({b.phone})</span>
                    </div>
                    <p className="text-xs text-slate-300">
                      Subject: <strong>{b.subject}</strong> • Grade: {b.grade} • Area: {b.locationArea}
                    </p>
                    {b.additionalNotes && (
                      <p className="text-xs text-slate-400 italic">Notes: "{b.additionalNotes}"</p>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    {b.status === 'pending' && (
                      <button
                        onClick={() => updateBookingStatus(b.id, 'approved')}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                      >
                        Approve Demo
                      </button>
                    )}
                    {b.status !== 'completed' && (
                      <button
                        onClick={() => updateBookingStatus(b.id, 'completed')}
                        className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
                      >
                        Mark Completed
                      </button>
                    )}
                    <button
                      onClick={() => updateBookingStatus(b.id, 'cancelled')}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 text-rose-400 text-xs font-bold hover:bg-slate-700 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Students */}
        {activeTab === 'students' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Enrolled Students List</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {students.map((st) => (
                <div key={st.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-base font-bold text-white">{st.name}</h4>
                      <p className="text-xs text-sky-400">{st.studentId} • {st.grade}</p>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded">
                      {st.overallPerformance}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">School: {st.schoolName}</p>
                  <p className="text-xs text-slate-400">Address: {st.addressArea}</p>
                  <p className="text-xs text-slate-400">Phone: {st.phone}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Study Notes */}
        {activeTab === 'materials' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-white">Upload New Study Material PDF</h3>
              <form onSubmit={handleAddMaterial} className="space-y-3">
                <input
                  type="text"
                  required
                  value={newMatTitle}
                  onChange={(e) => setNewMatTitle(e.target.value)}
                  placeholder="Material Title (e.g. Physics Formula Sheet)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                />

                <select
                  value={newMatSubject}
                  onChange={(e) => setNewMatSubject(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                >
                  <option value="Mathematics">Mathematics</option>
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="General">General</option>
                </select>

                <textarea
                  rows={3}
                  value={newMatDesc}
                  onChange={(e) => setNewMatDesc(e.target.value)}
                  placeholder="Description of contents..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white resize-none"
                />

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold text-xs cursor-pointer"
                >
                  Add Study Material
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <h3 className="text-lg font-bold text-white">Current Uploaded Materials ({materials.length})</h3>
              {materials.map((m) => (
                <div key={m.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex justify-between items-center text-xs">
                  <div>
                    <h4 className="font-bold text-white">{m.title}</h4>
                    <span className="text-sky-400">{m.subject} • {m.fileSize}</span>
                  </div>
                  <button
                    onClick={() => setMaterials(materials.filter((mat) => mat.id !== m.id))}
                    className="p-1.5 rounded bg-slate-800 text-rose-400 hover:bg-slate-700 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Post Announcements */}
        {activeTab === 'announcements' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-white">Post Student Announcement</h3>
              <form onSubmit={handleAddAnnouncement} className="space-y-3">
                <input
                  type="text"
                  required
                  value={newAnnTitle}
                  onChange={(e) => setNewAnnTitle(e.target.value)}
                  placeholder="Announcement Headline..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                />

                <textarea
                  required
                  rows={4}
                  value={newAnnContent}
                  onChange={(e) => setNewAnnContent(e.target.value)}
                  placeholder="Details regarding upcoming board test series, revision batches..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white resize-none"
                />

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs cursor-pointer"
                >
                  Publish Announcement
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <h3 className="text-lg font-bold text-white">Published Announcements</h3>
              {announcements.map((a) => (
                <div key={a.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1 text-xs">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-white">{a.title}</h4>
                    <span className="text-[10px] text-slate-400">{a.date}</span>
                  </div>
                  <p className="text-slate-300">{a.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
