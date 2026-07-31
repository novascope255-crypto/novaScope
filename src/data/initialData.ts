import { 
  SubjectItem, 
  Testimonial, 
  GalleryItem, 
  FAQItem, 
  KathmanduLocation, 
  StudyMaterial, 
  DemoBooking, 
  StudentProfile, 
  TestScore, 
  AttendanceRecord,
  Announcement
} from '../types';

import heroImg from '../assets/images/hero_teacher_student_1785491696094.jpg';
import abhishekPortrait from '../assets/images/abhishek_portrait_1785491709176.jpg';
import studySessionImg from '../assets/images/kathmandu_home_tuition_1785491720359.jpg';
import physicsLabImg from '../assets/images/science_physics_lab_1785491732581.jpg';

export const TEACHER_INFO = {
  name: "Abhishek",
  fullName: "Abhishek Sir",
  title: "Master Tutor in Mathematics, Physics & Chemistry",
  location: "Kathmandu, Nepal",
  phone: "9845471435",
  formattedPhone: "+977 9845471435",
  whatsappUrl: "https://wa.me/9779845471435?text=Hello%20Abhishek%20Sir,%20I%20am%20interested%20in%20Home%20Tuition%20in%20Kathmandu.",
  email: "abhishek.tuition.ktm@gmail.com",
  experienceYears: "5+",
  studentsTaught: "200+",
  successRate: "95%",
  portraitUrl: abhishekPortrait,
  heroImageUrl: heroImg,
  studyImageUrl: studySessionImg,
  physicsLabUrl: physicsLabImg,
  bio: "Dedicated science and mathematics educator with over 5 years of home tuition experience across major hubs in Kathmandu. Specializing in SEE, NEB Class 11 & 12 (+2 Science), A-Levels, and Engineering/Medical Entrance preparation. My core approach replaces rote memorization with fundamental conceptual visual models and structured problem-solving techniques."
};

