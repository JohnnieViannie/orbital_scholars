import React, { createContext, useContext, useState, ReactNode } from 'react';

// Types for all content sections
export interface HeroContent {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  stats: Array<{ value: string; label: string }>;
}

export interface DestinationItem {
  id: string;
  name: string;
  flag: string;
  universities: number;
  image: string;
  popularCourses: string[];
  requirements: string[];
  avgTuition: string;
  studyDuration: string;
  description: string;
}

export interface UniversityItem {
  id: number;
  name: string;
  location: string;
  country: string;
  rating: number;
  programs: number;
  image: string;
  featured: boolean;
}

export interface ProgramItem {
  id: number;
  name: string;
  university: string;
  duration: string;
  type: string;
  tuition: string;
  country: string;
}

export interface StepItem {
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ValueItem {
  title: string;
  description: string;
  icon?: string;
}

export interface CoreProgramItem {
  title: string;
  description: string;
  icon: string;
}

export interface ContactInfo {
  emails: string[];
  phones: string[];
  address: string;
  hours: string;
}

export interface AboutContent {
  heroTitle: string;
  heroSubtitle: string;
  whoWeAre: string;
  missionTitle: string;
  missionText: string;
  visionTitle: string;
  visionText: string;
  ourStory: string;
  ourApproach: string;
  corePrograms: CoreProgramItem[];
  ourImpact: string;
  impactPoints: string[];
  values: ValueItem[];
  whyWeExist: string;
  commitment: string;
  ctaTitle: string;
  ctaText: string;
}

export interface HomeContent {
  hero: HeroContent;
  destinationsSection: {
    badge: string;
    title: string;
    subtitle: string;
  };
  howItWorksSection: {
    badge: string;
    title: string;
    subtitle: string;
    steps: StepItem[];
  };
  universitiesSection: {
    badge: string;
    title: string;
  };
  ctaSection: {
    title: string;
    subtitle: string;
    studentTitle: string;
    studentText: string;
    institutionTitle: string;
    institutionText: string;
  };
}

export interface DestinationsPageContent {
  heroTitle: string;
  heroSubtitle: string;
  destinations: DestinationItem[];
}

export interface UniversitiesPageContent {
  heroTitle: string;
  heroSubtitle: string;
  universities: UniversityItem[];
}

export interface ProgramsPageContent {
  heroTitle: string;
  heroSubtitle: string;
  programs: ProgramItem[];
}

export interface HowItWorksPageContent {
  heroTitle: string;
  heroSubtitle: string;
  studentSectionBadge: string;
  studentSectionTitle: string;
  studentSectionSubtitle: string;
  studentSteps: StepItem[];
  institutionSectionBadge: string;
  institutionSectionTitle: string;
  institutionSectionSubtitle: string;
  institutionSteps: StepItem[];
  faqs: FAQItem[];
}

export interface ContactPageContent {
  heroTitle: string;
  heroSubtitle: string;
  getInTouchTitle: string;
  getInTouchText: string;
  contactInfo: ContactInfo;
}

export interface SiteContent {
  home: HomeContent;
  about: AboutContent;
  destinations: DestinationsPageContent;
  universities: UniversitiesPageContent;
  programs: ProgramsPageContent;
  howItWorks: HowItWorksPageContent;
  contact: ContactPageContent;
}

// Default content
const defaultContent: SiteContent = {
  home: {
    hero: {
      badge: "Your Gateway to Global Education",
      title: "Unlock Your",
      titleHighlight: "International",
      subtitle: "Connecting ambitious African students with prestigious universities in the UK, USA, China, and beyond. Your dream education is just a click away.",
      stats: [
        { value: "500+", label: "Universities" },
        { value: "50+", label: "Countries" },
        { value: "10,000+", label: "Students" },
        { value: "95%", label: "Success Rate" },
      ],
    },
    destinationsSection: {
      badge: "Popular Destinations",
      title: "Study in World-Class Destinations",
      subtitle: "Explore top study destinations offering quality education, cultural experiences, and career opportunities.",
    },
    howItWorksSection: {
      badge: "Simple Process",
      title: "How It Works",
      subtitle: "Four simple steps to begin your international education journey with Lane Technologies.",
      steps: [
        { title: "Explore Programs", description: "Browse through hundreds of universities and programs across multiple countries to find your perfect match." },
        { title: "Submit Application", description: "Complete your profile and submit your application with all required documents through our streamlined process." },
        { title: "Get Guidance", description: "Receive personalized support from our advisors and direct communication with institutions." },
        { title: "Start Your Journey", description: "Get your acceptance letter, prepare your visa, and embark on your international education adventure." },
      ],
    },
    universitiesSection: {
      badge: "Top Institutions",
      title: "Featured Universities",
    },
    ctaSection: {
      title: "Ready to Start Your Journey?",
      subtitle: "Whether you're a student seeking opportunities or an institution looking to recruit, we're here to help.",
      studentTitle: "For Students",
      studentText: "Discover your dream university and get expert guidance throughout your application journey.",
      institutionTitle: "For Institutions",
      institutionText: "Connect with talented African students and expand your international student body.",
    },
  },
  about: {
    heroTitle: "About Orbit Scholars",
    heroSubtitle: "A pan-African education and mentorship organisation dedicated to connecting talented students to world-class global opportunities.",
    whoWeAre: "Orbit Scholars is a pan-African education and mentorship organisation dedicated to connecting talented students to world-class global opportunities. We support learners through personalised guidance, ethical admissions support, and long-term mentorship that empowers them to rise academically, professionally, and socially.",
    missionTitle: "Our Mission",
    missionText: "To empower African students with the knowledge, mentorship, and global pathways they need to access world-class education and become leaders who transform their communities.",
    visionTitle: "Our Vision",
    visionText: "A continent where every young person — regardless of background — can access global education, unlock their potential, and return to drive sustainable development in their home countries.",
    ourStory: "Orbit Scholars was founded to solve a real challenge: thousands of bright African students have the talent and ambition to study abroad, but lack the mentorship, information, and support needed to navigate the process. Seeing this gap, we created a mentorship-driven, ethical, and student-centered platform that guides learners from career discovery to global education to meaningful contribution back home.",
    ourApproach: "We combine personalised mentorship, transparent guidance, and strong global partnerships to support students at every stage of their journey. Our model includes career discovery, admissions and scholarship support, visa and travel assistance, ongoing mentorship during studies, and post-study reintegration through internships and career pathways. We walk with each student from the moment they dream of studying abroad to the moment they return as skilled, confident contributors to their communities.",
    corePrograms: [
      { title: "Career Guidance, Counselling & Mentorship", description: "Personalised career discovery and ongoing mentorship to help students identify and pursue their goals.", icon: "Lightbulb" },
      { title: "University Admissions & Scholarship Support", description: "Expert guidance through the admissions process with scholarship and fellowship opportunities.", icon: "GraduationCap" },
      { title: "Visa Processing & Travel Assistance", description: "Complete support for visa applications and travel preparation.", icon: "Plane" },
      { title: "Student Support Throughout Studies", description: "Ongoing mentorship and support while students are studying abroad.", icon: "UserCheck" },
      { title: "International Student Study Loans", description: "Access to study loans without collateral for qualified students.", icon: "Banknote" },
      { title: "Internship Placement & Post-Study Reintegration", description: "Career pathways and internship opportunities to help students contribute back home.", icon: "Briefcase" },
    ],
    ourImpact: "Orbit Scholars has supported thousands of students across Africa in accessing world-class education. Our growing network of alumni continues to inspire and uplift communities across the continent.",
    impactPoints: [
      "Successful admissions to top universities worldwide",
      "Scholarship and fellowship awards for high-achieving students",
      "Strong mentorship outcomes and academic success abroad",
      "Students returning home to contribute to national development",
    ],
    values: [
      { title: "Integrity", description: "We operate with honesty, transparency, and accountability.", icon: "Shield" },
      { title: "Excellence", description: "We strive for the highest standards in all we do.", icon: "Award" },
      { title: "Mentorship", description: "We believe in guiding students with care, empathy, and expertise.", icon: "Heart" },
      { title: "Equity", description: "We ensure opportunities are accessible to all students, regardless of background.", icon: "Scale" },
      { title: "Community", description: "We build networks that uplift students and strengthen nations.", icon: "Users" },
      { title: "Impact", description: "We focus on long-term transformation, not just admissions.", icon: "TrendingUp" },
    ],
    whyWeExist: "Many African students have the talent and ambition to study abroad, but face barriers such as limited information, lack of mentorship, financial constraints, and predatory agencies. Orbit Scholars was created to bridge this gap. We provide ethical, student-centered support that helps learners navigate complex processes, access global opportunities, and return home equipped to drive development. We exist to ensure that no capable student is left behind due to lack of guidance or opportunity.",
    commitment: "Orbit Scholars is built on trust, transparency, and genuine care for every learner. We are committed to providing ethical guidance, accurate information, and personalized support at every stage of the journey. We walk with students from the moment they begin exploring career paths to the day they return home after their studies. For parents, we offer reassurance, clear communication, and a reliable partner who prioritizes student safety, wellbeing, and long-term success. Our promise is simple: we treat every student as if they were our own.",
    ctaTitle: "Join Us in Shaping a New Generation of African Leaders",
    ctaText: "Whether you are a student seeking global opportunities, a parent looking for trusted guidance, or a partner interested in supporting youth empowerment, Orbit Scholars is here to walk the journey with you.",
  },
  destinations: {
    heroTitle: "Study Destinations",
    heroSubtitle: "Explore our partner countries and find your perfect study destination.",
    destinations: [
      {
        id: "uk",
        name: "United Kingdom",
        flag: "🇬🇧",
        universities: 150,
        popularCourses: ["Business", "Engineering", "Medicine", "Law"],
        requirements: ["IELTS 6.0+", "Academic transcripts", "Personal statement"],
        avgTuition: "$15,000 - $35,000/year",
        studyDuration: "3-4 years (Bachelor's), 1-2 years (Master's)",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&auto=format&fit=crop",
        description: "The UK offers world-renowned education with centuries of academic excellence. Home to Oxford, Cambridge, and many Russell Group universities.",
      },
      {
        id: "usa",
        name: "United States",
        flag: "🇺🇸",
        universities: 200,
        popularCourses: ["Computer Science", "Business", "Engineering", "Arts"],
        requirements: ["TOEFL/IELTS", "SAT/GRE", "Letters of recommendation"],
        avgTuition: "$20,000 - $55,000/year",
        studyDuration: "4 years (Bachelor's), 2 years (Master's)",
        image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=1200&auto=format&fit=crop",
        description: "The USA leads in research and innovation with the Ivy League and top state universities offering diverse programs and opportunities.",
      },
      {
        id: "china",
        name: "China",
        flag: "🇨🇳",
        universities: 100,
        popularCourses: ["Engineering", "Medicine", "Business", "Chinese Language"],
        requirements: ["HSK for Chinese programs", "Academic transcripts", "Health certificate"],
        avgTuition: "$3,000 - $10,000/year",
        studyDuration: "4 years (Bachelor's), 2-3 years (Master's)",
        image: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=1200&auto=format&fit=crop",
        description: "China offers affordable quality education with growing global recognition. Many programs taught in English with scholarship opportunities.",
      },
      {
        id: "canada",
        name: "Canada",
        flag: "🇨🇦",
        universities: 80,
        popularCourses: ["Technology", "Healthcare", "Business", "Environmental Science"],
        requirements: ["IELTS 6.5+", "Academic transcripts", "Study permit"],
        avgTuition: "$15,000 - $30,000/year",
        studyDuration: "4 years (Bachelor's), 1-2 years (Master's)",
        image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=1200&auto=format&fit=crop",
        description: "Canada combines excellent education with post-study work opportunities and a pathway to permanent residency.",
      },
    ],
  },
  universities: {
    heroTitle: "Partner Universities",
    heroSubtitle: "Explore our network of world-class universities and find your perfect match.",
    universities: [
      { id: 1, name: "University of Oxford", location: "Oxford, UK", country: "UK", rating: 4.9, programs: 350, image: "https://images.unsplash.com/photo-1580491934455-4e1fe4e3f7ce?w=600", featured: true },
      { id: 2, name: "Harvard University", location: "Cambridge, USA", country: "USA", rating: 4.9, programs: 400, image: "https://images.unsplash.com/photo-1562774053-701939374585?w=600", featured: true },
      { id: 3, name: "Tsinghua University", location: "Beijing, China", country: "China", rating: 4.8, programs: 280, image: "https://images.unsplash.com/photo-1583949475909-1cd7f4aa3d05?w=600", featured: false },
      { id: 4, name: "University of Toronto", location: "Toronto, Canada", country: "Canada", rating: 4.7, programs: 320, image: "https://images.unsplash.com/photo-1569098644584-210bcd375b59?w=600", featured: false },
      { id: 5, name: "Imperial College London", location: "London, UK", country: "UK", rating: 4.8, programs: 200, image: "https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?w=600", featured: true },
      { id: 6, name: "MIT", location: "Boston, USA", country: "USA", rating: 4.9, programs: 300, image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=600", featured: true },
      { id: 7, name: "Peking University", location: "Beijing, China", country: "China", rating: 4.7, programs: 250, image: "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=600", featured: false },
      { id: 8, name: "University of Cambridge", location: "Cambridge, UK", country: "UK", rating: 4.9, programs: 340, image: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=600", featured: true },
    ],
  },
  programs: {
    heroTitle: "Academic Programs",
    heroSubtitle: "Browse through undergraduate, postgraduate, and short courses from top universities.",
    programs: [
      { id: 1, name: "Bachelor of Computer Science", university: "MIT", duration: "4 years", type: "Undergraduate", tuition: "$55,000/year", country: "USA" },
      { id: 2, name: "MBA - Business Administration", university: "Harvard University", duration: "2 years", type: "Postgraduate", tuition: "$75,000/year", country: "USA" },
      { id: 3, name: "Master of Engineering", university: "University of Oxford", duration: "1 year", type: "Postgraduate", tuition: "£35,000/year", country: "UK" },
      { id: 4, name: "Bachelor of Medicine (MBBS)", university: "Imperial College London", duration: "6 years", type: "Undergraduate", tuition: "£45,000/year", country: "UK" },
      { id: 5, name: "Master of Data Science", university: "University of Toronto", duration: "2 years", type: "Postgraduate", tuition: "$30,000/year", country: "Canada" },
      { id: 6, name: "Bachelor of International Business", university: "Tsinghua University", duration: "4 years", type: "Undergraduate", tuition: "$8,000/year", country: "China" },
      { id: 7, name: "PhD in Artificial Intelligence", university: "University of Cambridge", duration: "3-4 years", type: "Doctorate", tuition: "£25,000/year", country: "UK" },
      { id: 8, name: "Master of Public Health", university: "Peking University", duration: "2 years", type: "Postgraduate", tuition: "$6,000/year", country: "China" },
    ],
  },
  howItWorks: {
    heroTitle: "How It Works",
    heroSubtitle: "A simple, streamlined process for students and institutions.",
    studentSectionBadge: "For Students",
    studentSectionTitle: "Your Journey to Study Abroad",
    studentSectionSubtitle: "Four simple steps to begin your international education journey.",
    studentSteps: [
      { title: "Browse & Discover", description: "Explore universities, programs, and destinations that match your goals and interests." },
      { title: "Create Your Profile", description: "Set up your student profile with academic history, test scores, and documents." },
      { title: "Express Interest", description: "Submit inquiries to universities and receive guidance from our advisors." },
      { title: "Apply & Prepare", description: "Complete applications, receive offers, and prepare for your journey abroad." },
    ],
    institutionSectionBadge: "For Institutions",
    institutionSectionTitle: "Expand Your International Reach",
    institutionSectionSubtitle: "Partner with us to connect with talented African students.",
    institutionSteps: [
      { title: "Register Institution", description: "Create your institution profile with programs, facilities, and requirements." },
      { title: "Receive Inquiries", description: "Get access to qualified student inquiries matching your program criteria." },
      { title: "Connect & Recruit", description: "Communicate directly with prospective students and manage applications." },
      { title: "Enroll Students", description: "Process successful applications and welcome new international students." },
    ],
    faqs: [
      { question: "Is the platform free for students?", answer: "Yes, students can browse programs, create profiles, and submit inquiries completely free of charge." },
      { question: "How long does the application process take?", answer: "The timeline varies by institution, typically ranging from 4-12 weeks from application to decision." },
      { question: "Do you provide visa assistance?", answer: "We provide guidance on visa requirements and can connect you with visa consultants if needed." },
      { question: "Can institutions join from any country?", answer: "Yes, we welcome verified institutions from around the world looking to recruit African students." },
    ],
  },
  contact: {
    heroTitle: "Contact Us",
    heroSubtitle: "Have questions? We'd love to hear from you. Send us a message and we'll respond promptly.",
    getInTouchTitle: "Get in Touch",
    getInTouchText: "Whether you're a student looking for guidance or an institution wanting to partner, we're here to help.",
    contactInfo: {
      emails: ["info@lanetechnologies.com", "support@lanetechnologies.com"],
      phones: ["+234 800 000 0000", "+234 900 000 0000"],
      address: "Lagos, Nigeria",
      hours: "Monday - Friday, 9AM - 5PM",
    },
  },
};

interface ContentContextType {
  content: SiteContent;
  updateContent: <K extends keyof SiteContent>(
    section: K,
    data: Partial<SiteContent[K]>
  ) => void;
  updateNestedContent: <K extends keyof SiteContent>(
    section: K,
    path: string,
    value: any
  ) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider = ({ children }: { children: ReactNode }) => {
  const [content, setContent] = useState<SiteContent>(() => {
    // Load from localStorage if available
    const saved = localStorage.getItem('siteContent');
    if (saved) {
      try {
        return { ...defaultContent, ...JSON.parse(saved) };
      } catch {
        return defaultContent;
      }
    }
    return defaultContent;
  });

  const updateContent = <K extends keyof SiteContent>(
    section: K,
    data: Partial<SiteContent[K]>
  ) => {
    setContent((prev) => {
      const updated = {
        ...prev,
        [section]: { ...prev[section], ...data },
      };
      localStorage.setItem('siteContent', JSON.stringify(updated));
      return updated;
    });
  };

  const updateNestedContent = <K extends keyof SiteContent>(
    section: K,
    path: string,
    value: any
  ) => {
    setContent((prev) => {
      const updated = { ...prev };
      const sectionData = { ...prev[section] } as any;
      const keys = path.split('.');
      let current = sectionData;

      for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        if (key.includes('[')) {
          const [arrKey, indexStr] = key.split('[');
          const index = parseInt(indexStr.replace(']', ''));
          current[arrKey] = [...current[arrKey]];
          current = current[arrKey][index] = { ...current[arrKey][index] };
        } else {
          current[key] = { ...current[key] };
          current = current[key];
        }
      }

      const lastKey = keys[keys.length - 1];
      if (lastKey.includes('[')) {
        const [arrKey, indexStr] = lastKey.split('[');
        const index = parseInt(indexStr.replace(']', ''));
        current[arrKey] = [...current[arrKey]];
        current[arrKey][index] = value;
      } else {
        current[lastKey] = value;
      }

      updated[section] = sectionData;
      localStorage.setItem('siteContent', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, updateNestedContent }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};
