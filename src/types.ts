export interface Program {
  id: string;
  name: string;
  ageRange: string;
  duration: string;
  teacherRatio: string;
  classSize: number;
  overview: string;
  curriculumHighlights: string[];
  learningDomains?: string[];
  scheduleSnapshot: string[];
  extracurriculars?: string[];
  assessmentMethods?: string[];
  fees: {
    tuitionPerTerm: string;
    registrationFee: string;
    activityFee: string;
    mealPlan: string;
  };
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  experience: string;
  bio: string;
  philosophy: string;
  focusArea: string;
  image: string;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  whyItMatters: string;
  category: 'classroom' | 'recreation' | 'academic' | 'facility';
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Tips' | 'News' | 'Milestones' | 'Events';
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface FAQ {
  question: string;
  answer: string;
  category: 'general' | 'fees' | 'nursery' | 'primary';
}

export interface Inquiry {
  id: string;
  parentName: string;
  email: string;
  phone: string;
  childName: string;
  childAge: string;
  gradeInterest: string;
  message: string;
  type: 'general' | 'tour' | 'admission';
  date: string;
  status: 'Received' | 'Reviewed' | 'Scheduled' | 'Approved';
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  date: string;
}

export interface StudentDashboardData {
  studentName: string;
  grade: string;
  term: string;
  academicProgress: {
    subject: string;
    grade: string;
    comment: string;
    score: number;
  }[];
  attendance: {
    totalDays: number;
    present: number;
    absent: number;
  };
  announcements: {
    id: string;
    title: string;
    content: string;
    date: string;
    sender: string;
  }[];
}