export const SUBJECTS_DATA: SubjectItem[] = [
  {
    id: 'math',
    name: 'Mathematics',
    tagline: 'Master Logic, Proofs & Applied Numerical Problem Solving',
    iconName: 'Calculator',
    gradient: 'from-blue-600 to-indigo-700',
    bgLight: 'bg-blue-50/80 border-blue-200 dark:bg-blue-950/30 dark:border-blue-800/50',
    badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200',
    description: 'Comprehensive coverage from fundamental algebra to advanced calculus, tailored for SEE, NEB (+2 Science & Management), and entrance examinations.',
    syllabusCoverage: ['SEE Compulsory & Optional Math', 'NEB Class 11 & 12 Mathematics', 'A-Levels Pure Math & Statistics', 'IOE Engineering Entrance Math'],
    topics: [
      {
        id: 'm1',
        title: 'Algebra & Functions',
        description: 'Quadratic equations, polynomials, complex numbers, matrices, determinants, sequences, and mathematical induction.',
        keyConcepts: ['Matrices & Determinants', 'Complex Numbers', 'Permutation & Combination', 'Binomial Theorem'],
        examWeightage: '25% of NEB Paper',
        sampleFormula: 'f(x) = ax^2 + bx + c, \\quad x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'
      },
      {
        id: 'm2',
        title: 'Geometry & Vectors',
        description: 'Coordinate geometry of 2D & 3D, conic sections (parabola, ellipse, hyperbola), vector algebra, and dot/cross product applications.',
        keyConcepts: ['Straight Lines & Circles', 'Conic Sections', '3D Coordinate Space', 'Vector Cross Products'],
        examWeightage: '20% of NEB Paper',
        sampleFormula: '\\vec{A} \\cdot \\vec{B} = |A||B|\\cos(\\theta)'
      },
      {
        id: 'm3',
        title: 'Trigonometry',
        description: 'Compound angles, transformation of sums/products, inverse trigonometric functions, and trigonometric equations.',
        keyConcepts: ['Inverse Functions', 'Conditional Identities', 'General Solution Equations', 'Properties of Triangles'],
        examWeightage: '15% of SEE & NEB Paper',
        sampleFormula: '\\sin(A \\pm B) = \\sin A \\cos B \\pm \\cos A \\sin B'
      },
      {
        id: 'm4',
        title: 'Calculus (Limits, Derivatives & Integrals)',
        description: 'Differential calculus, rate of change, maxima/minima, indefinite/definite integrals, area under curves, and differential equations.',
        keyConcepts: ['Limits & Continuity', 'Derivatives & Applications', 'Integration by Parts', 'Differential Equations'],
        examWeightage: '30% of NEB Class 12 Paper',
        sampleFormula: '\\int x^n dx = \\frac{x^{n+1}}{n+1} + C, \\quad (n \\neq -1)'
      },
      {
        id: 'm5',
        title: 'Applied Problem Solving & Statistics',
        description: 'Probability models, standard deviation, mean variance, linear programming problems, and numerical methods.',
        keyConcepts: ['Probability Distributions', 'Linear Programming', 'Numerical Integration (Trapezoidal Rule)'],
        examWeightage: '10% of Board Paper',
        sampleFormula: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)'
      }
    ]
  },
  {
    id: 'physics',
    name: 'Physics',
    tagline: 'Understand Natural Laws through Physical Intuition & Math Modeling',
    iconName: 'Atom',
    gradient: 'from-cyan-600 to-blue-700',
    bgLight: 'bg-cyan-50/80 border-cyan-200 dark:bg-cyan-950/30 dark:border-cyan-800/50',
    badgeColor: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/60 dark:text-cyan-200',
    description: 'Deep conceptual rigor paired with numerical derivation mastery for Mechanics, Electromagnetism, Wave Optics, and Modern Physics.',
    syllabusCoverage: ['NEB Class 11 & 12 Physics', 'A-Level Physics (CIE)', 'IOE & IOM Physics Numerical Prep', 'SEE Physics Foundations'],
    topics: [
      {
        id: 'p1',
        title: 'Mechanics',
        description: 'Kinematics, Newton’s laws of motion, work, energy, power, rotational motion, gravitation, fluid mechanics, and elasticity.',
        keyConcepts: ['Momentum Conservation', 'Rotational Inertia', 'Gravitational Field Strength', 'Bernoulli’s Principle'],
        examWeightage: '30% of Physics Marks',
        sampleFormula: 'F = m \\cdot a, \\quad L = I \\omega, \\quad E_k = \\frac{1}{2} m v^2'
      },
      {
        id: 'p2',
        title: 'Electricity & Circuits',
        description: 'Electrostatics, Ohm’s Law, Kirchhoff’s circuit rules, Wheatstone bridge, potentiometer, and thermoelectric effects.',
        keyConcepts: ['Coulomb’s Law', 'Kirchhoff’s Current & Voltage Laws', 'Potentiometer Applications', 'Internal Resistance'],
        examWeightage: '20% of Board Paper',
        sampleFormula: 'V = I R, \\quad I = \\frac{\\mathcal{E}}{R + r}'
      },
      {
        id: 'p3',
        title: 'Magnetism & Electromagnetic Induction',
        description: 'Magnetic fields, Ampere’s Law, Biot-Savart Law, Faraday’s law of electromagnetic induction, and AC circuits.',
        keyConcepts: ['Lorentz Force', 'Faraday & Lenz’s Laws', 'Self & Mutual Inductance', 'LCR Resonance Circuits'],
        examWeightage: '18% of Board Paper',
        sampleFormula: '\\mathcal{E} = -N \\frac{d\\Phi_B}{dt}'
      },
      {
        id: 'p4',
        title: 'Optics & Wave Motion',
        description: 'Reflection, refraction at curved surfaces, lenses, wave theory of light, Young’s double slit interference, diffraction, and polarization.',
        keyConcepts: ['Refractive Index & Total Internal Reflection', 'Interference Fringes', 'Diffraction Grating', 'Polarization'],
        examWeightage: '17% of Board Paper',
        sampleFormula: 'n_1 \\sin(\\theta_1) = n_2 \\sin(\\theta_2), \\quad \\beta = \\frac{\\lambda D}{d}'
      },
      {
        id: 'p5',
        title: 'Modern Physics & Quantum Theory',
        description: 'Photoelectric effect, Bohr’s atomic model, radioactive decay, semiconductors, diodes, transistors, and nuclear fission/fusion.',
        keyConcepts: ['Einstein Photoelectric Equation', 'Bohr Atom Orbit Radius', 'Half-Life & Decay Constant', 'p-n Junction Diodes'],
        examWeightage: '15% of Board Paper',
        sampleFormula: 'E = h\\nu = K_{max} + \\Phi, \\quad N(t) = N_0 e^{-\\lambda t}'
      }
    ]
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    tagline: 'Master Reactions, Molecular Structures & Stoichiometric Numericals',
    iconName: 'FlaskConical',
    gradient: 'from-emerald-600 to-teal-700',
    bgLight: 'bg-emerald-50/80 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800/50',
    badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
    description: 'Systematic mastery of organic reaction mechanisms, physical chemistry equations, inorganic periodic trends, and volumetric analysis.',
    syllabusCoverage: ['NEB Class 11 & 12 Chemistry', 'A-Level Chemistry', 'IOM Medical Entrance Chemistry', 'SEE Science Chemistry'],
    topics: [
      {
        id: 'c1',
        title: 'Organic Chemistry',
        description: 'Alkanes, alkenes, alkynes, haloalkanes, haloarenes, alcohols, phenols, ethers, aldehydes, ketones, carboxylic acids, and amines.',
        keyConcepts: ['IUPAC Nomenclature', 'Reaction Mechanisms (SN1, SN2, E1, E2)', 'Grignard Reagents', 'Distinction Tests'],
        examWeightage: '35% of Chemistry Marks',
        sampleFormula: 'R-X + Mg \\xrightarrow{\\text{dry ether}} R-MgX \\quad \\text{(Grignard Reagent)}'
      },
      {
        id: 'c2',
        title: 'Inorganic Chemistry',
        description: 'Periodic table trends, s-block, p-block, d-block transition metals, coordination compounds, and industrial metallurgy in Nepal context.',
        keyConcepts: ['Transition Metal Complexes', 'Nitric Acid & Ammonia Manufacture', 'Extraction of Iron & Copper', 'Periodic Trends'],
        examWeightage: '25% of Board Paper',
        sampleFormula: '4NH_3 + 5O_2 \\xrightarrow[800^\\circ C]{\\text{Pt/Rh}} 4NO + 6H_2O \\quad \\text{(Ostwald Process)}'
      },
      {
        id: 'c3',
        title: 'Physical Chemistry',
        description: 'Chemical equilibrium, thermodynamics, electrochemistry, chemical kinetics, atomic structure, and state of matter.',
        keyConcepts: ['Le Chatelier’s Principle', 'Nernst Equation', 'First Order Kinetics', 'molar conductance'],
        examWeightage: '25% of Board Paper',
        sampleFormula: 'E_{cell} = E^\\circ_{cell} - \\frac{0.0591}{n} \\log Q'
      },
      {
        id: 'c4',
        title: 'Volumetric & Numerical Chemistry',
        description: 'Molarity, normality, titration calculations, equivalent weight, pH calculations, and buffer solutions.',
        keyConcepts: ['Normality Equation V1N1 = V2N2', 'Redox Titrations', 'pH & Buffer Capacity', 'Mass-Volumetric Stoichiometry'],
        examWeightage: '15% of Board Paper',
        sampleFormula: 'V_1 N_1 = V_2 N_2, \\quad \\text{pH} = -\\log[H^+]'
      }
    ]
  }
];

