/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageLoader } from './components/PageLoader';
import { SeoMeta } from './components/SeoMeta';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SubjectsSection } from './components/SubjectsSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { StudentSuccess } from './components/StudentSuccess';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { DemoClassModal } from './components/DemoClassModal';
import { EditPhotoModal } from './components/EditPhotoModal';
import { StudentDashboard } from './components/StudentDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';

import { NavTab, DemoBooking, InquiryMessage, StudentProfile, StudyMaterial, Announcement, TestScore, AttendanceRecord } from './types';
import { 
  INITIAL_DEMO_BOOKINGS, 
  INITIAL_STUDENTS, 
  INITIAL_STUDY_MATERIALS, 
  INITIAL_ANNOUNCEMENTS, 
  INITIAL_SCORES, 
  INITIAL_ATTENDANCE,
  TEACHER_INFO
} from './data/initialData';

export default function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [editPhotoModalOpen, setEditPhotoModalOpen] = useState(false);
  const [defaultSubjectForDemo, setDefaultSubjectForDemo] = useState<string>('All Three');

  // Teacher Photo Customization State
  const [teacherPhoto, setTeacherPhoto] = useState<string>(() => {
    return localStorage.getItem('teacher_abhishek_photo') || TEACHER_INFO.portraitUrl;
  });
  const [teacherPhotoZoom, setTeacherPhotoZoom] = useState<number>(() => {
    const saved = localStorage.getItem('teacher_abhishek_photo_zoom');
    return saved ? Number(saved) : 100;
  });

  // Application State
  const [demoBookings, setDemoBookings] = useState<DemoBooking[]>(INITIAL_DEMO_BOOKINGS);
  const [students, setStudents] = useState<StudentProfile[]>(INITIAL_STUDENTS);
  const [materials, setMaterials] = useState<StudyMaterial[]>(INITIAL_STUDY_MATERIALS);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [testScores] = useState<TestScore[]>(INITIAL_SCORES);
  const [attendance] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE);
  const [inquiries, setInquiries] = useState<InquiryMessage[]>([]);

  const handleOpenDemoModal = (subject: string = 'All Three') => {
    setDefaultSubjectForDemo(subject);
    setDemoModalOpen(true);
  };

  const handleBookingSubmitted = (newBooking: DemoBooking) => {
    setDemoBookings([newBooking, ...demoBookings]);
  };

  const handleInquirySubmitted = (newInquiry: InquiryMessage) => {
    setInquiries([newInquiry, ...inquiries]);
  };

  const handleSavePhoto = (newPhotoUrl: string, zoomLevel: number = 100) => {
    setTeacherPhoto(newPhotoUrl);
    setTeacherPhotoZoom(zoomLevel);
    localStorage.setItem('teacher_abhishek_photo', newPhotoUrl);
    localStorage.setItem('teacher_abhishek_photo_zoom', String(zoomLevel));
  };

  const handleResetPhoto = () => {
    setTeacherPhoto(TEACHER_INFO.portraitUrl);
    setTeacherPhotoZoom(100);
    localStorage.removeItem('teacher_abhishek_photo');
    localStorage.removeItem('teacher_abhishek_photo_zoom');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-blue-500 selection:text-white">
      {/* Page Load Screen */}
      {!loadingComplete && <PageLoader onComplete={() => setLoadingComplete(true)} />}

      {/* SEO Schema injection */}
      <SeoMeta />

      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenDemoModal={() => handleOpenDemoModal('All Three')}
      />

      {/* Main View Router */}
      <main>
        {activeTab === 'dashboard' ? (
          <StudentDashboard
            students={students}
            testScores={testScores}
            attendance={attendance}
            materials={materials}
            demoBookings={demoBookings}
            announcements={announcements}
            onSwitchToAdmin={() => setActiveTab('admin')}
          />
        ) : activeTab === 'admin' ? (
          <AdminDashboard
            demoBookings={demoBookings}
            setDemoBookings={setDemoBookings}
            students={students}
            setStudents={setStudents}
            materials={materials}
            setMaterials={setMaterials}
            announcements={announcements}
            setAnnouncements={setAnnouncements}
            inquiries={inquiries}
            onExitAdmin={() => setActiveTab('home')}
            teacherPhoto={teacherPhoto}
            onOpenEditPhoto={() => setEditPhotoModalOpen(true)}
          />
        ) : (
          <>
            {/* Full Homepage Sections */}
            <HeroSection
              onBookDemo={() => handleOpenDemoModal('All Three')}
              onContactClick={() => {
                const contactEl = document.getElementById('contact');
                contactEl?.scrollIntoView({ behavior: 'smooth' });
              }}
              onExploreSubjects={() => {
                const subEl = document.getElementById('subjects');
                subEl?.scrollIntoView({ behavior: 'smooth' });
              }}
              teacherPhoto={teacherPhoto}
              onOpenEditPhoto={() => setEditPhotoModalOpen(true)}
            />

            <AboutSection
              teacherPhoto={teacherPhoto}
              teacherPhotoZoom={teacherPhotoZoom}
              onOpenEditPhoto={() => setEditPhotoModalOpen(true)}
            />

            <SubjectsSection
              onBookDemoForSubject={(subj) => handleOpenDemoModal(subj)}
            />

            <WhyChooseUs />

            <StudentSuccess />

            <GallerySection />

            <TestimonialsSection />

            <FaqSection />

            <ContactSection onInquirySubmitted={handleInquirySubmitted} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenDemoModal={() => handleOpenDemoModal('All Three')}
      />

      {/* Free Demo Class Pop-up Modal */}
      <DemoClassModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        defaultSubject={defaultSubjectForDemo}
        onBookingSubmitted={handleBookingSubmitted}
      />

      {/* Teacher Abhishek Photo Editor Modal */}
      <EditPhotoModal
        isOpen={editPhotoModalOpen}
        onClose={() => setEditPhotoModalOpen(false)}
        currentPhoto={teacherPhoto}
        defaultZoom={teacherPhotoZoom}
        onSavePhoto={handleSavePhoto}
        onResetPhoto={handleResetPhoto}
      />
    </div>
  );
}
