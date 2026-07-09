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
  scholarship?: boolean;
  description?: string;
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

export interface LeadershipItem {
  name: string;
  role: string;
  bio: string;
  image?: string;
}

export interface ContactInfo {
  emails: string[];
  phones: string[];
  whatsapp?: string[];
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
  leadership: LeadershipItem[];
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

export interface ProgramField {
  id: number;
  name: string;
  description: string;
  programs: string;
}

export interface ProgramCategory {
  id: number;
  name: string;
  icon: string;
  description: string;
  fields: ProgramField[];
}

// Extend ProgramsPageContent to optionally include categories used by the UI content
export interface ProgramsPageContent {
  heroTitle: string;
  heroSubtitle: string;
  programs: ProgramItem[];
  programCategories?: ProgramCategory[];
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

export interface AdvisorService {
  id: string;
  title: string;
  description: string;
  priceUGX: number;
  priceUSD: number;
  duration?: string;
  features?: string[];
}

export interface StudyGuide {
  id: string;
  title: string;
  description: string;
  content: string;
}

export interface ContactPageContent {
  heroTitle: string;
  heroSubtitle: string;
  getInTouchTitle: string;
  getInTouchText: string;
  contactInfo: ContactInfo;
  advisorServices?: AdvisorService[];
}

export interface ResourcesPageContent {
  guides?: StudyGuide[];
}

export interface SiteContent {
  home: HomeContent;
  about: AboutContent;
  destinations: DestinationsPageContent;
  universities: UniversitiesPageContent;
  programs: ProgramsPageContent;
  howItWorks: HowItWorksPageContent;
  contact: ContactPageContent;
  resources: ResourcesPageContent;
}

// Default content
const defaultContent: SiteContent = {
  home: {
    hero: {
      badge: "Where African Talent Meets Global Opportunity",
      title: "Unlock Your",
      titleHighlight: "Global Future",
      subtitle: "Africa's brightest students deserve access to the world's best universities. Orbit Scholars guides you from aspiration to admission — with mentorship, integrity, and a proven track record of success.",
      stats: [
        { value: "100+", label: "Students Supported" },
        { value: "50+", label: "Global Universities" },
        { value: "95%", label: "Success Rate" },
        { value: "10+", label: "Countries" },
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
      subtitle: "Four simple steps to begin your international education journey with Orbit Scholars.",
      steps: [
        { title: "Explore Programs", description: "Discover opportunities that match your goals." },
        { title: "Apply With Confidence", description: "Get expert guidance at every step." },
        { title: "Receive Mentorship", description: "From test prep to visa support, we guide you every step of the way." },
        { title: "Begin Your Global Journey", description: "Join a community of African scholars shaping the future." },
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
      studentText: "Start your journey with personalized mentorship and ethical guidance.",
      institutionTitle: "For Institutions",
      institutionText: "Partner with Orbit Scholars to recruit exceptional African talent with integrity, transparency, and long-term support.",
    },
  },
  about: {
    heroTitle: "About Orbit Scholars",
    heroSubtitle: "The African Student. The Global Future. A pan-African education and mentorship ecosystem built to unlock global opportunities for young people across the continent.",
    whoWeAre: "Orbit Scholars is a pan-African education and mentorship ecosystem built to unlock global opportunities for young people across the continent. We exist for the student who dreams boldly, works relentlessly, and deserves a pathway to world-class education — regardless of background, geography, or financial barriers. We are not an agency. We are a movement. Orbit Scholars connects African students to universities worldwide through a model that blends personalised mentorship, ethical guidance, and data-driven matching. We believe African talent is not scarce; opportunity is. Orbit Scholars is building the bridge.",
    missionTitle: "Our Mission",
    missionText: "To empower African students with the knowledge, mentorship, and global pathways they need to access world-class education and become leaders who transform their communities.",
    visionTitle: "Our Vision",
    visionText: "A continent where every young person — regardless of background — can access global education, unlock their potential, and return to drive sustainable development in their home countries.",
    ourStory: "Orbit Scholars was founded to solve a real challenge: thousands of bright African students have the talent and ambition to study abroad, but lack the mentorship, information, and support needed to navigate the process. Seeing this gap, we created a mentorship-driven, ethical, and student-centered platform that guides learners from career discovery to global education to meaningful contribution back home.",
    ourApproach: "Our approach is built on four core principles: Mentorship-Driven — Students receive personalized guidance from trained advisors. Ethical & Transparent — We operate with integrity, prioritizing student welfare over profit. Data-Informed — Our matching system connects students to programs aligned with their goals. Community-Centred — We build networks of scholars who support one another across borders.",
    corePrograms: [
      { title: "Career Guidance, Counselling & Mentorship", description: "Personalised career discovery and ongoing mentorship to help students identify and pursue their goals.", icon: "Lightbulb" },
      { title: "University Admissions & Scholarship Support", description: "Expert guidance through the admissions process with scholarship and fellowship opportunities.", icon: "GraduationCap" },
      { title: "Visa Processing & Travel Assistance", description: "Complete support for visa applications and travel preparation.", icon: "Plane" },
      { title: "Student Support Throughout Studies", description: "Ongoing mentorship and support while students are studying abroad.", icon: "UserCheck" },
      { title: "International Student Study Loans", description: "Access to study loans without collateral for qualified students.", icon: "Banknote" },
      { title: "Internship Placement & Post-Study Reintegration", description: "Career pathways and internship opportunities to help students contribute back home.", icon: "Briefcase" },
    ],
    ourImpact: "Orbit Scholars has supported over 1,000 students across Africa, with alumni studying in more than 10 countries. Our students have earned scholarships, secured admissions to top universities, and returned to lead in health, technology, business, and public service.",
    impactPoints: [
      "100+ students supported across Africa",
      "50+ global universities partnered",
      "95% application success rate",
      "Alumni in the UK, USA, Canada, China, Europe, India and Asia",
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
    leadership: [
      {
        name: "Isiko Isaac",
        role: "Founder & director of students success and mentorship",
        bio: "Isaac Isiko is a visionary education leader and global health scholar committed to expanding opportunities for African youth. As the Founder and Director of Orbit Scholars, he has built a pan-African mentorship and study-abroad ecosystem that has guided thousands of students toward world-class universities. Isaac's leadership blends strategic clarity, ethical commitment, and a deep belief in the transformative power of education. His work spans youth empowerment, global health, and capacity-building, with a track record of mentoring students into fully funded scholarships, competitive graduate programs, and impactful careers. He is currently a Graduate student at the University of British Columbia, Canada, building on a background in computer engineering and years of nonprofit leadership across Uganda, India, and Canada. He oversees all mentorship programs, ensuring students receive personalised guidance and high-quality support throughout their academic journey.",
        image: "/img_13.png",
      },
      {
        name: "Mirembe Christine Sabano",
        role: "Chief Operating Officer (COO) and Director of Finance & Compliance",
        bio: "She oversees daily operations and ensures smooth, efficient delivery of all Orbit Scholars programs. They coordinate teams, strengthen internal systems, and maintain operational excellence across the organisation. She also manages financial planning, transparency, and compliance, ensuring responsible stewardship of resources and donor accountability.",
        image: "/img_10.png",
      },
      {
        name: "Mwesigye Mark",
        role: "Director of Global Admissions & University Partnerships",
        bio: "Mark leads international partnerships and admissions strategy, connecting Orbit Scholars with top universities and scholarship bodies worldwide.",
        image: "/img_7.png",
      },
      {
        name: "Daniel Kiprotich Bett",
        role: "Director of Communications & Public Relations",
        bio: "Daniel shapes the organisation's public image through strategic storytelling, media engagement, and brand communication.",
        image: "/img_11.png",
      },
      {
        name: "Kaweesi Abdulrahim Mukisa",
        role: "Director of Development & Fundraising",
        bio: "He leads fundraising efforts, donor relations, and grant development to support Orbit Scholars' growth and long-term sustainability.",
        image: "/img_12.png",
      },
     
    ],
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
  // In your ContentContext or content data file
  programs: {
    heroTitle: "Explore Academic Programs Across All Levels",
    heroSubtitle: "Unlock opportunities to study Diploma, Bachelor's, Master's, and PhD programs through Orbit Scholars' global partner universities. With scholarships of up to 80%, students can pursue world-class education in diverse fields.",
    programs: [],
    programCategories: [
      {
        id: 1,
        name: "Medical, Health & Life Sciences",
        icon: "health", // You can map this to actual icons
        description: "Comprehensive programs in healthcare and life sciences",
        fields: [
          {
            id: 1,
            name: "Pharmacy",
            description: "Begin your journey in pharmaceutical sciences with programs designed to prepare future pharmacists, researchers, and innovators.",
            programs: "D.Pharm, B.Pharm, M.Pharm, PhD in Pharmaceutical Sciences"
          },
          {
            id: 2,
            name: "Nursing & Physiotherapy",
            description: "Develop clinical excellence and compassionate care through internationally recognized programs.",
            programs: "BSc Nursing, Post Basic BSc Nursing, Bachelor of Physiotherapy, MSc Nursing, MSc Physiotherapy, PhD"
          },
          {
            id: 3,
            name: "Paramedical & Allied Health Sciences",
            description: "Train in high-demand medical support fields that power modern healthcare systems.",
            programs: "BSc & Diploma in Anaesthesia, Cardiology, Radiography, Neurology, Optometry, Emergency Medicine, Molecular Medicine, and more. Advanced: MSc & PhD options available in select fields"
          },
          {
            id: 4,
            name: "Public Health & Community Medicine",
            description: "Shape healthier communities through research, policy, and leadership.",
            programs: "BSc Public Health, BSc Community Health, Master of Public Health (MPH), MSc Epidemiology, PhD in Public Health"
          }
        ]
      },
      {
        id: 2,
        name: "Engineering & Technology",
        icon: "engineering",
        description: "Build the future through cutting-edge engineering and technology programs.",
        fields: [
          {
            id: 5,
            name: "Engineering Disciplines",
            description: "Comprehensive engineering education across multiple specializations.",
            programs: "Undergraduate & Diploma: Aeronautical, Civil, Mechanical, Chemical, Petroleum, Robotics, Mechatronics, Food Technology, IT, CSE (AI/ML, Big Data, Blockchain)"
          },
          {
            id: 6,
            name: "Advanced Engineering",
            description: "Postgraduate and doctoral programs in specialized engineering fields.",
            programs: "Postgraduate: M.Tech in major branches, MSc Data Science, MSc AI, MSc Robotics. Doctoral: PhD in Engineering, Computer Science, Biotechnology"
          }
        ]
      },
      {
        id: 3,
        name: "Business & Management",
        icon: "business",
        description: "Develop leadership, strategy, and entrepreneurial skills for the global marketplace.",
        fields: [
          {
            id: 7,
            name: "Undergraduate Business",
            description: "Foundation programs in business administration and management.",
            programs: "BBA, BBA (Honors), Integrated Diploma + BBA, BBA in Aviation & Hospitality"
          },
          {
            id: 8,
            name: "Postgraduate Management",
            description: "Advanced management education with various specializations.",
            programs: "MBA (Finance, Marketing, HR, Digital Marketing, Agribusiness, International Business, Entrepreneurship)"
          },
          {
            id: 9,
            name: "Doctoral Programs",
            description: "Research-focused doctoral programs in management and economics.",
            programs: "PhD in Management, Economics, Finance"
          }
        ]
      },
      {
        id: 4,
        name: "Computing & Information Technology",
        icon: "computing",
        description: "Prepare for the digital future with programs in computing, software, and data.",
        fields: [
          {
            id: 10,
            name: "Undergraduate Computing",
            description: "Foundation programs in computer science and information technology.",
            programs: "Diploma in Computer Engineering, BCA, BSc IT"
          },
          {
            id: 11,
            name: "Postgraduate Specializations",
            description: "Advanced programs in specialized computing fields.",
            programs: "MSc Computer Science, MSc Cybersecurity, MSc Software Engineering, MSc Data Analytics"
          },
          {
            id: 12,
            name: "Doctoral Research",
            description: "Research-focused doctoral programs in computing.",
            programs: "PhD in Computer Science, Information Systems"
          }
        ]
      },
      {
        id: 5,
        name: "Hotel, Tourism & Hospitality",
        icon: "hospitality",
        description: "Enter the world of global hospitality, tourism, and service excellence.",
        fields: [
          {
            id: 13,
            name: "Hospitality Management",
            description: "Programs focused on hotel management and tourism.",
            programs: "Diploma in Hotel Management, Bachelor in Hotel Management, BSc Tourism & Travel"
          },
          {
            id: 14,
            name: "Advanced Hospitality",
            description: "Postgraduate and doctoral programs in hospitality management.",
            programs: "MSc Hospitality Management, MBA Tourism & Hospitality, PhD in Hospitality"
          }
        ]
      },
      {
        id: 6,
        name: "Applied & Pure Sciences",
        icon: "science",
        description: "Explore scientific discovery and research across multiple disciplines.",
        fields: [
          {
            id: 15,
            name: "Undergraduate Sciences",
            description: "Foundation programs in various scientific disciplines.",
            programs: "BSc Biochemistry, Biotechnology, Environmental Science, Genetics, Agriculture, Microbiology, Nutrition"
          },
          {
            id: 16,
            name: "Postgraduate Sciences",
            description: "Advanced scientific education and research.",
            programs: "MSc in all major science fields. Doctoral: PhD in Biological Sciences, Agriculture, Environmental Science"
          }
        ]
      },
      {
        id: 7,
        name: "Arts, Humanities & Social Sciences",
        icon: "arts",
        description: "Develop critical thinking, creativity, and global awareness.",
        fields: [
          {
            id: 17,
            name: "Performing Arts",
            description: "Programs in creative and performing arts.",
            programs: "Performing Arts (Dance, Drama, Music)"
          },
          {
            id: 18,
            name: "Humanities & Social Sciences",
            description: "Programs in social sciences, psychology, and communication.",
            programs: "BA in Psychology, Sociology, Political Science, Journalism, Social Work. Postgraduate: MA in Psychology, Sociology, Political Science, Journalism, MSW. Doctoral: PhD in Social Sciences, Media & Communication"
          }
        ]
      },
      {
        id: 8,
        name: "Law",
        icon: "law",
        description: "Build a strong foundation in legal studies and justice systems.",
        fields: [
          {
            id: 19,
            name: "Legal Education",
            description: "Comprehensive law programs at all levels.",
            programs: "Undergraduate: LL.B, Integrated Law (BBA LL.B, B.Com LL.B, BA LL.B). Postgraduate: LL.M (Corporate Law, International Law, Criminal Law, Human Rights). Doctoral: PhD in Law"
          }
        ]
      }
    ]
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
      emails: ["info@orbitscholars.com"],
      phones: ["+256 775 130396", "+91 97836 28660", "+1 (236) 862-7683"],
      whatsapp: ["+91 97836 28660", "+1 (236) 862-7683"],
      address: "Room 3, Office Floor, Haruna Towers, Kafumbe Mukasa Road, Kampala, Uganda",
      hours: "Monday - Friday, 9AM - 5PM",
    },
    advisorServices: [
      {
        id: "study-abroad-consultation",
        title: "Study Abroad Consultation",
        description: "Get a 1-hour session with an expert consultant to explore the best universities, scholarships, and application procedures.",
        priceUGX: 100000,
        priceUSD: 27,
        duration: "1 hour",
        features: [
          "Personalized university recommendations",
          "Scholarship opportunities review",
          "Application timeline planning",
          "Document requirements guidance",
        ],
      },
      {
        id: "scholarship-guidance",
        title: "Scholarship Application Guidance",
        description: "Receive personalized assistance in preparing a strong scholarship application, including motivation letters, CVs, and SOPs.",
        priceUGX: 150000,
        priceUSD: 40,
        duration: "2-3 hours",
        features: [
          "Scholarship opportunity matching",
          "Motivation letter writing",
          "CV/Resume optimization",
          "Statement of Purpose (SOP) review",
          "Application strategy development",
        ],
      },
      {
        id: "visa-assistance",
        title: "Visa & Passport Application Assistance",
        description: "Expert help with visa forms, interview preparation, and appointment booking to ensure a smooth application process.",
        priceUGX: 100000,
        priceUSD: 27,
        duration: "1-2 hours",
        features: [
          "Visa application form completion",
          "Interview preparation",
          "Document checklist",
          "Appointment booking assistance",
          "Post-application follow-up",
        ],
      },
      {
        id: "career-guidance",
        title: "Career Guidance & Course Selection",
        description: "Tailored advice for A-Level graduates to help them choose the best university courses and career paths.",
        priceUGX: 80000,
        priceUSD: 22,
        duration: "1 hour",
        features: [
          "Career assessment",
          "Course selection guidance",
          "University program matching",
          "Career pathway planning",
          "Industry insights",
        ],
      },
    ],
  },
  resources: {
    guides: [
      {
        id: "application-process",
        title: "Application Process",
        description: "Step-by-step guide to applying for international universities",
        content: `The application process for studying abroad can seem overwhelming, but with the right guidance, it becomes manageable. Here's a comprehensive guide:

**1. Research and Planning (3-6 months before application deadline)**
- Research universities and programs that match your interests and career goals
- Check admission requirements, deadlines, and language proficiency tests needed
- Review tuition fees, living costs, and available scholarships
- Create a timeline for all application deadlines

**2. Prepare Required Documents**
- Academic transcripts (translated if necessary)
- Language test scores (IELTS, TOEFL, etc.)
- Letters of recommendation (usually 2-3)
- Statement of Purpose (SOP) or Personal Statement
- CV/Resume
- Passport copy
- Financial documents (bank statements, sponsorship letters)

**3. Take Required Tests**
- Register and prepare for language proficiency tests (IELTS/TOEFL)
- Take standardized tests if required (SAT, GRE, GMAT)
- Allow time for test results to be processed and sent to universities

**4. Write Your Application Materials**
- Craft a compelling Statement of Purpose that tells your story
- Request recommendation letters from professors or employers who know you well
- Update your CV to highlight relevant academic and professional experiences

**5. Submit Applications**
- Complete online application forms carefully
- Upload all required documents
- Pay application fees
- Submit before deadlines

**6. Follow Up**
- Track your application status
- Respond promptly to any requests for additional information
- Prepare for interviews if required

**7. Accept Offer and Prepare**
- Review all offers carefully
- Accept your preferred offer
- Begin visa application process
- Arrange accommodation and travel`,
      },
      {
        id: "visa-requirements",
        title: "Visa Requirements",
        description: "Essential information about visa applications for different countries",
        content: `Visa requirements vary by country, but here are the general steps and documents needed:

**Common Visa Requirements:**

**1. Valid Passport**
- Ensure your passport is valid for at least 6 months beyond your intended stay
- Have sufficient blank pages for visa stamps

**2. Acceptance Letter**
- Official letter of acceptance from the university
- Proof of enrollment or admission

**3. Financial Proof**
- Bank statements showing sufficient funds (usually 6-12 months)
- Scholarship letters if applicable
- Sponsorship letters if someone else is funding your studies
- Proof of tuition payment or payment plan

**4. Academic Documents**
- Educational certificates and transcripts
- Language proficiency test results

**5. Health Requirements**
- Medical examination certificate (varies by country)
- Health insurance coverage
- Vaccination records

**6. Additional Documents**
- Passport-sized photographs
- Completed visa application form
- Visa application fee payment receipt
- Travel itinerary
- Accommodation confirmation

**Country-Specific Notes:**
- **UK**: Student visa (Tier 4) requires CAS (Confirmation of Acceptance for Studies)
- **USA**: F-1 visa requires I-20 form from the university
- **Canada**: Study permit requires acceptance letter and proof of funds
- **Australia**: Student visa requires Confirmation of Enrolment (CoE)

**Tips:**
- Apply early (3-6 months before your program starts)
- Be honest and accurate in all documents
- Prepare for visa interviews if required
- Keep copies of all submitted documents`,
      },
      {
        id: "scholarship-guide",
        title: "Scholarship Guide",
        description: "How to find and apply for scholarships successfully",
        content: `Scholarships can significantly reduce the financial burden of studying abroad. Here's how to maximize your chances:

**Types of Scholarships:**

**1. Merit-Based Scholarships**
- Based on academic excellence
- Usually require high GPA and test scores
- May require essays or interviews

**2. Need-Based Scholarships**
- Based on financial need
- Require detailed financial documentation
- Demonstrate genuine financial hardship

**3. Country-Specific Scholarships**
- Government scholarships (e.g., Chevening, Fulbright)
- University-specific scholarships
- Regional scholarships

**4. Subject-Specific Scholarships**
- For specific fields of study
- Research grants for graduate students
- Industry-sponsored scholarships

**How to Find Scholarships:**

1. **University Websites**: Check each university's financial aid page
2. **Government Programs**: Research your country's education ministry
3. **International Organizations**: UNESCO, Commonwealth, etc.
4. **Scholarship Databases**: Use online platforms and search engines
5. **Embassies**: Contact embassies of your target countries

**Application Tips:**

- Start early (many deadlines are 6-12 months before studies begin)
- Read eligibility criteria carefully
- Tailor each application to the specific scholarship
- Write compelling essays that tell your unique story
- Get strong recommendation letters
- Meet all deadlines
- Apply to multiple scholarships to increase your chances

**Common Application Requirements:**
- Academic transcripts
- Personal statement or essay
- Letters of recommendation
- Financial need documentation
- Proof of admission (sometimes)
- Interview (for competitive scholarships)`,
      },
      {
        id: "pre-departure-checklist",
        title: "Pre-Departure Checklist",
        description: "Everything you need to do before leaving for your studies",
        content: `Preparing to study abroad requires careful planning. Use this checklist to ensure you're ready:

**Documents (Keep originals and copies):**
- ✓ Valid passport and student visa
- ✓ University acceptance letter
- ✓ Academic transcripts and certificates
- ✓ Health insurance documents
- ✓ Flight tickets and travel itinerary
- ✓ Accommodation confirmation
- ✓ Financial documents
- ✓ Emergency contact information

**Financial Preparation:**
- ✓ Set up international bank account or research banking options
- ✓ Inform your bank about travel plans
- ✓ Exchange currency or set up currency exchange
- ✓ Arrange for money transfer methods
- ✓ Budget for initial expenses (accommodation deposit, groceries, etc.)

**Health and Insurance:**
- ✓ Complete required medical examinations
- ✓ Get necessary vaccinations
- ✓ Purchase comprehensive health insurance
- ✓ Bring prescription medications (with doctor's note)
- ✓ Get dental and eye check-ups before leaving

**Accommodation:**
- ✓ Confirm accommodation booking
- ✓ Understand rental agreement terms
- ✓ Arrange for key collection
- ✓ Research local area and transportation

**Academic Preparation:**
- ✓ Register for courses (if possible)
- ✓ Review course requirements and reading lists
- ✓ Set up university email account
- ✓ Download necessary software and apps

**Personal Items:**
- ✓ Pack appropriate clothing for the climate
- ✓ Bring important personal items (photos, keepsakes)
- ✓ Pack adapters for electronics
- ✓ Bring essential toiletries (some may be hard to find)

**Communication:**
- ✓ Set up international phone plan or local SIM card
- ✓ Download communication apps (WhatsApp, Skype, etc.)
- ✓ Share your contact information with family
- ✓ Join university social media groups

**Final Steps:**
- ✓ Confirm flight details
- ✓ Arrange airport pickup or transportation
- ✓ Notify family of arrival time
- ✓ Pack luggage (check airline weight limits)
- ✓ Get a good night's sleep before travel!`,
      },
      {
        id: "living-abroad-tips",
        title: "Living Abroad Tips",
        description: "Practical advice for adjusting to life in a new country",
        content: `Adjusting to life in a new country can be challenging but also incredibly rewarding. Here are tips to help you thrive:

**Cultural Adjustment:**

**1. Be Open-Minded**
- Embrace cultural differences
- Learn about local customs and traditions
- Be patient with yourself during the adjustment period
- Remember that culture shock is normal and temporary

**2. Build a Support Network**
- Connect with other international students
- Join student clubs and organizations
- Attend university orientation events
- Find a mentor or advisor

**3. Learn the Language**
- Practice the local language daily
- Don't be afraid to make mistakes
- Use language exchange programs
- Watch local TV shows and movies

**Practical Living Tips:**

**1. Budget Management**
- Track your expenses carefully
- Cook at home to save money
- Look for student discounts
- Use public transportation
- Find part-time work if allowed (check visa restrictions)

**2. Health and Wellness**
- Register with a local doctor
- Understand your health insurance coverage
- Maintain a healthy lifestyle
- Exercise regularly
- Get enough sleep

**3. Safety**
- Learn about safe areas in your city
- Keep emergency numbers handy
- Be aware of your surroundings
- Keep important documents secure
- Have a backup plan for emergencies

**Academic Success:**

- Attend all classes and participate actively
- Build relationships with professors
- Use university resources (libraries, study centers)
- Form study groups
- Manage your time effectively
- Don't hesitate to ask for help

**Making the Most of Your Experience:**

- Travel and explore your new country
- Try local foods
- Attend cultural events
- Keep a journal of your experiences
- Stay connected with home but also immerse yourself locally
- Take photos and document your journey`,
      },
      {
        id: "academic-success",
        title: "Academic Success",
        description: "Strategies for excelling in your international studies",
        content: `Success in international universities requires adapting to new academic systems and expectations. Here's how to excel:

**Understanding the Academic System:**

**1. Different Teaching Styles**
- Lectures may be more interactive than you're used to
- Independent study is often emphasized
- Critical thinking is highly valued
- Class participation is usually important

**2. Assessment Methods**
- Multiple assessment types (essays, exams, presentations, group projects)
- Continuous assessment throughout the semester
- Final exams may carry significant weight
- Plagiarism is taken very seriously

**Study Strategies:**

**1. Time Management**
- Use a planner or digital calendar
- Break large tasks into smaller ones
- Set specific study goals
- Balance study time with rest and social activities
- Avoid procrastination

**2. Effective Note-Taking**
- Develop your own note-taking system
- Review notes regularly
- Use visual aids (diagrams, mind maps)
- Summarize key points after each class

**3. Research Skills**
- Learn to use university library resources
- Understand academic databases
- Develop critical reading skills
- Learn proper citation methods (APA, MLA, etc.)

**4. Writing Skills**
- Practice academic writing regularly
- Understand essay structure and requirements
- Use writing centers for feedback
- Proofread carefully before submitting

**Getting Help:**

- **Office Hours**: Attend professor office hours regularly
- **Study Groups**: Form or join study groups
- **Tutoring Services**: Use university tutoring resources
- **Academic Advisors**: Meet with advisors for guidance
- **Writing Centers**: Get help with writing assignments

**Maintaining Balance:**

- Prioritize your health and wellbeing
- Get adequate sleep (7-9 hours)
- Exercise regularly
- Maintain social connections
- Take breaks when needed
- Don't be too hard on yourself

**Tips for International Students:**

- Don't hesitate to ask questions if you don't understand
- Build relationships with professors and classmates
- Participate actively in class discussions
- Seek help early if you're struggling
- Remember that adjustment takes time`,
      },
    ],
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