export const KATHMANDU_LOCATIONS: KathmanduLocation[] = [
  { name: 'Baneshwor (New & Old)', district: 'Kathmandu', estimatedTravelTime: '10-15 mins', activeStudents: 28, isPopular: true },
  { name: 'Lazimpat & Maharajgunj', district: 'Kathmandu', estimatedTravelTime: '15-20 mins', activeStudents: 22, isPopular: true },
  { name: 'Jhamsikhel & Sanepa', district: 'Lalitpur', estimatedTravelTime: '15-22 mins', activeStudents: 19, isPopular: true },
  { name: 'Kirtipur & Balkhu', district: 'Kathmandu', estimatedTravelTime: '20-25 mins', activeStudents: 15, isPopular: false },
  { name: 'Boudha & Chabahil', district: 'Kathmandu', estimatedTravelTime: '15-20 mins', activeStudents: 24, isPopular: true },
  { name: 'Ghattekulo & Maitidevi', district: 'Kathmandu', estimatedTravelTime: '10-12 mins', activeStudents: 31, isPopular: true },
  { name: 'Kalanki & Sitapaila', district: 'Kathmandu', estimatedTravelTime: '20-30 mins', activeStudents: 14, isPopular: false },
  { name: 'Thamel & Chhetrapati', district: 'Kathmandu', estimatedTravelTime: '15-20 mins', activeStudents: 12, isPopular: false },
  { name: 'Kapan & Mandikhatar', district: 'Kathmandu', estimatedTravelTime: '20-25 mins', activeStudents: 16, isPopular: false },
  { name: 'Kumaripati & Pulchowk', district: 'Lalitpur', estimatedTravelTime: '15-20 mins', activeStudents: 26, isPopular: true },
  { name: 'Gwarkho & Imadol', district: 'Lalitpur', estimatedTravelTime: '20-25 mins', activeStudents: 11, isPopular: false },
  { name: 'Suryabinayak & Lokanthali', district: 'Bhaktapur', estimatedTravelTime: '25-35 mins', activeStudents: 9, isPopular: false },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    name: 'Aarav Shrestha',
    role: 'Student',
    gradeOrSchool: 'NEB Class 12 Science (St. Xavier’s College)',
    locationArea: 'Baneshwor, Kathmandu',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    subjectTaught: 'Physics & Mathematics',
    quote: 'Abhishek Sir changed how I see Physics. Before his home tuition sessions, I memorized formulas without knowing where they came from. He breaks down tough derivations into simple visual models. My Physics score jumped from 62% to 94% in my NEB board exams!',
    scoreImprovement: '62% ➔ 94% (+32% Increase)',
    date: '2025-11-15'
  },
  {
    id: 't2',
    name: 'Dr. Ramesh Karki',
    role: 'Parent',
    gradeOrSchool: 'Parent of Class 11 Science Student',
    locationArea: 'Lazimpat, Kathmandu',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    subjectTaught: 'Physics, Chemistry & Mathematics',
    quote: 'Finding a reliable and highly intellectual home tutor in Kathmandu who is punctual, patient, and truly cares about student progress was hard until we met Abhishek. His weekly progress reports and past paper problem sets kept my daughter confident and disciplined.',
    scoreImprovement: 'Rank 18 ➔ Rank 2 in College Batch',
    date: '2026-01-10'
  },
  {
    id: 't3',
    name: 'Prashant Adhikari',
    role: 'Student',
    gradeOrSchool: 'NEB Class 12 (Prasadi Academy)',
    locationArea: 'Kumaripati, Lalitpur',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    subjectTaught: 'Chemistry & Mathematics',
    quote: 'Organic reaction mechanisms used to terrify me. Abhishek Sir explained Grignard reactions and electrophilic additions step-by-step with practical tricks. I cleared my IOE Entrance mock exam with top rank!',
    scoreImprovement: 'Passed IOE Entrance Engineering Rank 142',
    date: '2026-03-22'
  },
  {
    id: 't4',
    name: 'Sunita Thapa',
    role: 'Parent',
    gradeOrSchool: 'Parent of SEE Board Student',
    locationArea: 'Ghattekulo, Kathmandu',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    subjectTaught: 'Opt. Mathematics & Science',
    quote: 'My son was struggling with Optional Math geometry and trigonometry. Abhishek Sir taught him at home in Ghattekulo 3 days a week. He secured GPA 3.95 in SEE! Highly recommended for any parent in Kathmandu.',
    scoreImprovement: 'GPA 2.8 ➔ GPA 3.95 in SEE',
    date: '2026-04-05'
  },
  {
    id: 't5',
    name: 'Sushant Thapa Magar',
    role: 'Student',
    gradeOrSchool: 'A-Levels CIE (Trinity International)',
    locationArea: 'Boudha, Kathmandu',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    subjectTaught: 'Pure Math & Physics',
    quote: 'Abhishek Sir has an incredible knack for explaining complex calculus and wave mechanics concepts. He provides neat handwritten summary notes and past paper question banks.',
    scoreImprovement: 'Grade C ➔ Grade A* in A-Level Math',
    date: '2026-05-18'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Interactive Physics Problem Solving Session',
    category: 'physics',
    imageUrl: heroImg,
    caption: '1-on-1 home tuition session in Baneshwor analyzing projectile motion & vectors with interactive problem breakdowns.',
    date: '2026-02-10'
  },
  {
    id: 'g2',
    title: 'Focused Home Study Desk Setup',
    category: 'classroom',
    imageUrl: studySessionImg,
    caption: 'A disciplined learning environment at a student’s residence in Lazimpat during final board exam revision.',
    date: '2026-03-01'
  },
  {
    id: 'g3',
    title: 'Prism Light Dispersion & Wave Optics Demo',
    category: 'experiments',
    imageUrl: physicsLabImg,
    caption: 'Hands-on practical physics demonstration explaining refraction index, wavelength, and Young’s double slit experiment.',
    date: '2026-03-20'
  },
  {
    id: 'g4',
    title: 'Organic Reaction Mechanism Flowchart',
    category: 'experiments',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
    caption: 'Mastering functional group transformations and multi-step organic synthesis for NEB Class 12 Board Exams.',
    date: '2026-04-12'
  },
  {
    id: 'g5',
    title: 'Math Calculus & Integration Derivation',
    category: 'math',
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
    caption: 'Step-by-step calculus integration by parts and trigonometric substitution formulas.',
    date: '2026-05-05'
  },
  {
    id: 'g6',
    title: 'Top Board Ranker Student Celebration',
    category: 'celebration',
    imageUrl: abhishekPortrait,
    caption: 'Congratulating student Aarav Shrestha for securing 94% in NEB Class 12 Science Board Exams!',
    date: '2026-06-15'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'f1',
    question: 'How do I book a Free Demo Class with Abhishek Sir in Kathmandu?',
    answer: 'You can easily request a Free 1-Hour Demo Class by clicking "Book a Free Demo Class" on the website, filling out your student details and preferred timing, or calling/WhatsApping directly at 9845471435. Abhishek Sir will confirm the appointment within 2 hours.',
    category: 'Demo Class'
  },
  {
    id: 'f2',
    question: 'Which areas in Kathmandu Valley are covered for home tuition?',
    answer: 'Home tuition services cover major areas across Kathmandu, Lalitpur, and Bhaktapur including Baneshwor, Lazimpat, Maharajgunj, Jhamsikhel, Sanepa, Ghattekulo, Maitidevi, Boudha, Chabahil, Kirtipur, Kumaripati, Gwarkho, Lokanthali, and surrounding locations.',
    category: 'Location Coverage'
  },
  {
    id: 'f3',
    question: 'What subjects and grade levels are taught?',
    answer: 'Specialized 1-on-1 tuition is provided for Mathematics, Physics, and Chemistry for SEE (Class 9-10), NEB (+2 Science Class 11 & 12), CIE A-Levels, and Engineering/Medical Entrance exam preparation.',
    category: 'Teaching Method'
  },
  {
    id: 'f4',
    question: 'What are the tuition fee structure and payment terms?',
    answer: 'Tuition fees are customized based on the subject combination, grade level, number of classes per week (e.g. 3 to 6 days/week), and location distance in Kathmandu. Fees are highly competitive, transparent, and paid monthly following the completion of the trial demo class.',
    category: 'Fees & Schedule'
  },
  {
    id: 'f5',
    question: 'Are class timings flexible around school/college hours?',
    answer: 'Yes! Classes are scheduled around the student’s preference — available early morning before college (6:00 AM - 8:30 AM), afternoon, or evening after college hours (4:00 PM - 8:00 PM), as well as dedicated weekend sessions.',
    category: 'Fees & Schedule'
  },
  {
    id: 'f6',
    question: 'How are weekly progress and test results communicated to parents?',
    answer: 'Parents receive weekly updates and a monthly written progress report detailing attendance, homework completion, topic coverage, and test performance in Math, Physics, and Chemistry.',
    category: 'Teaching Method'
  }
];

