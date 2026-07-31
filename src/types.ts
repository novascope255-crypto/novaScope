export type NavTab = 
  | 'home' 
  | 'about' 
  | 'subjects' 
  | 'why-us' 
  | 'success' 
  | 'gallery' 
  | 'testimonials' 
  | 'faq' 
  | 'contact' 
  | 'dashboard' 
  | 'admin';

export interface SubjectTopic {
  id: string;
  title: string;
  description: string;
  keyConcepts: string[];
  examWeightage: string;
  sampleFormula?: string;
}

export interface SubjectItem {
  id: 'math' | 'physics' | 'chemistry';
  name: string;
  tagline: string;
  iconName: string;
  gradient: string;
  bgLight: string;
  badgeColor: string;
  description: string;
  topics: SubjectTopic[];
  syllabusCoverage: string[];
  formulaSheetUrl?: string;
}

export interface DemoBooking {
  id: string;
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  grade: string;
  subject: 'Mathematics' | 'Physics' | 'Chemistry' | 'All Three';
  locationArea: string;
  preferredTime: string;
  additionalNotes?: string;
  status: 'pending' | 'approved' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface InquiryMessage {
  id: string;
  name: string;
  phone: string;
  message: string;
  date: string;
  read: boolean;
}

export interface StudentProfile {
  id: string;
  studentId: string;
  name: string;
  email: string;
  phone: string;
  grade: string;
  schoolName: string;
  addressArea: string;
  enrolledSubjects: string[];
  joinedDate: string;
  attendanceRate: number;
  overallPerformance: number; // percentage
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  subject: string;
  status: 'present' | 'absent' | 'rescheduled';
  topicCovered: string;
}

export interface TestScore {
  id: string;
  studentId: string;
  testTitle: string;
  subject: string;
  date: string;
  scoreObtained: number;
  totalMarks: number;
  gradeLetter: string;
  remarks: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  subject: 'Mathematics' | 'Physics' | 'Chemistry' | 'General';
  gradeLevel: string;
  type: 'formula_sheet' | 'past_paper' | 'practice_set' | 'lecture_note';
  fileSize: string;
  downloadCount: number;
  description: string;
  downloadUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: 'Student' | 'Parent';
  gradeOrSchool: string;
  locationArea: string;
  avatarUrl: string;
  rating: number;
  subjectTaught: string;
  quote: string;
  scoreImprovement?: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'classroom' | 'experiments' | 'math' | 'physics' | 'celebration';
  imageUrl: string;
  caption: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Fees & Schedule' | 'Location Coverage' | 'Teaching Method' | 'Demo Class';
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  priority: 'normal' | 'important' | 'urgent';
}

export interface KathmanduLocation {
  name: string;
  district: 'Kathmandu' | 'Lalitpur' | 'Bhaktapur';
  estimatedTravelTime: string; // e.g. "15-20 mins"
  activeStudents: number;
  isPopular: boolean;
}