export const INITIAL_STUDY_MATERIALS: StudyMaterial[] = [
  {
    id: 'sm1',
    title: 'NEB Class 12 Physics Formula & Derivation Cheat Sheet',
    subject: 'Physics',
    gradeLevel: 'NEB Class 12 (+2 Science)',
    type: 'formula_sheet',
    fileSize: '3.4 MB',
    downloadCount: 482,
    description: 'Complete quick-revision guide covering Mechanics, Electromagnetism, Wave Optics, and Modern Physics key derivations.',
    downloadUrl: '#'
  },
  {
    id: 'sm2',
    title: 'Class 12 Organic Chemistry Reaction Mechanism Summary',
    subject: 'Chemistry',
    gradeLevel: 'NEB Class 12 / A-Levels',
    type: 'lecture_note',
    fileSize: '2.8 MB',
    downloadCount: 615,
    description: 'Handwritten flowcharts for Grignard reactions, aldol condensation, Cannizzaro reaction, and distinction test table.',
    downloadUrl: '#'
  },
  {
    id: 'sm3',
    title: 'Calculus Integration & Differential Equations Worked Examples',
    subject: 'Mathematics',
    gradeLevel: 'NEB Class 11 & 12 / IOE Entrance',
    type: 'practice_set',
    fileSize: '4.1 MB',
    downloadCount: 520,
    description: '50 crucial solved numerical problems with step-by-step calculus proofs and shortcuts.',
    downloadUrl: '#'
  },
  {
    id: 'sm4',
    title: 'SEE Class 10 Optional Mathematics Board Solved Question Bank',
    subject: 'Mathematics',
    gradeLevel: 'SEE Board',
    type: 'past_paper',
    fileSize: '5.2 MB',
    downloadCount: 390,
    description: 'Past 10 years SEE board question solutions for trigonometry, vectors, coordinate geometry, and matrices.',
    downloadUrl: '#'
  }
];

export const INITIAL_DEMO_BOOKINGS: DemoBooking[] = [
  {
    id: 'db-101',
    studentName: 'Aashish Neupane',
    parentName: 'Ganesh Neupane',
    phone: '9801234567',
    email: 'aashish.n@gmail.com',
    grade: 'NEB Class 12 (+2)',
    subject: 'Physics',
    locationArea: 'Baneshwor, Kathmandu',
    preferredTime: 'Morning 7:00 AM',
    additionalNotes: 'Struggling with Electromagnetism & Numerical problems.',
    status: 'approved',
    createdAt: '2026-07-28'
  },
  {
    id: 'db-102',
    studentName: 'Swekshya Sharma',
    parentName: 'Sharada Sharma',
    phone: '9841987654',
    email: 'swekshya.sharma@gmail.com',
    grade: 'NEB Class 11',
    subject: 'All Three',
    locationArea: 'Lazimpat, Kathmandu',
    preferredTime: 'Evening 5:00 PM',
    additionalNotes: 'Needs 1-on-1 home tuition 4 days a week for Physics, Chem & Math.',
    status: 'pending',
    createdAt: '2026-07-30'
  }
];

export const INITIAL_STUDENTS: StudentProfile[] = [
  {
    id: 'st-01',
    studentId: 'KTM-2026-01',
    name: 'Aarav Shrestha',
    email: 'aarav.shrestha@gmail.com',
    phone: '9812345678',
    grade: 'NEB Class 12 Science',
    schoolName: 'St. Xavier’s College, Maitighar',
    addressArea: 'Old Baneshwor, Kathmandu',
    enrolledSubjects: ['Physics', 'Mathematics'],
    joinedDate: '2025-08-01',
    attendanceRate: 96,
    overallPerformance: 94
  },
  {
    id: 'st-02',
    studentId: 'KTM-2026-02',
    name: 'Prashant Adhikari',
    email: 'prashant.a@gmail.com',
    phone: '9845112233',
    grade: 'NEB Class 12 Science',
    schoolName: 'Prasadi Academy, Lalitpur',
    addressArea: 'Kumaripati, Lalitpur',
    enrolledSubjects: ['Chemistry', 'Mathematics'],
    joinedDate: '2025-09-15',
    attendanceRate: 98,
    overallPerformance: 91
  }
];

export const INITIAL_SCORES: TestScore[] = [
  { id: 'sc-1', studentId: 'st-01', testTitle: 'NEB Class 12 Physics Term 2 Test', subject: 'Physics', date: '2026-06-10', scoreObtained: 94, totalMarks: 100, gradeLetter: 'A+', remarks: 'Outstanding performance in Wave Optics and Electromagnetism derivations.' },
  { id: 'sc-2', studentId: 'st-01', testTitle: 'Calculus & Vectors Mock Exam', subject: 'Mathematics', date: '2026-06-25', scoreObtained: 92, totalMarks: 100, gradeLetter: 'A+', remarks: 'Excellent integration techniques. Minor speed optimization recommended for 3D vectors.' },
  { id: 'sc-3', studentId: 'st-02', testTitle: 'Organic Chemistry Reactions Quiz', subject: 'Chemistry', date: '2026-07-05', scoreObtained: 90, totalMarks: 100, gradeLetter: 'A', remarks: 'Grignard reaction pathways mastered.' }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  { id: 'att-1', studentId: 'st-01', date: '2026-07-25', subject: 'Physics', status: 'present', topicCovered: 'Faraday’s Law & Lenz Law Induction Numericals' },
  { id: 'att-2', studentId: 'st-01', date: '2026-07-27', subject: 'Mathematics', status: 'present', topicCovered: 'Definite Integrals & Area Under Curves' },
  { id: 'att-3', studentId: 'st-01', date: '2026-07-29', subject: 'Physics', status: 'present', topicCovered: 'LCR AC Circuits & Power Factor' },
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'NEB Board Exam Intensive Revision Batch Starting in August',
    content: 'Registration open for 1-on-1 home tuition revision sprint covering past 10-year NEB physics & math questions.',
    date: '2026-07-29',
    priority: 'urgent'
  },
  {
    id: 'ann-2',
    title: 'Free Class 12 Organic Chemistry Formula PDF Uploaded',
    content: 'Download the updated 2026 Organic Synthesis flowchart from the Student Portal resources tab.',
    date: '2026-07-20',
    priority: 'important'
  }
];
